import React from 'react';
import { Coffee, Radio, Sparkles, Volume2, Flame, Utensils } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface SceneTapriArrivalProps {
  onOrderChai: () => void;
  isAudioActive: boolean;
}

export const SceneTapriArrival: React.FC<SceneTapriArrivalProps> = ({
  onOrderChai,
}) => {
  const handleOrderClick = () => {
    audioEngine.playGlassClink();
    onOrderChai();
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between p-3 pt-16 sm:p-6 sm:pt-20 md:pt-20 text-center select-none overflow-y-auto">
      {/* Authentic Weathered Signboard: शर्मा जी की चाय / SHARMA JI KI CHAI */}
      <div className="relative z-10 mt-1 sm:mt-2 flex flex-col items-center animate-fade-in w-full max-w-xl">
        {/* Tin Canopy Frame Header */}
        <div className="relative w-full rounded-2xl border-2 border-stone-700 bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100 p-3 sm:p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)] text-stone-900 border-amber-900/40">
          {/* Wood frame edge effect */}
          <div className="absolute inset-0 rounded-2xl border-4 border-amber-950/20 pointer-events-none" />

          <div className="flex flex-col items-center justify-center">
            {/* Hindi Devanagari Title */}
            <h1 className="font-serif text-2xl xs:text-3xl sm:text-5xl font-black tracking-wider text-red-700 drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]">
              शर्मा जी की चाय
            </h1>
            {/* English Title */}
            <h2 className="mt-0.5 font-mono text-sm xs:text-base sm:text-2xl font-bold tracking-widest text-slate-800 border-t border-red-800/30 pt-0.5 px-2 sm:px-4">
              SHARMA JI KI CHAI
            </h2>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] font-semibold text-stone-600 px-1 sm:px-2 font-mono border-t border-stone-300 pt-1.5">
            <span>ESTD. 1994 • LUCKNOW TAPRI</span>
            <span className="flex items-center gap-1 text-red-700 font-bold">
              <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-red-600" /> MASALA CHAI
            </span>
          </div>
        </div>

        <p className="mt-2.5 text-xs sm:text-sm text-amber-200/90 font-serif italic max-w-md drop-shadow px-2">
          "Garam cutting chai, doston ki baatein, aur 90s cassette radio ki dhun..."
        </p>
      </div>

      {/* Main Interactive Center Area: Sharma Ji's Tapri & Order Chai CTA */}
      <div className="relative z-10 my-4 sm:my-auto flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 max-w-4xl w-full px-2">
        {/* Left Side Highlight: Authentic Stall Items Badge (Desktop / Tablet) */}
        <div className="hidden lg:flex flex-col gap-3 text-left">
          <div className="rounded-2xl border border-amber-500/30 bg-stone-900/80 p-3.5 backdrop-blur-md text-xs text-amber-200">
            <span className="font-bold text-amber-400 block mb-1">🫖 Authentic Ketli & Ladle</span>
            <p className="text-stone-400 text-[11px]">Brass kettle simmering cardamom & ginger tea on coal stove.</p>
          </div>
          <div className="rounded-2xl border border-amber-500/30 bg-stone-900/80 p-3.5 backdrop-blur-md text-xs text-amber-200">
            <span className="font-bold text-amber-400 block mb-1">🥛 Glass Jars & Milk Tin</span>
            <p className="text-stone-400 text-[11px]">Fresh milk tins, Parle-G, and salty Mathri cookies on the counter.</p>
          </div>
        </div>

        {/* Center Card: Order Chai Button with POV Switch */}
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
          className="group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-amber-500/50 bg-gradient-to-b from-stone-900/90 via-stone-950/95 to-stone-900/95 p-5 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.95)] backdrop-blur-2xl transition-all duration-500 hover:scale-[1.02] hover:border-amber-400 hover:shadow-[0_30px_80px_rgba(245,158,11,0.35)] focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 max-w-sm w-full"
        >
          {/* Glowing Bulb */}
          <div className="mx-auto mb-3 sm:mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-amber-400/60 bg-gradient-to-br from-amber-500/30 to-amber-700/30 text-amber-300 shadow-[0_0_35px_rgba(245,158,11,0.7)] group-hover:scale-110 transition-transform">
            <Coffee className="h-7 w-7 sm:h-8 sm:w-8 text-amber-300 animate-bounce" />
          </div>

          <h3 className="text-lg sm:text-xl font-black tracking-wide text-amber-100 group-hover:text-amber-300">
            ORDER CHAI & SIT
          </h3>
          <p className="mt-1 text-xs text-stone-300 font-serif">
            Shift POV directly to the wooden bench at Sharma Ji's counter
          </p>

          {/* Special Order Action Visual CTA */}
          <div
            className="mt-4 sm:mt-5 w-full rounded-2xl border border-amber-400 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 py-3 sm:py-3.5 px-4 sm:px-6 font-extrabold text-stone-950 shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all group-hover:shadow-[0_0_40px_rgba(245,158,11,0.9)] flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <Coffee className="h-4 w-4 sm:h-5 sm:w-5 fill-stone-950" />
            <span>SIT ON WOODEN BENCH</span>
          </div>

          <p className="mt-2.5 text-[10px] sm:text-[11px] text-amber-300/70 font-mono tracking-wider">
            TAP TO ENTER FULL BENCH EXPERIENCE
          </p>
        </div>

        {/* Right Side: Authentic Price Signboard matching image (MASALA CHAI ₹10) */}
        <div className="flex flex-col items-center">
          <div className="rounded-2xl border-2 border-stone-800 bg-amber-50 p-3 sm:p-4 text-stone-900 shadow-xl w-32 sm:w-36 text-center transform sm:rotate-2">
            <span className="block text-[10px] sm:text-xs font-black uppercase tracking-wider text-red-700 border-b border-stone-300 pb-1">
              MASALA CHAI
            </span>
            <span className="block text-2xl sm:text-3xl font-black text-stone-900 mt-1">
              ₹10
            </span>
            <span className="block text-[9px] sm:text-[10px] font-mono text-stone-600 mt-0.5">
              PER CUTTING
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Floating Memories Pills */}
      <div className="relative z-10 mt-2 mb-4 sm:mb-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-stone-300 font-mono px-2">
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-1 text-amber-300">
          👨‍🍳 Sharma Ji Chaiwala
        </span>
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-1 text-amber-300">
          📻 90s Cassette Radio
        </span>
        <span className="rounded-full border border-amber-500/30 bg-stone-950/80 px-2.5 py-1 text-amber-300">
          🌧️ Monsoon Rain Ambience
        </span>
      </div>
    </div>
  );
};

