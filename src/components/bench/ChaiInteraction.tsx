import React from 'react';
import { Coffee } from 'lucide-react';

interface ChaiInteractionProps {
  chaiLevel: number; // 0 to 1
  onSipChai: () => void;
}

export const ChaiInteraction: React.FC<ChaiInteractionProps> = ({
  chaiLevel,
  onSipChai,
}) => {
  return (
    <button
      type="button"
      onClick={onSipChai}
      aria-label={chaiLevel > 0.1 ? "Take a sip of cutting chai" : "Refill cutting chai"}
      data-cursor="SIP CHAI ☕"
      className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/40 bg-stone-900/90 p-3 sm:p-4 transition-all hover:border-amber-400 hover:bg-stone-800 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 shadow-xl w-full max-w-[170px]"
    >
      {/* Cutting Chai Glass Graphic */}
      <div className="relative h-28 sm:h-32 w-16 sm:w-20 overflow-hidden rounded-b-xl rounded-t-sm border-2 border-stone-300/50 bg-stone-950/50 shadow-2xl">
        {/* Chai Liquid Fill Level */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-950 via-amber-700 to-amber-600 transition-all duration-500"
          style={{ height: `${chaiLevel * 100}%` }}
        >
          {/* Milky Foam Layer */}
          <div className="h-2.5 w-full bg-amber-200/50 backdrop-blur-xs flex items-center justify-center">
            <div className="w-4 h-1 bg-amber-100/60 rounded-full animate-pulse" />
          </div>
        </div>

        {/* Glass Facet Lines */}
        <div className="absolute inset-0 flex justify-between px-2 opacity-30 pointer-events-none">
          <div className="w-0.5 h-full bg-white" />
          <div className="w-0.5 h-full bg-white" />
          <div className="w-0.5 h-full bg-white" />
        </div>

        {/* Glass Highlight Reflection */}
        <div className="absolute top-0 right-1 w-2 h-full bg-gradient-to-b from-white/30 via-transparent to-white/10 pointer-events-none transform skew-x-6" />
      </div>

      <div className="mt-2 text-center">
        <span className="text-xs sm:text-sm font-black text-amber-100 group-hover:text-amber-300 flex items-center gap-1 justify-center">
          <Coffee className="w-3.5 h-3.5 text-amber-400" />
          Cutting Chai ☕
        </span>
        <span className="text-[10px] text-amber-400/80 font-mono block mt-0.5">
          {chaiLevel > 0.1 ? 'TAP TO SIP' : 'TAP TO REFILL 🫖'}
        </span>
      </div>
    </button>
  );
};
