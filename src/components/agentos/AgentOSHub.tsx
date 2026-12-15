import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Cpu,
  Network,
  Volume2,
  Square,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Zap,
  Layers,
  Search,
  Database,
  DollarSign,
  Play,
  SkipForward,
  AlertTriangle,
  Lock,
  Sparkles,
  Calendar,
  Activity,
  GitBranch,
  GraduationCap,
  Brain,
  Sliders,
  Upload,
  Code2,
  PlusCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCourse, ActiveSaga } from '../../context/CourseContext';
import { sound } from '../../utils/soundEffects';
import { runAdaCycle, type CycleReport } from '../../os/adaCycle';
import { recommendProblems } from '../../os/engine';
import {
  loadFsrsMistakeDeck,
  reviewFsrsMistakeCard,
  type FsrsMistakeCard,
} from '../../utils/fsrsMistakeEngine';
import { runSelfCheck } from '../../os/selfcheck';
import {
  DOMAIN_PODS,
  TIER_NAMES,
  GLOBAL_EVENTS,
  INTEGRATION_MATRIX,
  NOTION_SCHEMAS,
  COST_BREAKDOWN,
  DAILY_TIMETABLE,
  PHASED_ROADMAP,
  DomainPodSpec,
  AgentOSComputeTier,
  AgentOSTierId,
  GlobalEventSpec,
} from '../../data/agentOSData';

interface HITLItem {
  id: string;
  podLabel: string;
  targetService: string;
  title: string;
  preview: string;
  risk: 'High_External' | 'Medium' | 'Low';
  status: 'Pending' | 'Approved' | 'Rejected';
}

const INITIAL_HITL_QUEUE: HITLItem[] = [
  {
    id: 'hitl-1',
    podLabel: 'Pod 12 • Networking & Brand',
    targetService: 'LinkedIn / X',
    title: 'Publish Build-in-Public Post: Raft Consensus & Wasm JIT in ada_hub',
    preview:
      'Built an interactive Raft leader-election simulator & WebAssembly AST JIT playground inside my CS study hub. Benchmarks & code walkthrough live ->',
    risk: 'High_External',
    status: 'Pending',
  },
  {
    id: 'hitl-2',
    podLabel: 'Pod 12/13 • Career & Referral',
    targetService: 'Gmail Compose Draft',
    title: 'Send Warm Alumni Referral DM to Senior SWE @ Razorpay',
    preview:
      'Hi — fellow CS student building Postgres/Node distributed tools. Would appreciate a quick look at my tailored backend intern resume (#code-tailored-42).',
    risk: 'High_External',
    status: 'Pending',
  },
  {
    id: 'hitl-3',
    podLabel: 'Pod 17 • Security Hygiene',
    targetService: 'GitHub / Google OAuth',
    title: 'Revoke Stale Third-Party OAuth Token (Unused 142 Days, repo:write scope)',
    preview: 'App: Legacy-CI-Runner-Old | Scope: repo, read:org | Blast-Radius Score: 88/100',
    risk: 'Medium',
    status: 'Pending',
  },
  {
    id: 'hitl-4',
    podLabel: 'Pod 20 • Weekly OKR Strategist',
    targetService: 'Pods 2, 4 & 8',
    title: 'Rebalance Weekly Targets: Shift 4h to DP + Operating Systems Midterms',
    preview: 'Reduces GitHub trending review from 3x to 2x/wk during T-5d exam window.',
    risk: 'Low',
    status: 'Pending',
  },
];

const HITL_STORAGE_KEY = 'ada_agent_os_hitl_v1';

const FSRS_SAMPLE_CARDS = [
  {
    id: 'fsrs-1',
    subject: 'Operating Systems (Pod 8 -> 9)',
    prompt: 'Why does Strict 2PL prevent cascading aborts whereas basic 2PL does not?',
    answer: 'Strict 2PL holds all exclusive (X) locks until commit/abort, preventing dirty reads.',
    stabilityDays: 6.4,
    difficulty: 4.8,
  },
  {
    id: 'fsrs-2',
    subject: 'System Design (Pod 3 -> 9)',
    prompt: 'How do virtual nodes in Consistent Hashing prevent hot-spotting upon server failure?',
    answer: 'Spreads each physical node across ~150–200 ring positions so orphaned load distributes evenly.',
    stabilityDays: 9.1,
    difficulty: 5.2,
  },
  {
    id: 'fsrs-3',
    subject: 'Discrete Math (Pod 8 -> 9)',
    prompt: 'When does Euler’s formula v - e + f = 2 hold for a planar graph?',
    answer: 'When G is a connected, finite planar graph embedded cleanly without edge crossings.',
    stabilityDays: 4.2,
    difficulty: 6.1,
  },
  {
    id: 'fsrs-4',
    subject: 'Auth & Security (Pod 17 -> 9)',
    prompt: 'What prevents an attacker who intercepts an OAuth 2.0 auth code from exchanging it for tokens?',
    answer: 'PKCE requires the original high-entropy code_verifier matching SHA-256(code_challenge).',
    stabilityDays: 11.5,
    difficulty: 4.1,
  },
  {
    id: 'fsrs-5',
    subject: 'CP / DP (Pod 4 -> 9)',
    prompt: 'Why must 1D 0/1 Knapsack iterate capacity w downwards from W to wt[i]?',
    answer: 'To read dp[w - wt[i]] from the previous item row i-1 rather than reusing item i (unbounded).',
    stabilityDays: 7.8,
    difficulty: 5.0,
  },
];

