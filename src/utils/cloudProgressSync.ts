// Cloud Progress Sync Helper: Syncs subject lectures, quizzes, coding labs,
// FSRS-5 mistakes & Agent OS state to Supabase `profiles` (with localStorage cache)
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { getStoredUserProfile } from './universalLeaderboardService';

export interface CloudProgressSnapshot {
  completedLectures: string[];
  solvedQuizzes: string[];
  solvedCodingLabs: string[];
  watchedTopicVideos: string[];
  updatedAt: string;
}

const CLOUD_SYNC_CACHE_KEY = 'ada_cloud_progress_snapshot_v1';

export function readLocalProgressSnapshot(): CloudProgressSnapshot {
  const safeParse = (k: string): string[] => {
    try {
      const raw = JSON.parse(localStorage.getItem(k) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  };
  return {
    completedLectures: safeParse('ada_coder_army_completed_lectures'),
    solvedQuizzes: safeParse('ada_subject_quizzes_solved'),
    solvedCodingLabs: safeParse('ada_subject_coding_solved'),
    watchedTopicVideos: safeParse('ada_hub_watched_topic_videos_v1'),
    updatedAt: new Date().toISOString(),
  };
}

let syncTimer: ReturnType<typeof setTimeout> | null = null;

export function scheduleCloudProgressSync(): void {
  if (typeof window === 'undefined') return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    void syncProgressToSupabase();
  }, 1200);
}

export async function syncProgressToSupabase(): Promise<{
  synced: boolean;
  reason?: string;
}> {
  const snap = readLocalProgressSnapshot();
  try {
    localStorage.setItem(CLOUD_SYNC_CACHE_KEY, JSON.stringify(snap));
  } catch {}

  if (!isSupabaseConfigured || !supabase) {
    return { synced: false, reason: 'Supabase not configured' };
  }

  const profile = getStoredUserProfile();
  if (!profile?.handle) {
    return { synced: false, reason: 'No local profile handle' };
  }

  try {
    const mergedIds = Array.from(
      new Set([
        ...(profile.solvedProblemIds || []),
        ...snap.solvedQuizzes,
        ...snap.solvedCodingLabs,
      ])
    );

    const { error } = await supabase
      .from('profiles')
      .update({
        solved_problem_ids: mergedIds,
        last_active_at: snap.updatedAt,
        updated_at: snap.updatedAt,
      })
      .eq('user_handle', profile.handle);

    if (error) {
      return { synced: false, reason: error.message };
    }
    return { synced: true };
  } catch (err: any) {
    return { synced: false, reason: err.message };
  }
}

export async function pullProgressFromSupabase(): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const profile = getStoredUserProfile();
  if (!profile?.handle) return false;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('solved_problem_ids')
      .eq('user_handle', profile.handle)
      .maybeSingle();

    if (error || !data?.solved_problem_ids) return false;
    const remoteIds: string[] = data.solved_problem_ids;
    const quizRemote = remoteIds.filter((id) => id.startsWith('quiz-'));
    const codeRemote = remoteIds.filter((id) => id.startsWith('code-'));

    const mergeKey = (key: string, incoming: string[]) => {
      try {
        const cur = JSON.parse(localStorage.getItem(key) || '[]');
        const next = Array.from(new Set([...(Array.isArray(cur) ? cur : []), ...incoming]));
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
    };

    if (quizRemote.length > 0) mergeKey('ada_subject_quizzes_solved', quizRemote);
    if (codeRemote.length > 0) mergeKey('ada_subject_coding_solved', codeRemote);
    return true;
  } catch {
    return false;
  }
}
