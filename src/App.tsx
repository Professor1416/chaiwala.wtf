import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AppState, AmbientState, TimeOfDayMode, ActualTimeOfDay } from './types';
import { audioEngine } from './utils/audioEngine';
import { SteamCanvas } from './components/SteamCanvas';
import { CustomCursor } from './components/CustomCursor';
import { YouTubePlayer, YouTubePlayerRef } from './components/YouTubePlayer';
import { GlassMusicPlayer } from './components/GlassMusicPlayer';
import { AmbientMixerModal } from './components/AmbientMixerModal';
import { PlaylistModal } from './components/PlaylistModal';
import { SceneTapriArrival } from './components/SceneTapriArrival';
import { SceneBenchPOV } from './components/SceneBenchPOV';
import { VintageOverlay } from './components/VintageOverlay';
import { DayNightControl } from './components/DayNightControl';
import { PWAInstallBanner } from './components/PWAInstallBanner';

export default function App() {
  const [appState, setAppState] = useState<AppState>('arrival');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackTitle, setCurrentTrackTitle] = useState(
    'Loading 90s Cassette Radio...'
  );
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isAmbientMixerOpen, setIsAmbientMixerOpen] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [activeChaiLovers, setActiveChaiLovers] = useState(148);

  // Day-Night Mode & System Clock Time of Day
  const [timeMode, setTimeMode] = useState<TimeOfDayMode>('auto');
  const [systemTimeOfDay, setSystemTimeOfDay] = useState<ActualTimeOfDay>('night');

  useEffect(() => {
    const calculateSystemTime = () => {
      const hours = new Date().getHours();
      if (hours >= 5 && hours < 11) setSystemTimeOfDay('morning');
      else if (hours >= 11 && hours < 17) setSystemTimeOfDay('afternoon');
      else if (hours >= 17 && hours < 20) setSystemTimeOfDay('sunset');
      else setSystemTimeOfDay('night');
    };
    calculateSystemTime();
    const interval = setInterval(calculateSystemTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const effectiveTimeOfDay: ActualTimeOfDay =
    timeMode === 'auto' ? systemTimeOfDay : timeMode;

  // Live active chai lovers counter simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChaiLovers((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(110, Math.min(280, prev + delta));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const [ambientState, setAmbientState] = useState<AmbientState>({
    rain: true,
    boilingTea: true,
    radioStatic: false,
    streetTraffic: false,
    crickets: true,
    volume: 0.6,
  });

  const appContainerRef = useRef<HTMLDivElement>(null);
  const ambientBulbRef = useRef<HTMLDivElement>(null);
  const youtubePlayerRef = useRef<YouTubePlayerRef>(null);

  // GSAP Flickering effect for incandescent ambient street bulbs with intensity scaling
  useEffect(() => {
    if (!ambientBulbRef.current) return;

    const bulbEl = ambientBulbRef.current;

    let maxOpacity = 1.0;
    if (effectiveTimeOfDay === 'morning') maxOpacity = 0.55;
    else if (effectiveTimeOfDay === 'afternoon') maxOpacity = 0.20;
    else if (effectiveTimeOfDay === 'sunset') maxOpacity = 0.80;
    else maxOpacity = 1.0;

    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });

    timeline
      .to(bulbEl, { opacity: maxOpacity * 0.85, duration: 0.15, ease: 'rough' })
      .to(bulbEl, { opacity: maxOpacity * 0.4, duration: 0.08 })
      .to(bulbEl, { opacity: maxOpacity * 1.0, duration: 0.12 })
      .to(bulbEl, { opacity: maxOpacity * 0.7, duration: 0.2 })
      .to(bulbEl, { opacity: maxOpacity * 0.95, duration: 0.05 })
      .to(bulbEl, { opacity: maxOpacity * 0.3, duration: 0.04 })
      .to(bulbEl, { opacity: maxOpacity * 1.0, duration: 0.25 })
      .to(bulbEl, { opacity: maxOpacity * 0.8, duration: 0.4 });

    return () => {
      timeline.kill();
    };
  }, [effectiveTimeOfDay]);

  // Keyboard Interaction Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid hotkeys when typing in input/textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
        audioEngine.playCassetteClick();
      } else if (e.code === 'KeyC') {
        audioEngine.playSipSound();
      } else if (e.code === 'KeyR') {
        audioEngine.playRadioStatic();
        handleNextTrack();
      } else if (e.code === 'KeyB') {
        audioEngine.playBiscuitCrunch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Physical Cinematic Standing → Sitting Camera Transition
  const handleOrderChai = () => {
    // 1. Play subtle wooden bench sat-down sound
    audioEngine.playBenchSatSound();

    if (!appContainerRef.current) {
      setAppState('bench');
      setIsPlaying(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setAppState('bench');
      setIsPlaying(true);
      return;
    }

    const container = appContainerRef.current;
    const tl = gsap.timeline();

    // Cinematic 1.8s Standing to Seated POV Transition
    tl.to(container, {
      scale: 1.10,
      y: -15,
      rotationX: -2,
      duration: 0.6,
      ease: 'power1.inOut',
    })
    .to(container, {
      y: 35,
      scale: 1.06,
      rotationX: 3,
      duration: 0.7,
      ease: 'power2.in',
      onComplete: () => {
        setAppState('bench');
        setIsPlaying(true);
      },
    })
    .to(container, {
      y: 0,
      scale: 1,
      rotationX: 0,
      duration: 0.7,
      ease: 'back.out(1.2)',
    });
  };

  const handleBackToArrival = () => {
    audioEngine.playBenchSatSound();
    setIsPlaying(false);

    if (!appContainerRef.current) {
      setAppState('arrival');
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setAppState('arrival');
      return;
    }

    const container = appContainerRef.current;
    const tl = gsap.timeline();

    tl.to(container, {
      y: 25,
      scale: 0.96,
      duration: 0.4,
      ease: 'power1.in',
    })
    .to(container, {
      y: -10,
      scale: 1.05,
      duration: 0.5,
      ease: 'power2.out',
      onComplete: () => {
        setAppState('arrival');
      },
    })
    .to(container, {
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power1.out',
    });
  };

  const handleNextTrack = () => {
    youtubePlayerRef.current?.nextTrack();
  };

  const handlePrevTrack = () => {
    youtubePlayerRef.current?.prevTrack();
  };

  const handleSelectPlaylistTrack = (index: number, title: string) => {
    setCurrentTrackTitle(title);
    setIsPlaying(true);
    youtubePlayerRef.current?.playTrackAt(index);
  };

  const handleToggleAmbient = (key: keyof AmbientState) => {
    setAmbientState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Dynamic Time-of-Day Filter & Overlay Style Helpers
  const getBackgroundImageFilter = () => {
    const isBench = appState === 'bench';
    switch (effectiveTimeOfDay) {
      case 'morning':
        return isBench
          ? 'scale-105 blur-0 brightness-[0.95] contrast-[1.02]'
          : 'scale-100 blur-0 brightness-[1.05] contrast-[1.02]';
      case 'afternoon':
        return isBench
          ? 'scale-105 blur-0 brightness-[1.02] contrast-[1.04]'
          : 'scale-100 blur-0 brightness-[1.12] contrast-[1.04]';
      case 'sunset':
        return isBench
          ? 'scale-105 blur-0 brightness-[0.88] contrast-[1.08] hue-rotate-[-6deg]'
          : 'scale-100 blur-0 brightness-[0.98] contrast-[1.08] hue-rotate-[-6deg]';
      case 'night':
      default:
        return isBench
          ? 'scale-105 blur-0 brightness-[0.82] contrast-[1.10] hue-rotate-[-4deg]'
          : 'scale-100 blur-0 brightness-[0.90] contrast-[1.10] hue-rotate-[-4deg]';
    }
  };

  const getColorOverlayGradient = () => {
    switch (effectiveTimeOfDay) {
      case 'morning':
        return 'bg-gradient-to-t from-stone-950/60 via-amber-950/15 to-transparent';
      case 'afternoon':
        return 'bg-gradient-to-t from-stone-950/40 via-transparent to-transparent';
      case 'sunset':
        return 'bg-gradient-to-t from-stone-950/65 via-purple-950/20 to-orange-950/10';
      case 'night':
      default:
        return 'bg-gradient-to-t from-stone-950/70 via-stone-950/30 to-blue-950/15';
    }
  };

  const getColorTintClass = () => {
    switch (effectiveTimeOfDay) {
      case 'morning':
        return 'bg-amber-800/15 mix-blend-color-enhance';
      case 'afternoon':
        return 'bg-yellow-900/10 mix-blend-soft-light';
      case 'sunset':
        return 'bg-amber-900/30 mix-blend-color-burn';
      case 'night':
      default:
        return 'bg-amber-950/30 mix-blend-color-enhance';
    }
  };

  const getBulbGlowClass = () => {
    switch (effectiveTimeOfDay) {
      case 'morning':
        return 'bg-amber-400/25 blur-[100px]';
      case 'afternoon':
        return 'bg-amber-300/15 blur-[60px]';
      case 'sunset':
        return 'bg-amber-500/40 blur-[130px]';
      case 'night':
      default:
        return 'bg-amber-500/55 blur-[150px]';
    }
  };

  return (
    <div
      ref={appContainerRef}
      className="relative h-screen w-screen overflow-hidden bg-stone-950 font-sans text-stone-100 select-none"
    >
      {/* Background Visual Layer: Responsive 90s Sharma Ji Ki Chai Stall Image Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Responsive Background via <picture> for desktop, tablet, and mobile */}
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="/images/scene2/chai-tapri-desktop.png"
            type="image/png"
          />
          <source
            media="(min-width: 640px)"
            srcSet="/images/scene2/chai-tapri-tablet.png"
            type="image/png"
          />
          <img
            src="/images/scene2/chai-tapri-mobile.png"
            alt="Sharma Ji Chai Tapri Background"
            onError={(e) => {
              // Fallback to default background if custom images are not yet uploaded
              const target = e.currentTarget;
              if (target.src && !target.src.includes('sharma_chai_bg.jpg')) {
                target.src = '/sharma_chai_bg.jpg';
              }
            }}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ${getBackgroundImageFilter()}`}
          />
        </picture>

        {/* Warm Vintage Vignette & Color Overlay matching Time-of-Day */}
        <div className={`absolute inset-0 transition-all duration-1000 ${getColorOverlayGradient()}`} />
        <div className={`absolute inset-0 transition-all duration-1000 pointer-events-none ${getColorTintClass()}`} />

        {/* Ambient Warm Bulbs Overhead Glow with GSAP Flickering and Time-of-Day Intensity */}
        <div
          ref={ambientBulbRef}
          className={`absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-full max-w-4xl rounded-full transition-all duration-1000 pointer-events-none ${getBulbGlowClass()}`}
        />
      </div>

      {/* Interactive Steam & Particle Canvas Overlay */}
      <SteamCanvas
        activeState={appState}
        chaiLiquidLevel={1}
        isRainActive={ambientState.rain}
      />

      {/* 90s Vintage Sepia & Film Grain Filter Overlay with Time-of-Day Adaptability */}
      <VintageOverlay timeOfDay={effectiveTimeOfDay} />

      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* Top Bar: Active Chai Lovers Badge & Day-Night Mode Control */}
      <div className="fixed top-2.5 sm:top-3.5 inset-x-0 z-40 px-3 sm:px-6 flex items-center justify-between pointer-events-none">
        {/* Active Chai Lovers Badge with Glowing Green Dot */}
        <div className="pointer-events-auto">
          <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-stone-950/85 px-3 sm:px-3.5 py-1 sm:py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md">
            <div className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            </div>
            <span className="font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-stone-200">
              <strong className="text-emerald-400 font-bold">{activeChaiLovers}</strong> <span className="hidden xs:inline">CHAI LOVERS ACTIVE</span><span className="xs:hidden">ACTIVE</span>
            </span>
          </div>
        </div>

        {/* Day-Night Atmosphere Mode Control */}
        <DayNightControl
          timeMode={timeMode}
          effectiveTimeOfDay={effectiveTimeOfDay}
          onSelectMode={(mode) => setTimeMode(mode)}
        />
      </div>

      {/* Hidden YouTube IFrame Audio Stream Engine */}
      <YouTubePlayer
        ref={youtubePlayerRef}
        playlistId="PLfdfb0LKtKKs8IcyIvtsf_FfmJU-1pbI1"
        isPlaying={isPlaying}
        volume={volume}
        onTrackChange={(title) => {
          setCurrentTrackTitle(title);
          setCurrentTime(0);
        }}
        onPlaybackChange={(playing) => setIsPlaying(playing)}
        onTimeUpdate={(cur, dur) => {
          setCurrentTime(cur);
          setDuration(dur);
        }}
      />

      {/* Main View Scenes */}
      <main className="relative z-10 h-full w-full">
        {appState === 'arrival' ? (
          <SceneTapriArrival
            onOrderChai={handleOrderChai}
            isAudioActive={isPlaying}
          />
        ) : (
          <SceneBenchPOV
            onBackToArrival={handleBackToArrival}
            onNextTrack={handleNextTrack}
            onPrevTrack={handlePrevTrack}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            isPlaying={isPlaying}
            currentTrackTitle={currentTrackTitle}
            timeOfDay={effectiveTimeOfDay}
            isRainActive={ambientState.rain}
          />
        )}
      </main>

      {/* Fixed Glassmorphism Music Player - Appears ONLY when sitting on the wooden bench (appState === 'bench') */}
      {appState === 'bench' && (
        <GlassMusicPlayer
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          currentTrackTitle={currentTrackTitle}
          onNextTrack={handleNextTrack}
          onPrevTrack={handlePrevTrack}
          volume={volume}
          onChangeVolume={(v) => setVolume(v)}
          onOpenAmbientMixer={() => setIsAmbientMixerOpen(true)}
          onOpenPlaylist={() => setIsPlaylistOpen(true)}
          currentTime={currentTime}
          duration={duration}
          onSeek={(ratio) => youtubePlayerRef.current?.seekToRatio(ratio)}
        />
      )}

      {/* Ambient Sound Mixer Modal */}
      <AmbientMixerModal
        isOpen={isAmbientMixerOpen}
        onClose={() => setIsAmbientMixerOpen(false)}
        ambient={ambientState}
        onToggleAmbient={handleToggleAmbient}
      />

      {/* 90s Cassette Playlist Modal */}
      <PlaylistModal
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        onSelectTrack={handleSelectPlaylistTrack}
        currentTrackTitle={currentTrackTitle}
      />

      {/* PWA Offline Installation & Status Banner */}
      <PWAInstallBanner />

      {/* Bottom Footer: Made by Prashant Dasnur */}
      {appState === 'arrival' && (
        <div className="fixed bottom-1.5 left-1/2 z-30 -translate-x-1/2 text-center pointer-events-none w-full max-w-xs px-2">
          <p className="font-mono text-[11px] font-medium tracking-wide text-amber-200/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
            Made with ❤️ by <span className="font-bold text-amber-300">Prashant Dasnur</span>
          </p>
        </div>
      )}
    </div>
  );
}

