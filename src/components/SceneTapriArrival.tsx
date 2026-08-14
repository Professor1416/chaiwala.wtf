import React, { useState, useEffect } from 'react';
import { Coffee, Quote } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface SceneTapriArrivalProps {
  onOrderChai: () => void;
  isAudioActive: boolean;
}

const SAYARIS = [
  'Garam cutting chai, doston ki baatein, aur 90s cassette radio ki dhun...',
  'Ek pyali chai me hazaron yaadein aur be-fiza baatein...',
  'Shaam ki baarish, Sharma Ji ki kadak chai, aur sukoon bhari 90s shaam.',
  'Pockets were empty, but hearts were full of dreams and steaming chai.',
];

export const SceneTapriArrival: React.FC<SceneTapriArrivalProps> = ({
  onOrderChai,
}) => {
  const [sayariIdx, setSayariIdx] = useState(0);

  // Subtle rotation of nostalgic sayari every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSayariIdx((prev) => (prev + 1) % SAYARIS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleOrderClick = () => {
    audioEngine.playGlassClink();
    onOrderChai();
  };

  const handleSignClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playGlassClink();
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between p-3 pt-14 sm:p-6 sm:pt-20 text-center select-none overflow-y-auto">
      {/* Top spacer to guarantee physical background signboard 'SHARMA JI KI CHAI' is unobstructed */}
      <div className="w-full h-2 sm:h-8" />

      {/* Main Center Interaction: Centered "ORDER CHAI & SIT" & Price Placard */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-3 sm:gap-6 max-w-xl w-full px-2">
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
          {/* Primary Centered Action Card: ORDER CHAI & SIT */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleOrderClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOrderClick();
              }
            }}
            aria-label="Sit on wooden bench and order chai"
            data-cursor="ORDER CHAI ☕"
            className="group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-amber-500/50 bg-gradient-to-b from-stone-900/90 via-stone-950/95 to-stone-900/95 p-4 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.95)] backdrop-blur-2xl transition-all duration-500 hover:scale-[1.02] hover:border-amber-400 hover:shadow-[0_30px_80px_rgba(245,158,11,0.35)] focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 max-w-sm w-full"
          >
            {/* Glowing Icon Container */}
            <div className="mx-auto mb-2.5 sm:mb-4 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-amber-400/60 bg-gradient-to-br from-amber-500/30 to-amber-700/30 text-amber-300 shadow-[0_0_35px_rgba(245,158,11,0.7)] group-hover:scale-110 transition-transform">
              <Coffee className="h-6 w-6 sm:h-8 sm:w-8 text-amber-300 animate-bounce" />
            </div>

            {/* Exact Required Title */}
            <h3 className="text-base sm:text-xl font-black tracking-wide text-amber-100 group-hover:text-amber-300">
              ORDER CHAI & SIT
            </h3>

            {/* Exact Required Description */}
            <p className="mt-1 text-[11px] sm:text-xs text-stone-300 font-serif leading-relaxed">
              Shift POV directly to the wooden bench at Sharma Ji's counter
            </p>

            {/* Exact Required Primary Button */}
            <div className="mt-3.5 sm:mt-5 w-full rounded-2xl border border-amber-400 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 py-2.5 sm:py-3.5 px-4 sm:px-6 font-extrabold text-stone-950 shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all group-hover:shadow-[0_0_40px_rgba(245,158,11,0.9)] flex items-center justify-center gap-2 text-xs sm:text-base">
              <Coffee className="h-4 w-4 sm:h-5 sm:w-5 fill-stone-950" />
              <span>SIT ON WOODEN BENCH</span>
            </div>

            {/* MOBILE ONLY: Embedded Roadside Price Tag in lower portion of card */}
            <div
              onClick={handleSignClick}
              className="sm:hidden mt-2.5 mx-auto animate-roadside-sign inline-flex items-center justify-center gap-2 rounded-xl border border-amber-800/50 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 px-3 py-1 text-stone-900 shadow-md border-t-2 border-t-red-700"
            >
              <span className="text-[8px] font-black uppercase tracking-wider text-red-700 font-mono">
                MASALA CHAI
              </span>
              <span className="text-xs font-black text-stone-950 font-mono">
                ₹10
              </span>
              <span className="text-[7px] font-mono font-bold text-stone-600 uppercase">
                PER CUTTING
              </span>
            </div>

            {/* Exact Required Supporting Text */}
            <p className="mt-2 text-[9px] sm:text-[11px] text-amber-300/80 font-mono tracking-wider">
              TAP TO ENTER FULL BENCH EXPERIENCE
            </p>
          </div>

          {/* DESKTOP ONLY: Authentic Roadside Price Placard placed outside the card */}
          <div
            onClick={handleSignClick}
            title="Sharma Ji's Authentic Cutting Chai: ₹10"
            className="hidden sm:block animate-roadside-sign cursor-pointer select-none transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <div className="relative rounded-2xl border-2 border-amber-900/60 bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100 p-2.5 sm:p-3 text-stone-900 shadow-[0_10px_30px_rgba(0,0,0,0.8)] w-28 sm:w-32 text-center border-t-4 border-t-red-800">
              {/* Hanging string / pin indicator */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-3 w-1.5 bg-stone-700 rounded-t-sm" />
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 h-1.5 w-3 rounded-full bg-stone-500" />

              <span className="block text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-red-700 border-b border-stone-300/80 pb-0.5 font-mono">
                MASALA CHAI
              </span>
              <span className="block text-2xl sm:text-3xl font-black text-stone-950 my-0.5 tracking-tight">
                ₹10
              </span>
              <span className="block text-[8px] sm:text-[9px] font-mono font-bold text-stone-600 uppercase tracking-wider">
                PER CUTTING
              </span>
            </div>
          </div>
        </div>

        {/* Repositioned Sayari / Quote Card */}
        <div className="w-full max-w-md mt-1 sm:mt-2 px-2 animate-fade-in">
          <div className="rounded-2xl border border-amber-500/30 bg-stone-950/80 px-3.5 py-1.5 sm:px-5 sm:py-2.5 backdrop-blur-md shadow-lg transition-all">
            <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-0.5">
              <Quote className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 opacity-80" />
              <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-amber-400/90 font-bold">
                Tapri Nostalgia
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-amber-100 font-serif italic line-clamp-2 drop-shadow">
              "{SAYARIS[sayariIdx]}"
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Memories Pills */}
      <div className="relative z-10 mt-1 mb-3 sm:mb-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs text-stone-300 font-mono px-2">
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-0.5 sm:py-1 text-amber-300 backdrop-blur-sm">
          👨‍🍳 Sharma Ji Chaiwala
        </span>
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-0.5 sm:py-1 text-amber-300 backdrop-blur-sm">
          📻 90s Cassette Radio
        </span>
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-0.5 sm:py-1 text-amber-300 backdrop-blur-sm">
          🌧️ Monsoon Rain Ambience
        </span>
      </div>
    </div>
  );
};
