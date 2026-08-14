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
    <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-[92vw] sm:max-w-fit flex justify-center pointer-events-none">
      <div className="pointer-events-auto">
        {!isExpanded ? (
          /* COMPACT MUSIC PLAYER MODE (Transparent Glassmorphism Centered at Bottom) */
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 sm:px-4 sm:py-2 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-md backdrop-saturate-150 transition-all hover:border-amber-400/50 hover:bg-black/50">
            {/* Cassette / Spinning Disc Icon */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                setIsExpanded(true);
              }}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-amber-400/30 bg-white/10 text-amber-300 shadow-inner focus:outline-none focus:ring-2 focus:ring-amber-400 hover:scale-105 transition-transform"
              aria-label="Expand music player controls"
              title="Expand Controls"
            >
              <Radio className={`h-4 w-4 ${isPlaying ? 'animate-pulse text-amber-300' : 'text-amber-400/70'}`} />
            </button>

            {/* Track Info Title Pill */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                setIsExpanded(true);
              }}
              aria-label={`Current track: ${currentTrackTitle || '90s Cassette Radio'}. Click to expand music controls`}
              className="flex flex-col cursor-pointer max-w-[130px] xs:max-w-[180px] sm:max-w-[260px] text-left focus:outline-none focus:ring-1 focus:ring-amber-400 rounded px-1"
            >
              <span className="truncate text-xs font-bold text-white/95 leading-tight drop-shadow-sm">
                {currentTrackTitle || '90s Cassette Radio'}
              </span>
              <span className="text-[9px] font-mono text-amber-300/90 font-medium">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </button>

            {/* Prev Track */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                onPrevTrack();
              }}
              aria-label="Previous track"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:text-amber-300 hover:bg-white/10 active:scale-95 focus:outline-none transition-colors"
              title="Previous Track"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>

            {/* Play / Pause Toggle Button */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                onTogglePlay();
              }}
              aria-label={isPlaying ? 'Pause radio music' : 'Play radio music'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/90 text-stone-950 shadow-[0_0_15px_rgba(245,158,11,0.5)] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-transform"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-stone-950" /> : <Play className="h-4 w-4 ml-0.5 fill-stone-950" />}
            </button>

            {/* Next Track */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                onNextTrack();
              }}
              aria-label="Next track"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:text-amber-300 hover:bg-white/10 active:scale-95 focus:outline-none transition-colors"
              title="Next Track"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>

            {/* Ambient Mixer Trigger */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                onOpenAmbientMixer();
              }}
              className="p-1.5 text-white/70 hover:text-amber-300 hover:bg-white/10 rounded-full focus:outline-none transition-colors"
              aria-label="Open ambient sound mixer"
              title="Ambient Rain & Chai Mixer"
            >
              <Sliders className="h-3.5 w-3.5" />
            </button>

            {/* Expand Button */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                setIsExpanded(true);
              }}
              aria-label="Open expanded music player"
              className="p-1.5 text-white/70 hover:text-amber-300 hover:bg-white/10 rounded-full focus:outline-none transition-colors"
              title="Expand Player"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          /* EXPANDED MUSIC PLAYER MODE (Transparent Glassmorphism with Animated Biscuit Slider) */
          <div className="w-[92vw] sm:w-[480px] rounded-3xl border border-white/20 bg-black/45 p-3.5 sm:p-5 shadow-[0_12px_40px_0_rgba(0,0,0,0.6)] backdrop-blur-lg backdrop-saturate-150 transition-all">
            {/* Header Row: Title & Collapse Button */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <Disc3 className={`h-5 w-5 text-amber-400 ${isPlaying ? 'animate-spin' : ''}`} />
                <span className="font-mono text-xs font-bold text-amber-300 tracking-wider drop-shadow-sm">
                  90S MURPHY TRANSISTOR ENGINE
                </span>
              </div>
              <button
                onClick={() => {
                  audioEngine.playCassetteClick();
                  setIsExpanded(false);
                }}
                className="rounded-xl border border-white/15 bg-white/10 p-1.5 text-stone-200 hover:text-amber-300 hover:bg-white/20 transition-colors"
                title="Minimize Player"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Track Info Banner */}
            <div className="mb-3 rounded-2xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm">
              <h4 className="truncate text-xs sm:text-sm font-semibold tracking-wide text-white drop-shadow-sm">
                {currentTrackTitle || '90s Hindi Retro & Lo-Fi Nostalgia'}
              </h4>
              <div className="flex items-center justify-between mt-1 text-[10px] font-mono text-amber-300/90">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Interactive Progress Bar Scrubber with Animated Biscuit Pin */}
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
                  if (onSeek) onSeek(newRatio);
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  const newRatio = Math.min(1, (currentTime + 5) / (duration || 1));
                  if (onSeek) onSeek(newRatio);
                }
              }}
              className="group/progress relative h-8 w-full cursor-pointer select-none flex items-center mb-3 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-full"
              title="Drag or click to seek with Parle-G biscuit"
            >
              {/* Track Bar Background */}
              <div className="relative h-2 w-full rounded-full bg-white/15 overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.6)]"
                  style={{
                    width: `${displayPercent}%`,
                    transition: isDragging ? 'none' : 'width 0.15s linear',
                  }}
                />
              </div>

              {/* Animated Biscuit (Parle-G) Thumb Handle */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-grab active:cursor-grabbing z-20"
                style={{
                  left: `${displayPercent}%`,
                  transition: isDragging ? 'none' : 'left 0.15s linear',
                }}
              >
                <div
                  className={`relative flex items-center justify-center h-6 w-8 rounded-sm bg-gradient-to-b from-[#d49847] via-[#c68231] to-[#a7641f] border border-[#f5cb84] shadow-[0_2px_8px_rgba(0,0,0,0.8),0_0_12px_rgba(245,158,11,0.6)] transition-transform ${
                    isPlaying ? 'animate-bounce' : 'group-hover/progress:scale-110'
                  }`}
                  style={{ animationDuration: '1.2s' }}
                >
                  {/* Biscuit Pattern Texture */}
                  <div className="flex flex-col items-center justify-center leading-none">
                    <span className="text-[6px] font-black text-[#592c04] tracking-tighter uppercase font-sans">
                      PARLE
                    </span>
                    <div className="flex gap-0.5 mt-0.5">
                      <span className="h-0.5 w-0.5 rounded-full bg-[#592c04]/70" />
                      <span className="h-0.5 w-0.5 rounded-full bg-[#592c04]/70" />
                      <span className="h-0.5 w-0.5 rounded-full bg-[#592c04]/70" />
                    </div>
                  </div>
                </div>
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/90 hover:border-amber-400 hover:text-amber-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300 bg-amber-500/90 text-stone-950 shadow-[0_0_18px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all"
                  aria-label={isPlaying ? 'Pause track' : 'Play track'}
                  title={isPlaying ? 'Pause' : 'Play'}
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/90 hover:border-amber-400 hover:text-amber-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                  aria-label="Next track"
                  title="Next Track"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Extra Options: Ambient Sounds, Volume (No Playlist Button) */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playCassetteClick();
                    onOpenAmbientMixer();
                  }}
                  className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-2.5 py-2 text-xs font-medium text-amber-200 hover:border-amber-400 hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors"
                  aria-label="Open ambient sound mixer"
                  title="Ambient Mixer"
                >
                  <Sliders className="h-4 w-4 text-amber-400" />
                  <span className="hidden xs:inline">Ambience</span>
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-1.5 pl-1 border-l border-white/10">
                  <button
                    type="button"
                    onClick={handleMuteToggle}
                    aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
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
                    className="w-14 sm:w-16 accent-amber-400 cursor-pointer h-1.5 bg-white/20 rounded-lg focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
