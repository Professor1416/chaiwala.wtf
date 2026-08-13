import React, { useEffect, useRef } from 'react';

interface ForegroundBenchProps {
  children?: React.ReactNode;
}

export const ForegroundBench: React.FC<ForegroundBenchProps> = ({ children }) => {
  const benchRef = useRef<HTMLDivElement>(null);

  // Subtle 2.5D Mouse Parallax effect on the foreground wooden table
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const bench = benchRef.current;
      if (!bench) return;

      const { innerWidth, innerHeight } = window;
      const xRatio = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const yRatio = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1

      // Subtle tilt
      const rotateX = -yRatio * 2.5; // Slight tilt
      const rotateY = xRatio * 2.5;

      bench.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${yRatio * 4}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={benchRef}
      className="relative z-30 w-full max-w-5xl mx-auto transition-transform duration-200 ease-out pointer-events-auto"
    >
      {/* Wooden Table/Bench Foreground Surface */}
      <div className="relative w-full rounded-t-3xl border-t-4 border-amber-700/60 bg-gradient-to-b from-amber-950 via-stone-900 to-stone-950 p-4 sm:p-6 shadow-[0_-20px_50px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Wood Grain Texture Pattern Overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:12px_12px]" />

        {/* Wet Wood Gloss Sheen & Incandescent Reflections */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-amber-400/20 via-amber-500/5 to-transparent blur-md" />

        {/* Water Droplets on Wet Wood Surface */}
        <div className="pointer-events-none absolute top-2 left-10 w-2 h-2 rounded-full bg-amber-200/30 blur-xs shadow-inner" />
        <div className="pointer-events-none absolute top-4 right-20 w-3 h-2 rounded-full bg-amber-200/25 blur-xs shadow-inner" />
        <div className="pointer-events-none absolute top-3 left-1/3 w-2.5 h-1.5 rounded-full bg-amber-100/30 blur-xs" />

        {/* Outer Wooden Bevel Edges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-amber-500/40" />

        {/* Interactive Foreground Bench Objects Container */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
};
