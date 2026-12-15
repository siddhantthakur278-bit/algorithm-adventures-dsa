import type { ComputeTier, Envelope, ExternalWrite, HelperResult, HelperSpec, PodRun, PodSpec, SystemEvent } from './types';

const FSRS_W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575,
  0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
];
const FSRS_DECAY = -0.5;
const FSRS_FACTOR = 0.9 ** (1 / FSRS_DECAY) - 1;

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => stableStringify(item)).join(',')}]`;
  const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
  return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${stableStringify(item)}`).join(',')}}`;
}

export class DeltaStore {
  private hashes = new Map<string, string>();

  async changed(key: string, payload: string): Promise<boolean> {
    const next = await sha256Hex(payload);
    if (this.hashes.get(key) === next) return false;
    this.hashes.set(key, next);
    return true;
  }
}

const SEMANTIC_STOP_WORDS = new Set([
  'a', 'an', 'the', 'with', 'using', 'via', 'by', 'for', 'of', 'on', 'in', 'to', 'and', 'or', 'from',
]);

function charTrigrams(text: string): Map<string, number> {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9+.# ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !SEMANTIC_STOP_WORDS.has(w));
  const cleaned = tokens.length > 0 ? tokens.join(' ') : text.toLowerCase().trim();
  const source = `  ${cleaned}  `;
  const grams = new Map<string, number>();
  for (let index = 0; index < source.length - 2; index += 1) {
    const gram = source.slice(index, index + 3);
    grams.set(gram, (grams.get(gram) ?? 0) + 1);
  }
  return grams;
}

export function cosineSimilarity(left: string, right: string): number {
  const a = charTrigrams(left);
  const b = charTrigrams(right);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const value of a.values()) normA += value * value;
  for (const value of b.values()) normB += value * value;
  for (const [gram, value] of a) {
    const other = b.get(gram);
    if (other) dot += value * other;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export class SemanticCache {
  private entries: { key: string; text: string }[] = [];

  duplicateOf(text: string, threshold = 0.88): string | null {
    let best: { key: string; score: number } | null = null;
    for (const entry of this.entries) {
      const score = cosineSimilarity(entry.text, text);
      if (!best || score > best.score) best = { key: entry.key, score };
    }
    if (best && best.score >= threshold) return best.key;
    return null;
  }

  remember(key: string, text: string): void {
    this.entries.push({ key, text });
  }
}

export class TokenLedger {
  constructor(public capUsd = 1.25, public spentUsd = 0) {}

  get ratio(): number {
    return this.capUsd <= 0 ? 1 : this.spentUsd / this.capUsd;
  }

  mode(): 'normal' | 'warning' | 'downgrade' | 'throttle' {
    if (this.ratio >= 0.9) return 'throttle';
    if (this.ratio >= 0.8) return 'downgrade';
    if (this.ratio >= 0.75) return 'warning';
    return 'normal';
  }

  effectiveTier(pod: PodSpec, requested: ComputeTier): ComputeTier {
    if (pod.critical) return requested;
    const mode = this.mode();
    if (mode === 'throttle') return 'A';
    if (mode === 'downgrade') {
      if (requested === 'C') return 'B';
      if (requested === 'B') return 'A';
    }
    return requested;
  }

  charge(tier: ComputeTier, tokens: number): void {
    const perToken = tier === 'A' ? 0 : tier === 'B' ? 0.15 / 1_000_000 : 5 / 1_000_000;
    this.spentUsd += tokens * perToken;
  }
}

const TIER_TOKENS: Record<ComputeTier, number> = { A: 0, B: 400, C: 1800 };

export async function fanIn<T>(
  jobs: { id: string; run: () => Promise<T> }[],
  timeoutMs: number,
  quorum: number,
): Promise<{ ok: { id: string; value: T }[]; failed: { id: string; error: string }[]; quorumMet: boolean }> {
  const settled = await Promise.all(
    jobs.map(async (job) => {
      try {
        const value = await withTimeout(job.run(), timeoutMs);
        return { id: job.id, ok: true as const, value };
      } catch (error) {
        return { id: job.id, ok: false as const, error: error instanceof Error ? error.message : 'failed' };
      }
    }),
  );
  const ok = settled.flatMap((item) => (item.ok ? [{ id: item.id, value: item.value }] : []));
  const failed = settled.flatMap((item) => (item.ok ? [] : [{ id: item.id, error: item.error }]));
  return { ok, failed, quorumMet: ok.length >= quorum };
}

function withTimeout<T>(work: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), timeoutMs);
    work.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

export async function executePod(
  pod: PodSpec,
  produce: (helper: HelperSpec, tierUsed: ComputeTier) => Promise<unknown>,
  opts?: { ledger?: TokenLedger; failHelperIds?: string[]; timeoutMs?: number },
): Promise<PodRun> {
  const ledger = opts?.ledger;
  const started = Date.now();
  const packed = await fanIn(
    pod.helpers.map((helper) => ({
      id: helper.id,
      run: async () => {
        const tierUsed = ledger ? ledger.effectiveTier(pod, helper.tier) : helper.tier;
        ledger?.charge(tierUsed, TIER_TOKENS[tierUsed]);
        if (opts?.failHelperIds?.includes(helper.id)) throw new Error('helper failed');
        const output = await produce(helper, tierUsed);
        return { helper, tierUsed, output };
      },
    })),
    opts?.timeoutMs ?? pod.timeoutMs,
    3,
  );
  const results: HelperResult[] = pod.helpers.map((helper) => {
    const success = packed.ok.find((item) => item.id === helper.id);
    const failure = packed.failed.find((item) => item.id === helper.id);
    if (success) {
      return {
        helperId: helper.id,
        tierRequested: helper.tier,
        tierUsed: success.value.tierUsed,
        ok: true,
        elapsedMs: Date.now() - started,
        output: success.value.output,
      };
    }
    return {
      helperId: helper.id,
      tierRequested: helper.tier,
      tierUsed: helper.tier,
      ok: false,
      elapsedMs: Date.now() - started,
      error: failure?.error ?? 'missing',
    };
  });
  const succeeded = results.filter((item) => item.ok);
  return {
    podId: pod.id,
    quorumMet: packed.quorumMet,
    degraded: packed.quorumMet && packed.failed.length > 0,
    timedOut: packed.failed.some((item) => item.error === 'timeout'),
    results,
    summary: packed.quorumMet
      ? `${succeeded.length}/4 helpers returned a schema${packed.failed.length ? ' (degraded)' : ''}.`
      : `Quorum failed (${succeeded.length}/4). Escalate to Pod 6.`,
  };
}

export class EventBus {
  readonly log: Envelope[] = [];
  private seen = new Set<string>();

  async publish(input: {
    type: SystemEvent;
    sourcePod: number;
    payload: Record<string, unknown>;
    hitlRequired?: boolean;
    idempotencyKey?: string;
  }): Promise<{ accepted: boolean; envelope: Envelope }> {
    const idempotencyKey = input.idempotencyKey ?? (await sha256Hex(`${input.type}:${stableStringify(input.payload)}`));
    const envelope: Envelope = {
      id: idempotencyKey.slice(0, 16),
      type: input.type,
      sourcePod: input.sourcePod,
      occurredAt: new Date().toISOString(),
      idempotencyKey,
      payload: input.payload,
      hitlRequired: input.hitlRequired ?? false,
    };
    if (this.seen.has(idempotencyKey)) return { accepted: false, envelope };
    this.seen.add(idempotencyKey);
    this.log.push(envelope);
    return { accepted: true, envelope };
  }
}

const HITL_ACTIONS = new Set<ExternalWrite>([
  'send_email',
  'publish_post',
  'submit_application',
  'revoke_oauth',
  'calendar_external',
]);

export function requiresHitl(action: ExternalWrite): boolean {
  return HITL_ACTIONS.has(action);
}

export interface HitlItem {
  id: string;
  action: ExternalWrite;
  podId: number;
  preview: string;
  status: 'pending' | 'approved' | 'rejected';
}

export class HitlQueue {
  items: HitlItem[] = [];

  enqueue(action: ExternalWrite, podId: number, preview: string): HitlItem {
    const item: HitlItem = {
      id: `${podId}-${action}-${this.items.length + 1}`,
      action,
      podId,
      preview,
      status: 'pending',
    };
    this.items.push(item);
    return item;
  }

  decide(id: string, status: 'approved' | 'rejected'): HitlItem | null {
    const item = this.items.find((entry) => entry.id === id);
    if (!item || item.status !== 'pending') return null;
    item.status = status;
    return item;
  }
}

export function resolveConflicts(signals: SystemEvent[]): { id: string; decision: string }[] {
  const active = new Set(signals);
  const hits: { id: string; decision: string }[] = [];
  if (active.has('SECRET_LEAKED')) {
    hits.push({ id: 'secret-first', decision: 'Pod 17 freezes outbound writes and pages the student. Other pods wait.' });
  }
  if (active.has('QUOTA_CRITICAL')) {
    hits.push({ id: 'quota-vs-discovery', decision: 'Pod 19 throttles non-critical pods. Pod 3 and Pod 15 deep dives are skipped.' });
  }
  if (active.has('EXAM_CRUNCH_MODE') && active.has('DEMO_FREEZE')) {
    hits.push({ id: 'freeze-holds', decision: 'Demo-freeze keeps the hackathon submission. Exam work resumes the moment the deadline passes.' });
  } else if (active.has('EXAM_CRUNCH_MODE') && active.has('HACKATHON_ACTIVE')) {
    hits.push({ id: 'exam-over-sprint', decision: 'Exam crunch defers Pod 16 feature work. Submission timers stay armed.' });
  }
  if (active.has('EXAM_CRUNCH_MODE')) {
    hits.push({ id: 'exam-over-cp', decision: 'Pod 4 drops contest volume to a short maintenance set until the exam window closes.' });
  }
  if (active.has('DEMO_FREEZE') && active.has('BURNOUT_RISK')) {
    hits.push({ id: 'freeze-over-burnout', decision: 'Pod 16 keeps the sprint. Pod 11 may insert micro-breaks only.' });
  } else if (active.has('BURNOUT_RISK') && active.has('HACKATHON_ACTIVE')) {
    hits.push({ id: 'burnout-over-sprint', decision: 'Pod 11 defers non-critical sprint tasks and books recovery with Pod 2.' });
  } else if (active.has('BURNOUT_RISK')) {
    hits.push({ id: 'burnout-over-cp', decision: 'Pod 11 swaps late CP blocks for recovery. Hard exam deadlines stay.' });
  }
  if (active.has('ATTENDANCE_LOW')) {
    hits.push({ id: 'attendance', decision: 'Pod 8 mandatory classes outrank optional study blocks on the calendar.' });
  }
  if (active.has('INTERVIEW_DETECTED')) {
    hits.push({ id: 'interview', decision: 'Pod 13 inserts a dossier into the next session. Sending mail stays on the HITL queue.' });
  }
  return hits;
}

export function compressToTimebox(text: string, seconds: number, wpm = 150): string {
  const maxWords = Math.max(1, Math.floor((seconds / 60) * wpm));
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return `${words.slice(0, maxWords).join(' ')}…`;
}

export type BargeCommand =
  | { action: 'skip-pod'; podId: number }
  | { action: 'skip-current' }
  | { action: 'wrap-up' }
  | { action: 'repeat-pod'; podId: number };

export function parseBargeIn(utterance: string): BargeCommand | null {
  const text = utterance.trim().toLowerCase();
  const skipPod = text.match(/skip to pod\s*(\d{1,2})/);
  if (skipPod) return { action: 'skip-pod', podId: Number(skipPod[1]) };
  const repeat = text.match(/repeat pod\s*(\d{1,2})/);
  if (repeat) return { action: 'repeat-pod', podId: Number(repeat[1]) };
  if (/\bwrap up\b|\bend briefing\b/.test(text)) return { action: 'wrap-up' };
  if (/^skip\b|\bskip this\b/.test(text)) return { action: 'skip-current' };
  return null;
}

export function buildDayPlan(date: Date): { id: string; clock: string; maxMinutes: number; podIds: number[] }[] {
  const day = date.getDay();
  const morning = { id: 'morning-launch', clock: '05:10', maxMinutes: 8, podIds: day === 0 ? [2, 8, 9] : [2, 4, 8, 9] };
  const eveningPods = day === 0 ? [10, 17, 19] : [1, 5, 6, 11];
  const evening = { id: 'evening-close', clock: '21:10', maxMinutes: 7, podIds: eveningPods };
  if (day === 0) {
    return [morning, { id: 'sunday-strategy', clock: '17:30', maxMinutes: 12, podIds: [20, 12, 13] }, evening];
  }
  if (day === 1 || day === 3 || day === 5) {
    return [morning, { id: 'engineering', clock: '18:30', maxMinutes: 8, podIds: day === 5 ? [3, 15, 16] : [3, 15] }, evening];
  }
  if (day === 2 || day === 4) {
    return [morning, { id: 'build-and-read', clock: '18:30', maxMinutes: 8, podIds: [14, 18] }, evening];
  }
  return [morning, { id: 'saturday-pipeline', clock: '11:00', maxMinutes: 8, podIds: [5, 18] }, evening];
}

export function wordsPerSpeaker(maxMinutes: number, speakers: number): number {
  if (speakers <= 0) return 0;
  return Math.min(120, Math.floor((150 * maxMinutes) / speakers));
}

export function retrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  return (1 + (FSRS_FACTOR * elapsedDays) / stability) ** FSRS_DECAY;
}

function clampDifficulty(value: number): number {
  return Math.min(10, Math.max(1, value));
}

export function fsrsInit(rating: 1 | 2 | 3 | 4): { stability: number; difficulty: number } {
  return {
    stability: Math.max(FSRS_W[rating - 1], 0.1),
    difficulty: clampDifficulty(FSRS_W[4] - Math.exp(FSRS_W[5] * (rating - 1)) + 1),
  };
}

export function fsrsNext(
  card: { stability: number; difficulty: number; elapsedDays: number },
  rating: 1 | 2 | 3 | 4,
): { stability: number; difficulty: number; retrievability: number; nextIntervalDays: number } {
  const recall = retrievability(card.elapsedDays, card.stability);
  const nextDifficulty = clampDifficulty(
    FSRS_W[7] * FSRS_W[4] + (1 - FSRS_W[7]) * (card.difficulty - FSRS_W[6] * (rating - 3)),
  );
  let stability: number;
  if (rating === 1) {
    stability =
      FSRS_W[11] *
      card.difficulty ** -FSRS_W[12] *
      ((card.stability + 1) ** FSRS_W[13] - 1) *
      Math.exp((1 - recall) * FSRS_W[14]);
  } else {
    const hardPenalty = rating === 2 ? FSRS_W[15] : 1;
    const easyBonus = rating === 4 ? FSRS_W[16] : 1;
    stability =
      card.stability *
      (Math.exp(FSRS_W[8]) *
        (11 - card.difficulty) *
        card.stability ** -FSRS_W[9] *
        (Math.exp((1 - recall) * FSRS_W[10]) - 1) *
        hardPenalty *
        easyBonus +
        1);
  }
  const nextStability = Math.max(0.1, stability);
  return {
    stability: nextStability,
    difficulty: nextDifficulty,
    retrievability: recall,
    nextIntervalDays: nextStability,
  };
}

export interface AttendancePlan {
  ratio: number;
  projectedIfAttendAll: number;
  safeSkips: number;
  mustAttendRemaining: number;
  makeupBeyondCalendar: number;
  earlyWarning: boolean;
}

export function safeSkipBudget(held: number, attended: number, remaining: number, minimum = 0.75): AttendancePlan {
  const safeHeld = Math.max(held, 0);
  const safeAttended = Math.max(attended, 0);
  const safeRemaining = Math.max(remaining, 0);
  const ratio = safeHeld === 0 ? 1 : safeAttended / safeHeld;
  const projectedIfAttendAll =
    safeHeld + safeRemaining === 0 ? 1 : (safeAttended + safeRemaining) / (safeHeld + safeRemaining);
  const rawSkips = safeAttended + safeRemaining - minimum * (safeHeld + safeRemaining);
  const safeSkips = Math.max(0, Math.floor(rawSkips + 1e-9));
  let makeupBeyondCalendar = 0;
  if (safeSkips === 0 && projectedIfAttendAll + 1e-9 < minimum) {
    const needed = minimum * (safeHeld + safeRemaining) - safeAttended - safeRemaining;
    makeupBeyondCalendar = Math.max(0, Math.ceil(needed / (1 - minimum) - 1e-9));
  }
  return {
    ratio,
    projectedIfAttendAll,
    safeSkips,
    mustAttendRemaining: Math.min(safeRemaining, Math.max(0, safeRemaining - safeSkips)),
    makeupBeyondCalendar,
    earlyWarning: ratio < 0.78,
  };
}

export interface CpProblem {
  id: string;
  name: string;
  rating: number;
  tags: string[];
}

export const CP_INDEX: CpProblem[] = [
  { id: 'cf-580C', name: 'Kefa and Park', rating: 1500, tags: ['graphs', 'dfs'] },
  { id: 'cf-580C-b', name: 'Shortest Path?', rating: 1600, tags: ['graphs', 'bfs'] },
  { id: 'cf-189A', name: 'Cut Ribbon', rating: 1400, tags: ['dp'] },
  { id: 'cf-706C', name: 'Hard problem', rating: 1700, tags: ['dp'] },
  { id: 'cf-339D', name: 'Xenia and Bit Operations', rating: 1800, tags: ['trees', 'segtree'] },
  { id: 'cf-321A', name: 'Ciel and Robot', rating: 1600, tags: ['greedy'] },
  { id: 'cf-1512C', name: 'A-B Palindrome', rating: 1500, tags: ['greedy', 'strings'] },
  { id: 'cf-154B', name: 'Square', rating: 1700, tags: ['number theory'] },
  { id: 'cf-585B', name: 'The Number of Positions', rating: 1900, tags: ['number theory', 'dp'] },
  { id: 'cf-242C', name: 'King\'s Path', rating: 1800, tags: ['graphs', 'bfs'] },
  { id: 'cf-977E', name: 'Cyclic Components', rating: 1700, tags: ['graphs', 'dsu'] },
  { id: 'cf-25D', name: 'Roads not only in Berland', rating: 2000, tags: ['trees', 'dsu'] },
];

export function recommendProblems(rating: number, weakTags: string[], solvedIds: string[], limit = 4): CpProblem[] {
  const solved = new Set(solvedIds);
  const low = rating + 100;
  const high = rating + 250;
  const ranked = CP_INDEX.filter((problem) => !solved.has(problem.id) && problem.rating >= low && problem.rating <= high)
    .map((problem) => ({
      problem,
      score: problem.tags.filter((tag) => weakTags.includes(tag)).length * 10 - Math.abs(problem.rating - (rating + 150)),
    }))
    .sort((a, b) => b.score - a.score);
  const picked = ranked.filter((item) => item.score >= 10).slice(0, limit);
  if (picked.length >= 3) return picked.map((item) => item.problem);
  return ranked.slice(0, limit).map((item) => item.problem);
}

export interface ReviewCard {
  concept: string;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  retrievability: number;
}

const REVIEW_SEED: Omit<ReviewCard, 'retrievability'>[] = [
  { concept: 'Binary search lower-bound invariant', stability: 3.2, difficulty: 5.1, elapsedDays: 7 },
  { concept: 'Sliding window maximum with a deque', stability: 5, difficulty: 6, elapsedDays: 9 },
  { concept: '0/1 knapsack recurrence', stability: 4, difficulty: 6.4, elapsedDays: 4 },
  { concept: 'Union-find path compression', stability: 8, difficulty: 4, elapsedDays: 2 },
  { concept: 'Dijkstra decrease-key vs dial', stability: 2.4, difficulty: 7, elapsedDays: 6 },
  { concept: 'Segment tree range assign', stability: 6, difficulty: 6.8, elapsedDays: 11 },
  { concept: 'Topological sort cycle check', stability: 10, difficulty: 3.5, elapsedDays: 1 },
  { concept: 'Modulo inverse via Fermat', stability: 3, difficulty: 5.5, elapsedDays: 5 },
];

export function reviewQueue(limit = 5): ReviewCard[] {
  return REVIEW_SEED.map((card) => ({ ...card, retrievability: retrievability(card.elapsedDays, card.stability) }))
    .sort((a, b) => a.retrievability - b.retrievability)
    .slice(0, limit);
}

export interface ProjectIdea {
  id: string;
  title: string;
  tag: string;
  brief: string;
  tree: string[];
  duplicate: boolean;
  tierUsed: ComputeTier;
}

const IDEA_BANK: { tag: string; title: string; brief: string; tree: string[] }[] = [
  {
    tag: 'fsrs',
    title: 'FSRS-5 overlay on Power Flashcards',
    brief: 'Replace the fixed card order in Power Flashcards with stability and a 5-card daily queue.',
    tree: ['src/os/engine.ts', 'src/components/flashcards/PowerCardDeck.tsx', 'tests/fsrs.selfcheck.ts'],
  },
  {
    tag: 'graphs',
    title: 'Weak-tag heatmap on the Codeforces hub',
    brief: 'Plot solve rate by tag from the local CP index and deep-link the four recommended problems.',
    tree: ['src/components/codeforces/CodeforcesHub.tsx', 'src/os/engine.ts'],
  },
  {
    tag: 'attendance',
    title: 'CS 201 safe-skip meter',
    brief: 'Show per-module attendance against the 75% rule beside the syllabus hub.',
    tree: ['src/components/syllabus/StandardSyllabusHub.tsx', 'src/os/engine.ts'],
  },
  {
    tag: 'interviews',
    title: 'STAR bank beside the mock interview room',
    brief: 'Map behavioral prompts to competencies already practiced in the interview room. Do not invent experience.',
    tree: ['src/components/interview/TechnicalInterviewRoom.tsx'],
  },
  {
    tag: 'devops',
    title: 'Diff-only CI comment on algorithm-adventures-dsa',
    brief: 'Webhook a failing GitHub check into a hunk-level note. Stay silent when CI is green.',
    tree: ['api/os-dispatch.ts', '.github/workflows/'],
  },
  {
    tag: 'dp',
    title: 'POTD dedup against the last 90 days',
    brief: 'Hash the daily quest and skip a recommendation whose trigram cosine exceeds 0.88.',
    tree: ['api/cron-morning.ts', 'src/os/engine.ts'],
  },
];

export function nextProjectIdea(
  input: { weakTags: string[]; bookmarkedTags: string[]; recentTitles: string[] },
  tierUsed: ComputeTier,
): ProjectIdea {
  const cache = new SemanticCache();
  input.recentTitles.forEach((title, index) => cache.remember(`recent-${index}`, title));
  const preferred = new Set(input.bookmarkedTags);
  const ordered = [...IDEA_BANK].sort((a, b) => {
    const score = (idea: (typeof IDEA_BANK)[number]) =>
      (preferred.has(idea.tag) ? 4 : 0) + (input.weakTags.includes(idea.tag) ? 2 : 0);
    return score(b) - score(a);
  });
  const fresh = ordered.find((idea) => !cache.duplicateOf(idea.title));
  const chosen = fresh ?? ordered[0];
  return {
    id: chosen.tag,
    title: chosen.title,
    tag: chosen.tag,
    brief: chosen.brief,
    tree: chosen.tree,
    duplicate: !fresh,
    tierUsed,
  };
}
