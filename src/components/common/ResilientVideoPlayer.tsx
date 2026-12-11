import React, { useState } from 'react';
import {
  Play,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  ListVideo,
  Film,
  AlertTriangle,
} from 'lucide-react';
import { sound } from '../../utils/soundEffects';

interface ResilientVideoPlayerProps {
  videoId: string;
  title: string;
  playlistId?: string;
  playlistUrl?: string;
  subtitle?: string;
  showPlaylistToggle?: boolean;
  initialEmbedMode?: 'single' | 'playlist';
  onEmbedModeChange?: (mode: 'single' | 'playlist') => void;
  compact?: boolean;
}

/**
 * Resilient YouTube Video Player
 * - Uses referrerPolicy="strict-origin-when-cross-origin" (prevents YouTube Error 153)
 * - Separates single-video embed from playlist videoseries embed (prevents playlist mismatch errors)
 * - Supports instant host switching (youtube.com <-> youtube-nocookie.com), iframe reload, and fallback preview card
 */
export const ResilientVideoPlayer: React.FC<ResilientVideoPlayerProps> = ({
  videoId,
  title,
  playlistId,
  playlistUrl,
  subtitle,
  showPlaylistToggle = true,
  initialEmbedMode = 'single',
  onEmbedModeChange,
  compact = false,
}) => {
  const [embedMode, setEmbedMode] = useState<'single' | 'playlist'>(initialEmbedMode);
  const [usePrivacyHost, setUsePrivacyHost] = useState<boolean>(false);
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [fallbackMode, setFallbackMode] = useState<boolean>(false);

  const cleanVideoId = (videoId || '').trim() || 'A03oI0znAoc';
  const hasValidPlaylist = Boolean(playlistId && playlistId.startsWith('PL'));
  const effectiveMode = embedMode === 'playlist' && hasValidPlaylist ? 'playlist' : 'single';
  const embedHost = usePrivacyHost ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';

  const embedSrc =
    effectiveMode === 'playlist'
      ? `${embedHost}/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1`
      : `${embedHost}/embed/${cleanVideoId}?rel=0&modestbranding=1&playsinline=1`;

  const watchUrl = hasValidPlaylist
    ? `https://www.youtube.com/watch?v=${cleanVideoId}&list=${playlistId}`
    : `https://www.youtube.com/watch?v=${cleanVideoId}`;

  const handleToggleMode = () => {
    sound.playPop();
    const next = embedMode === 'single' ? 'playlist' : 'single';
    setEmbedMode(next);
    onEmbedModeChange?.(next);
  };

  return (
    <div className="w-full flex flex-col bg-black">
      {/* Main 16:9 Viewport */}
      <div className="relative w-full aspect-video bg-black overflow-hidden">
        {!fallbackMode ? (
          <iframe
            key={`${embedHost}-${effectiveMode}-${cleanVideoId}-${playlistId || 'none'}-${reloadNonce}`}
            title={title || 'Video Lecture Player'}
            src={embedSrc}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 p-6 text-center">
            <img
              src={`https://i.ytimg.com/vi/${cleanVideoId}/hqdefault.jpg`}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-md space-y-3 bg-slate-950/85 backdrop-blur-md p-5 rounded-2xl border border-white/15 shadow-2xl">
              <p className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                External / Lite Player Mode
              </p>
              <h4 className="text-sm sm:text-base font-bold text-white line-clamp-2">{title}</h4>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition shadow-lg"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  onClick={() => {
                    sound.playPop();
                    setFallbackMode(false);
                    setReloadNonce((n) => n + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restore Embed</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resilient Playback Controls Ribbon */}
      <div
        className={`px-3.5 ${compact ? 'py-1.5' : 'py-2'} bg-slate-900/95 border-t border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400`}
      >
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="text-slate-200 font-medium truncate max-w-[220px] sm:max-w-sm">
            {subtitle || title}
          </span>

          {showPlaylistToggle && hasValidPlaylist && (
            <button
              onClick={handleToggleMode}
              className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-amber-300 border border-white/10 transition cursor-pointer"
              title="Switch between single lecture video and full playlist embed"
            >
              {effectiveMode === 'single' ? (
                <>
                  <ListVideo className="w-3 h-3" />
                  <span>Playlist Mode</span>
                </>
              ) : (
                <>
                  <Film className="w-3 h-3" />
                  <span>Single Video</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={() => {
              sound.playPop();
              setUsePrivacyHost((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md border transition cursor-pointer ${
              usePrivacyHost
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border-white/10'
            }`}
            title="Switch between youtube.com and youtube-nocookie.com if your browser/network blocks embeds"
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{usePrivacyHost ? 'nocookie host' : 'youtube.com'}</span>
          </button>

          <button
            onClick={() => {
              sound.playPop();
              setFallbackMode(false);
              setReloadNonce((n) => n + 1);
            }}
            className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10 transition cursor-pointer"
            title="Reload embedded player"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reload</span>
          </button>

          <button
            onClick={() => {
              sound.playPop();
              setFallbackMode((prev) => !prev);
            }}
            className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-amber-300 border border-white/10 transition cursor-pointer"
            title="Toggle Lite thumbnail / direct launch card if iframe is blocked"
          >
            <AlertTriangle className="w-3 h-3" />
            <span>{fallbackMode ? 'Embed' : 'Lite Card'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {playlistUrl && (
            <a
              href={playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white border border-white/10 text-[10px] font-semibold transition"
            >
              <span>Playlist</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 hover:text-white border border-amber-400/30 font-semibold transition"
          >
            <span>Open YouTube ↗</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