export const AgentOSHub: React.FC = () => {
  const { sagaTabs, setSagaSubTab, stats, scheduleState, addXP, triggerBurst } = useCourse();

  type OSTab = 'overview' | 'pods' | 'voice' | 'events' | 'blueprints';
  const activeTab = (sagaTabs['agent-os' as ActiveSaga] || 'overview') as OSTab;
  const setActiveTab = (tab: OSTab) => setSagaSubTab(tab, 'agent-os' as ActiveSaga);

  // Live system simulators
  const [budgetPct, setBudgetPct] = useState<number>(42);
  const [attendedClasses, setAttendedClasses] = useState<number>(38);
  const [conductedClasses, setConductedClasses] = useState<number>(48);

  // Pod Explorer state
  const [tierFilter, setTierFilter] = useState<'all' | AgentOSTierId>('all');
  const [computeFilter, setComputeFilter] = useState<'all' | AgentOSComputeTier>('all');
  const [podSearch, setPodSearch] = useState('');
  const [selectedPodNum, setSelectedPodNum] = useState<number>(6);
  const [simulatePartialFailure, setSimulatePartialFailure] = useState(false);
  const [fanoutLog, setFanoutLog] = useState<{
    podNumber: number;
    results: { id: string; ok: boolean; ms: number; tier: AgentOSComputeTier; summary: string }[];
    synthesisMs: number;
  } | null>(null);

  // Voice & Meet Simulator state
  const [meetSlot, setMeetSlot] = useState<'morning' | 'evening' | 'sunday'>('morning');
  const [speakingPodNum, setSpeakingPodNum] = useState<number | null>(null);
  const [voiceLog, setVoiceLog] = useState<string[]>([
    '[Pod 7 Host] Pre-synthesizing opening Opus audio buffers 5m pre-call (<300ms handoff target).',
  ]);

  // Event Bus & HITL Queue
  const [activeEvent, setActiveEvent] = useState<GlobalEventSpec>(GLOBAL_EVENTS[0]);
  const [emittedHash, setEmittedHash] = useState<string>('sha256:9f2a1d884c0e77b3');
  const [hitlQueue, setHitlQueue] = useState<HITLItem[]>(() => {
    try {
      const saved = localStorage.getItem(HITL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_HITL_QUEUE;
    } catch {
      return INITIAL_HITL_QUEUE;
    }
  });

  // FSRS quick drill state (live mistake queue + fallback seed)
  const [fsrsRevealed, setFsrsRevealed] = useState<Record<string, boolean>>({});
  const [fsrsDeck, setFsrsDeck] = useState<FsrsMistakeCard[]>(() => loadFsrsMistakeDeck());
  const [engineReport, setEngineReport] = useState<CycleReport | null>(null);
  const [selfCheckFailures, setSelfCheckFailures] = useState<string[] | null>(null);
  const [engineRunning, setEngineRunning] = useState(false);

  // Pod 4 Live Codeforces Fetcher & Upsolving State
  const [cfHandle, setCfHandle] = useState('tourist');
  const [cfLoading, setCfLoading] = useState(false);
  const [cfError, setCfError] = useState<string | null>(null);
  const [cfSummary, setCfSummary] = useState<{
    handle: string;
    rating: number;
    rank: string;
    weakTags: string[];
    recs: { id: string; name: string; rating: number; tags: string[] }[];
  } | null>(null);

  // Pod 8 .ics/.csv importer note
  const [attImportNote, setAttImportNote] = useState<string | null>(null);

  const handleSyncCodeforces = async () => {
    const clean = cfHandle.trim();
    if (!clean) return;
    setCfLoading(true);
    setCfError(null);
    sound.playPop();
    try {
      const [uRes, sRes] = await Promise.all([
        fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(clean)}`),
        fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(clean)}&from=1&count=80`),
      ]);
      const uJson = await uRes.json();
      const sJson = await sRes.json();
      if (uJson.status !== 'OK' || !uJson.result?.[0]) {
        throw new Error(uJson.comment || 'Handle not found on Codeforces');
      }
      const user = uJson.result[0];
      const rating = Number(user.rating || 1200);
      const rank = String(user.rank || 'unrated');
      const subs: any[] = sJson.status === 'OK' ? sJson.result : [];
      const solvedIds = subs
        .filter((s) => s.verdict === 'OK' && s.problem?.contestId && s.problem?.index)
        .map((s) => `cf-${s.problem.contestId}${s.problem.index}`);

      const failedTagCounts: Record<string, number> = {};
      subs.forEach((s) => {
        if (s.verdict !== 'OK' && Array.isArray(s.problem?.tags)) {
          s.problem.tags.forEach((tag: string) => {
            failedTagCounts[tag] = (failedTagCounts[tag] || 0) + 1;
          });
        }
      });
      const weakTags = Object.entries(failedTagCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([t]) => t);
      const fallbackWeak = weakTags.length > 0 ? weakTags : ['dp', 'graphs', 'greedy'];
      const recs = recommendProblems(Math.max(1200, Math.min(1850, rating)), fallbackWeak, solvedIds, 4);

      setCfSummary({
        handle: user.handle || clean,
        rating,
        rank,
        weakTags: fallbackWeak,
        recs,
      });
      sound.playSuccess();
      addXP(15, `Pod 4 Codeforces Sync (${user.handle})`);
    } catch (err: any) {
      sound.playError();
      setCfError(err.message || 'Codeforces API unreachable');
    } finally {
      setCfLoading(false);
    }
  };

  const handleInjectCfUpsolveTodo = (prob: { id: string; name: string; rating: number; tags: string[] }) => {
    sound.playSuccess();
    try {
      const existing = JSON.parse(localStorage.getItem('ada_user_custom_todos') || '[]');
      const list = Array.isArray(existing) ? existing : [];
      const title = `[CF ${prob.rating}] Upsolve ${prob.name} (${prob.tags.slice(0, 2).join(', ')})`;
      if (!list.some((t: any) => t.title === title)) {
        list.unshift({
          id: `cf-todo-${prob.id}-${Date.now()}`,
          title,
          category: 'DSA',
          priority: 'High',
          createdAt: Date.now(),
          completed: false,
          targetLink: { tab: 'ide' },
        });
        localStorage.setItem('ada_user_custom_todos', JSON.stringify(list));
        window.dispatchEvent(new Event('storage'));
        addXP(10, 'Injected Pod 4 Upsolve Task');
      }
    } catch {}
  };

  const handleImportTimetable = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    let parsedConducted = 0;
    let parsedAttended = 0;
    if (file.name.toLowerCase().endsWith('.csv')) {
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      lines.slice(1).forEach((line) => {
        const cols = line.split(',').map((c) => c.trim());
        const att = Number(cols.find((c) => /^\d+$/.test(c)) || 0);
        const cond = Number(cols.slice().reverse().find((c) => /^\d+$/.test(c)) || 0);
        if (cond > 0 && att <= cond) {
          parsedAttended += att;
          parsedConducted += cond;
        }
      });
    } else {
      // .ics VEVENT counter
      const events = (text.match(/BEGIN:VEVENT/g) || []).length;
      if (events > 0) {
        parsedConducted = events;
        parsedAttended = Math.round(events * 0.8);
      }
    }
    if (parsedConducted > 0) {
      setConductedClasses(parsedConducted);
      setAttendedClasses(parsedAttended);
      setAttImportNote(`Imported ${parsedAttended}/${parsedConducted} classes from ${file.name}`);
      sound.playSuccess();
    } else {
      setAttImportNote(`Parsed ${file.name}: adjust Attended/Total manually or use CSV "Course,Attended,Total".`);
    }
  };

  const handleExecuteLiveEngine = async () => {
    setEngineRunning(true);
    sound.playPop();
    try {
      const [report, failures] = await Promise.all([
        runAdaCycle({
          heldClasses: conductedClasses,
          attendedClasses,
          spentUsd: (budgetPct / 100) * 1.25,
          dailyCapUsd: 1.25,
          interviewDetected: activeEvent.eventType === 'INTERVIEW_DETECTED',
          hackathonActive: activeEvent.eventType === 'HACKATHON_ACTIVE',
          codingSecondsAfter23: activeEvent.eventType === 'BURNOUT_RISK' ? 5400 : 900,
        }),
        runSelfCheck(),
      ]);
      setEngineReport(report);
      setSelfCheckFailures(failures);
      if (failures.length === 0) {
        sound.playSuccess();
        addXP(30, 'Verified 100-Agent OS Engine Cycle');
      } else {
        sound.playError();
      }
    } finally {
      setEngineRunning(false);
    }
  };

  // Compute tier metrics across all 100 agents
  const agentStats = useMemo(() => {
    let leadA = 0,
      leadB = 0,
      leadC = 0;
    let helpA = 0,
      helpB = 0,
      helpC = 0;
    DOMAIN_PODS.forEach((p) => {
      if (p.leadComputeTier === 'Tier A') leadA++;
      else if (p.leadComputeTier === 'Tier B') leadB++;
      else leadC++;
      p.helpers.forEach((h) => {
        if (h.computeTier === 'Tier A') helpA++;
        else if (h.computeTier === 'Tier B') helpB++;
        else helpC++;
      });
    });
    const nonFrontierHelperPct = Math.round(((helpA + helpB) / 80) * 100);
    return { leadA, leadB, leadC, helpA, helpB, helpC, nonFrontierHelperPct };
  }, []);

  // Live ada_hub todo & lecture progress read
  const localTodosCount = useMemo(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('ada_user_custom_todos') || '[]');
      return Array.isArray(raw) ? raw.length : 0;
    } catch {
      return 0;
    }
  }, [cfSummary]);

  // Pod 8 Safe-Skip 75% math
  const attendancePct = conductedClasses > 0 ? (attendedClasses / conductedClasses) * 100 : 100;
  const safeSkipsRemaining = Math.max(
    0,
    Math.floor((attendedClasses - 0.75 * conductedClasses) / 0.75)
  );
  const consecutiveNeeded =
    attendancePct >= 75
      ? 0
      : Math.max(1, Math.ceil((0.75 * conductedClasses - attendedClasses) / 0.25));

  // Cognitive Load Index (Pod 11)
  const cognitiveLoad = useMemo(() => {
    const base = 46;
    const budgetStress = budgetPct > 80 ? 12 : 0;
    const attStress = attendancePct < 78 ? 18 : 0;
    const eventStress =
      activeEvent.eventType === 'BURNOUT_RISK' || activeEvent.eventType === 'HACKATHON_ACTIVE'
        ? 22
        : 0;
    return Math.min(99, base + budgetStress + attStress + eventStress);
  }, [budgetPct, attendancePct, activeEvent]);

  const filteredPods = useMemo(() => {
    const q = podSearch.trim().toLowerCase();
    return DOMAIN_PODS.filter((p) => {
      if (tierFilter !== 'all' && p.tier !== tierFilter) return false;
      if (
        computeFilter !== 'all' &&
        p.leadComputeTier !== computeFilter &&
        !p.helpers.some((h) => h.computeTier === computeFilter)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        `pod ${p.podNumber}`.includes(q) ||
        p.helpers.some(
          (h) => h.name.toLowerCase().includes(q) || h.ability.toLowerCase().includes(q)
        )
      );
    });
  }, [tierFilter, computeFilter, podSearch]);

  const selectedPod: DomainPodSpec =
    DOMAIN_PODS.find((p) => p.podNumber === selectedPodNum) || DOMAIN_PODS[0];

  const handleRunPodFanOut = (pod: DomainPodSpec) => {
    sound.playPop();
    const results = pod.helpers.map((h, i) => {
      const failed = simulatePartialFailure && i === 2;
      return {
        id: h.id,
        ok: !failed,
        ms: failed ? h.timeoutMs : Math.max(3, Math.round(h.timeoutMs * 0.14)),
        tier: h.computeTier,
        summary: failed
          ? `TIMEOUT >${h.timeoutMs}ms (Circuit Fallback -> Lead synthesizes using cached state)`
          : `{ "agent": "${h.id}", "status": "ok", "sha256": "${pod.podNumber}${h.id}e9", "cache": "HIT" }`,
      };
    });
    setFanoutLog({
      podNumber: pod.podNumber,
      results,
      synthesisMs: pod.leadComputeTier === 'Tier A' ? 12 : pod.leadComputeTier === 'Tier B' ? 280 : 690,
    });
    addXP(15, `Agent OS Pod ${pod.podNumber} Fan-Out Executed`);
  };

  const getAgendaPodsForSlot = (slot: 'morning' | 'evening' | 'sunday') => {
    const map = {
      morning: [7, 6, 8, 1, 2, 5, 11],
      evening: [7, 4, 14, 3, 15, 11],
      sunday: [7, 20, 10, 12, 13, 17, 19],
    };
    return map[slot].map((n) => DOMAIN_PODS.find((p) => p.podNumber === n)!).filter(Boolean);
  };

  const speakPodSegment = (pod: DomainPodSpec) => {
    sound.playPop();
    setSpeakingPodNum(pod.podNumber);
    const scriptText =
      pod.podNumber === 7
        ? `Pod 7 Host online. Agenda compressed to under 8 minutes. Handing off to next priority pod.`
        : pod.podNumber === 8
        ? `Academic Pod 8 update: attendance is ${attendancePct.toFixed(1)} percent with ${safeSkipsRemaining} safe skips remaining.`
        : pod.podNumber === 2
        ? `Task Pod 2: you have ${localTodosCount} active checklist items and ${scheduleState.hoursRemainingToday.toFixed(1)} hours left today.`
        : `Pod ${pod.podNumber}, ${pod.title}. Helpers returned structured delta updates in ${pod.cadence} cadence.`;

    setVoiceLog((prev) => [
      `[${pod.voiceCode} · ${pod.ttsProviderVoice}] (${pod.pitch}x pitch, ${pod.rate}x speed) -> "${scriptText}"`,
      ...prev.slice(0, 7),
    ]);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(scriptText);
      utter.pitch = pod.pitch;
      utter.rate = pod.rate;
      utter.onend = () => setSpeakingPodNum(null);
      window.speechSynthesis.speak(utter);
    }
  };

  const handleStopVoice = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingPodNum(null);
    setVoiceLog((prev) => [
      '[Silero VAD Barge-In Detected] User interrupted playback -> Audio buffer flushed in <90ms.',
      ...prev.slice(0, 7),
    ]);
    sound.playPop();
  };

  const handleEmitEvent = (ev: GlobalEventSpec) => {
    sound.playPop();
    setActiveEvent(ev);
    const randHex = Array.from({ length: 12 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    setEmittedHash(`sha256:${ev.eventType.toLowerCase()}_${randHex}`);
    if (ev.eventType === 'QUOTA_CRITICAL') setBudgetPct(88);
    addXP(20, `Event Bus Triggered: ${ev.eventType}`);
    triggerBurst(`⚡ ${ev.eventType}`, `Routed to ${ev.subscribers.length} subscriber pods!`, 'zap');
  };

  const handleHitlDecision = (id: string, decision: 'Approved' | 'Rejected') => {
    setHitlQueue((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, status: decision } : item));
      try {
        localStorage.setItem(HITL_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (decision === 'Approved') {
      sound.playSuccess();
      addXP(25, 'HITL External Action Authorized');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    } else {
      sound.playPop();
    }
  };

  const totalNaiveUsd = COST_BREAKDOWN.reduce((s, r) => s + r.naiveMonthlyUsd, 0);
  const totalOptUsd = COST_BREAKDOWN.reduce((s, r) => s + r.optimizedMonthlyUsd, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6"
    >
      {/* Hero Banner */}
      <div className="sys-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 85% 20%, rgba(56,189,248,0.35), transparent 55%), radial-gradient(circle at 15% 80%, rgba(16,185,129,0.28), transparent 50%)',
          }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5" /> 100-Agent Productivity OS
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono font-bold">
                20 Domain Pods × 5 Agents
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-bold">
                {agentStats.nonFrontierHelperPct}% Non-Frontier Helpers
              </span>
            </div>

            <h1 className="font-bangers text-3xl sm:text-4xl text-white tracking-wide">
              AUTONOMOUS 100-AGENT PRODUCTIVITY OS
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Live hierarchical orchestration grounded directly inside <strong className="text-white">ada_hub</strong>:
              20 speaking Pod Leads + 80 silent headless sub-agents wired to your real streak ({stats.streakCount}d), XP ({stats.xp}), tasks ({localTodosCount}), attendance Safe-Skip budget, FSRS-5 recall drills, Redis token circuit breakers, and HITL safety gates.
            </p>
          </div>

          {/* Real-time Telemetry Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
            <div className="bg-[#090d1a] border border-white/10 rounded-2xl p-3 font-mono">
              <div className="text-[10px] text-slate-400 uppercase">Topology</div>
              <div className="text-lg font-black text-cyan-300 tabular-nums">20 / 80</div>
              <div className="text-[10px] text-slate-500">Leads / Silent Helpers</div>
            </div>
            <div className="bg-[#090d1a] border border-white/10 rounded-2xl p-3 font-mono">
              <div className="text-[10px] text-slate-400 uppercase">Monthly Est.</div>
              <div className="text-lg font-black text-emerald-400 tabular-nums">
                ${totalOptUsd.toFixed(0)}/mo
              </div>
              <div className="text-[10px] text-slate-500">vs ${totalNaiveUsd.toFixed(0)} naive</div>
            </div>
            <div className="bg-[#090d1a] border border-white/10 rounded-2xl p-3 font-mono">
              <div className="text-[10px] text-slate-400 uppercase">Token Budget</div>
              <div
                className={`text-lg font-black tabular-nums ${
                  budgetPct >= 90
                    ? 'text-rose-400'
                    : budgetPct >= 80
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {budgetPct}%
              </div>
              <div className="text-[10px] text-slate-500">
                {budgetPct >= 80 ? 'Circuit Throttled' : 'Healthy Headroom'}
              </div>
            </div>
            <div className="bg-[#090d1a] border border-white/10 rounded-2xl p-3 font-mono">
              <div className="text-[10px] text-slate-400 uppercase">HITL Pending</div>
              <div className="text-lg font-black text-amber-300 tabular-nums">
                {hitlQueue.filter((i) => i.status === 'Pending').length}
              </div>
              <div className="text-[10px] text-slate-500">External Write Locks</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="relative z-10 flex flex-wrap gap-2 pt-5 mt-5 border-t border-white/10">
          {[
            { id: 'overview', label: 'Command Topology & Live Ops', icon: Activity },
            { id: 'pods', label: '20 Pods / 100 Agents & Fan-Out', icon: Network },
            { id: 'voice', label: 'Google Meet Voice & Schedule', icon: Volume2 },
            { id: 'events', label: 'Event Bus, Conflicts & HITL', icon: Zap },
            { id: 'blueprints', label: 'Schemas, Cost & Rollout', icon: Layers },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  sound.playPop();
                  setActiveTab(t.id as OSTab);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-lg scale-[1.01]'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: OVERVIEW, ARCHITECTURE & LIVE ADA_HUB TELEMETRY              */}
      {/* =================================================================== */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Interactive 5-Tier Architecture Flow */}
          <div className="sys-panel rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <h2 className="font-bangers text-2xl text-white tracking-wide">
                  5-TIER HIERARCHICAL ARCHITECTURE & DATA FLOW
                </h2>
                <p className="text-xs text-slate-400">
                  SHA-256 Delta Gate -&gt; Bounded Fan-Out (20 Leads × 4 Helpers) -&gt; Hybrid Compute Gateway -&gt; Redis Streams + pgvector + HITL Queue
                </p>
              </div>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Compute Split: {agentStats.helpA} Tier A · {agentStats.helpB} Tier B · {agentStats.helpC} Tier C Helpers
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {([1, 2, 3, 4, 5] as AgentOSTierId[]).map((tid) => {
                const pods = DOMAIN_PODS.filter((p) => p.tier === tid);
                return (
                  <div
                    key={tid}
                    className="bg-[#090e1c] border border-white/10 rounded-2xl p-3.5 space-y-2.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[10px] font-mono font-black uppercase text-cyan-300">
                        {TIER_NAMES[tid].split(':')[0]}
                      </div>
                      <div className="text-xs font-bold text-white leading-snug mt-0.5">
                        {TIER_NAMES[tid].split(':')[1]}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      {pods.map((p) => (
                        <button
                          key={p.podNumber}
                          onClick={() => {
                            sound.playPop();
                            setSelectedPodNum(p.podNumber);
                            setActiveTab('pods');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-[11px] transition cursor-pointer flex items-center justify-between gap-1"
                        >
                          <span className="font-mono text-amber-300 font-bold">P{p.podNumber}</span>
                          <span className="text-slate-200 truncate flex-1">{p.title}</span>
                          <span className="text-[9px] font-mono text-slate-400">4+1</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Infrastructure Layer Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {[
                {
                  title: '1. SHA-256 Delta Gate',
                  desc: 'Drops unchanged emails, GitHub commits, portals & feeds in <5ms before any LLM call.',
                  color: 'text-emerald-300',
                },
                {
                  title: '2. Hybrid Compute Gateway',
                  desc: `Tier A (${agentStats.helpA + agentStats.leadA} agents) regex/SQL -> Tier B small/embed -> Tier C (${agentStats.helpC + agentStats.leadC}) cached synthesis.`,
                  color: 'text-cyan-300',
                },
                {
                  title: '3. Shared Memory & Event Bus',
                  desc: 'Redis Streams (7 events) + Postgres/pgvector semantic dedupe (>0.88 cosine) + Notion UI.',
                  color: 'text-amber-300',
                },
                {
                  title: '4. Meet Opus + HITL Guard',
                  desc: 'Pre-synthesized Opus buffers (<300ms turns) + mandatory HITL approval for external writes.',
                  color: 'text-fuchsia-300',
                },
              ].map((box, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-black/40 border border-white/10 space-y-1">
                  <div className={`text-xs font-mono font-bold ${box.color}`}>{box.title}</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{box.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Pod 19 Circuit Breaker + Pod 8 Safe-Skip + Pod 11 Burnout Index */}
          <div className="sys-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-mono font-bold text-cyan-300">
                LIVE TYPESCRIPT OS KERNEL (`src/os/adaCycle.ts` + `src/os/selfcheck.ts`)
              </div>
              <p className="text-[11px] text-slate-400">
                Execute a real deterministic + policy cycle using your live budget ({budgetPct}%) and attendance ({attendedClasses}/{conductedClasses}) inputs.
              </p>
            </div>
            <button
              onClick={handleExecuteLiveEngine}
              disabled={engineRunning}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{engineRunning ? 'Running OS Cycle...' : 'Run Live OS Cycle & Self-Check'}</span>
            </button>
          </div>

          {engineReport && (
            <div className="sys-panel rounded-2xl p-4 space-y-2.5 font-mono text-[11px] border border-cyan-500/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-emerald-300 font-bold">
                  Cycle Executed: {engineReport.runs.length} Pods Ran • Matrix {engineReport.matrix.pods} Pods / {engineReport.matrix.helpers} Helpers • Budget Mode: {engineReport.budget.mode.toUpperCase()}
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold ${
                    selfCheckFailures && selfCheckFailures.length === 0
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {selfCheckFailures && selfCheckFailures.length === 0
                    ? 'Self-Check: ALL PASS (0 failures)'
                    : `Self-Check Failures: ${selfCheckFailures?.join(', ')}`}
                </span>
              </div>
              <div className="text-slate-300">
                Recommended Daily Idea: <strong className="text-white">{engineReport.idea.title}</strong> · Weak Tags: {engineReport.weakTags.join(', ')} · Active Events: {engineReport.events.join(', ') || 'NONE'}
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Pod 19 Token-Burn Circuit Breaker */}
            <div className="sys-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Pod 19: Token Circuit Breaker</span>
                </h3>
                <span className="text-xs font-mono font-bold text-amber-300">{budgetPct}% Daily</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={budgetPct}
                onChange={(e) => setBudgetPct(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div
                className={`p-3 rounded-xl border text-xs font-mono leading-relaxed ${
                  budgetPct >= 90
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                    : budgetPct >= 80
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                    : budgetPct >= 75
                    ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200'
                    : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
                }`}
              >
                {budgetPct >= 90
                  ? '🔴 90% HARD THROTTLE: Pods 3, 15, 18 paused; QUOTA_CRITICAL emitted; only Security (Pod 17) & Meet core active.'
                  : budgetPct >= 80
                  ? '🟠 80% AUTO-DOWNGRADE: Non-critical Tier C leads downgraded to Tier B/Template summaries cleanly.'
                  : budgetPct >= 75
                  ? '🟡 75% WARNING: Redis anomaly alerter notifies Pod 6 telemetry dashboard.'
                  : '🟢 NOMINAL (<75%): Prompt caching + Tier A deterministic workers operating at optimal cost.'}
              </div>
            </div>

            {/* Pod 8 75% Safe-Skip Attendance Guard */}
            <div className="sys-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  <span>Pod 8: 75% Safe-Skip Calculator</span>
                </h3>
                <span
                  className={`text-xs font-mono font-bold ${
                    attendancePct >= 78
                      ? 'text-emerald-400'
                      : attendancePct >= 75
                      ? 'text-amber-300'
                      : 'text-rose-400'
                  }`}
                >
                  {attendancePct.toFixed(1)}%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Attended</span>
                  <input
                    type="number"
                    min={0}
                    max={conductedClasses}
                    value={attendedClasses}
                    onChange={(e) => setAttendedClasses(Math.max(0, Number(e.target.value)))}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Total Held</span>
                  <input
                    type="number"
                    min={1}
                    value={conductedClasses}
                    onChange={(e) => setConductedClasses(Math.max(1, Number(e.target.value)))}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-black/50 border border-white/10 text-white font-mono"
                  />
                </label>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-slate-200">
                {attendancePct >= 75 ? (
                  <>
                    Safe Skips Remaining:{' '}
                    <strong className="text-emerald-400">{safeSkipsRemaining} classes</strong>
                    {attendancePct < 78 && ' (⚠️ <78% Early-Warning Buffer!)'}
                  </>
                ) : (
                  <span className="text-rose-300">
                    ATTENDANCE_LOW! Attend <strong>{consecutiveNeeded}</strong> consecutive classes to recover &gt;=75%.
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <label className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[10px] font-mono text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>Import .ics / .csv</span>
                  <input type="file" accept=".ics,.csv" onChange={handleImportTimetable} className="hidden" />
                </label>
                {attImportNote && (
                  <span className="text-[10px] font-mono text-emerald-300 truncate">{attImportNote}</span>
                )}
              </div>
            </div>

            {/* Pod 11 Cognitive Load & Pod 9 FSRS-5 */}
            <div className="sys-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-fuchsia-400" />
                  <span>Pod 11 Burnout &amp; Pod 9 FSRS-5</span>
                </h3>
                <span className="text-xs font-mono font-bold text-fuchsia-300">
                  Load {cognitiveLoad}/100
                </span>
              </div>
              <div className="sys-bar-track">
                <div
                  className="sys-bar-fill"
                  style={{
                    width: `${cognitiveLoad}%`,
                    background:
                      cognitiveLoad > 75
                        ? 'linear-gradient(90deg, #F59E0B, #EF4444)'
                        : 'linear-gradient(90deg, #10B981, #38BDF8)',
                  }}
                />
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {(fsrsDeck.length > 0
                  ? fsrsDeck.slice(0, 3).map((c) => ({
                      id: c.id,
                      prompt: `[${c.subjectId}] ${c.prompt}`,
                      answer: c.answer,
                      isLive: true,
                    }))
                  : FSRS_SAMPLE_CARDS.slice(0, 3).map((c) => ({
                      id: c.id,
                      prompt: c.prompt,
                      answer: c.answer,
                      isLive: false,
                    }))
                ).map((card) => (
                  <div
                    key={card.id}
                    className="p-2 rounded-xl bg-black/40 border border-white/10 text-[11px] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-200 truncate">{card.prompt}</span>
                      <button
                        onClick={() =>
                          setFsrsRevealed((r) => ({ ...r, [card.id]: !r[card.id] }))
                        }
                        className="px-2 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 font-mono text-[10px] shrink-0 cursor-pointer"
                      >
                        {fsrsRevealed[card.id] ? 'Hide' : 'Recall'}
                      </button>
                    </div>
                    {fsrsRevealed[card.id] && (
                      <div className="pt-1 border-t border-white/10 space-y-1">
                        <p className="text-[10px] text-emerald-300 font-mono line-clamp-2">{card.answer}</p>
                        {card.isLive && (
                          <div className="flex items-center gap-1">
                            {([1, 3, 4] as const).map((r) => (
                              <button
                                key={r}
                                onClick={() => {
                                  const next = reviewFsrsMistakeCard(card.id, r);
                                  setFsrsDeck(next);
                                  sound.playPop();
                                }}
                                className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[9px] font-mono text-white cursor-pointer"
                              >
                                {r === 1 ? 'Again' : r === 3 ? 'Good' : 'Easy'}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pod 4 Live Codeforces Fetch & Upsolving -> To-Do Injector */}
          <div className="sys-panel rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span>Pod 4 Live Codeforces Coach &amp; Upsolving To-Do Injector</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Fetches live submissions via official Codeforces API, isolates weak algorithmic tags, and injects calibrated upsolve tasks directly into your Homepage To-Do list.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={cfHandle}
                  onChange={(e) => setCfHandle(e.target.value)}
                  placeholder="Codeforces handle"
                  className="px-3 py-1.5 rounded-xl bg-black/50 border border-white/15 text-xs font-mono text-white w-40 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleSyncCodeforces}
                  disabled={cfLoading}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-50"
                >
                  {cfLoading ? 'Fetching CF API...' : 'Sync Live CF'}
                </button>
              </div>
            </div>

            {cfError && (
              <div className="text-xs font-mono text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2">
                {cfError}
              </div>
            )}

            {cfSummary && (
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-bold">
                    {cfSummary.handle} · {cfSummary.rating} ({cfSummary.rank})
                  </span>
                  <span className="text-slate-400">
                    Weak Tags: <strong className="text-cyan-300">{cfSummary.weakTags.join(', ')}</strong>
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {cfSummary.recs.map((prob) => (
                    <div
                      key={prob.id}
                      className="p-3 rounded-xl bg-black/40 border border-white/10 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="text-[10px] font-mono text-amber-300 font-bold">
                          Rating {prob.rating} · {prob.id.toUpperCase()}
                        </div>
                        <div className="text-xs font-bold text-white truncate">{prob.name}</div>
                        <div className="text-[10px] font-mono text-slate-400 truncate">
                          {prob.tags.slice(0, 3).join(' · ')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleInjectCfUpsolveTodo(prob)}
                        className="w-full py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Add to To-Do</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ALL 20 PODS / 100 AGENTS + BOUNDED FAN-OUT SIMULATOR         */}
      {/* =================================================================== */}
      {activeTab === 'pods' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 5 Cols: Filterable 20-Pod Directory */}
          <div className="lg:col-span-5 sys-panel rounded-3xl p-4 space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={podSearch}
                onChange={(e) => setPodSearch(e.target.value)}
                placeholder="Search any of the 20 pods or 80 helpers..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 1, 2, 3, 4, 5] as const).map((t) => (
                <button
                  key={String(t)}
                  onClick={() => setTierFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border cursor-pointer ${
                    tierFilter === t
                      ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                      : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {t === 'all' ? 'All 20 Pods' : `Tier ${t}`}
                </button>
              ))}
              {(['all', 'Tier A', 'Tier B', 'Tier C'] as const).map((ct) => (
                <button
                  key={ct}
                  onClick={() => setComputeFilter(ct)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold border cursor-pointer ${
                    computeFilter === ct
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {ct === 'all' ? 'Any Compute' : ct}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[620px] overflow-y-auto custom-scrollbar pr-1">
              {filteredPods.map((pod) => {
                const isSel = pod.podNumber === selectedPod.podNumber;
                return (
                  <button
                    key={pod.podNumber}
                    onClick={() => {
                      sound.playPop();
                      setSelectedPodNum(pod.podNumber);
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                      isSel
                        ? 'bg-cyan-500/15 border-cyan-400/50 shadow-md'
                        : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-cyan-300 font-bold">
                        POD {pod.podNumber} · Tier {pod.tier}
                      </span>
                      <span className="text-amber-300">{pod.cadence}</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-0.5">{pod.title}</div>
                    <div className="flex items-center gap-1.5 mt-1.5 text-[10px] font-mono text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-white/[0.06]">
                        Lead: {pod.leadComputeTier}
                      </span>
                      <span>·</span>
                      <span>
                        Helpers: {pod.helpers.map((h) => h.computeTier.replace('Tier ', '')).join('/')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Pod Deep Inspection + Fan-Out/Fan-In Runner */}
          <div className="lg:col-span-7 space-y-4">
            <div className="sys-panel rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <div className="text-[11px] font-mono text-cyan-300 font-bold">
                    {selectedPod.tierName} · {selectedPod.voiceCode} ({selectedPod.voiceTone})
                  </div>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    Pod {selectedPod.podNumber}: {selectedPod.title}
                  </h2>
                  <div className="text-[11px] text-slate-400 mt-1">
                    ada_hub Binding: <span className="text-emerald-300">{selectedPod.adaHubBinding}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300 bg-white/[0.04] px-2.5 py-1.5 rounded-xl border border-white/10 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={simulatePartialFailure}
                      onChange={(e) => setSimulatePartialFailure(e.target.checked)}
                    />
                    Simulate 3/4 Partial Fail
                  </label>
                  <button
                    onClick={() => handleRunPodFanOut(selectedPod)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run Fan-Out</span>
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-black/40 border border-white/10 space-y-1.5">
                <div className="text-[11px] font-mono text-amber-300 font-bold">
                  Lead Agent Compute ({selectedPod.leadComputeTier}): {selectedPod.leadComputeReason}
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  {selectedPod.newFeatures.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* 4 Silent Helper Sub-Agents */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedPod.helpers.map((h) => (
                  <div
                    key={h.id}
                    className="p-3.5 rounded-2xl bg-[#090e1c] border border-white/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-cyan-300 font-bold uppercase">Helper {h.id} (Silent JSON)</span>
                      <span
                        className={`px-2 py-0.5 rounded font-bold ${
                          h.computeTier === 'Tier A'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : h.computeTier === 'Tier B'
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-fuchsia-500/15 text-fuchsia-300'
                        }`}
                      >
                        {h.computeTier} · {h.timeoutMs}ms TTL
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-white">{h.name}</h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{h.ability}</p>
                    <div className="text-[10px] font-mono text-amber-300/90 pt-1 border-t border-white/5">
                      ⚡ {h.optimization} ({h.computeDetail})
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Fan-Out Trace */}
              {fanoutLog && fanoutLog.podNumber === selectedPod.podNumber && (
                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between text-emerald-300 font-bold">
                    <span>
                      Fan-Out/Fan-In Trace (4 Concurrent Sub-Agents -&gt; Lead Synthesis {fanoutLog.synthesisMs}ms)
                    </span>
                    <span>
                      {fanoutLog.results.filter((r) => r.ok).length}/4 Succeeded
                    </span>
                  </div>
                  {fanoutLog.results.map((r) => (
                    <div
                      key={r.id}
                      className={`p-2 rounded-xl border ${
                        r.ok
                          ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-200'
                          : 'bg-rose-950/25 border-rose-500/30 text-rose-300'
                      }`}
                    >
                      [{r.id} | {r.tier} | {r.ms}ms] {r.summary}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: LOW-LATENCY MEET VOICE PIPELINE & ANTI-FATIGUE SCHEDULE      */}
      {/* =================================================================== */}
      {activeTab === 'voice' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Live Meet Briefing & VAD Barge-In Simulator */}
            <div className="lg:col-span-7 sys-panel rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <h2 className="font-bangers text-2xl text-white">
                    GOOGLE MEET VOICE ORCHESTRATOR (<span className="text-cyan-300">&lt;300ms Handoff</span>)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Live Web Speech synthesis testing Pod pitch/rate profiles + Silero VAD barge-in flush
                  </p>
                </div>
                <button
                  onClick={handleStopVoice}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>VAD Barge-In / Flush</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['morning', 'evening', 'sunday'] as const).map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setMeetSlot(slot)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer capitalize ${
                      meetSlot === slot
                        ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                        : 'bg-white/[0.04] text-slate-300 border-white/10'
                    }`}
                  >
                    {slot === 'morning'
                      ? '08:00 AM Launch (8m Cap)'
                      : slot === 'evening'
                      ? '08:30 PM Engineering (6m Cap)'
                      : 'Sunday 07:00 PM Strategy (10m)'}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {getAgendaPodsForSlot(meetSlot).map((pod) => (
                  <div
                    key={pod.podNumber}
                    className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                      speakingPodNum === pod.podNumber
                        ? 'bg-cyan-500/15 border-cyan-400'
                        : 'bg-black/35 border-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-amber-300 font-bold">
                        {pod.voiceCode} · Pod {pod.podNumber} · {pod.ttsProviderVoice}
                      </div>
                      <div className="text-xs font-bold text-white truncate">{pod.title}</div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">
                        Tone: {pod.voiceTone} · Pitch {pod.pitch} · Rate {pod.rate}x
                      </div>
                    </div>
                    <button
                      onClick={() => speakPodSegment(pod)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Speak Turn
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-2xl bg-[#050811] border border-white/10 font-mono text-[11px] space-y-1 max-h-36 overflow-y-auto">
                {voiceLog.map((l, i) => (
                  <div key={i} className="text-cyan-200">
                    {l}
                  </div>
                ))}
              </div>
            </div>

            {/* Anti-Fatigue Daily/Weekly Schedule */}
            <div className="lg:col-span-5 sys-panel rounded-3xl p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2 border-b border-white/10 pb-2.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Anti-Fatigue Cadence Timetable</span>
              </h3>
              <div className="space-y-2.5">
                {DAILY_TIMETABLE.map((row, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-[#090e1c] border border-white/10 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-amber-300 font-bold">{row.window}</span>
                      <span className="text-cyan-300">{row.mode}</span>
                    </div>
                    <div className="text-xs font-bold text-white">{row.activePods}</div>
                    <p className="text-[11px] text-slate-400">{row.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Complete 20-Lead Voice Configuration Table */}
          <div className="sys-panel rounded-3xl p-5 space-y-3 overflow-x-auto">
            <h3 className="text-sm font-extrabold text-white">
              Complete 20-Lead TTS Voice Mapping (Note: All 80 Helper Sub-Agents Remain Silent JSON Workers)
            </h3>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-mono text-slate-400 uppercase">
                  <th className="py-2 pr-3">Pod</th>
                  <th className="py-2 pr-3">Voice ID</th>
                  <th className="py-2 pr-3">Recommended TTS Voice</th>
                  <th className="py-2 pr-3">Cadence</th>
                  <th className="py-2 pr-3">Pitch / Speed</th>
                  <th className="py-2">SSML / Delivery Profile</th>
                </tr>
              </thead>
              <tbody>
                {DOMAIN_PODS.slice()
                  .sort((a, b) => a.podNumber - b.podNumber)
                  .map((p) => (
                    <tr key={p.podNumber} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="py-2 pr-3 font-mono font-bold text-cyan-300 whitespace-nowrap">
                        P{p.podNumber}: {p.title.split(' ')[0]}
                      </td>
                      <td className="py-2 pr-3 font-mono text-amber-300">{p.voiceCode}</td>
                      <td className="py-2 pr-3 text-white">{p.ttsProviderVoice}</td>
                      <td className="py-2 pr-3 font-mono text-slate-300">{p.cadence}</td>
                      <td className="py-2 pr-3 font-mono text-emerald-300">
                        {p.pitch} / {p.rate}x
                      </td>
                      <td className="py-2 text-slate-400">{p.ssmlNotes}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: EVENT BUS, CONFLICT RESOLUTION & HITL QUEUE                  */}
      {/* =================================================================== */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Event Bus Simulator */}
          <div className="lg:col-span-6 sys-panel rounded-3xl p-5 space-y-4">
            <h2 className="font-bangers text-2xl text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <span>GLOBAL REDIS STREAMS EVENT BUS</span>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {GLOBAL_EVENTS.map((ev) => (
                <button
                  key={ev.eventType}
                  onClick={() => handleEmitEvent(ev)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold border cursor-pointer transition ${
                    activeEvent.eventType === ev.eventType
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  {ev.eventType}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#090e1c] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold">
                  Producer: Pod {activeEvent.producerPod} -&gt; Subscribers: Pods {activeEvent.subscribers.join(', ')}
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold ${
                    activeEvent.severity === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {activeEvent.severity}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{activeEvent.actionSummary}</p>
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-200">
                ⚖️ Conflict Governance: {activeEvent.conflictPrecedence}
              </div>
              <pre className="p-3 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                {JSON.stringify(
                  {
                    event_type: activeEvent.eventType,
                    idempotency_key: emittedHash,
                    producer: `pod_${activeEvent.producerPod}`,
                    subscribers: activeEvent.subscribers.map((s) => `pod_${s}`),
                    payload: activeEvent.payloadExample,
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          </div>

          {/* Persistent HITL Approval Queue */}
          <div className="lg:col-span-6 sys-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h2 className="font-bangers text-2xl text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                <span>HUMAN-IN-THE-LOOP (HITL) WRITE GATE</span>
              </h2>
              <span className="text-xs font-mono text-amber-300">
                External writes require explicit approval
              </span>
            </div>

            <div className="space-y-3">
              {hitlQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#090e1c] border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-cyan-300 font-bold">{item.podLabel}</span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-slate-200">
                      {item.targetService}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-white">{item.title}</div>
                  <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 text-[11px] text-slate-300 font-mono">
                    {item.preview}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        item.status === 'Approved'
                          ? 'text-emerald-400'
                          : item.status === 'Rejected'
                          ? 'text-rose-400'
                          : 'text-amber-300'
                      }`}
                    >
                      Status: {item.status}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleHitlDecision(item.id, 'Rejected')}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                      <button
                        onClick={() => handleHitlDecision(item.id, 'Approved')}
                        className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve (+25 XP)
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: COST MODEL, INTEGRATIONS, NOTION SCHEMAS & ROLLOUT ROADMAP   */}
      {/* =================================================================== */}
      {activeTab === 'blueprints' && (
        <div className="space-y-6">
          {/* Monthly Cost Optimization Matrix */}
          <div className="sys-panel rounded-3xl p-5 space-y-4 overflow-x-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bangers text-2xl text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <span>MONTHLY COST MODEL (${totalOptUsd.toFixed(2)}/MO vs ${totalNaiveUsd.toFixed(2)}/MO NAIVE)</span>
              </h2>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                {Math.round(((totalNaiveUsd - totalOptUsd) / totalNaiveUsd) * 100)}% Cost Reduction
              </span>
            </div>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-mono text-slate-400 uppercase">
                  <th className="py-2 pr-4">Cost Bucket</th>
                  <th className="py-2 pr-4">Naive</th>
                  <th className="py-2 pr-4">Optimized</th>
                  <th className="py-2">Optimization Mechanism</th>
                </tr>
              </thead>
              <tbody>
                {COST_BREAKDOWN.map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-2.5 pr-4 font-bold text-white">{row.category}</td>
                    <td className="py-2.5 pr-4 font-mono text-rose-300">${row.naiveMonthlyUsd.toFixed(2)}</td>
                    <td className="py-2.5 pr-4 font-mono text-emerald-400 font-bold">${row.optimizedMonthlyUsd.toFixed(2)}</td>
                    <td className="py-2.5 text-slate-300">{row.optimizationTechnique}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Notion Schemas */}
          <div className="sys-panel rounded-3xl p-5 space-y-4">
            <h2 className="font-bangers text-2xl text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-400" />
              <span>RELATIONAL NOTION DATABASE SCHEMAS (WITH SHA-256 DEDUPE)</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {NOTION_SCHEMAS.map((db) => (
                <div key={db.dbName} className="p-4 rounded-2xl bg-[#090e1c] border border-white/10 space-y-2">
                  <div className="text-xs font-mono font-bold text-cyan-300">{db.dbName}</div>
                  <div className="text-[10px] font-mono text-amber-300">
                    PK: {db.primaryKey} · {db.dedupeHashRule}
                  </div>
                  <div className="space-y-1 pt-1">
                    {db.properties.map((prop) => (
                      <div key={prop.name} className="text-[11px] flex justify-between gap-2 text-slate-300">
                        <span className="font-mono text-white">{prop.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">{prop.type}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] font-mono text-emerald-300 pt-1 border-t border-white/5">
                    Relations: {db.relations.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integration & Compliance Matrix */}
          <div className="sys-panel rounded-3xl p-5 space-y-3 overflow-x-auto">
            <h2 className="font-bangers text-2xl text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <span>INTEGRATION, AUTH &amp; COMPLIANCE MATRIX</span>
            </h2>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-mono text-slate-400 uppercase">
                  <th className="py-2 pr-3">Service</th>
                  <th className="py-2 pr-3">Pods</th>
                  <th className="py-2 pr-3">Auth &amp; Scope</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Compliance &amp; Fallback</th>
                </tr>
              </thead>
              <tbody>
                {INTEGRATION_MATRIX.map((r, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-2 pr-3 font-bold text-white">{r.service}</td>
                    <td className="py-2 pr-3 font-mono text-cyan-300">{r.usedByPods}</td>
                    <td className="py-2 pr-3 text-slate-300">{r.authMethod}</td>
                    <td className="py-2 pr-3 font-mono">
                      <span
                        className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                          r.complianceStatus === 'ToS-Safe'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {r.complianceStatus}
                      </span>
                    </td>
                    <td className="py-2 text-slate-400">{r.complianceNotes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phased Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PHASED_ROADMAP.map((ph, idx) => (
              <div key={idx} className="sys-panel rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold">{ph.agentCount} Agents</span>
                  <span className="text-amber-300">{ph.podsIncluded}</span>
                </div>
                <h4 className="text-sm font-black text-white">{ph.phase}</h4>
                <div className="text-[11px] font-mono text-emerald-300 font-bold">Deliverables:</div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  {ph.deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <div className="text-[11px] font-mono text-amber-300 font-bold pt-1">Exit Criteria:</div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-400">
                  {ph.exitCriteria.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};
