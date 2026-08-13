import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Radio,
  Sliders,
  Disc3,
  Maximize2,
  Minimize2,
  ListMusic,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface GlassMusicPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTrackTitle: string;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  volume: number;
  onChangeVolume: (vol: number) => void;
  onOpenAmbientMixer: () => void;
  onOpenPlaylist?: () => void;
  currentTime?: number;
  duration?: number;
  onSeek?: (ratio: number) => void;
}

export const GlassMusicPlayer: React.FC<GlassMusicPlayerProps> = ({
  isPlaying,
  onTogglePlay,
  currentTrackTitle,
  onNextTrack,
  onPrevTrack,
  volume,
  onChangeVolume,
  onOpenAmbientMixer,
  onOpenPlaylist,
  currentTime = 0,
  duration = 0,
  onSeek,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPercent, setDragPercent] = useState(0);

  const progressBarRef = useRef<HTMLDivElement>(null);

  // Format time helper
  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Calculate actual progress percentage
  const actualPercent =
    duration > 0 ? Math.max(0, Math.min(100, (currentTime / duration) * 100)) : 0;

  // Active display percent (drag override vs live audio percent)
  const displayPercent = isDragging ? dragPercent : actualPercent;

  // Dragging event handlers for scrubber
  const handleSeekFromEvent = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, offsetX / rect.width));
    setDragPercent(ratio * 100);
    return ratio;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    const ratio = handleSeekFromEvent(e);
    if (ratio !== undefined && onSeek) {
      onSeek(ratio);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
    const ratio = handleSeekFromEvent(e);
    if (ratio !== undefined && onSeek) {
      onSeek(ratio);
    }
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!progressBarRef.current) return;
      const rect = progressBarRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setDragPercent(ratio * 100);
    };

    const handleWindowMouseUp = (e: MouseEvent) => {
      if (!progressBarRef.current) return;
      const rect = progressBarRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setIsDragging(false);
      if (onSeek) onSeek(ratio);
    };

    const handleWindowTouchMove = (e: TouchEvent) => {
      if (!progressBarRef.current || !e.touches[0]) return;
      const rect = progressBarRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.touches[0].clientX - rect.left) / rect.width));
      setDragPercent(ratio * 100);
    };

    const handleWindowTouchEnd = (e: TouchEvent) => {
      setIsDragging(false);
      if (onSeek && e.changedTouches[0] && progressBarRef.current) {
        const rect = progressBarRef.current.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.changedTouches[0].clientX - rect.left) / rect.width));
        onSeek(ratio);
      }
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    window.addEventListener('touchmove', handleWindowTouchMove, { passive: true });
    window.addEventListener('touchend', handleWindowTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
      window.removeEventListener('touchmove', handleWindowTouchMove);
      window.removeEventListener('touchend', handleWindowTouchEnd);
    };
  }, [isDragging, onSeek]);

  const handleMuteToggle = () => {
    audioEngine.playCassetteClick();
    if (isMuted) {
      setIsMuted(false);
      onChangeVolume(prevVolume || 0.7);
    } else {
      setPrevVolume(volume);
      setIsMuted(true);
      onChangeVolume(0);
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 max-w-[95vw]">
      {!isExpanded ? (
        /* COMPACT MUSIC PLAYER MODE */
        <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-stone-950/90 p-2 pr-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all hover:border-amber-400">
          {/* Cassette / Spinning Disc Icon */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playCassetteClick();
              setIsExpanded(true);
            }}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-amber-500/40 bg-stone-900 text-amber-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-amber-400"
            aria-label="Expand music player controls"
            title="Expand Controls"
          >
            <Radio className={`h-4 w-4 ${isPlaying ? 'animate-pulse text-amber-300' : 'text-amber-500/70'}`} />
          </button>

          {/* Track Info Title Pill */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playCassetteClick();
              setIsExpanded(true);
            }}
            aria-label={`Current track: ${currentTrackTitle || '90s Cassette Radio'}. Click to expand music controls`}
            className="flex flex-col cursor-pointer max-w-[140px] sm:max-w-[200px] text-left focus:outline-none focus:ring-1 focus:ring-amber-400 rounded px-1"
          >
            <span className="truncate text-xs font-bold text-amber-100/90 leading-tight">
              {currentTrackTitle || '90s Cassette Radio'}
            </span>
            <span className="text-[9px] font-mono text-amber-400/80">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </button>

          {/* Play / Pause Toggle Button */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playCassetteClick();
              onTogglePlay();
            }}
            aria-label={isPlaying ? "Pause radio music" : "Play radio music"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-stone-950 shadow hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-transform"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="h-4 w-4 fill-stone-950" /> : <Play className="h-4 w-4 ml-0.5 fill-stone-950" />}
          </button>

          {/* Expand Button */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playCassetteClick();
              setIsExpanded(true);
            }}
            aria-label="Open expanded music player"
            className="p-1 text-stone-400 hover:text-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors ml-1"
            title="Expand Player"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        /* EXPANDED MUSIC PLAYER MODE */
        <div className="w-[92vw] sm:w-[480px] rounded-3xl border border-amber-500/40 bg-gradient-to-r from-stone-950/95 via-stone-900/95 to-stone-950/95 p-3 sm:p-5 shadow-[0_12px_45px_rgba(0,0,0,0.95)] backdrop-blur-2xl transition-all">
          {/* Header Row: Title & Collapse Button */}
          <div className="flex items-center justify-between border-b border-stone-800/80 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <Disc3 className={`h-5 w-5 text-amber-400 ${isPlaying ? 'animate-spin' : ''}`} />
              <span className="font-mono text-xs font-bold text-amber-300 tracking-wider">
                90S MURPHY TRANSISTOR ENGINE
              </span>
            </div>
            <button
              onClick={() => {
                audioEngine.playCassetteClick();
                setIsExpanded(false);
              }}
              className="rounded-xl border border-stone-700 bg-stone-900 p-1.5 text-stone-300 hover:text-amber-300 transition-colors"
              title="Minimize Player"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
          </div>

          {/* Track Info Banner */}
          <div className="mb-3 rounded-2xl border border-amber-900/40 bg-stone-950/80 p-2.5">
            <h4 className="truncate text-xs sm:text-sm font-semibold tracking-wide text-amber-100">
              {currentTrackTitle || '90s Hindi Retro & Lo-Fi Nostalgia'}
            </h4>
            <div className="flex items-center justify-between mt-1 text-[10px] font-mono text-amber-400/80">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Interactive Progress Bar Scrubber */}
          <div
            ref={progressBarRef}
            role="slider"
            tabIndex={0}
            aria-label="Track progress slider"
            aria-valuenow={Math.round(displayPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const newRatio = Math.max(0, (currentTime - 5) / (duration || 1));
                onSeek(newRatio);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                const newRatio = Math.min(1, (currentTime + 5) / (duration || 1));
                onSeek(newRatio);
              }
            }}
            className="group/progress relative h-3 w-full cursor-pointer select-none py-0.5 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-full"
            title="Click, drag, or use left/right arrow keys to seek"
          >
            <div className="relative h-1.5 w-full rounded-full bg-stone-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300"
                style={{
                  width: `${displayPercent}%`,
                  transition: isDragging ? 'none' : 'width 0.15s linear',
                }}
              />
            </div>
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-grab active:cursor-grabbing z-20"
              style={{
                left: `${displayPercent}%`,
                transition: isDragging ? 'none' : 'left 0.15s linear',
              }}
            >
              <div className="h-4 w-4 rounded-full border-2 border-amber-300 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.9)]" />
            </div>
          </div>

          {/* Main Playback Control Buttons */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {/* Prev */}
              <button
                type="button"
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onPrevTrack();
                }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-stone-900 text-stone-200 hover:border-amber-400 hover:text-amber-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                aria-label="Previous track"
                title="Previous Track"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              {/* Play/Pause */}
              <button
                type="button"
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onTogglePlay();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400 bg-amber-500 text-stone-950 shadow-[0_0_18px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all"
                aria-label={isPlaying ? "Pause track" : "Play track"}
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="h-5 w-5 fill-stone-950" /> : <Play className="h-5 w-5 ml-0.5 fill-stone-950" />}
              </button>

              {/* Next */}
              <button
                type="button"
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onNextTrack();
                }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-stone-900 text-stone-200 hover:border-amber-400 hover:text-amber-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                aria-label="Next track"
                title="Next Track"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Extra Options: Playlist, Ambient Sounds, Volume */}
            <div className="flex items-center gap-2">
              {onOpenPlaylist && (
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playCassetteClick();
                    onOpenPlaylist();
                  }}
                  className="flex items-center gap-1 rounded-xl border border-amber-500/30 bg-stone-900 px-2.5 py-2 text-xs font-medium text-amber-200 hover:border-amber-400 hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  aria-label="Open playlist menu"
                  title="Playlist"
                >
                  <ListMusic className="h-4 w-4 text-amber-400" />
                  <span className="hidden xs:inline">Playlist</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onOpenAmbientMixer();
                }}
                className="flex items-center gap-1 rounded-xl border border-amber-500/30 bg-stone-900 px-2.5 py-2 text-xs font-medium text-amber-200 hover:border-amber-400 hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Open ambient sound mixer"
                title="Ambient Mixer"
              >
                <Sliders className="h-4 w-4 text-amber-400" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-1.5 pl-1 border-l border-stone-800">
                <button
                  type="button"
                  onClick={handleMuteToggle}
                  aria-label={isMuted || volume === 0 ? "Unmute audio" : "Mute audio"}
                  className="text-amber-400 hover:text-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-400 rounded"
                >
                  {isMuted || volume === 0 ? <VolumeX className="h-4 w-4 text-red-400" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                  aria-label="Volume level slider"
                  className="w-14 sm:w-16 accent-amber-400 cursor-pointer h-1.5 bg-stone-800 rounded-lg focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
