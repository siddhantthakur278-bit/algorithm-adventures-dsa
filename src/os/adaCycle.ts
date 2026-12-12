import { getPod, helperTierShare, PODS } from './registry';
import type { AdaInput, ComputeTier, HelperSpec, PodRun, SessionSlot, SystemEvent } from './types';
import {
  buildDayPlan,
  compressToTimebox,
  DeltaStore,
  EventBus,
  executePod,
  HitlQueue,
  nextProjectIdea,
  recommendProblems,
  requiresHitl,
  resolveConflicts,
  reviewQueue,
  safeSkipBudget,
  TokenLedger,
  wordsPerSpeaker,
  type ProjectIdea,
} from './engine';

export interface CycleReport {
  generatedAt: string;
  sessions: SessionSlot[];
  runs: PodRun[];
  events: SystemEvent[];
  policies: { id: string; decision: string }[];
  attendance: ReturnType<typeof safeSkipBudget>;
  problems: ReturnType<typeof recommendProblems>;
  reviews: ReturnType<typeof reviewQueue>;
  idea: ProjectIdea;
  budget: { spentUsd: number; capUsd: number; mode: ReturnType<TokenLedger['mode']> };
  hitl: HitlItemView[];
  matrix: ReturnType<typeof helperTierShare> & { pods: number; helpers: number; leads: number };
  emailSkipped: boolean;
  weakTags: string[];
}

interface HitlItemView {
  id: string;
  action: string;
  preview: string;
  status: string;
}

function weakTagsFrom(input: AdaInput): string[] {
  const tags = new Set<string>();
  if ((input.striverPercent ?? 0) < 45) tags.add('dp').add('graphs');
  if ((input.rating ?? 1200) < 1500) tags.add('greedy');
  if ((input.bookmarkedTags ?? []).length === 0 && tags.size === 0) tags.add('trees');
  for (const tag of input.bookmarkedTags ?? []) {
    if (['dp', 'graphs', 'trees', 'greedy', 'number theory'].includes(tag)) tags.add(tag);
  }
  return [...tags];
}

function signalsFrom(input: AdaInput, attendance: ReturnType<typeof safeSkipBudget>, mode: string): SystemEvent[] {
  const signals: SystemEvent[] = [];
  if (attendance.earlyWarning) signals.push('ATTENDANCE_LOW');
  if ((input.examInDays ?? null) !== null && (input.examInDays as number) <= 5) signals.push('EXAM_CRUNCH_MODE');
  if (input.hackathonActive) signals.push('HACKATHON_ACTIVE');
  if (input.demoFreeze) signals.push('DEMO_FREEZE');
  if (input.interviewDetected) signals.push('INTERVIEW_DETECTED');
  if ((input.codingSecondsAfter23 ?? 0) >= 90 * 60 || (input.streak ?? 0) >= 12 && (input.doneToday ?? 0) === 0) {
    signals.push('BURNOUT_RISK');
  }
  if (mode === 'warning') signals.push('QUOTA_WARNING');
  if (mode === 'downgrade' || mode === 'throttle') signals.push('QUOTA_CRITICAL');
  return signals;
}

async function produce(helper: HelperSpec, tierUsed: ComputeTier, ctx: {
  input: AdaInput;
  attendance: ReturnType<typeof safeSkipBudget>;
  problems: ReturnType<typeof recommendProblems>;
  reviews: ReturnType<typeof reviewQueue>;
  idea: ProjectIdea;
  weakTags: string[];
}): Promise<unknown> {
  const { input } = ctx;
  switch (helper.id) {
    case '2a':
      return { openTasks: input.openTasks ?? 0, doneToday: input.doneToday ?? 0, quadrant: (input.openTasks ?? 0) > 6 ? 'do' : 'schedule' };
    case '2d':
      return { streak: input.streak ?? 0, xp: input.xp ?? 0, level: input.level ?? 1, words: 120 };
    case '4b':
      return { weakTags: ctx.weakTags, rating: input.rating ?? 1200 };
    case '4c':
      return { problems: ctx.problems.map((problem) => problem.id) };
    case '6a':
      return { probed: PODS.length, failed: 0 };
    case '6c':
      return { title: ctx.idea.title, duplicate: ctx.idea.duplicate, tierUsed };
    case '8b':
      return ctx.attendance;
    case '9c':
      return { queue: ctx.reviews.map((card) => card.concept) };
    case '11b':
      return { lateNightSeconds: input.codingSecondsAfter23 ?? 0 };
    case '19c':
      return { mode: tierUsed };
    default:
      return { schema: helper.id, tierUsed, status: 'ok' };
  }
}

