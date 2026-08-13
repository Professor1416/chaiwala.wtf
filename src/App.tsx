import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AppState, AmbientState } from './types';
import { audioEngine } from './utils/audioEngine';
import { SteamCanvas } from './components/SteamCanvas';
import { CustomCursor } from './components/CustomCursor';
import { YouTubePlayer, YouTubePlayerRef } from './components/YouTubePlayer';
import { GlassMusicPlayer } from './components/GlassMusicPlayer';
import { AmbientMixerModal } from './components/AmbientMixerModal';
import { SceneTapriArrival } from './components/SceneTapriArrival';
import { SceneBenchPOV } from './components/SceneBenchPOV';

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
  const [activeChaiLovers, setActiveChaiLovers] = useState(148);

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

  // GSAP Flickering effect for incandescent ambient street bulbs
  useEffect(() => {
    if (!ambientBulbRef.current) return;

    const bulbEl = ambientBulbRef.current;
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });

    timeline
      .to(bulbEl, { opacity: 0.85, duration: 0.15, ease: 'rough' })
      .to(bulbEl, { opacity: 0.4, duration: 0.08 })
      .to(bulbEl, { opacity: 1, duration: 0.12 })
      .to(bulbEl, { opacity: 0.7, duration: 0.2 })
      .to(bulbEl, { opacity: 0.95, duration: 0.05 })
      .to(bulbEl, { opacity: 0.3, duration: 0.04 })
      .to(bulbEl, { opacity: 1, duration: 0.25 })
      .to(bulbEl, { opacity: 0.8, duration: 0.4 });

    return () => {
      timeline.kill();
    };
  }, []);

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

  // GSAP Perspective Shift when ordering chai
  const handleOrderChai = () => {
    if (!appContainerRef.current) {
      setAppState('bench');
      setIsPlaying(true);
      return;
    }

    // GSAP Zoom & Perspective Animation
    gsap.to(appContainerRef.current, {
      scale: 1.15,
      filter: 'blur(8px)',
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        setAppState('bench');
        setIsPlaying(true);
        gsap.to(appContainerRef.current, {
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power2.out',
        });
      },
    });
  };

  const handleBackToArrival = () => {
    setIsPlaying(false);
    if (!appContainerRef.current) {
      setAppState('arrival');
      return;
    }

    gsap.to(appContainerRef.current, {
      scale: 0.9,
      filter: 'blur(6px)',
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        setAppState('arrival');
        gsap.to(appContainerRef.current, {
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power2.out',
        });
      },
    });
  };

  const handleNextTrack = () => {
    youtubePlayerRef.current?.nextTrack();
  };

  const handlePrevTrack = () => {
    youtubePlayerRef.current?.prevTrack();
  };

  const handleToggleAmbient = (key: keyof AmbientState) => {
    setAmbientState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div
      ref={appContainerRef}
      className="relative h-screen w-screen overflow-hidden bg-stone-950 font-sans text-stone-100 select-none"
    >
      {/* Background Visual Layer: Real 90s Sharma Ji Ki Chai Stall Image Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Main Background Image */}
        <div
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 ${
            appState === 'bench' ? 'scale-105 blur-[6px] brightness-75' : 'scale-100 blur-[2px] brightness-90'
          }`}
          style={{ backgroundImage: `url('/sharma_chai_bg.jpg')` }}
        />

        {/* Warm Vintage Vignette & Color Overlay matching Sharma Ji Ki Chai Theme */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/30" />
        <div className="absolute inset-0 bg-amber-950/20 mix-blend-color-enhance pointer-events-none" />

        {/* Ambient Warm Bulbs Overhead Glow with GSAP Flickering */}
        <div
          ref={ambientBulbRef}
          className="absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-full max-w-4xl rounded-full bg-amber-500/25 blur-[120px] pointer-events-none"
        />
      </div>

      {/* Interactive Steam & Particle Canvas Overlay */}
      <SteamCanvas
        activeState={appState}
        chaiLiquidLevel={1}
        isRainActive={ambientState.rain}
      />

      {/* Custom Mouse Cursor */}
      <CustomCursor />

      {/* Top Center: Active Chai Lovers Badge with Glowing Green Dot */}
      <div className="fixed top-2.5 left-1/2 z-40 -translate-x-1/2 pointer-events-auto">
        <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-stone-950/85 px-3.5 py-1 shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <div className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
          </div>
          <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-stone-200">
            <strong className="text-emerald-400 font-bold">{activeChaiLovers}</strong> CHAI LOVERS ACTIVE
          </span>
        </div>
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

      {/* Bottom Footer: Made by Prashant Dasnur */}
      <div className="fixed bottom-1.5 left-1/2 z-30 -translate-x-1/2 text-center pointer-events-none w-full max-w-xs px-2">
        <p className="font-mono text-[11px] font-medium tracking-wide text-amber-200/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
          Made with ❤️ by <span className="font-bold text-amber-300">Prashant Dasnur</span>
        </p>
      </div>
    </div>
  );
}
