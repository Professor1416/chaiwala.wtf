import React, { useEffect, useRef } from 'react';
import { Flame } from 'lucide-react';
import gsap from 'gsap';

interface SharmaJiProps {
  onInteract?: () => void;
}

export const SharmaJi: React.FC<SharmaJiProps> = React.memo(({ onInteract }) => {
  const armRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyeLeftRef = useRef<SVGCircleElement>(null);
  const eyeRightRef = useRef<SVGCircleElement>(null);

  // GSAP animation for Sharma Ji's natural movement (stirring tea, head tilt, blinking)
  useEffect(() => {
    // 1. Arm stirring movement
    const armTimeline = gsap.timeline({ repeat: -1, yoyo: true });
    if (armRef.current) {
      armTimeline.to(armRef.current, {
        rotation: 8,
        transformOrigin: '0% 0%',
        duration: 1.8,
        ease: 'sine.inOut',
      });
    }

    // 2. Head subtle nod
    const headTimeline = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 2 });
    if (headRef.current) {
      headTimeline
        .to(headRef.current, {
          rotation: 3,
          transformOrigin: '50% 100%',
          duration: 2.2,
          ease: 'sine.inOut',
        })
        .to(headRef.current, {
          rotation: -2,
          duration: 1.8,
          ease: 'sine.inOut',
        });
    }

    // 3. Periodic eye blinking
    const blinkInterval = setInterval(() => {
      if (eyeLeftRef.current && eyeRightRef.current) {
        gsap.to([eyeLeftRef.current, eyeRightRef.current], {
          scaleY: 0.1,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          transformOrigin: '50% 50%',
        });
      }
    }, 4500);

    return () => {
      armTimeline.kill();
      headTimeline.kill();
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onInteract}
      aria-label="Talk to Sharma Ji"
      className="relative z-20 flex flex-col items-center pointer-events-auto cursor-pointer group focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 rounded-2xl p-1"
      title="Sharma Ji — Master Chaiwala"
    >
      {/* Sharma Ji Character SVG */}
      <div className="relative w-44 sm:w-56 h-52 sm:h-64 drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]">
        <svg viewBox="0 0 200 240" className="w-full h-full">
          {/* Body / Kurta */}
          <g id="body">
            {/* White/Off-white Traditional Kurta */}
            <path
              d="M 50 140 Q 100 130 150 140 L 165 240 L 35 240 Z"
              fill="#f5f5f4"
              stroke="#d6d3d1"
              strokeWidth="2"
            />
            {/* Gamcha / Red Cotton Towel over shoulders */}
            <path
              d="M 45 140 Q 100 160 155 140 C 160 180 150 220 145 240 L 125 240 L 138 170 Q 100 180 62 170 L 75 240 L 55 240 C 50 220 40 180 45 140 Z"
              fill="#dc2626"
            />
            {/* Gamcha Checks Pattern */}
            <path
              d="M 50 150 L 150 150 M 55 170 L 145 170 M 60 190 L 140 190"
              stroke="#b91c1c"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
          </g>

          {/* Head & Face Group */}
          <g id="head" ref={headRef}>
            {/* Neck */}
            <rect x="85" y="110" width="30" height="25" fill="#d97706" rx="4" />

            {/* Head Shape */}
            <ellipse cx="100" cy="80" rx="30" ry="36" fill="#f59e0b" />

            {/* Ears */}
            <circle cx="68" cy="82" r="6" fill="#d97706" />
            <circle cx="132" cy="82" r="6" fill="#d97706" />

            {/* Hair */}
            <path d="M 70 65 Q 100 40 130 65 Q 125 50 100 48 Q 75 50 70 65 Z" fill="#1c1917" />

            {/* Eyes */}
            <circle ref={eyeLeftRef} cx="86" cy="78" r="3.5" fill="#09090b" />
            <circle ref={eyeRightRef} cx="114" cy="78" r="3.5" fill="#09090b" />

            {/* Eyebrows */}
            <path d="M 80 71 Q 86 68 92 71" stroke="#09090b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 108 71 Q 114 68 120 71" stroke="#09090b" strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* Iconic Mustache */}
            <path
              d="M 78 92 Q 100 90 100 95 Q 100 90 122 92 Q 128 98 120 102 Q 100 98 100 100 Q 100 98 80 102 Q 72 98 78 92 Z"
              fill="#1c1917"
            />

            {/* Warm Friendly Smile under mustache */}
            <path d="M 90 104 Q 100 110 110 104" stroke="#78350f" strokeWidth="2" fill="none" />

            {/* Bindi / Tilak on forehead */}
            <circle cx="100" cy="62" r="2.5" fill="#dc2626" />
          </g>

          {/* Animated Arm & Brass Tea Ladle */}
          <g id="arm" ref={armRef}>
            {/* Sleeve */}
            <path d="M 148 142 L 175 175 L 160 185 L 138 152 Z" fill="#f5f5f4" stroke="#d6d3d1" />
            {/* Forearm */}
            <path d="M 175 175 L 190 200 L 180 206 L 162 182 Z" fill="#f59e0b" />
            {/* Hand holding Ladle */}
            <circle cx="188" cy="202" r="6" fill="#d97706" />
            {/* Long Brass Ladle Handle */}
            <line x1="188" y1="202" x2="140" y2="230" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
            {/* Ladle Cup */}
            <path d="M 132 225 Q 140 235 148 225 Z" fill="#d97706" />
          </g>
        </svg>

        {/* Sharma Ji Label Tag on Hover */}
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-stone-900/90 border border-amber-400 px-3 py-0.5 text-[10px] font-bold text-amber-300 font-mono whitespace-nowrap shadow-lg">
          👨‍🍳 Sharma Ji (Sharma Tapri)
        </div>
      </div>

      {/* Simmering Coal Stove & Brass Tea Kettle next to Sharma Ji */}
      <div className="relative -mt-16 sm:-mt-20 flex flex-col items-center">
        {/* Brass Kettle */}
        <div className="relative w-20 sm:w-24 h-16 sm:h-20">
          <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-lg">
            {/* Kettle Body */}
            <path
              d="M 20 30 Q 15 55 25 70 L 75 70 Q 85 55 80 30 Z"
              fill="url(#brassGradient)"
              stroke="#78350f"
              strokeWidth="2"
            />
            {/* Lid */}
            <ellipse cx="50" cy="30" rx="30" ry="8" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <circle cx="50" cy="22" r="4" fill="#92400e" />
            {/* Spout */}
            <path d="M 22 45 Q 5 35 10 25 L 16 28 Q 12 38 25 52 Z" fill="#b45309" stroke="#78350f" />
            {/* Handle */}
            <path d="M 30 22 C 30 0 70 0 70 22" fill="none" stroke="#451a03" strokeWidth="4" />

            <defs>
              <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Coal Stove Base with Glowing Orange Embers */}
        <div className="w-24 sm:w-28 h-8 rounded-b-xl border-t-2 border-amber-600 bg-stone-900 shadow-2xl flex items-center justify-center relative overflow-hidden">
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
            <span className="text-[9px] font-bold font-mono text-amber-400">COAL STOVE</span>
            <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>
          {/* Glowing ember glow inside stove */}
          <div className="absolute inset-0 bg-gradient-to-t from-red-600/30 via-orange-500/20 to-transparent pointer-events-none" />
        </div>
      </div>
    </button>
  );
});

