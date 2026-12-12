import type { ComputeTier, HelperSpec, PodSpec, VoiceSpec } from './types';

function H(id: string, name: string, tier: ComputeTier, ability: string, justification: string): HelperSpec {
  return { id, name, tier, ability, justification };
}

function V(voice: string, tone: string, speed: number, pitchSt: number): VoiceSpec {
  const rate = `${Math.round(speed * 100)}%`;
  const pitch = `${pitchSt >= 0 ? '+' : ''}${pitchSt}st`;
  return {
    provider: 'elevenlabs',
    voice,
    tone,
    speed,
    pitchSt,
    ssml: `<prosody rate="${rate}" pitch="${pitch}">`,
  };
}

export const PODS: PodSpec[] = [
  {
    id: 1, name: 'Email Intelligence', tierGroup: 2, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice A · calm, professional', voice: V('Rachel', 'calm professional', 0.96, -1),
    leadTier: 'B', critical: false, timeoutMs: 8000,
    leadJustification: 'Lead stitches classified threads into a short spoken brief. Frontier reasoning is not required once helpers return schemas.',
    features: ['48h unanswered nudge', 'HITL draft replies', 'ICS extraction'],
    adaSurfaces: ['home', 'quest'],
    helpers: [
      H('1a', 'Gmail Fetcher & Deduplicator', 'A', 'Gmail History API plus Pub/Sub, SHA-256 message-id dedup.', 'Metadata-first fetch. Promo and noreply senders never download a body.'),
      H('1b', 'Classifier & Priority Scorer', 'A', 'Rules then a small model only on leftovers. Labels Academic, Job, Hackathon, Finance, Security, Personal, Promotions. Score 0–100.', 'Sender and header rules clear about 70% at zero model cost.'),
      H('1c', 'Thread Summarizer & Deadline Extractor', 'B', 'ISO-8601 deadlines and a 2-bullet summary when urgency exceeds 60.', 'Only the new delta of a thread is sent. Prior summary stays cached.'),
      H('1d', 'Event Router & Notion Logger', 'A', 'Upserts high-priority mail and emits INTERVIEW_DETECTED, BILL_ALERT, EXAM_NOTICE, PHISHING_SUSPECT.', 'Notion writes batch every 15 minutes.'),
    ],
  },
  {
    id: 2, name: 'Task, Schedule & Progress', tierGroup: 2, cadence: 'daily', eventDriven: false,
    voiceLabel: 'Voice B · energetic, motivating', voice: V('Drew', 'energetic motivating', 1.05, 1),
    leadTier: 'A', critical: false, timeoutMs: 4000,
    leadJustification: 'The spoken brief is a 120-word template over SQL counters. No synthesis step.',
    features: ['Energy-aware timeblocks', 'Pomodoro telemetry', 'Rollover-streak penalties'],
    adaSurfaces: ['home', 'quest'],
    helpers: [
      H('2a', 'Task Sync & Backlog Groomer', 'A', 'Delta sync with the studio todo list and Eisenhower tags.', 'Webhook and sync tokens replace full-list polls. In-app source is ada_user_custom_todos.'),
      H('2b', 'Time-Block & Reminder Dispatcher', 'A', 'Places hard DSA and CP into peak hours and admin into low-energy gaps.', 'A local timer fires notifications. No cloud round-trip.'),
      H('2c', 'Completion & Focus-Drift Tracker', 'A', 'Planned-versus-actual, rollover rate, context switches.', 'Postgres or SQLite counters.'),
      H('2d', 'Daily Progress Reporter', 'A', 'EOD score, streak, and tomorrow’s top 3 for Meet and Notion.', 'Hard cap at 120 words before TTS.'),
    ],
  },
  {
    id: 3, name: 'GitHub & Tech Discovery', tierGroup: 3, cadence: '3x-week', eventDriven: false,
    voiceLabel: 'Voice C · curious, technical', voice: V('Clyde', 'curious technical', 1, -2),
    leadTier: 'C', critical: false, timeoutMs: 12000,
    leadJustification: 'The lead compares a repo’s design with the Algorithm Adventures stack. That trade-off is a frontier call, and only for the top 3 repos.',
    features: ['AST and tree mapping', 'Dependency quickstart check', 'Compare vs current stack'],
    adaSurfaces: ['hightech', 'ide'],
    helpers: [
      H('3a', 'Repo Crawler & Trend Scout', 'A', 'GitHub GraphQL for LLM-systems, distributed-systems, Rust, compilers.', 'Cursor pagination plus a seen-repo table skips known repositories.'),
      H('3b', 'Quality & Relevance Ranker', 'A', 'Star velocity, recency, issue health, license, interest match. Top 50 to top 3.', 'Score is arithmetic. The model never sees the long list.'),
      H('3c', 'Architecture Analyzer', 'C', 'Reads README, manifests, and the tree for the top 3 and names the design pattern.', 'Under 15KB of high-signal files. Gated so the other 47 candidates stay on tier A.'),
      H('3d', 'Deep-Dive Doc Writer', 'B', 'Fills a Google Doc template and logs tags to Notion.', 'Docs API batchUpdate into slots, not a free-form generation.'),
    ],
  },
  {
    id: 4, name: 'Competitive Programming Coach', tierGroup: 3, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice D · strict, direct coach', voice: V('Paul', 'strict coach', 1.02, -3),
    leadTier: 'B', critical: false, timeoutMs: 5000,
    leadJustification: 'Stats and the problem list are deterministic. A small model only phrases the post-contest note.',
    features: ['Elo trajectory', 'Tag blindspot matrix', 'Virtual upsolving plan'],
    adaSurfaces: ['codeforces', 'problems', 'blitz'],
    helpers: [
      H('4a', 'Codeforces Stats Fetcher', 'A', 'Official user.info, user.status, user.rating with the published rate limit.', 'Incremental from-offset after the last checkpoint.'),
      H('4b', 'Weak-Tag Diagnostician', 'A', 'Solve rate, wrong-attempt ratio, and plateau per tag.', 'SQL aggregation. Zero model cost.'),
      H('4c', 'Upsolving & Problem Recommender', 'A', '3–5 unsolved problems in [rating+100, rating+250] on weak tags.', 'Local problemset index, under 10ms.'),
      H('4d', 'CP Progress Tracker', 'A', 'Notion CP tracker, weekly doc, Meet feedback, ASCII rating chart.', 'Charts are generated in code.'),
    ],
  },
  {
    id: 5, name: 'Opportunities & Applications', tierGroup: 4, cadence: 'daily', eventDriven: false,
    voiceLabel: 'Voice E · upbeat, strategic', voice: V('Sarah', 'upbeat strategic', 1.04, 0),
    leadTier: 'C', critical: false, timeoutMs: 10000,
    leadJustification: 'Fit strategy for a top-decile role is a reasoning step. Everything below the embedding cutoff never reaches it.',
    features: ['Resume-to-JD gap', 'Ghost-job detection', 'Warm-referral path via Pod 12'],
    adaSurfaces: ['interview', 'profile'],
    helpers: [
      H('5a', 'Multi-Source Opportunity Scout', 'A', 'RSS and official APIs for internships, hackathons, fellowships.', 'Canonical URL plus fuzzy company-role hash drops cross-board duplicates.'),
      H('5b', 'Reliability & Legitimacy Verifier', 'A', 'Domain reputation, stipend clarity, ghost-job rules.', 'Lookup table and rules. No model.'),
      H('5c', 'Profile-Match & Chance Scorer', 'B', 'Skill, eligibility, and graduation-year fit against the master resume.', 'Embedding pre-filter discards matches under 55% before a small rubric.'),
      H('5d', 'Strategy & Pipeline Updater', 'A', 'Writes a Notion strategy and notifies Pods 12 and 13 above 80% fit.', 'Event only for the top decile.'),
    ],
  },
  {
    id: 6, name: 'Supervisor, Ideation & Analytics', tierGroup: 1, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice F · authoritative, managerial', voice: V('Daniel', 'authoritative managerial', 0.94, -2),
    leadTier: 'C', critical: true, timeoutMs: 6000,
    leadJustification: 'The lead reasons only when a multi-pod cascade is new. Routine health stays on the watchdog.',
    features: ['Self-healing DAG', 'SLA breach prediction', 'Preference loop on bookmarked ideas'],
    adaSurfaces: ['home', 'os'],
    helpers: [
      H('6a', 'Heartbeat & Health Monitor', 'A', 'gRPC and HTTP probes plus a dead-man switch across 20 pods.', 'State-machine watchdog. Under 5ms. Zero model cost.'),
      H('6b', 'Telemetry & SLA Aggregator', 'A', 'OpenTelemetry p95, error rate, and token cost per pod.', 'Materialized SQL views. Logs are not parsed by a model.'),
      H('6c', 'Daily Project-Idea Generator', 'C', 'Joins trending repos, weak tags, and hackathon themes into a scoped brief and folder tree.', 'Frontier call is cached against the skill profile and dropped when cosine similarity to 90 days of ideas exceeds 0.88. Budget downgrade replaces it with a template.'),
      H('6d', 'Auto-Recovery & Escalation', 'A', 'Exponential backoff, model downgrade, pod circuit breakers.', 'Decision tree first. A reasoning model runs only for a novel multi-pod cascade.'),
    ],
  },
  {
    id: 7, name: 'Google Meet Host & Session Orchestrator', tierGroup: 1, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice G · neutral, polite, crisp', voice: V('George', 'neutral crisp', 1, -1),
    leadTier: 'B', critical: true, timeoutMs: 3000,
    leadJustification: 'Turn-taking, timeboxes, and barge-in are deterministic. A small model rewrites a script only when compression still overflows the slot.',
    features: ['Agenda compression past 8 minutes', 'Barge-in: Skip to Pod N', 'Speech-rate adaptation'],
    adaSurfaces: ['os', 'chat'],
    helpers: [
      H('7a', 'Calendar & Invite Scheduler', 'A', 'Creates the daily Meet and ad-hoc events with conflict detection.', 'Idempotent event-hash keys stop duplicate invites.'),
      H('7b', 'Meet Bot & Audio Router', 'A', 'Bot lifecycle, WebRTC routing, per-lead voice switch, VAD barge-in.', 'Opening segments are Opus buffers synthesized 5 minutes before the call.'),
      H('7c', 'Speaking-Order & Timebox Enforcer', 'A', 'Orders speakers by priority and cuts scripts to the timebox.', 'Word estimator at 150 wpm runs before any TTS call.'),
      H('7d', 'Transcript & Action-Item Archiver', 'B', 'Speaker-diarized transcript and Notion decisions.', 'Chunks stream during the call. A small model extracts action items once per chunk.'),
    ],
  },
  {
    id: 8, name: 'Academic Assistant', tierGroup: 2, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice H · supportive mentor', voice: V('Emily', 'supportive mentor', 0.98, 1),
    leadTier: 'B', critical: true, timeoutMs: 4000,
    leadJustification: 'Attendance math and ranking are pure code. The lead only phrases the warning.',
    features: ['75% safe-skip budget', 'Syllabus-to-exam gap', 'Exam-crunch mode'],
    adaSurfaces: ['syllabus', 'lecture-studio'],
    helpers: [
      H('8a', 'Academic Data Collector', 'A', 'Official API, ICS, or user CSV. Scraping is flagged and not the default.', 'ETag or content hash skips unchanged records.'),
      H('8b', 'Attendance & 75% Guard', 'A', 'Per-subject percentage, projected percentage, safe skips, mandatory classes.', 'Python arithmetic. Alert at a 78% buffer.'),
      H('8c', 'Assignment & Exam Ranker', 'A', 'Ranks work by weight, effort, and deadline, then injects tasks into Pod 2.', 'Weighted score. No model.'),
      H('8d', 'Academic Logger & Alert Dispatcher', 'A', 'Differential Notion updates. Emits EXAM_CRUNCH_MODE to Pods 2, 4, and 11.', 'Only modified rows are written.'),
    ],
  },
  {
    id: 9, name: 'Knowledge & Spaced Repetition', tierGroup: 2, cadence: 'daily', eventDriven: false,
    voiceLabel: 'Voice I · inquisitive tutor', voice: V('Antoni', 'inquisitive patient', 0.95, 0),
    leadTier: 'B', critical: false, timeoutMs: 3000,
    leadJustification: 'FSRS scheduling is math. The lead speaks five pre-synthesized prompts.',
    features: ['FSRS-5 scheduling', 'Prerequisite links', '5-minute spoken recall'],
    adaSurfaces: ['flashcards', 'theory'],
    helpers: [
      H('9a', 'Cross-Pod Concept Extractor', 'B', 'Pulls concepts from Pods 3, 4, 8, 15, and 18.', 'Cosine above 0.88 skips a card the student already has.'),
      H('9b', 'Atomic Flashcard Generator', 'B', 'Cloze and Q&A cards with code snippets, synced toward AnkiConnect and Notion.', 'One batched structured call per day, not one call per card.'),
      H('9c', 'FSRS-5 Memory Scheduler', 'A', 'Stability, difficulty, and the day’s 5-card queue.', 'Closed-form scheduler. Under 1ms.'),
      H('9d', 'Verbal Quizzer & Mastery Tracker', 'B', 'Scores spoken answers and writes FSRS logs.', 'The five question clips are synthesized before the session.'),
    ],
  },
  {
    id: 10, name: 'Personal Finance & Expenses', tierGroup: 5, cadence: 'weekly', eventDriven: true,
    voiceLabel: 'Voice J · pragmatic, steady', voice: V('Thomas', 'pragmatic steady', 0.97, -1),
    leadTier: 'B', critical: false, timeoutMs: 5000,
    leadJustification: 'Ledger math is SQL. The lead reads a weekly template.',
    features: ['Runway and burn forecast', 'Unused subscription detector', 'Prize and reimbursement aging'],
    adaSurfaces: ['profile'],
    helpers: [
      H('10a', 'Receipt & UPI Parser', 'A', 'Amount, currency, merchant, reference, and date from mail Pod 1 forwards.', 'Bank and UPI regex covers the common templates. No bank scraping.'),
      H('10b', 'Categorizer & Budget Auditor', 'A', 'Food, Cloud/API, Subscriptions, Travel, Academics against monthly budgets.', 'Merchant-to-category cache.'),
      H('10c', 'Subscription & Anomaly Detector', 'A', 'Recurring charges, price hikes, and spend above 2x the category average.', 'SQL z-score on a rolling window.'),
      H('10d', 'Reimbursement & Ledger Writer', 'A', 'Idempotent Notion ledger rows and aging reimbursements.', 'Transaction-id key blocks duplicate inserts.'),
    ],
  },
  {
    id: 11, name: 'Focus, Health & Burnout Guard', tierGroup: 5, cadence: 'daily', eventDriven: true,
    voiceLabel: 'Voice K · warm, grounded', voice: V('Elli', 'warm grounded', 0.93, 1),
    leadTier: 'B', critical: true, timeoutMs: 2000,
    leadJustification: 'The index is a formula. The lead delivers one recovery instruction.',
    features: ['Cognitive-load index 0–100', '20-20-20 nudges', 'Schedule rebalance'],
    adaSurfaces: ['home', 'quest'],
    helpers: [
      H('11a', 'Activity-Signal Collector', 'A', 'Late Codeforces and GitHub timestamps, task density, optional Health Connect.', 'Event timestamps only. No screen recording.'),
      H('11b', 'Burnout Pattern Detector', 'A', '7-day load index from late nights and falling completion.', 'Rolling-window heuristic.'),
      H('11c', 'Schedule-Rebalance Negotiator', 'A', 'Emits BURNOUT_RISK to Pods 2 and 7. Yields to exam crunch and demo-freeze.', 'Policy table, not a debate between models.'),
      H('11d', 'Break & Wind-Down Nudger', 'A', 'Hydration, posture, and a wind-down 45 minutes before bedtime.', 'Local OS scheduler. Zero cloud calls.'),
    ],
  },
  {
    id: 12, name: 'Networking & Personal Brand', tierGroup: 4, cadence: 'weekly', eventDriven: false,
    voiceLabel: 'Voice L · charismatic, conversational', voice: V('Charlie', 'charismatic conversational', 1.03, 0),
    leadTier: 'C', critical: false, timeoutMs: 8000,
    leadJustification: 'Drafting in the student’s voice is a cached frontier or small-model call, and it cannot publish.',
    features: ['Warm-intro pathfinder', 'Technical hook optimizer', 'Relationship decay alerts'],
    adaSurfaces: ['profile', 'chat'],
    helpers: [
      H('12a', 'CRM & Follow-Up Tracker', 'A', 'Mentor, recruiter, alumni, teammate records. Reminders at 7, 30, and 90 days.', 'Date diffs in SQL.'),
      H('12b', 'Weekly Win Harvester', 'A', 'Merged PRs, repos, rating jumps, hackathon builds from internal events.', 'Reads the event log. Does not re-crawl GitHub.'),
      H('12c', 'Build-in-Public Post Drafter', 'B', 'LinkedIn and X drafts with hook variants. HITL required.', 'Prompt-cached samples of the student’s voice. Publish stays gated.'),
      H('12d', 'Outreach & Referral Drafter', 'B', 'Cold and referral drafts for Pod 5 targets. HITL required.', 'Runs only after the student flags a role.'),
    ],
  },
  {
    id: 13, name: 'Resume, Portfolio & Interview Prep', tierGroup: 4, cadence: 'weekly', eventDriven: true,
    voiceLabel: 'Voice M · composed interviewer', voice: V('Callum', 'composed evaluative', 0.97, -2),
    leadTier: 'C', critical: false, timeoutMs: 10000,
    leadJustification: 'Live mock scoring needs a rubric model. Resume tailoring below that is a small model over a JSON diff.',
    features: ['ATS keyword coverage', 'STAR story bank', 'Adaptive mock follow-ups'],
    adaSurfaces: ['interview', 'profile'],
    helpers: [
      H('13a', 'Master Resume Maintainer', 'A', 'Versioned JSON Resume and quantified bullets from new wins.', 'Git diff of JSON Resume. No full-document rewrite.'),
      H('13b', 'JD Tailoring & Bullet Optimizer', 'B', 'Reorders real bullets to a target JD. Does not invent experience.', 'Local tectonic or pdflatex compile.'),
      H('13c', 'Company Interview Dossier', 'B', 'Stack, DSA patterns, system-design topics, STAR stories.', 'One cached company profile is reused across roles.'),
      H('13d', 'Mock Interview Evaluator', 'C', 'Timed DSA, systems, and behavioral mocks in the session. Scores reasoning and communication.', 'JSON rubric so scores stay comparable across weeks. This is a frontier helper, used only in a live mock.'),
    ],
  },
  {
    id: 14, name: 'Code Quality, DevOps & Repo Guardian', tierGroup: 3, cadence: '3x-week', eventDriven: true,
    voiceLabel: 'Voice N · precise senior engineer', voice: V('Patrick', 'precise senior', 0.98, -2),
    leadTier: 'C', critical: false, timeoutMs: 8000,
    leadJustification: 'The lead speaks only when CI failed or complexity spiked. Quiet days are a template.',
    features: ['PR diff pre-review', 'DORA-style streak and recovery', 'Stale-branch hygiene'],
    adaSurfaces: ['ide', 'hightech'],
    helpers: [
      H('14a', 'Repo & CI Watcher', 'A', 'GitHub Actions and check-run webhooks for personal repos, including algorithm-adventures-dsa.', 'Webhooks replace polling.'),
      H('14b', 'Dependency & Vulnerability Scanner', 'A', 'Dependabot and lockfile CVEs.', 'CVSS at or above 7.0 passes. Lower scores are stored and not spoken.'),
      H('14c', 'PR & Test-Coverage Auditor', 'A', 'Stale PRs over 48h, coverage drops, missing setup docs.', 'Diff hunks only.'),
      H('14d', 'Refactor Suggester', 'C', 'Concrete code or CI fixes when a build fails or complexity breaks the threshold.', 'The coding model is invoked only on that gate. Other runs return an empty schema.'),
    ],
  },
  {
    id: 15, name: 'Research, AI & Tech News Radar', tierGroup: 3, cadence: '3x-week', eventDriven: false,
    voiceLabel: 'Voice O · analytical journalist', voice: V('Harry', 'analytical journalist', 1, -1),
    leadTier: 'C', critical: false, timeoutMs: 12000,
    leadJustification: 'The lead writes the digest from 3–5 already-filtered items. It never reads the raw firehose.',
    features: ['Code-availability boost', 'Cross-source hype dedup', 'Relevance to active projects'],
    adaSurfaces: ['theory', 'lecture-studio'],
    helpers: [
      H('15a', 'Feed Ingestor', 'A', 'arXiv cs.AI, cs.LG, cs.SE, cs.DC, Hacker News, curated blogs.', 'ETag and canonical URL dedup.'),
      H('15b', 'Signal-vs-Hype Filter', 'B', 'Clusters stories and drops low-substance announcements.', 'Local embeddings compress 200 items to about 15 topics.'),
      H('15c', 'Paper & Breakthrough Summarizer', 'B', 'Problem, method, benchmark delta, repo URL for the top 3–5.', 'Abstract, introduction, and conclusion only.'),
      H('15d', 'Weekly Digest Compiler', 'B', 'One Google Doc digest. Concepts go to Pods 6 and 9.', 'Single batched pass per cycle.'),
    ],
  },
  {
    id: 16, name: 'Hackathon & Sprint Coordinator', tierGroup: 3, cadence: 'event', eventDriven: true,
    voiceLabel: 'Voice P · fast tactical scrum', voice: V('Liam', 'fast tactical', 1.08, 0),
    leadTier: 'B', critical: false, timeoutMs: 4000,
    leadJustification: 'Checkpoints and timers are code. One rubric pass covers the pitch.',
    features: ['Demo-freeze 4 hours out', 'Devpost and Unstop pitch script', 'Blocker escalation'],
    adaSurfaces: ['duel', 'boss'],
    helpers: [
      H('16a', 'Sprint Milestone Tracker', 'A', '4-hour MVP checkpoints and a critical path.', 'Dormant until HACKATHON_ACTIVE. Zero compute otherwise.'),
      H('16b', 'Submission & Deadline Guard', 'A', 'Rules, video URL, demo URL, countdown.', 'Cron state machine.'),
      H('16c', 'Pitch & Demo Reviewer', 'B', 'Scores Innovation, Technical Execution, Demo, and Impact. Times a 3-minute script.', 'One rubric call per review.'),
      H('16d', 'Task-Pause Coordinator', 'A', 'Emits SPRINT_LOCK to Pod 2 and recovery to Pod 11.', 'Pub/sub message. No model.'),
    ],
  },
  {
    id: 17, name: 'Security, Privacy & Digital Hygiene', tierGroup: 5, cadence: 'weekly', eventDriven: true,
    voiceLabel: 'Voice Q · serious, vigilant', voice: V('Fin', 'serious vigilant', 0.96, -3),
    leadTier: 'B', critical: true, timeoutMs: 5000,
    leadJustification: 'Detection is regex, entropy, and DNS checks. The lead speaks the incident in one breath.',
    features: ['Pre-push secret entropy', 'OAuth blast-radius score', 'Phishing header forensics'],
    adaSurfaces: ['hightech', 'ide'],
    helpers: [
      H('17a', 'Public Repo Secret Scanner', 'A', 'gitleaks-style regex and Shannon entropy, plus GitHub secret scanning.', 'Under 50ms per commit.'),
      H('17b', 'Breach Exposure Monitor', 'A', 'HIBP k-anonymity on email prefixes.', 'Weekly cached hash-prefix check.'),
      H('17c', 'Phishing & Email Triager', 'A', 'SPF, DKIM, DMARC, lookalike domains, suspicious links from Pod 1.', 'Headers and domains first. A model is not the first hop.'),
      H('17d', 'Credential-Rotation & OAuth Auditor', 'A', 'API keys older than 90 days and over-broad Google or GitHub scopes. Revoke is HITL.', 'Metadata audit in the security vault.'),
    ],
  },
  {
    id: 18, name: 'Reading & Deep-Learning Curator', tierGroup: 2, cadence: '3x-week', eventDriven: false,
    voiceLabel: 'Voice R · thoughtful narrator', voice: V('Dorothy', 'thoughtful narrator', 0.94, 0),
    leadTier: 'B', critical: false, timeoutMs: 15000,
    leadJustification: 'Local extractors and a small model produce the three tiers. The lead narrates the TL;DR.',
    features: ['YouTube, arXiv, blogs', '3-tier summary', 'Prune bookmarks older than 60 days'],
    adaSurfaces: ['lecture-studio', 'theory'],
    helpers: [
      H('18a', 'Backlog Collector', 'A', 'Notion, Readwise, or Pocket links to Markdown or transcripts.', 'youtube-transcript-api and trafilatura run before any model.'),
      H('18b', 'Executive Summary Extractor', 'B', 'One-line TL;DR, 5 insights, mental models, reading time.', 'Map-reduce with a small model on long inputs.'),
      H('18c', 'Deep-Reading Scheduler', 'A', 'Fits 20–30 minute items into free calendar gaps from Pod 2.', 'Bin-packing heuristic.'),
      H('18d', 'Knowledge-Vault Feeder', 'A', 'Archives finished items and emits concept tuples to Pod 9.', 'JSON tuples, not the raw document.'),
    ],
  },
  {
    id: 19, name: 'Cloud, API Quota & Dev-Env Monitor', tierGroup: 5, cadence: 'weekly', eventDriven: true,
    voiceLabel: 'Voice S · crisp systems-ops', voice: V('Dave', 'crisp systems', 1.02, -1),
    leadTier: 'A', critical: true, timeoutMs: 4000,
    leadJustification: 'Spend gates are Redis compares. The spoken alert is a fixed sentence.',
    features: ['Token-burn circuit breaker', 'Free-tier countdowns', 'Prompt-cache hit rate'],
    adaSurfaces: ['os', 'home'],
    helpers: [
      H('19a', 'Cloud Free-Tier Collector', 'A', 'Usage for GCP, AWS, Vercel, Supabase, and Render.', 'Poll every 6 hours and cache the response.'),
      H('19b', 'LLM & TTS Spend Tracker', 'A', 'Input, output, cached tokens, and TTS characters for all 100 agents.', 'Atomic Redis counters inside the gateway wrapper.'),
      H('19c', 'Threshold Anomaly Alerter', 'A', 'Warning at 75%, downgrade at 80%, hard throttle at 90%. Emits QUOTA_CRITICAL to Pod 6.', 'Sub-millisecond Redis compare.'),
      H('19d', 'Cost-Optimization Reporter', 'A', 'Low cache-hit pods and downgrade opportunities. Weekly sync to Pod 10.', 'One SQL rollup.'),
    ],
  },
  {
    id: 20, name: 'Weekly Strategist & OKR Alignment', tierGroup: 1, cadence: 'weekly', eventDriven: false,
    voiceLabel: 'Voice T · reflective, strategic', voice: V('Charlotte', 'reflective calm', 0.92, -1),
    leadTier: 'C', critical: false, timeoutMs: 8000,
    leadJustification: 'Sunday narrative uses a doc template. Frontier reasoning runs only when OKR drift exceeds 15%.',
    features: ['Monte Carlo goal forecast', 'Pareto time audit', 'Quarter roadmap rebalance'],
    adaSurfaces: ['home', 'skilltree'],
    helpers: [
      H('20a', 'Cross-Pod KPI Aggregator', 'A', 'Weekly metrics from Pods 2, 4, 5, 8, 11, and 14 as one JSON scorecard.', 'SQL and Notion rollups. Zero model calls.'),
      H('20b', 'OKR Drift & Gap Analyzer', 'A', 'Variance between quarterly milestones and logged output.', 'Math first. A reasoning model starts only above 15% drift.'),
      H('20c', 'Sunday Retrospective Writer', 'B', 'Wins, bottlenecks, and trend slots in a Google Doc.', 'Template fill targets about 40% fewer generation tokens than a blank prompt.'),
      H('20d', 'Weekly Target Recalibrator', 'A', 'Proposes targets for Pods 2, 4, and 8. Writes are HITL.', 'One atomic event for the whole batch.'),
    ],
  },
];

export function getPod(id: number): PodSpec {
  const pod = PODS.find((item) => item.id === id);
  if (!pod) throw new Error(`Unknown pod ${id}`);
  return pod;
}

export function allHelpers(): HelperSpec[] {
  return PODS.flatMap((pod) => pod.helpers);
}

export function helperTierShare(): { A: number; B: number; C: number; cheapOrDeterministic: number } {
  const helpers = allHelpers();
  const count = (tier: ComputeTier) => helpers.filter((helper) => helper.tier === tier).length;
  const A = count('A');
  const B = count('B');
  const C = count('C');
  return { A, B, C, cheapOrDeterministic: (A + B) / helpers.length };
}
