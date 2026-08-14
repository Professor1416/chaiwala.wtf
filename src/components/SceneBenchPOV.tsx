import React, { useState, useEffect } from 'react';
import {
  Coffee,
  Radio as RadioIcon,
  Quote,
  ArrowLeft,
  Cookie,
  Sliders,
  ChevronUp,
  X,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { ActualTimeOfDay } from '../types';

interface SceneBenchPOVProps {
  onBackToArrival: () => void;
  onNextTrack: () => void;
  onPrevTrack?: () => void;
  onTogglePlay?: () => void;
  isPlaying?: boolean;
  currentTrackTitle?: string;
  timeOfDay?: ActualTimeOfDay;
  isRainActive?: boolean;
}

const NOSTALGIC_QUOTES = [
  {
    quote: 'Garam chai ki pyali ho, koi usse pilane wali ho...',
    sub: '90s Bollywood Cassette Lines',
  },
  {
    quote: 'Ek cutting chai aur do doston ki baatein... yahi toh 90s tha.',
    sub: 'Sharma Tapri Memories',
  },
  {
    quote: 'Pockets were empty, but hearts were full of dreams.',
    sub: 'Every 90s College Group',
  },
  {
    quote: 'Chai me dip karke Parle-G tut ke gira... heartbreak before heartbreak was a thing!',
    sub: 'The Great Parle-G Tragedy',
  },
  {
    quote: 'Radio pe Kishore Da, haath me garam glass, aur shaam ki baarish.',
    sub: 'Monsoon Evening Vibe',
  },
  {
    quote: 'Kadak chai, kadak baatein, aur 5 rupaye ki cutting!',
    sub: 'Tapri Culture',
  },
];

export const SceneBenchPOV: React.FC<SceneBenchPOVProps> = ({
  onBackToArrival,
  onNextTrack,
  onPrevTrack,
  onTogglePlay,
  isPlaying = false,
  currentTrackTitle = '90s Hindi Retro & Lo-Fi Nostalgia',
  timeOfDay = 'night',
  isRainActive = true,
}) => {
  const [chaiLevel, setChaiLevel] = useState(1); // 1 = full, 0 = empty
  const [sipsCount, setSipsCount] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [radioFreq, setRadioFreq] = useState(98.3);
  const [biscuitEaten, setBiscuitEaten] = useState(0);

  // Mobile Progressive Disclosure state
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
  const [activeMobileItem, setActiveMobileItem] = useState<'chai' | 'radio' | 'biscuit' | null>(null);

  // Auto rotate nostalgic quotes every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Sip Chai Action
  const handleSipChai = () => {
    audioEngine.playSipSound();
    setSipsCount((prev) => prev + 1);

    if (chaiLevel <= 0.2) {
      setChaiLevel(1);
      audioEngine.playGlassClink();
      showToast('Fresh Cutting Chai Refilled! ☕🔥');
    } else {
      setChaiLevel((prev) => Math.max(0, prev - 0.25));
      const sipsText = [
        'Ah! Kadak Cardamom Chai! ☕',
        'Slurp... Pure 90s Nostalgia! ✨',
        'Garam Chai Ki Pyali! 🎵',
        'Almost finished... tap to refill! 🫖',
      ];
      showToast(sipsText[Math.floor(Math.random() * sipsText.length)]);
    }
  };

  // Eat Biscuit Action
  const handleEatBiscuit = () => {
    audioEngine.playBiscuitCrunch();
    setBiscuitEaten((prev) => prev + 1);
    showToast('CRUNCH! Parle-G dipped in hot cutting chai! 🍪✨');
  };

  // Tune Radio Action
  const handleTuneRadio = () => {
    audioEngine.playRadioStatic();
    const freqs = [92.7, 93.5, 98.3, 104.0, 107.8];
    const nextF = freqs[(freqs.indexOf(radioFreq) + 1) % freqs.length];
    setRadioFreq(nextF);

    if (!isPlaying && onTogglePlay) {
      onTogglePlay();
    } else {
      onNextTrack();
    }
    showToast(`Tuned to ${nextF} FM — 90s Retro Track Switched! 📻`);
  };

  // Interact with Sharma Ji
  const handleInteractSharmaJi = () => {
    audioEngine.playKettleWhistle();
    showToast('Sharma Ji: "Aapki chai ekdum kadak banayi hai babuji!" 🫖✨');
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-2 pt-12 sm:p-6 sm:pt-20 select-none overflow-y-auto sm:overflow-hidden pb-44 sm:pb-36">
      {/* TOP HEADER CONTROLS & HUD OVERLAY */}
      <div className="relative z-40 flex items-center justify-between gap-1.5 px-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playGlassClink();
            onBackToArrival();
          }}
          aria-label="Stand up and view tapri overview"
          data-cursor="STAND UP 🏛️"
          className="flex items-center gap-1 sm:gap-1.5 rounded-full sm:rounded-2xl border border-amber-500/40 bg-stone-950/80 px-2.5 py-1 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:border-amber-400 hover:bg-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl"
        >
          <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 text-amber-400" />
          <span className="hidden xs:inline">STAND UP / TAPRI OVERVIEW</span>
          <span className="xs:hidden">STAND UP</span>
        </button>

        <div className="flex items-center gap-1 sm:gap-2">
          <span className="hidden sm:inline-block rounded-xl border border-red-700/50 bg-amber-100 px-2.5 py-1 text-xs font-black text-red-700 shadow-md">
            शर्मा जी की चाय • ₹10
          </span>

          <div className="flex items-center gap-1 rounded-full sm:rounded-2xl border border-amber-500/30 bg-stone-950/80 px-2 py-0.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs text-amber-300 backdrop-blur-md shadow-md">
            <Coffee className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-400" />
            <span>
              Sips: <strong className="text-white">{sipsCount}</strong>
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-full sm:rounded-2xl border border-amber-500/30 bg-stone-950/80 px-2 py-0.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs text-amber-300 backdrop-blur-md shadow-md">
            <RadioIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-400" />
            <span>{radioFreq} FM</span>
          </div>
        </div>
      </div>

      {/* CENTER TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="absolute top-16 sm:top-28 left-1/2 z-50 -translate-x-1/2 max-w-[90vw] text-center rounded-full border border-amber-400/90 bg-stone-950/95 px-3.5 py-1.5 sm:px-6 sm:py-2.5 text-[11px] sm:text-sm font-bold tracking-wide text-amber-200 shadow-[0_0_30px_rgba(245,158,11,0.6)] backdrop-blur-md animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* MID-GROUND INTERACTIVE HOTSPOT: SHARMA JI & STEAMING KETTLE */}
      <div className="relative z-20 my-1 sm:my-auto w-full max-w-4xl mx-auto flex items-center justify-center pointer-events-none">
        <button
          type="button"
          onClick={handleInteractSharmaJi}
          aria-label="Interact with Sharma Ji"
          data-cursor="SHARMA JI 👨‍🍳"
          className="pointer-events-auto group relative flex items-center gap-1.5 sm:gap-2 rounded-full border border-amber-500/30 bg-stone-950/70 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-amber-200 backdrop-blur-sm transition-all hover:border-amber-400 hover:bg-stone-900/90 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-lg"
        >
          <div className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
          </div>
          <span>👨‍🍳 Sharma Ji</span>
          <span className="text-[9px] sm:text-[10px] text-amber-400/80 font-mono group-hover:text-amber-300">
            • Tap for Chai
          </span>
        </button>
      </div>

      {/* NOSTALGIC QUOTE / SHAYARI OVERHEAD BENCH (Moved slightly upward on mobile) */}
      <div className="relative z-20 mx-auto max-w-md w-full px-2 mb-2 sm:mb-1 -mt-1 sm:mt-0 pointer-events-none">
        <div className="rounded-xl sm:rounded-2xl border border-amber-500/20 bg-stone-950/60 p-1.5 sm:p-2.5 text-center backdrop-blur-sm transition-all shadow-md">
          <Quote className="mx-auto h-2.5 w-2.5 sm:h-3 sm:w-3 text-amber-400/70" />
          <p className="mt-0.5 font-serif text-[10px] sm:text-xs font-medium italic text-amber-100/95 line-clamp-2">
            "{NOSTALGIC_QUOTES[quoteIdx].quote}"
          </p>
          <p className="mt-0.5 text-[7px] sm:text-[9px] font-mono tracking-wider text-amber-400/80">
            — {NOSTALGIC_QUOTES[quoteIdx].sub}
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. MOBILE PROGRESSIVE DISCLOSURE VIEW (< sm screen, 640px)               */}
      {/* (Positioned slightly upward with ample clearance from bottom music player)*/}
      {/* ========================================================================= */}
      <div className="sm:hidden relative z-30 w-full max-w-sm mx-auto px-1 mb-4 sm:mb-0">
        {/* If Mobile "More" Panel is CLOSED -> Show only 1 Primary Cutting Chai button + More button */}
        {!isMobileMoreOpen ? (
          <div className="flex items-center justify-between gap-2">
            {/* Primary Tapri Interaction: Cutting Chai */}
            <button
              type="button"
              onClick={handleSipChai}
              aria-label="Take a sip of cutting chai"
              className="flex-1 flex items-center justify-between gap-2 rounded-full border border-amber-500/40 bg-stone-950/80 px-3 py-1.5 backdrop-blur-md transition-all active:scale-95 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/50">
                  <Coffee className="h-4 w-4 text-amber-300 animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-amber-100">Cutting Chai ☕</span>
                  <span className="text-[9px] font-mono text-amber-400/90">
                    {chaiLevel > 0.1 ? 'Tap to Sip' : 'Tap to Refill'}
                  </span>
                </div>
              </div>

              {/* Mini Level Gauge */}
              <div className="w-12 bg-stone-800 rounded-full h-1.5 overflow-hidden border border-stone-700">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${chaiLevel * 100}%` }}
                />
              </div>
            </button>

            {/* "Explore / More" Button for Secondary Interactions */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playCassetteClick();
                setIsMobileMoreOpen(true);
              }}
              aria-label="Explore more tapri interactions"
              className="flex items-center gap-1 rounded-full border border-amber-500/40 bg-stone-950/80 px-3 py-2 text-xs font-semibold text-amber-300 backdrop-blur-md transition-all active:scale-95 shadow-lg"
            >
              <Sliders className="h-3.5 w-3.5 text-amber-400" />
              <span>More</span>
              <ChevronUp className="h-3 w-3 text-amber-400" />
            </button>
          </div>
        ) : (
          /* When Mobile "More" Panel is OPEN -> Compact secondary interaction bar */
          <div className="rounded-2xl border border-amber-500/40 bg-stone-950/90 p-2.5 backdrop-blur-lg shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-1.5 mb-2">
              <span className="text-[11px] font-mono font-bold text-amber-300 tracking-wider">
                TAPRI INTERACTIONS
              </span>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playCassetteClick();
                  setIsMobileMoreOpen(false);
                  setActiveMobileItem(null);
                }}
                className="p-1 text-stone-400 hover:text-amber-300 rounded-full"
                aria-label="Close interaction panel"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 Compact Action Pills */}
            <div className="grid grid-cols-3 gap-1.5">
              {/* Chai */}
              <button
                type="button"
                onClick={() => {
                  handleSipChai();
                  setActiveMobileItem('chai');
                }}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all active:scale-95 ${
                  activeMobileItem === 'chai'
                    ? 'border-amber-400 bg-amber-500/30'
                    : 'border-amber-500/20 bg-stone-900/60'
                }`}
              >
                <Coffee className="h-4 w-4 text-amber-300 mb-0.5" />
                <span className="text-[11px] font-bold text-white">Chai</span>
                <span className="text-[8px] font-mono text-amber-300/80">Sips: {sipsCount}</span>
              </button>

              {/* Radio */}
              <button
                type="button"
                onClick={() => {
                  handleTuneRadio();
                  setActiveMobileItem('radio');
                }}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all active:scale-95 ${
                  activeMobileItem === 'radio'
                    ? 'border-amber-400 bg-amber-500/30'
                    : 'border-amber-500/20 bg-stone-900/60'
                }`}
              >
                <RadioIcon className={`h-4 w-4 mb-0.5 ${isPlaying ? 'text-emerald-400 animate-pulse' : 'text-amber-300'}`} />
                <span className="text-[11px] font-bold text-white">Radio</span>
                <span className="text-[8px] font-mono text-amber-300/80">{radioFreq} FM</span>
              </button>

              {/* Biscuit */}
              <button
                type="button"
                onClick={() => {
                  handleEatBiscuit();
                  setActiveMobileItem('biscuit');
                }}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all active:scale-95 ${
                  activeMobileItem === 'biscuit'
                    ? 'border-yellow-400 bg-yellow-500/30'
                    : 'border-yellow-500/20 bg-stone-900/60'
                }`}
              >
                <Cookie className="h-4 w-4 text-yellow-300 mb-0.5" />
                <span className="text-[11px] font-bold text-white">Parle-G</span>
                <span className="text-[8px] font-mono text-yellow-300/80">Crunched: {biscuitEaten}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 2. TABLET & DESKTOP FULL HOTSPOT VIEW (≥ sm screen, 640px)                */}
      {/* ========================================================================= */}
      <div className="hidden sm:block relative z-30 w-full max-w-4xl mx-auto px-2">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 items-center justify-items-center w-full">
          {/* 1. CHAI GLASS HOTSPOT */}
          <button
            type="button"
            onClick={handleSipChai}
            aria-label={chaiLevel > 0.1 ? 'Take a sip of cutting chai' : 'Refill cutting chai'}
            data-cursor="SIP CHAI ☕"
            className="group relative flex w-full max-w-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/40 bg-stone-950/85 p-2.5 sm:p-3.5 backdrop-blur-md transition-all hover:border-amber-400 hover:bg-stone-900/90 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl"
          >
            {/* Pulsing Target Indicator */}
            <div className="relative flex items-center justify-center mb-1">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-amber-400/60 bg-amber-500/20 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.5)] group-hover:scale-110 group-hover:bg-amber-500/30 transition-transform">
                <Coffee className="h-5 w-5 sm:h-6 sm:w-6 text-amber-300 animate-pulse" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
              </span>
            </div>

            <span className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300 text-center">
              Cutting Chai ☕
            </span>

            {/* Chai fill level meter */}
            <div className="w-full bg-stone-800 rounded-full h-1.5 my-1 overflow-hidden border border-stone-700">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${chaiLevel * 100}%` }}
              />
            </div>

            <span className="text-[9px] sm:text-[10px] text-amber-400/90 font-mono">
              {chaiLevel > 0.1 ? 'TAP TO SIP' : 'TAP TO REFILL 🫖'}
            </span>
          </button>

          {/* 2. TRANSISTOR RADIO HOTSPOT */}
          <button
            type="button"
            onClick={handleTuneRadio}
            aria-label={isPlaying ? 'Tune transistor radio station' : 'Turn on transistor radio'}
            data-cursor="TUNE RADIO 📻"
            className="group relative flex w-full max-w-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/50 bg-stone-950/85 p-2.5 sm:p-3.5 backdrop-blur-md transition-all hover:border-amber-400 hover:bg-stone-900/90 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl"
          >
            {/* Pulsing Target Indicator */}
            <div className="relative flex items-center justify-center mb-1">
              <div
                className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border ${
                  isPlaying
                    ? 'border-amber-400 bg-amber-500/30 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.7)]'
                    : 'border-stone-600 bg-stone-800 text-stone-400'
                } group-hover:scale-110 transition-transform`}
              >
                <RadioIcon className={`h-5 w-5 sm:h-6 sm:w-6 ${isPlaying ? 'animate-pulse' : ''}`} />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                    isPlaying ? 'bg-emerald-400' : 'bg-amber-400'
                  } opacity-75`}
                />
                <span
                  className={`relative inline-flex rounded-full h-3 w-3 ${
                    isPlaying ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
              </span>
            </div>

            <span className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300 text-center">
              Murphy Radio 📻
            </span>

            <span className="text-[10px] sm:text-xs font-mono font-bold text-amber-300 my-0.5">
              {radioFreq} FM • {isPlaying ? 'ON AIR 🔴' : 'OFF'}
            </span>

            <span className="text-[9px] sm:text-[10px] text-amber-400/90 font-mono">
              TAP TO TUNE
            </span>
          </button>

          {/* 3. PARLE-G BISCUIT HOTSPOT */}
          <button
            type="button"
            onClick={handleEatBiscuit}
            aria-label="Eat Parle-G biscuit dipped in chai"
            data-cursor="CRUNCH BISCUIT 🍪"
            className="group relative flex w-full max-w-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/40 bg-stone-950/85 p-2.5 sm:p-3.5 backdrop-blur-md transition-all hover:border-amber-400 hover:bg-stone-900/90 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl"
          >
            {/* Pulsing Target Indicator */}
            <div className="relative flex items-center justify-center mb-1">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-yellow-500/60 bg-yellow-500/20 text-yellow-300 shadow-[0_0_15px_rgba(234,179,8,0.5)] group-hover:scale-110 group-hover:bg-yellow-500/30 transition-transform">
                <Cookie className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-300 animate-pulse" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500" />
              </span>
            </div>

            <span className="text-xs sm:text-sm font-bold text-amber-100 group-hover:text-amber-300 text-center">
              Parle-G 🍪
            </span>

            <span className="text-[10px] sm:text-xs font-mono text-yellow-400/90 my-0.5">
              Crunched: <strong>{biscuitEaten}</strong>
            </span>

            <span className="text-[9px] sm:text-[10px] text-amber-400/90 font-mono">
              TAP TO DIP & CRUNCH
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
