export const ARCHITECTURE_MERMAID = `flowchart TB
  Student[Student in Algorithm Adventures]
  HITL[HITL queue<br/>Notion or desktop prompt]
  Voice[In-app voice room<br/>Opus buffers and VAD]
  Bus[Global event bus]
  GW[Hybrid compute gateway]
  Mem[(Postgres + pgvector + Redis)]

  subgraph T1[Tier 1 Orchestration]
    P6[Pod 6 Supervisor]
    P7[Pod 7 Session host]
    P20[Pod 20 Sunday OKRs]
  end
  subgraph T2[Tier 2 Daily learning]
    P1[Pod 1 Email]
    P2[Pod 2 Tasks]
    P8[Pod 8 Academics]
    P9[Pod 9 FSRS]
    P18[Pod 18 Reading]
  end
  subgraph T3[Tier 3 Engineering]
    P3[Pod 3 GitHub]
    P4[Pod 4 Codeforces]
    P14[Pod 14 Repo guardian]
    P15[Pod 15 Research]
    P16[Pod 16 Hackathon]
  end
  subgraph T4[Tier 4 Career]
    P5[Pod 5 Opportunities]
    P12[Pod 12 Brand]
    P13[Pod 13 Interviews]
  end
  subgraph T5[Tier 5 Personal ops]
    P10[Pod 10 Finance]
    P11[Pod 11 Burnout]
    P17[Pod 17 Security]
    P19[Pod 19 Spend]
  end

  Student --> Voice
  Student --> HITL
  T1 & T2 & T3 & T4 & T5 --> Bus
  Bus --> GW
  GW --> Mem
  P7 --> Voice
  P1 & P5 & P12 & P13 & P17 --> HITL
  P19 --> GW
  P6 --> Bus

  subgraph Fan[Pod 4 fan-out / fan-in]
    L4[Lead D speaks]
    H4a[4a fetch]
    H4b[4b SQL tags]
    H4c[4c local index]
    H4d[4d chart]
    H4a & H4b & H4c & H4d --> L4
  end
  P4 --> Fan`;

export const POLL_PLAN = [
  { source: 'Gmail History + Pub/Sub', every: 'Push, Notion batch 15m', pod: 1, cache: 'SHA-256 message id' },
  { source: 'Studio todos', every: 'Local delta', pod: 2, cache: 'Sync token' },
  { source: 'GitHub GraphQL topics', every: 'Mon/Wed/Fri 17:00', pod: 3, cache: 'Seen-repo table' },
  { source: 'Codeforces API', every: '6h incremental', pod: 4, cache: 'from offset' },
  { source: 'Career RSS and official APIs', every: 'Daily 06:00', pod: 5, cache: 'Canonical URL hash' },
  { source: 'Pod heartbeats', every: '60s', pod: 6, cache: 'In-memory state machine' },
  { source: 'Calendar', every: 'Event hash on write', pod: 7, cache: 'Idempotent event key' },
  { source: 'Syllabus CSV / ICS', every: '12h', pod: 8, cache: 'ETag' },
  { source: 'FSRS queue', every: 'Morning session', pod: 9, cache: 'Card stability row' },
  { source: 'Forwarded receipts', every: 'With Pod 1 batch', pod: 10, cache: 'Transaction id' },
  { source: 'Late-night activity stamps', every: 'On event', pod: 11, cache: '7-day window' },
  { source: 'Internal win log', every: 'Sunday', pod: 12, cache: 'Event id' },
  { source: 'JSON Resume git diff', every: 'Weekly or interview event', pod: 13, cache: 'Git blob sha' },
  { source: 'GitHub check-run webhooks', every: 'Event', pod: 14, cache: 'Delivery id' },
  { source: 'arXiv and HN', every: 'Mon/Wed/Fri', pod: 15, cache: 'ETag + canonical URL' },
  { source: 'Hackathon timers', every: 'Dormant until flag', pod: 16, cache: 'None while inactive' },
  { source: 'HIBP and secret scan', every: 'Weekly + pre-push', pod: 17, cache: 'Hash prefix' },
  { source: 'Reading backlog', every: 'Tue/Thu/Sat', pod: 18, cache: 'Content hash' },
  { source: 'Redis spend counters', every: 'Per gateway call', pod: 19, cache: 'Counter itself' },
  { source: 'KPI rollup', every: 'Sunday 17:00', pod: 20, cache: 'Materialized view' },
];

