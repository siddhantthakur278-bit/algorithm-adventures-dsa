import React, { useState, useEffect } from 'react';
import {
  Play,
  PlayCircle,
  ExternalLink,
  CheckCircle2,
  Circle,
  Video,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { ResilientVideoPlayer } from './ResilientVideoPlayer';
import { useCourse } from '../../context/CourseContext';
import { sound } from '../../utils/soundEffects';
import { scheduleCloudProgressSync } from '../../utils/cloudProgressSync';

export interface SubtopicVideoItem {
  id: string;
  title: string;
  videoId: string;
  duration?: string;
  instructor?: string;
  topicTag?: string;
}

interface TopicVideoPanelProps {
  sectionTitle: string;
  videos: SubtopicVideoItem[];
  playlistId?: string;
  accentColor?: string;
  compact?: boolean;
}

const WATCHED_STORAGE_KEY = 'ada_hub_watched_topic_videos_v1';

export const TopicVideoPanel: React.FC<TopicVideoPanelProps> = ({
  sectionTitle,
  videos,
  playlistId,
  accentColor = '#38BDF8',
  compact = false,
}) => {
  const { addXP, triggerBurst } = useCourse();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isOpen, setIsOpen] = useState(!compact);
  const [watchedIds, setWatchedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WATCHED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setSelectedIdx(0);
  }, [sectionTitle, videos.length]);

  if (!videos || videos.length === 0) return null;

  const active = videos[selectedIdx] || videos[0];
  const isWatched = watchedIds.includes(active.id);
  const watchedCount = videos.filter((v) => watchedIds.includes(v.id)).length;

  const toggleWatched = (vidItem: SubtopicVideoItem) => {
    setWatchedIds((prev) => {
      const exists = prev.includes(vidItem.id);
      const next = exists ? prev.filter((x) => x !== vidItem.id) : [...prev, vidItem.id];
      try {
        localStorage.setItem(WATCHED_STORAGE_KEY, JSON.stringify(next));
        scheduleCloudProgressSync();
      } catch {}
      if (!exists) {
        sound.playSuccess();
        addXP(20, `Video Lecture: ${vidItem.title}`);
        triggerBurst('🎬 +20 XP!', 'Video lecture completed!', 'star');
      } else {
        sound.playPop();
      }
      return next;
    });
  };

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#080c17] overflow-hidden shadow-lg">
      {/* Header Bar */}
      <div className="px-4 py-3 bg-[#0d1324] border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center border shrink-0"
            style={{
              backgroundColor: `${accentColor}1a`,
              borderColor: `${accentColor}55`,
              color: accentColor,
            }}
          >
            <Video className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-white tracking-wide truncate">
                Full Video Lectures — {sectionTitle}
              </span>
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border"
                style={{
                  backgroundColor: `${accentColor}15`,
                  borderColor: `${accentColor}40`,
                  color: accentColor,
                }}
              >
                {videos.length} {videos.length === 1 ? 'Video' : 'Subtopic Videos'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                {watchedCount}/{videos.length} Watched
              </span>
            </div>
            {active.instructor && (
              <p className="text-[11px] text-slate-400 font-mono truncate mt-0.5">
                Instructor: {active.instructor}
                {active.duration ? ` • ${active.duration}` : ''}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {playlistId && (
            <a
              href={`https://www.youtube.com/playlist?list=${playlistId}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 text-[11px] font-bold transition"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Playlist
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer transition"
          >
            {isOpen ? 'Hide Player' : 'Watch Lectures'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="p-4 space-y-3">
          {/* Subtopic Video Selector Strip */}
          {videos.length > 1 && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Select Topic / Subtopic Lecture ({selectedIdx + 1} of {videos.length})</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                    disabled={selectedIdx === 0}
                    className="p-1 rounded bg-slate-800 text-slate-300 disabled:opacity-35 hover:bg-slate-700 cursor-pointer"
                    title="Previous lecture"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setSelectedIdx((i) => Math.min(videos.length - 1, i + 1))}
                    disabled={selectedIdx === videos.length - 1}
                    className="p-1 rounded bg-slate-800 text-slate-300 disabled:opacity-35 hover:bg-slate-700 cursor-pointer"
                    title="Next lecture"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {videos.map((v, idx) => {
                  const activeItem = idx === selectedIdx;
                  const done = watchedIds.includes(v.id);
                  return (
                    <button
                      key={v.id}
                      onClick={() => {
                        sound.playPop();
                        setSelectedIdx(idx);
                      }}
                      className={`text-left px-2.5 py-2 rounded-xl border text-[11px] transition flex items-center gap-2 cursor-pointer ${
                        activeItem
                          ? 'bg-slate-800/95 text-white border-sky-400 shadow-sm font-bold'
                          : done
                          ? 'bg-emerald-950/25 text-emerald-200 border-emerald-500/30 hover:bg-emerald-950/40'
                          : 'bg-[#0d1222] text-slate-300 border-slate-800 hover:bg-slate-800/60'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                          done
                            ? 'bg-emerald-500 text-black'
                            : activeItem
                            ? 'bg-sky-400 text-black'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {done ? '✓' : idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate">{v.title}</div>
                        {(v.topicTag || v.duration) && (
                          <div className="text-[9px] text-slate-400 font-mono truncate">
                            {v.topicTag || ''}
                            {v.topicTag && v.duration ? ' • ' : ''}
                            {v.duration || ''}
                          </div>
                        )}
                      </div>
                      <Play className="w-3 h-3 shrink-0 opacity-75" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Embedded Player */}
          <ResilientVideoPlayer
            videoId={active.videoId}
            title={active.title}
            playlistId={playlistId}
          />

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="text-xs text-slate-300 font-semibold flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{active.title}</span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`https://www.youtube.com/watch?v=${active.videoId}${playlistId ? `&list=${playlistId}` : ''}`}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold inline-flex items-center gap-1"
              >
                Watch on YouTube <ExternalLink className="w-3 h-3" />
              </a>

              <button
                onClick={() => toggleWatched(active)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border inline-flex items-center gap-1.5 cursor-pointer transition ${
                  isWatched
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-amber-400 text-black border-black hover:bg-amber-300'
                }`}
              >
                {isWatched ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Watched ✓
                  </>
                ) : (
                  <>
                    <Circle className="w-3.5 h-3.5" /> Mark Watched (+20 XP)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
