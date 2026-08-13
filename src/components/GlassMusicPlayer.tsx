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

  // Dragging event handlers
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
    <div className="fixed bottom-6 sm:bottom-7 left-1/2 z-40 w-[94%] sm:w-[92%] max-w-3xl -translate-x-1/2 transition-all">
      <div className="group relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-stone-950/90 via-stone-900/95 to-stone-950/90 p-2.5 sm:p-3.5 md:p-4 shadow-[0_12px_40px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        {/* Interactive Top Progress Bar Track */}
        <div
          ref={progressBarRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className="group/progress relative h-3.5 w-full cursor-pointer select-none py-1 mb-2.5 transition-all"
          title="Click or drag to seek timestamp"
        >
          {/* Background Track Line */}
          <div className="relative h-1.5 w-full rounded-full bg-stone-800/90 overflow-hidden shadow-inner group-hover/progress:h-2 transition-all">
            {/* Progress Fill */}
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.9)]"
              style={{
                width: `${displayPercent}%`,
                transition: isDragging ? 'none' : 'width 0.15s linear',
              }}
            />
          </div>

          {/* Cookie / Biscuit Playhead */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-grab active:cursor-grabbing z-20 group/biscuit transition-transform duration-200 hover:scale-125"
            style={{
              left: `${displayPercent}%`,
              transition: isDragging ? 'none' : 'left 0.15s linear',
            }}
          >
            {/* Parle-G Biscuit Playhead Shape */}
            <div
              className={`relative flex h-4 sm:h-5 w-6 sm:w-7 items-center justify-center rounded-[3px] border border-amber-900/80 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 shadow-[0_2px_8px_rgba(0,0,0,0.8)] ${
                isPlaying ? 'animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.9)]' : ''
              }`}
            >
              {/* Inner Scalloped Ridge */}
              <div className="absolute inset-[2px] rounded-[1px] border border-dashed border-amber-950/40" />
              {/* 4 Embossed Biscuit Dots */}
              <div className="grid grid-cols-2 gap-1 pointer-events-none">
                <div className="h-0.5 w-0.5 sm:h-1 sm:w-1 rounded-full bg-amber-950/60" />
                <div className="h-0.5 w-0.5 sm:h-1 sm:w-1 rounded-full bg-amber-950/60" />
                <div className="h-0.5 w-0.5 sm:h-1 sm:w-1 rounded-full bg-amber-950/60" />
                <div className="h-0.5 w-0.5 sm:h-1 sm:w-1 rounded-full bg-amber-950/60" />
              </div>
            </div>

            {/* Time Tooltip on Hover/Drag */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/progress:opacity-100 group-hover/biscuit:opacity-100 pointer-events-none transition-opacity bg-stone-950/95 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded border border-amber-500/40 shadow-lg whitespace-nowrap">
              {formatTime(isDragging ? (dragPercent / 100) * (duration || 0) : (currentTime || 0))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3 md:flex-row md:items-center md:justify-between">
          {/* Top/Left Row: Cassette / Track Info & Ambient Sound Toggle on Mobile */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
              {/* Cassette Wheel Icon */}
              <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/40 bg-stone-900/90 shadow-inner">
                <Disc3
                  className={`h-5 w-5 sm:h-7 sm:w-7 text-amber-400 transition-transform duration-1000 ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                />
                <div className="absolute h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,1)]" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wider text-amber-300">
                    <Radio className="h-2.5 w-2.5 sm:h-3 sm:w-3 animate-pulse text-amber-400" />
                    90s CASSETTE RADIO
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-amber-300/80">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
                <h4 className="mt-0.5 truncate text-xs sm:text-sm font-semibold tracking-wide text-amber-100/90">
                  {currentTrackTitle || '90s Hindi Retro & Lo-Fi Nostalgia'}
                </h4>
                <p className="text-[10px] sm:text-xs text-amber-300/60 font-serif italic truncate">
                  {isPlaying ? '♪ Playing from Tapri Transistor' : 'Tap play to listen'}
                </p>
              </div>
            </div>

            {/* Ambient Sound Mixer Button (Mobile View) */}
            <button
              onClick={() => {
                audioEngine.playCassetteClick();
                onOpenAmbientMixer();
              }}
              data-cursor="AMBIENT 🌧️"
              className="md:hidden flex items-center justify-center h-9 w-9 shrink-0 rounded-xl border border-amber-500/30 bg-stone-900/80 text-amber-300 hover:border-amber-400 active:scale-95"
              title="Ambient Sounds"
            >
              <Sliders className="h-4 w-4" />
            </button>
          </div>

          {/* Controls & Volume Row */}
          <div className="flex items-center justify-between sm:justify-center md:justify-end gap-3 border-t md:border-t-0 border-stone-800/80 pt-2 md:pt-0">
            {/* Primary Track Navigation & Play Buttons */}
            <div className="flex items-center gap-2.5 mx-auto md:mx-0">
              <button
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onPrevTrack();
                }}
                data-cursor="PREV ◄"
                className="group/btn flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/20 bg-stone-900/60 text-stone-300 transition hover:border-amber-400 hover:bg-stone-800 hover:text-amber-300 active:scale-95"
                aria-label="Previous Track"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onTogglePlay();
                }}
                data-cursor={isPlaying ? "PAUSE ❚❚" : "PLAY ►"}
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-amber-400/60 bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] transition hover:scale-105 active:scale-95"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-stone-950" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5 fill-stone-950" />
                )}
              </button>

              <button
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onNextTrack();
                }}
                data-cursor="NEXT ►"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/20 bg-stone-900/60 text-stone-300 transition hover:border-amber-400 hover:bg-stone-800 hover:text-amber-300 active:scale-95"
                aria-label="Next Track"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Desktop / Tablet Extra Controls */}
            <div className="hidden md:flex items-center gap-2.5">
              {/* Ambient Sound Mixer Toggle */}
              <button
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onOpenAmbientMixer();
                }}
                data-cursor="AMBIENT 🌧️"
                className="flex items-center gap-1.5 rounded-xl border border-amber-500/20 bg-stone-900/60 px-2.5 py-1.5 text-xs text-amber-200/80 hover:border-amber-400 hover:bg-stone-800 hover:text-amber-300"
              >
                <Sliders className="h-4 w-4 text-amber-400" />
                <span>Ambient Sounds</span>
              </button>

              {/* Volume Slider */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleMuteToggle}
                  className="text-amber-400/80 hover:text-amber-300"
                  aria-label="Toggle Mute"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-red-400" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                  className="h-1.5 w-16 accent-amber-400 cursor-pointer bg-stone-800 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
