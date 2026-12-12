import { getPod, helperTierShare, PODS } from './registry';
import { runAdaCycle } from './adaCycle';
import {
  compressToTimebox,
  cosineSimilarity,
  DeltaStore,
  EventBus,
  executePod,
  fanIn,
  fsrsNext,
  parseBargeIn,
  recommendProblems,
  requiresHitl,
  resolveConflicts,
  safeSkipBudget,
  SemanticCache,
  sha256Hex,
  TokenLedger,
} from './engine';
export async function runSelfCheck(): Promise<string[]> {
  const failures: string[] = [];
  const expect = (cond: boolean, message: string) => {
    if (!cond) failures.push(message);
  };

  const helpers = PODS.reduce((sum, pod) => sum + pod.helpers.length, 0);
  const share = helperTierShare();
  expect(PODS.length === 20, 'pod count');
  expect(helpers === 80, 'helper count');
  expect(PODS.length + helpers === 100, 'agent count');
  expect(PODS.every((pod) => pod.helpers.length === 4), 'fan-out width');
  expect(new Set(PODS.map((pod) => pod.voice.voice)).size === 20, 'distinct voices');
  expect(share.cheapOrDeterministic >= 0.75, 'cheap helper share');
  expect(share.A / helpers >= 0.7, 'deterministic helper share');

  const hashA = await sha256Hex('same');
  const hashB = await sha256Hex('same');
  const hashC = await sha256Hex('different');
  expect(hashA === hashB && hashA !== hashC, 'sha256');
  const deltas = new DeltaStore();
  expect(await deltas.changed('mail', 'body'), 'first delta');
  expect(!(await deltas.changed('mail', 'body')), 'unchanged delta');

  const cache = new SemanticCache();
  cache.remember('card', 'sliding window maximum with a deque');
  expect(cache.duplicateOf('sliding window maximum using a deque') === 'card', 'near duplicate card');
  expect(cache.duplicateOf('modulo inverse via fermat little theorem') === null, 'distinct concept');
  expect(cosineSimilarity('binary search lower bound', 'binary search lower bound') > 0.99, 'identical cosine');

  const quorum = await fanIn(
    [
      { id: 'a', run: async () => 1 },
      { id: 'b', run: async () => 2 },
      { id: 'c', run: async () => 3 },
      { id: 'd', run: async () => Promise.reject(new Error('boom')) },
    ],
    1000,
    3,
  );
  expect(quorum.quorumMet && quorum.failed.length === 1, '3 of 4 quorum');
  const missed = await fanIn(
    [
      { id: 'a', run: async () => 1 },
      { id: 'b', run: async () => Promise.reject(new Error('x')) },
      { id: 'c', run: async () => Promise.reject(new Error('y')) },
      { id: 'd', run: async () => 4 },
    ],
    1000,
    3,
  );
  expect(!missed.quorumMet, 'below quorum');

  const timed = await fanIn([{ id: 'slow', run: () => new Promise(() => undefined) }], 20, 1);
  expect(!timed.quorumMet && timed.failed[0]?.error === 'timeout', 'helper timeout');

  const pod4 = getPod(4);
  const degraded = await executePod(pod4, async () => ({ ok: true }), { failHelperIds: ['4d'] });
  expect(degraded.quorumMet && degraded.degraded, 'degraded pod');

  const ledger = new TokenLedger(1, 0.85);
  expect(ledger.mode() === 'downgrade', '80% downgrade');
  expect(ledger.effectiveTier(getPod(3), 'C') === 'B', 'noncritical downgrade');
  expect(ledger.effectiveTier(getPod(17), 'C') === 'C', 'critical stays');
  const throttled = new TokenLedger(1, 0.91);
  expect(throttled.effectiveTier(getPod(3), 'B') === 'A', '90% throttle');

  expect(requiresHitl('publish_post') && requiresHitl('revoke_oauth'), 'hitl gate');
  const bus = new EventBus();
  const first = await bus.publish({ type: 'INTERVIEW_DETECTED', sourcePod: 1, payload: { id: 'm1' } });
  const second = await bus.publish({ type: 'INTERVIEW_DETECTED', sourcePod: 1, payload: { id: 'm1' } });
  expect(first.accepted && !second.accepted, 'idempotent event');

  const policies = resolveConflicts(['EXAM_CRUNCH_MODE', 'HACKATHON_ACTIVE', 'BURNOUT_RISK']);
  expect(policies.some((item) => item.id === 'exam-over-cp'), 'exam beats cp');
  expect(policies.some((item) => item.id === 'exam-over-sprint'), 'exam beats sprint');
  const freeze = resolveConflicts(['DEMO_FREEZE', 'BURNOUT_RISK', 'HACKATHON_ACTIVE']);
  expect(freeze.some((item) => item.id === 'freeze-over-burnout'), 'freeze beats burnout');
  expect(resolveConflicts(['QUOTA_CRITICAL']).some((item) => item.id === 'quota-vs-discovery'), 'quota beats discovery');
  expect(resolveConflicts(['SECRET_LEAKED'])[0]?.id === 'secret-first', 'secret priority');

  const skip = parseBargeIn('Skip to Pod 4');
  expect(skip?.action === 'skip-pod' && skip.podId === 4, 'barge-in');
  expect(parseBargeIn('wrap up')?.action === 'wrap-up', 'wrap up');
  const brief = compressToTimebox('one two three four five', 1.2, 150);
  expect(brief.split(/\s+/).length <= 3, 'timebox');

  const room = safeSkipBudget(40, 32, 10);
  expect(room.safeSkips === 4 && !room.earlyWarning, 'safe skips');
  const tight = safeSkipBudget(40, 30, 10);
  expect(tight.earlyWarning && tight.ratio < 0.78, '78% buffer');

  const remembered = fsrsNext({ stability: 3.173, difficulty: 5, elapsedDays: 3.173 }, 3);
  expect(remembered.stability > 3.173, 'fsrs good increases stability');

  const picks = recommendProblems(1400, ['graphs'], []);
  expect(picks.length >= 3 && picks.every((problem) => problem.rating >= 1500 && problem.rating <= 1650), 'cp window');

  const cycle = await runAdaCycle({
    now: '2026-12-14T00:00:00.000Z',
    rating: 1400,
    streak: 4,
    solvedIds: [],
    heldClasses: 40,
    attendedClasses: 32,
    remainingClasses: 10,
    bookmarkedTags: ['graphs'],
  });
  expect(cycle.matrix.leads + cycle.matrix.helpers === 100, 'cycle agent total');
  expect(cycle.sessions.length >= 2 && cycle.sessions.length <= 3, 'session cap');
  expect(cycle.problems.length >= 3, 'cycle problems');
  expect(cycle.runs.every((run) => run.quorumMet), 'scheduled pods quorum');
  expect(cycle.idea.tag === 'graphs', 'bookmark preference');

  return failures;
}

const proc = (globalThis as { process?: { argv?: string[]; exit?: (code: number) => void } }).process;
if (proc?.argv?.some((arg) => arg.includes('selfcheck'))) {
  runSelfCheck().then((failures) => {
    if (failures.length) {
      console.error(failures.join('\n'));
      proc.exit?.(1);
    } else {
      console.log('os selfcheck ok');
    }
  });
}
