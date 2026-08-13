import React, { useState, useEffect } from 'react';
import {
  Coffee,
  Radio as RadioIcon,
  RotateCcw,
  Sparkles,
  Flame,
  Volume2,
  Quote,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface SceneBenchPOVProps {
  onBackToArrival: () => void;
  onNextTrack: () => void;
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
    quote: "Kharak chai, kadak baatein, aur 5 rupaye ki cutting!",
    sub: "Tapri Culture",
  },
];

export const SceneBenchPOV: React.FC<SceneBenchPOVProps> = ({
  onBackToArrival,
  onNextTrack,
}) => {
  const [chaiLevel, setChaiLevel] = useState(1); // 1 = full, 0 = empty
  const [sipsCount, setSipsCount] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [radioFreq, setRadioFreq] = useState(92.7);

  // Auto rotate nostalgic quotes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 5000);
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
    onNextTrack();
    showToast(`Tuned to ${nextF} FM — 90s Retro Track Switched! 📻`);
  };

  // Boil Kettle Action
  const handleBoilKettle = () => {
    audioEngine.playKettleWhistle();
    showToast("Brass Ketli whistling! Chai is boiling on coal stove 🫖🔥");
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-3 pt-16 sm:p-6 sm:pt-20 md:pt-20 select-none overflow-y-auto pb-48 sm:pb-32 md:pb-24">
      {/* Top Header: Back Button & Stats */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pt-1 sm:pt-2">
        <button
          onClick={() => {
            audioEngine.playGlassClink();
            onBackToArrival();
          }}
          data-cursor="OVERVIEW 🏛️"
          className="flex items-center gap-1.5 rounded-2xl border border-amber-500/40 bg-stone-900/90 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:border-amber-400 hover:bg-stone-800 shadow-lg"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400" />
          <span>Tapri Overview</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden sm:inline-block rounded-xl border border-red-700/50 bg-amber-100 px-2.5 py-1 text-[11px] sm:text-xs font-black text-red-700">
            शर्मा जी की चाय • ₹10
          </span>

          <div className="flex items-center gap-1 rounded-2xl border border-amber-500/20 bg-stone-900/80 px-2 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs text-amber-300 backdrop-blur-md">
            <Coffee className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-400" />
            <span>Sips: <strong className="text-white">{sipsCount}</strong></span>
          </div>

          <div className="flex items-center gap-1 rounded-2xl border border-amber-500/20 bg-stone-900/80 px-2 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs text-amber-300 backdrop-blur-md">
            <RadioIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-400" />
            <span>{radioFreq} FM</span>
          </div>
        </div>
      </div>

      {/* Center Toast Notification */}
      {toastMessage && (
        <div className="absolute top-28 sm:top-32 left-1/2 z-30 -translate-x-1/2 max-w-[90vw] text-center rounded-full border border-amber-400/80 bg-stone-950/90 px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-bold tracking-wide text-amber-200 shadow-[0_0_25px_rgba(245,158,11,0.5)] backdrop-blur-md animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Main Bench Table POV Surface */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2 sm:py-4">
        {/* Wooden Bench Plank Backdrop Card */}
        <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-amber-600/30 bg-gradient-to-b from-amber-950/60 via-stone-900/90 to-stone-950/95 p-4 sm:p-6 shadow-[0_25px_80px_rgba(0,0,0,0.95)] backdrop-blur-xl">
          {/* Wooden Grain Texture Lines */}
          <div className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Rotating Nostalgic Quote at Top of Bench */}
          <div className="relative mb-4 sm:mb-6 rounded-2xl border border-amber-500/20 bg-stone-950/60 p-3 sm:p-4 text-center backdrop-blur-sm transition-all">
            <Quote className="mx-auto h-4 w-4 sm:h-5 sm:w-5 text-amber-400/60" />
            <p className="mt-1 font-serif text-xs sm:text-base md:text-lg font-medium italic text-amber-100">
              "{NOSTALGIC_QUOTES[quoteIdx].quote}"
            </p>
            <p className="mt-1 text-[10px] sm:text-[11px] font-mono tracking-wider text-amber-400/70">
              — {NOSTALGIC_QUOTES[quoteIdx].sub}
            </p>
          </div>

          {/* Interactive Objects Placed on Wooden Bench */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 items-center">
            {/* Object 1: Cutting Chai Glass */}
            <div
              onClick={handleSipChai}
              data-cursor="SIP CHAI ☕"
              className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-stone-900/80 p-3.5 sm:p-4 transition-all hover:border-amber-400 hover:bg-stone-800/90 hover:scale-105 active:scale-95"
            >
              <div className="relative h-24 sm:h-28 w-14 sm:w-16 overflow-hidden rounded-b-xl rounded-t-sm border-2 border-stone-300/40 bg-stone-950/40 shadow-inner">
                {/* Chai Liquid Fill Level */}
                <div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-900 via-amber-700 to-amber-600 transition-all duration-500"
                  style={{ height: `${chaiLevel * 100}%` }}
                >
                  {/* Chai Milky Foam Top */}
                  <div className="h-2 w-full bg-amber-200/40 backdrop-blur-xs" />
                </div>
                {/* Glass Facet Lines */}
                <div className="absolute inset-0 flex justify-between px-1.5 opacity-20 pointer-events-none">
                  <div className="w-0.5 h-full bg-white" />
                  <div className="w-0.5 h-full bg-white" />
                  <div className="w-0.5 h-full bg-white" />
                </div>
              </div>

              <span className="mt-2.5 sm:mt-3 text-xs font-bold text-amber-200 group-hover:text-amber-300">
                Cutting Chai Glass ☕
              </span>
              <span className="text-[10px] text-amber-400/70 font-mono">
                {chaiLevel > 0 ? 'TAP TO SIP' : 'REFILL CHAI'}
              </span>
            </div>

            {/* Object 2: Vintage Transistor Radio */}
            <div
              onClick={handleTuneRadio}
              data-cursor="TUNE RADIO 📻"
              className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-stone-900/80 p-3.5 sm:p-4 transition-all hover:border-amber-400 hover:bg-stone-800/90 hover:scale-105 active:scale-95"
            >
              <div className="relative flex h-20 sm:h-24 w-full flex-col items-center justify-between rounded-xl border border-amber-500/40 bg-gradient-to-br from-stone-800 to-stone-900 p-2.5 sm:p-3 shadow-lg">
                {/* Speaker Grille */}
                <div className="flex w-full items-center justify-between">
                  <div className="h-8 sm:h-10 w-14 sm:w-16 rounded-md bg-stone-950 p-1 flex flex-col justify-between">
                    <div className="h-0.5 w-full bg-stone-700" />
                    <div className="h-0.5 w-full bg-stone-700" />
                    <div className="h-0.5 w-full bg-stone-700" />
                    <div className="h-0.5 w-full bg-stone-700" />
                  </div>
                  {/* Glowing Dial */}
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-amber-400/60 bg-stone-950 text-[9px] sm:text-[10px] font-mono text-amber-400 font-bold shadow-[0_0_10px_rgba(245,158,11,0.5)] group-hover:rotate-45 transition-transform">
                    {radioFreq}
                  </div>
                </div>
                <div className="w-full text-center text-[9px] sm:text-[10px] font-mono text-amber-300/80">
                  MURPHY RADIO • 1994
                </div>
              </div>

              <span className="mt-2.5 sm:mt-3 text-xs font-bold text-amber-200 group-hover:text-amber-300">
                Transistor Radio 📻
              </span>
              <span className="text-[10px] text-amber-400/70 font-mono">
                TAP TO TUNE STATIONS
              </span>
            </div>

            {/* Object 3: Parle-G Packet & Stove Ketli */}
            <div className="flex flex-col gap-2 sm:col-span-2 md:col-span-1">
              <div
                onClick={handleEatBiscuit}
                data-cursor="CRUNCH BISCUIT 🍪"
                className="group flex cursor-pointer items-center justify-between rounded-2xl border border-amber-500/30 bg-stone-900/80 p-2.5 sm:p-3 transition-all hover:border-amber-400 hover:bg-stone-800/90 hover:scale-105 active:scale-95 min-h-[44px]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
                    🍪
                  </div>
                  <div className="text-left">
                    <h5 className="text-xs font-bold text-amber-100">Parle-G Biscuit</h5>
                    <p className="text-[10px] text-amber-400/60">G - Mane Genius</p>
                  </div>
                </div>
              </div>

              <div
                onClick={handleBoilKettle}
                data-cursor="BOIL TEA 🫖"
                className="group flex cursor-pointer items-center justify-between rounded-2xl border border-amber-500/30 bg-stone-900/80 p-2.5 sm:p-3 transition-all hover:border-amber-400 hover:bg-stone-800/90 hover:scale-105 active:scale-95 min-h-[44px]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-amber-600/20 text-amber-400 font-bold text-xs border border-amber-500/30">
                    <Flame className="h-4 w-4 animate-pulse" />
                  </div>
                  <div className="text-left">
                    <h5 className="text-xs font-bold text-amber-100">Brass Coal Stove</h5>
                    <p className="text-[10px] text-amber-400/60">Simmering Ketli</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Keyboard Interactions Guide Bar (Desktop / Laptop Only) */}
      <div className="relative z-10 hidden md:flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-stone-400">
        <span className="rounded-xl border border-stone-800 bg-stone-950/80 px-2.5 py-1">
          Press <kbd className="text-amber-400 font-bold">[C]</kbd> to Sip Chai
        </span>
        <span className="rounded-xl border border-stone-800 bg-stone-950/80 px-2.5 py-1">
          Press <kbd className="text-amber-400 font-bold">[Space]</kbd> Play/Pause
        </span>
        <span className="rounded-xl border border-stone-800 bg-stone-950/80 px-2.5 py-1">
          Press <kbd className="text-amber-400 font-bold">[R]</kbd> Tune Radio
        </span>
        <span className="rounded-xl border border-stone-800 bg-stone-950/80 px-2.5 py-1">
          Press <kbd className="text-amber-400 font-bold">[B]</kbd> Crunch Biscuit
        </span>
      </div>
    </div>
  );
};
