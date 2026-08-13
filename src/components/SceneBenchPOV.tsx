import React, { useState, useEffect } from 'react';
import {
  Coffee,
  Radio as RadioIcon,
  Quote,
  ArrowLeft,
  Flame,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { ActualTimeOfDay } from '../types';
import { SeatedEnvironment } from './bench/SeatedEnvironment';
import { TapriBackground } from './bench/TapriBackground';
import { SharmaJi } from './bench/SharmaJi';
import { CustomerGroup } from './bench/CustomerGroup';
import { ForegroundBench } from './bench/ForegroundBench';
import { ChaiInteraction } from './bench/ChaiInteraction';
import { RadioInteraction } from './bench/RadioInteraction';
import { BiscuitInteraction } from './bench/BiscuitInteraction';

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
    quote: "Garam chai ki pyali ho, koi usse pilane wali ho...",
    sub: "90s Bollywood Cassette Lines",
  },
  {
    quote: "Ek cutting chai aur do doston ki baatein... yahi toh 90s tha.",
    sub: "Sharma Tapri Memories",
  },
  {
    quote: "Pockets were empty, but hearts were full of dreams.",
    sub: "Every 90s College Group",
  },
  {
    quote: "Chai me dip karke Parle-G tut ke gira... heartbreak before heartbreak was a thing!",
    sub: "The Great Parle-G Tragedy",
  },
  {
    quote: "Radio pe Kishore Da, haath me garam glass, aur shaam ki baarish.",
    sub: "Monsoon Evening Vibe",
  },
  {
    quote: "Kadak chai, kadak baatein, aur 5 rupaye ki cutting!",
    sub: "Tapri Culture",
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
      // Refill
      setChaiLevel(1);
      audioEngine.playGlassClink();
      showToast("Fresh Cutting Chai Refilled! ☕🔥");
    } else {
      setChaiLevel((prev) => Math.max(0, prev - 0.25));
      const sipsText = [
        "Ah! Kadak Cardamom Chai! ☕",
        "Slurp... Pure 90s Nostalgia! ✨",
        "Garam Chai Ki Pyali! 🎵",
        "Almost finished... tap to refill!",
      ];
      showToast(sipsText[Math.floor(Math.random() * sipsText.length)]);
    }
  };

  // Eat Biscuit Action
  const handleEatBiscuit = () => {
    audioEngine.playBiscuitCrunch();
    showToast("CRUNCH! Parle-G dipped in hot chai! 🍪");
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
    <div className="relative flex h-full w-full flex-col justify-between p-2 pt-14 sm:p-6 sm:pt-20 select-none overflow-hidden pb-48 sm:pb-32">
      {/* 1. LAYER 0: BACKGROUND STREET ENVIRONMENT */}
      <SeatedEnvironment timeOfDay={timeOfDay} isRainActive={isRainActive} />

      {/* 2. LAYER 1: TAPRI STRUCTURE & BACK WALL */}
      <TapriBackground timeOfDay={timeOfDay} />

      {/* TOP HEADER CONTROLS & HUD OVERLAY */}
      <div className="relative z-40 flex flex-wrap items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playGlassClink();
            onBackToArrival();
          }}
          aria-label="Stand up and view tapri overview"
          data-cursor="STAND UP 🏛️"
          className="flex items-center gap-1.5 rounded-2xl border border-amber-500/40 bg-stone-900/90 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:border-amber-400 hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xl"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400" />
          <span>STAND UP / TAPRI OVERVIEW</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden sm:inline-block rounded-xl border border-red-700/50 bg-amber-100 px-2.5 py-1 text-xs font-black text-red-700">
            शर्मा जी की चाय • ₹10
          </span>

          <div className="flex items-center gap-1 rounded-2xl border border-amber-500/20 bg-stone-900/80 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs text-amber-300 backdrop-blur-md">
            <Coffee className="h-3.5 w-3.5 text-amber-400" />
            <span>Sips: <strong className="text-white">{sipsCount}</strong></span>
          </div>

          <div className="flex items-center gap-1 rounded-2xl border border-amber-500/20 bg-stone-900/80 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs text-amber-300 backdrop-blur-md">
            <RadioIcon className="h-3.5 w-3.5 text-amber-400" />
            <span>{radioFreq} FM</span>
          </div>
        </div>
      </div>

      {/* CENTER TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="absolute top-24 sm:top-28 left-1/2 z-50 -translate-x-1/2 max-w-[90vw] text-center rounded-full border border-amber-400/90 bg-stone-950/95 px-4 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-bold tracking-wide text-amber-200 shadow-[0_0_30px_rgba(245,158,11,0.6)] backdrop-blur-md animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* 3. LAYER 2: MIDDLE-GROUND SHARMA JI & OTHER CUSTOMERS */}
      <div className="relative z-20 my-auto w-full max-w-6xl mx-auto flex items-end justify-between px-2 sm:px-8">
        {/* Left Side: Other Customers on Bench */}
        <CustomerGroup />

        {/* Center-Right: Sharma Ji behind Counter */}
        <SharmaJi onInteract={handleInteractSharmaJi} />
      </div>

      {/* NOSTALGIC QUOTE OVERHEAD BENCH TABLE */}
      <div className="relative z-30 mx-auto max-w-xl w-full px-2 mb-2">
        <div className="rounded-2xl border border-amber-500/30 bg-stone-950/80 p-2.5 sm:p-3 text-center backdrop-blur-md transition-all shadow-lg">
          <Quote className="mx-auto h-3.5 w-3.5 text-amber-400/70" />
          <p className="mt-0.5 font-serif text-xs sm:text-sm font-medium italic text-amber-100">
            "{NOSTALGIC_QUOTES[quoteIdx].quote}"
          </p>
          <p className="mt-0.5 text-[9px] sm:text-[10px] font-mono tracking-wider text-amber-400/80">
            — {NOSTALGIC_QUOTES[quoteIdx].sub}
          </p>
        </div>
      </div>

      {/* 4. LAYER 3: FOREGROUND BENCH TABLE & INTERACTIVE OBJECTS */}
      <ForegroundBench>
        <div className="grid grid-cols-3 gap-2 sm:gap-6 items-center justify-items-center w-full max-w-3xl">
          {/* Chai Glass Interaction */}
          <ChaiInteraction chaiLevel={chaiLevel} onSipChai={handleSipChai} />

          {/* Transistor Radio Interaction */}
          <RadioInteraction
            radioFreq={radioFreq}
            isPlaying={isPlaying}
            currentTrackTitle={currentTrackTitle}
            onTuneRadio={handleTuneRadio}
            onTogglePlay={onTogglePlay}
          />

          {/* Parle-G Biscuit Interaction */}
          <BiscuitInteraction onEatBiscuit={handleEatBiscuit} />
        </div>
      </ForegroundBench>
    </div>
  );
};
