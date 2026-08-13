import React from 'react';
import { Flame } from 'lucide-react';
import { ActualTimeOfDay } from '../../types';

interface TapriBackgroundProps {
  timeOfDay: ActualTimeOfDay;
}

export const TapriBackground: React.FC<TapriBackgroundProps> = React.memo(({ timeOfDay }) => {
  // Bulb intensity scaling
  const getBulbOpacity = () => {
    switch (timeOfDay) {
      case 'morning':
        return 0.6;
      case 'afternoon':
        return 0.3;
      case 'sunset':
        return 0.85;
      case 'night':
      default:
        return 1.0;
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between pointer-events-none select-none z-10">
      {/* Overhead Corrugated Tin Canopy Roof Frame */}
      <div className="relative w-full h-10 sm:h-14 bg-gradient-to-b from-stone-900 via-stone-850 to-amber-950/80 border-b-2 border-stone-700 shadow-2xl flex items-center justify-between px-4 sm:px-12">
        {/* Corrugated Tin Shadows */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.6)_1px,transparent_1px)] bg-[size:16px_100%] opacity-40" />

        {/* Hanging Snack Packets (Lays, Kurkure, Mathri) */}
        <div className="relative z-10 flex gap-2 sm:gap-4 -bottom-4 sm:-bottom-6">
          <div className="w-6 h-8 sm:w-8 sm:h-11 rounded-sm bg-red-600 border border-red-400/60 shadow-md flex items-center justify-center text-[7px] sm:text-[9px] font-black text-white transform -rotate-6">
            K
          </div>
          <div className="w-6 h-8 sm:w-8 sm:h-11 rounded-sm bg-yellow-500 border border-yellow-300/60 shadow-md flex items-center justify-center text-[7px] sm:text-[9px] font-black text-stone-900 transform rotate-3">
            L
          </div>
          <div className="w-6 h-8 sm:w-8 sm:h-11 rounded-sm bg-emerald-700 border border-emerald-400/60 shadow-md flex items-center justify-center text-[7px] sm:text-[9px] font-black text-amber-100 transform -rotate-3">
            M
          </div>
          <div className="hidden xs:flex w-6 h-8 sm:w-8 sm:h-11 rounded-sm bg-amber-600 border border-amber-300/60 shadow-md items-center justify-center text-[7px] sm:text-[9px] font-black text-stone-950 transform rotate-6">
            P
          </div>
        </div>

        {/* Overhead Hanging Incandescent Light Bulb */}
        <div className="relative z-20 flex flex-col items-center mx-auto -bottom-8 sm:-bottom-10">
          {/* Wire */}
          <div className="w-0.5 h-6 sm:h-8 bg-stone-900" />
          {/* Socket */}
          <div className="w-3 h-3 bg-stone-700 rounded-t-sm" />
          {/* Glowing Glass Bulb */}
          <div
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-300 border border-amber-100 shadow-[0_0_25px_rgba(245,158,11,0.9)] animate-pulse"
            style={{ opacity: getBulbOpacity() }}
          >
            {/* Filament glow */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-1.5 h-2 border-t-2 border-amber-100 rounded-full" />
            </div>
          </div>
          {/* Light Cone Overlay */}
          <div
            className="absolute top-10 w-64 sm:w-96 h-64 sm:h-80 bg-gradient-to-b from-amber-400/20 via-amber-500/10 to-transparent blur-xl pointer-events-none transform -translate-x-1/2 left-1/2 rounded-full"
            style={{ opacity: getBulbOpacity() }}
          />
        </div>

        {/* Right Side Hanging Snack Clip */}
        <div className="relative z-10 hidden sm:flex gap-3 -bottom-5">
          <div className="w-7 h-10 rounded-sm bg-blue-600 border border-blue-300/60 shadow-md flex items-center justify-center text-[8px] font-bold text-white transform rotate-3">
            BHU
          </div>
          <div className="w-7 h-10 rounded-sm bg-orange-600 border border-orange-300/60 shadow-md flex items-center justify-center text-[8px] font-bold text-white transform -rotate-2">
            CHI
          </div>
        </div>
      </div>

      {/* Middle Ground Tapri Counter & Back Wall */}
      <div className="relative my-auto w-full max-w-5xl mx-auto px-2 sm:px-6 flex items-end justify-between gap-2 sm:gap-6">
        {/* Left Wall Area: Handwritten Hindi Menu Board & Bollywood Poster */}
        <div className="hidden sm:flex flex-col gap-3 w-40 sm:w-52 shrink-0 pb-12">
          {/* Handwritten Hindi Menu Signboard */}
          <div className="rounded-xl border-2 border-amber-900/60 bg-amber-50/95 p-2.5 sm:p-3 text-stone-900 shadow-2xl transform -rotate-1">
            <div className="border-b border-amber-900/30 pb-1 text-center">
              <h4 className="font-serif font-black text-xs sm:text-sm text-red-700 tracking-wider">
                शर्मा जी की चाय
              </h4>
              <span className="text-[9px] font-mono text-stone-600 block">MENU • MUGHAL SARAI</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-[10px] sm:text-[11px] font-bold font-serif text-stone-800">
              <li className="flex justify-between border-b border-stone-200/80 pb-0.5">
                <span>कटिंग चाय</span>
                <span className="text-red-700">₹10</span>
              </li>
              <li className="flex justify-between border-b border-stone-200/80 pb-0.5">
                <span>अदरक इलायची</span>
                <span className="text-red-700">₹12</span>
              </li>
              <li className="flex justify-between border-b border-stone-200/80 pb-0.5">
                <span>बन मख्खन</span>
                <span className="text-red-700">₹15</span>
              </li>
              <li className="flex justify-between">
                <span>पारले-जी बिस्किट</span>
                <span className="text-red-700">₹5</span>
              </li>
            </ul>
          </div>

          {/* 90s Retro Bollywood Poster */}
          <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-1.5 shadow-xl transform rotate-2">
            <div className="rounded border border-amber-500/30 bg-gradient-to-br from-amber-950 via-stone-900 to-red-950 p-2 text-center text-[9px] font-serif">
              <span className="block text-amber-400 font-bold uppercase tracking-widest text-[8px]">
                CINEMA 1995
              </span>
              <h5 className="font-black text-amber-100 text-xs mt-0.5 text-red-500 drop-shadow">
                दिलवाले दुल्हनिया
              </h5>
              <p className="text-[8px] text-amber-200/80 mt-0.5 italic">"जा जी ले अपनी जिंदगी"</p>
            </div>
          </div>
        </div>

        {/* Center: Tapri Shelves & Stainless Steel Glasses Rack */}
        <div className="relative flex-1 flex flex-col items-center justify-end pb-8 sm:pb-12">
          {/* Wooden Shelf with Glass Jars */}
          <div className="w-full max-w-md h-3 bg-amber-900 border-t border-amber-600 rounded shadow-md relative flex items-end justify-around px-4 mb-2">
            {/* Biscuit Glass Jar 1 */}
            <div className="w-8 sm:w-10 h-10 sm:h-12 -top-10 relative rounded-t-lg border border-stone-400/50 bg-stone-200/20 backdrop-blur-xs flex flex-col items-center justify-center p-1 shadow-inner">
              <div className="w-full h-1 bg-amber-900 rounded-t" />
              <div className="text-[8px] font-bold text-amber-200 mt-1">PARLE</div>
              <div className="w-5 h-5 rounded-full bg-amber-600/60 mt-0.5" />
            </div>

            {/* Mathri Glass Jar 2 */}
            <div className="w-8 sm:w-10 h-10 sm:h-12 -top-10 relative rounded-t-lg border border-stone-400/50 bg-stone-200/20 backdrop-blur-xs flex flex-col items-center justify-center p-1 shadow-inner">
              <div className="w-full h-1 bg-amber-900 rounded-t" />
              <div className="text-[8px] font-bold text-amber-200 mt-1">MATHRI</div>
              <div className="w-5 h-5 rounded-full bg-yellow-600/60 mt-0.5" />
            </div>

            {/* Toffee Jar 3 */}
            <div className="w-7 sm:w-9 h-9 sm:h-11 -top-9 relative rounded-t-lg border border-stone-400/50 bg-stone-200/20 backdrop-blur-xs flex flex-col items-center justify-center p-1 shadow-inner">
              <div className="w-full h-1 bg-amber-900 rounded-t" />
              <div className="text-[7px] font-bold text-amber-200 mt-1">TOFFEE</div>
              <div className="w-4 h-4 rounded-full bg-red-600/60 mt-0.5" />
            </div>
          </div>

          {/* Stainless Steel / Aluminium Wire Glass Rack */}
          <div className="w-full max-w-sm h-12 border-b-4 border-stone-800 bg-stone-900/80 rounded-xl p-2 flex items-center justify-center gap-2 shadow-2xl border-t border-stone-700">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="w-3.5 sm:w-4 h-7 sm:h-8 rounded-b-md border border-stone-400/40 bg-stone-200/15 flex flex-col justify-end p-0.5 shadow"
                >
                  <div className="w-full h-2 bg-amber-800/60 rounded-b-xs" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

