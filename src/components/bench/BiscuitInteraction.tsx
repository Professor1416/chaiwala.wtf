import React from 'react';

interface BiscuitInteractionProps {
  onEatBiscuit: () => void;
}

export const BiscuitInteraction: React.FC<BiscuitInteractionProps> = ({
  onEatBiscuit,
}) => {
  return (
    <button
      type="button"
      onClick={onEatBiscuit}
      aria-label="Eat Parle-G biscuit dipped in chai"
      data-cursor="CRUNCH BISCUIT 🍪"
      className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/40 bg-stone-900/90 p-3 sm:p-4 transition-all hover:border-amber-400 hover:bg-stone-800 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 shadow-xl w-full max-w-[170px]"
    >
      {/* Parle-G Packet Graphic */}
      <div className="relative flex h-20 sm:h-24 w-full flex-col items-center justify-center rounded-xl border-2 border-yellow-500/80 bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 p-2 shadow-2xl overflow-hidden">
        {/* Parle-G Yellow Wrapper Stripes */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%)] bg-[size:12px_12px]" />

        {/* Parle-G Iconic Text */}
        <div className="relative z-10 text-center">
          <span className="block font-black font-serif text-stone-950 text-sm sm:text-base tracking-wider drop-shadow-sm">
            Parle-G
          </span>
          <span className="block text-[8px] font-mono font-bold text-red-700 bg-amber-100/90 rounded px-1 mt-0.5">
            G MANE GENIUS • ₹5
          </span>
        </div>

        {/* Biscuit sticking out of wrapper */}
        <div className="absolute -bottom-2 -right-2 w-10 h-8 rounded-sm bg-amber-700 border-2 border-amber-500 flex items-center justify-center text-[8px] font-bold text-amber-200 transform rotate-12 shadow-lg">
          PARLE
        </div>
      </div>

      <div className="mt-2 text-center">
        <span className="text-xs sm:text-sm font-black text-amber-100 group-hover:text-amber-300 flex items-center gap-1 justify-center">
          Parle-G Biscuit 🍪
        </span>
        <span className="text-[10px] text-amber-400/80 font-mono block mt-0.5">
          TAP TO DIP & CRUNCH
        </span>
      </div>
    </button>
  );
};
