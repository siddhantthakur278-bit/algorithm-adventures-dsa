export type ComputeTier = 'A' | 'B' | 'C';
export type Cadence = 'daily' | '3x-week' | 'weekly' | 'event';
export type TierGroup = 1 | 2 | 3 | 4 | 5;
export type FsrsRating = 1 | 2 | 3 | 4;

export interface HelperSpec {
  id: string;
  name: string;
  tier: ComputeTier;
  ability: string;
  justification: string;
}

export interface VoiceSpec {
  provider: 'elevenlabs';
  voice: string;
  tone: string;
  speed: number;
  pitchSt: number;
  ssml: string;
}

export interface PodSpec {
  id: number;
  name: string;
  tierGroup: TierGroup;
  cadence: Cadence;
  eventDriven: boolean;
  voiceLabel: string;
  voice: VoiceSpec;
  leadTier: ComputeTier;
  leadJustification: string;
  critical: boolean;
  timeoutMs: number;
  features: string[];
  adaSurfaces: string[];
  helpers: HelperSpec[];
}

export interface HelperResult {
  helperId: string;
  tierRequested: ComputeTier;
  tierUsed: ComputeTier;
  ok: boolean;
  elapsedMs: number;
  output?: unknown;
  error?: string;
}

export interface PodRun {
  podId: number;
  quorumMet: boolean;
  degraded: boolean;
  timedOut: boolean;
  results: HelperResult[];
  summary: string;
}

export interface Envelope {
  id: string;
  type: SystemEvent;
  sourcePod: number;
  occurredAt: string;
  idempotencyKey: string;
  payload: Record<string, unknown>;
  hitlRequired: boolean;
}

export type SystemEvent =
  | 'INTERVIEW_DETECTED'
  | 'BILL_ALERT'
  | 'EXAM_NOTICE'
  | 'PHISHING_SUSPECT'
  | 'BURNOUT_RISK'
  | 'ATTENDANCE_LOW'
  | 'QUOTA_WARNING'
  | 'QUOTA_CRITICAL'
  | 'SECRET_LEAKED'
  | 'HACKATHON_ACTIVE'
  | 'DEMO_FREEZE'
  | 'EXAM_CRUNCH_MODE'
  | 'SPRINT_LOCK';

export type ExternalWrite =
  | 'send_email'
  | 'publish_post'
  | 'submit_application'
  | 'revoke_oauth'
  | 'calendar_external';

export interface AdaInput {
  now?: string;
  xp?: number;
  level?: number;
  streak?: number;
  solvedIds?: string[];
  openTasks?: number;
  doneToday?: number;
  hoursRemaining?: number;
  striverPercent?: number;
  rating?: number;
  heldClasses?: number;
  attendedClasses?: number;
  remainingClasses?: number;
  codingSecondsAfter23?: number;
  examInDays?: number | null;
  hackathonActive?: boolean;
  demoFreeze?: boolean;
  interviewDetected?: boolean;
  spentUsd?: number;
  dailyCapUsd?: number;
  recentIdeaTitles?: string[];
  bookmarkedTags?: string[];
  emailFingerprint?: string;
}

export interface SessionSlot {
  id: string;
  clock: string;
  maxMinutes: number;
  podIds: number[];
  wordsPerSpeaker: number;
}

export interface PolicyHit {
  id: string;
  decision: string;
}