export const INTEGRATIONS = [
  { service: 'Gmail', api: 'History API + Pub/Sub', auth: 'OAuth, gmail.metadata then readonly on demand', limit: 'Quota units per history.list', cache: 'Message-id hash', compliance: 'Official. Body fetch only above urgency 60.' },
  { service: 'Google Calendar', api: 'Events API', auth: 'OAuth calendar.events', limit: 'Per-user write quota', cache: 'Event hash key', compliance: 'Official. External guests require HITL.' },
  { service: 'Google Docs', api: 'batchUpdate', auth: 'OAuth documents', limit: 'Writes per minute', cache: 'Template slots', compliance: 'Official.' },
  { service: 'Notion', api: 'REST data sources', auth: 'Internal integration token', limit: '3 req/s average', cache: '15m upsert batch', compliance: 'Official. Server-side token only.' },
  { service: 'GitHub', api: 'GraphQL, REST, webhooks', auth: 'Fine-grained PAT or GitHub App', limit: '5,000 REST/hr core', cache: 'ETag, seen-repo, delivery id', compliance: 'Official. Scope is the student’s repos.' },
  { service: 'Codeforces', api: 'Official REST', auth: 'Public, optional key', limit: '1 request / 2 seconds', cache: 'from offset', compliance: 'Official API. No HTML scrape.' },
  { service: 'arXiv', api: 'Atom API', auth: 'None', limit: 'Be polite, 3s delay', cache: 'ETag', compliance: 'Official API.' },
  { service: 'Hacker News', api: 'Firebase API', auth: 'None', limit: 'Reasonable polling', cache: 'Item id', compliance: 'Official API.' },
  { service: 'HIBP', api: 'k-anonymity range', auth: 'API key on the server', limit: 'Plan limit', cache: 'Weekly prefix', compliance: 'Official. Only a hash prefix leaves the server.' },
  { service: 'Supabase', api: 'Postgres + pgvector', auth: 'Service role on server, anon on client for public data', limit: 'Project plan', cache: 'Materialized views', compliance: 'Already used by this app.' },
  { service: 'Upstash Redis', api: 'REST counters', auth: 'Server token', limit: 'Free tier daily commands', cache: 'The counters', compliance: 'Spend ledger only. No email bodies.' },
  { service: 'Google TTS or ElevenLabs', api: 'Synthesize', auth: 'Server key', limit: 'Characters per month', cache: 'Opus by script hash', compliance: 'Student-owned audio. Helpers never call TTS.' },
  { service: 'LiveKit or Daily', api: 'WebRTC room', auth: 'Server token mint', limit: 'Participant minutes', cache: 'n/a', compliance: 'Preferred Meet path. The student joins a room. No Meet DOM bot.' },
  { service: 'AnkiConnect', api: 'Local HTTP', auth: 'Localhost', limit: 'Local', cache: 'Note guid', compliance: 'Local only.' },
  { service: 'Newton / college portal', api: 'Official API or CSV', auth: 'User export', limit: 'n/a', cache: 'File hash', compliance: 'Scraping is out of policy. See compliance flags.' },
];

