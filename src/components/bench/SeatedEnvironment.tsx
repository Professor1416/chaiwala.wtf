import React, { useEffect, useRef } from 'react';
import { ActualTimeOfDay } from '../../types';

interface SeatedEnvironmentProps {
  timeOfDay: ActualTimeOfDay;
  isRainActive?: boolean;
}

export const SeatedEnvironment: React.FC<SeatedEnvironmentProps> = React.memo(({
  timeOfDay,
  isRainActive = true,
}) => {
  const autoRickshawRef = useRef<HTMLDivElement>(null);

  // Periodic Auto-Rickshaw driving past in the background street
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const driveAuto = () => {
      const autoEl = autoRickshawRef.current;
      if (!autoEl) return;

      // Reset auto to right side out of screen
      autoEl.style.transition = 'none';
      autoEl.style.transform = 'translateX(100vw)';
      autoEl.style.opacity = '0.9';

      // Trigger transition to drive leftwards across background
      setTimeout(() => {
        if (!autoEl) return;
        autoEl.style.transition = 'transform 9s linear';
        autoEl.style.transform = 'translateX(-120vw)';
      }, 100);

      // Schedule next auto drive-by in 12-22 seconds
      const nextDelay = 12000 + Math.random() * 10000;
      timeoutId = setTimeout(driveAuto, nextDelay);
    };

    // Initial drive after 3 seconds
    timeoutId = setTimeout(driveAuto, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  // Time-of-day sky & lighting styles
  const getSkyGradient = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'from-slate-900 via-stone-850 to-amber-950/40';
      case 'afternoon':
        return 'from-slate-800 via-zinc-900 to-stone-900';
      case 'sunset':
        return 'from-stone-950 via-purple-950/60 to-orange-950/40';
      case 'night':
      default:
        return 'from-slate-950 via-stone-950 to-blue-950/30';
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Sky & Distant Atmosphere Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-b ${getSkyGradient()} opacity-90 transition-all duration-1000`} />

      {/* Distant Rainy Roadside Silhouettes (Buildings, trees, electric poles) */}
      <div className="absolute top-1/4 inset-x-0 h-1/2 opacity-30">
        <svg className="w-full h-full text-stone-900" preserveAspectRatio="none" viewBox="0 0 1000 300">
          {/* Distant building silhouettes */}
          <rect x="0" y="100" width="120" height="200" fill="currentColor" />
          <rect x="130" y="140" width="80" height="160" fill="currentColor" />
          <rect x="230" y="80" width="150" height="220" fill="currentColor" />
          <rect x="400" y="120" width="100" height="180" fill="currentColor" />
          <rect x="520" y="150" width="140" height="150" fill="currentColor" />
          <rect x="680" y="90" width="110" height="210" fill="currentColor" />
          <rect x="810" y="130" width="190" height="170" fill="currentColor" />

          {/* Electric wires & poles */}
          <line x1="0" y1="120" x2="1000" y2="135" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="0" y1="128" x2="1000" y2="142" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1="200" y1="50" x2="200" y2="300" stroke="currentColor" strokeWidth="4" />
          <line x1="750" y1="40" x2="750" y2="300" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      {/* Wet Road Asphalt with Streetlight Reflections */}
      <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-stone-950 via-stone-900/90 to-transparent">
        {/* Streetlight Glow Reflections on Wet Asphalt */}
        <div className="absolute bottom-10 left-1/4 w-64 h-24 bg-amber-500/10 blur-3xl rounded-full mix-blend-screen" />
        <div className="absolute bottom-16 right-1/3 w-80 h-28 bg-blue-500/10 blur-3xl rounded-full mix-blend-screen" />
        <div className="absolute bottom-4 left-2/3 w-48 h-20 bg-red-600/10 blur-2xl rounded-full mix-blend-screen" />

        {/* Wet Asphalt Texture Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_100%] opacity-20" />
      </div>

      {/* Animated Background Auto-Rickshaw Driving Past */}
      <div
        ref={autoRickshawRef}
        className="absolute bottom-[28%] right-0 w-36 sm:w-48 h-20 pointer-events-none opacity-0 z-1"
        style={{ transform: 'translateX(100vw)' }}
      >
        {/* Yellow & Black Iconic Auto-Rickshaw Silhouette */}
        <div className="relative w-full h-full">
          {/* Headlight Beam cast on wet road */}
          <div className="absolute top-6 -left-32 w-36 h-12 bg-gradient-to-l from-amber-300/40 via-amber-200/10 to-transparent blur-md transform -skew-x-12" />

          {/* Auto Body SVG */}
          <svg viewBox="0 0 160 80" className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            {/* Yellow Top Canopy */}
            <path d="M 20 25 Q 30 10 70 10 L 140 10 Q 150 10 155 25 L 155 38 L 20 38 Z" fill="#eab308" />
            {/* Black Lower Body */}
            <path d="M 10 38 L 155 38 L 150 65 L 20 65 Z" fill="#1c1917" />
            {/* Front Windshield */}
            <path d="M 22 24 L 50 24 L 45 36 L 22 36 Z" fill="#38bdf8" fillOpacity="0.4" />
            {/* Driver Silhouette */}
            <circle cx="40" cy="32" r="6" fill="#0f0f0f" />
            <path d="M 34 38 L 48 38 L 46 50 L 32 50 Z" fill="#0f0f0f" />
            {/* Wheels */}
            <circle cx="35" cy="65" r="10" fill="#09090b" stroke="#444" strokeWidth="2" />
            <circle cx="125" cy="65" r="10" fill="#09090b" stroke="#444" strokeWidth="2" />
            {/* Headlight */}
            <circle cx="12" cy="42" r="4" fill="#fef08a" />
            {/* Red Taillight */}
            <circle cx="154" cy="45" r="3" fill="#ef4444" />
          </svg>
        </div>
      </div>

      {/* Atmospheric Monsoon Rain Spray & Mist */}
      {isRainActive && (
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/20 via-amber-950/5 to-slate-950/30 pointer-events-none" />
      )}
    </div>
  );
});