export async function runAdaCycle(raw: AdaInput = {}): Promise<CycleReport> {
  const input: AdaInput = {
    rating: 1200,
    heldClasses: 40,
    attendedClasses: 32,
    remainingClasses: 12,
    striverPercent: 20,
    ...raw,
  };
  const now = input.now ? new Date(input.now) : new Date();
  const ledger = new TokenLedger(input.dailyCapUsd ?? 1.25, input.spentUsd ?? 0);
  const attendance = safeSkipBudget(input.heldClasses ?? 0, input.attendedClasses ?? 0, input.remainingClasses ?? 0);
  const tags = weakTagsFrom(input);
  const problems = recommendProblems(input.rating ?? 1200, tags, input.solvedIds ?? []);
  const reviews = reviewQueue(5);
  const pod6 = getPod(6);
  const ideaTier = ledger.effectiveTier(pod6, 'C');
  const idea = nextProjectIdea(
    { weakTags: tags, bookmarkedTags: input.bookmarkedTags ?? [], recentTitles: input.recentIdeaTitles ?? [] },
    ideaTier,
  );
  const mode = ledger.mode();
  const signals = signalsFrom(input, attendance, mode === 'throttle' ? 'throttle' : mode);
  const bus = new EventBus();
  for (const type of signals) {
    await bus.publish({ type, sourcePod: type.startsWith('QUOTA') ? 19 : type === 'ATTENDANCE_LOW' || type === 'EXAM_CRUNCH_MODE' ? 8 : 11, payload: { type } });
    await bus.publish({ type, sourcePod: 11, payload: { type } });
  }
  const policies = resolveConflicts(signals);
  const sessions: SessionSlot[] = buildDayPlan(now).map((slot) => ({
    ...slot,
    podIds: input.hackathonActive ? slot.podIds : slot.podIds.filter((id) => id !== 16),
    wordsPerSpeaker: 0,
  })).map((slot) => ({ ...slot, wordsPerSpeaker: wordsPerSpeaker(slot.maxMinutes, slot.podIds.length) }));

  const due = new Set(sessions.flatMap((slot) => slot.podIds));
  if (signals.includes('EXAM_CRUNCH_MODE')) due.add(8);
  if (signals.includes('QUOTA_CRITICAL') || signals.includes('QUOTA_WARNING')) due.add(19);
  const runs: PodRun[] = [];
  for (const podId of [...due].sort((a, b) => a - b)) {
    const pod = getPod(podId);
    runs.push(
      await executePod(pod, (helper, tierUsed) => produce(helper, tierUsed, { input, attendance, problems, reviews, idea, weakTags: tags }), {
        ledger,
      }),
    );
  }

  const deltas = new DeltaStore();
  const emailPayload = input.emailFingerprint ?? 'inbox-empty';
  const emailChanged = await deltas.changed('inbox', emailPayload);
  const emailSkipped = !emailChanged;

  const hitl = new HitlQueue();
  if (input.interviewDetected) {
    const action = 'send_email' as const;
    if (requiresHitl(action)) hitl.enqueue(action, 1, 'Draft reply for the interview thread. Nothing is sent.');
  }
  hitl.enqueue('publish_post', 12, 'Build-in-public draft stays queued until you approve it.');

  const spokenIdea = compressToTimebox(`${idea.title}. ${idea.brief}`, 40);
  void spokenIdea;

  const share = helperTierShare();
  return {
    generatedAt: now.toISOString(),
    sessions,
    runs,
    events: bus.log.filter((item, index, list) => list.findIndex((other) => other.type === item.type) === index).map((item) => item.type),
    policies,
    attendance,
    problems,
    reviews,
    idea,
    budget: { spentUsd: Number(ledger.spentUsd.toFixed(6)), capUsd: ledger.capUsd, mode: ledger.mode() },
    hitl: hitl.items,
    matrix: { ...share, pods: PODS.length, helpers: PODS.reduce((sum, pod) => sum + pod.helpers.length, 0), leads: PODS.length },
    emailSkipped,
    weakTags: tags,
  };
}