export const COMPLIANCE_FLAGS = [
  { integration: 'College portal HTML scrape', risk: 'Likely violates portal terms and breaks without notice.', alternative: 'Official API, ICS feed, or a CSV the student exports.' },
  { integration: 'Unofficial Google Meet bot', risk: 'Meet has no supported API for injecting 20 voices into someone else’s call.', alternative: 'Play the briefing in this app’s voice room, or a LiveKit/Daily room the student joins alone.' },
  { integration: 'Recall.ai against Meet', risk: 'A third-party meeting bot can violate Meet terms and record other people.', alternative: 'Do not invite the bot to classes or interviews. Pre-synthesize audio for a solo briefing.' },
  { integration: 'Bank or UPI scraping', risk: 'Credential theft surface and a terms violation.', alternative: 'Parse receipt mail the student already forwards. Pod 1 is the only ingress.' },
  { integration: 'LinkedIn or X auto-post', risk: 'Platform automation rules.', alternative: 'Pod 12 drafts only. Publish stays on the HITL queue.' },
  { integration: 'Wellfound or Devpost HTML', risk: 'Markup changes and anti-bot rules.', alternative: 'RSS, official APIs, and career-page feeds. Fuzzy hash after that.' },
  { integration: 'Auto OAuth revoke', risk: 'Locks the student out of GitHub or Google.', alternative: 'Pod 17 queues a reminder. Revocation is an approved HITL action.' },
  { integration: 'Sending application email', risk: 'Irreversible external write.', alternative: 'Draft in Notion. Pod 5 never sends.' },
];

export const NOTION_DATABASES = [
  { db: 'Inbox', pk: 'messageHash', relations: ['Tasks', 'Finance', 'Security Vault'], dedupe: 'SHA-256 of Gmail id', properties: ['Subject', 'From', 'Category', 'Urgency', 'Deadline', 'Summary'] },
  { db: 'Tasks', pk: 'taskId', relations: ['Inbox', 'Academic', 'OKRs'], dedupe: 'Source + external id', properties: ['Title', 'Quadrant', 'Energy', 'Due', 'Status', 'Pod'] },
  { db: 'Academic Tracker', pk: 'subjectCode', relations: ['Tasks'], dedupe: 'Subject code + term', properties: ['Held', 'Attended', 'Ratio', 'Safe skips', 'Next exam'] },
  { db: 'Flashcards', pk: 'conceptHash', relations: ['Reading Vault', 'CP Tracker'], dedupe: 'Concept trigram > 0.88', properties: ['Concept', 'Cloze', 'Stability', 'Difficulty', 'Due'] },
  { db: 'Idea Log', pk: 'ideaHash', relations: ['OKRs'], dedupe: 'Title cosine > 0.88 over 90 days', properties: ['Title', 'Tag', 'Bookmarked', 'Tree', 'Status'] },
  { db: 'Opportunities', pk: 'roleHash', relations: ['CRM', 'Interviews'], dedupe: 'Canonical URL or company+role', properties: ['Company', 'Role', 'Fit', 'Trust', 'Status'] },
  { db: 'CRM', pk: 'personId', relations: ['Opportunities'], dedupe: 'Email hash', properties: ['Name', 'Context', 'Last touch', 'Next follow-up'] },
  { db: 'Interviews', pk: 'dossierId', relations: ['Opportunities'], dedupe: 'Company + round', properties: ['Company', 'Patterns', 'STAR ids', 'Score'] },
  { db: 'CP Tracker', pk: 'handle', relations: ['Flashcards'], dedupe: 'Handle', properties: ['Rating', 'Weak tags', 'Queue', 'Contest'] },
  { db: 'Repo Health', pk: 'repoFullName', relations: ['Security Vault'], dedupe: 'owner/name', properties: ['CI', 'Coverage', 'Open CVE', 'Stale PRs'] },
  { db: 'Finance Ledger', pk: 'txnId', relations: ['Inbox'], dedupe: 'Transaction id', properties: ['Amount', 'Merchant', 'Category', 'Date'] },
  { db: 'Security Vault', pk: 'findingId', relations: ['Inbox', 'Repo Health'], dedupe: 'Finding hash', properties: ['Kind', 'Severity', 'Age', 'HITL'] },
  { db: 'Sessions', pk: 'sessionId', relations: ['Tasks'], dedupe: 'Calendar event hash', properties: ['Date', 'Speakers', 'Transcript', 'Actions'] },
  { db: 'OKRs', pk: 'objectiveId', relations: ['Tasks', 'CP Tracker', 'Academic Tracker'], dedupe: 'Quarter + objective slug', properties: ['KR', 'Target', 'Actual', 'Drift'] },
  { db: 'Reading Vault', pk: 'urlHash', relations: ['Flashcards'], dedupe: 'Canonical URL', properties: ['Title', 'TLDR', 'Minutes', 'Prune after'] },
];

export const COST_LINES = [
  { item: 'Tier C calls (ideas, top-3 repo reads, CI fixes, live mocks)', usd: 6.5, note: 'About 50 short calls. Input cache assumed at 55%.' },
  { item: 'Tier B small model and local embeddings', usd: 2.4, note: 'Classifiers leftovers, digests, dossiers, pitch rubric.' },
  { item: 'Tier A helpers', usd: 0, note: '59 of 80 helpers. Regex, SQL, FSRS, hashes.' },
  { item: 'TTS after 60% Opus cache', usd: 2.8, note: 'Google Neural2 price band. Helpers never synthesize.' },
  { item: 'Solo voice room on the existing app', usd: 0, note: 'Replaces a Meet bot.' },
  { item: 'Supabase pgvector + Upstash free tier + current Vercel crons', usd: 0, note: 'Shared with Algorithm Adventures.' },
  { item: 'Reserve for a heavy interview week', usd: 3, note: 'Extra Pod 13 mocks.' },
];

export const COST_TOTAL = COST_LINES.reduce((sum, line) => sum + line.usd, 0);

export const OPTIONAL_MEET_BOT_USD = 24;

export const ROADMAP = [
  {
    phase: 1,
    title: '15 agents on studio data',
    pods: [2, 4, 6],
    exit: [
      'Fan-out accepts 3 of 4 helpers and escalates below quorum.',
      'SHA-256 skip and 0.88 concept dedup covered by the self-check.',
      'Morning brief uses streak, solved ids, and the local CP index.',
      'No external write path exists.',
    ],
  },
  {
    phase: 2,
    title: '50 agents and pre-synthesized voice',
    pods: [1, 2, 4, 5, 6, 7, 8, 9, 11, 19],
    exit: [
      'Two or three sessions a day with 150 wpm timeboxes.',
      'Opus buffers keyed by script hash, built 5 minutes early.',
      'Barge-in skips to a pod id.',
      'Spend ledger downgrades non-critical pods at 80% and throttles at 90%.',
      'HITL blocks send, publish, apply, revoke, and external calendar guests.',
    ],
  },
  {
    phase: 3,
    title: '100-agent personal OS',
    pods: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    exit: [
      'All 20 pods on the event bus with idempotency keys.',
      'Conflict policies covered for exam, sprint, burnout, quota, and secrets.',
      'Sunday OKR rollup and finance sync.',
      'Secrets stay in server env. College data comes from CSV or an official API.',
    ],
  },
];

export const OAUTH_SCOPES = [
  { provider: 'Google', scope: 'gmail.metadata', why: 'Classification without storing bodies.' },
  { provider: 'Google', scope: 'gmail.readonly', why: 'Added only when a thread scores above 60.' },
  { provider: 'Google', scope: 'calendar.events', why: 'Solo briefing events. External attendees are HITL.' },
  { provider: 'Google', scope: 'documents', why: 'Template fill for digests and retros.' },
  { provider: 'GitHub App', scope: 'contents:read, checks:read, pull-requests:read', why: 'No admin, no delete, no workflow write.' },
  { provider: 'Notion', scope: 'One integration, listed databases only', why: 'Not a workspace-wide token.' },
];
