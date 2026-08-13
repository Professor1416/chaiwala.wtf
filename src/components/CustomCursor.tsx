import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none" aria-hidden="true">
      {/* Static Cutting Chai Glass Cursor */}
      <div
        ref={cursorRef}
        className="absolute top-0 left-0 flex items-center justify-center pointer-events-none"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        {/* SVG Cutting Chai Glass */}
        <svg
          width="28"
          height="34"
          viewBox="0 0 28 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        >
          {/* Glass Outer Rim */}
          <path
            d="M3 4 C 3 2, 25 2, 25 4 L 21 30 C 21 32, 7 32, 7 30 Z"
            fill="rgba(255, 255, 255, 0.2)"
            stroke="#f59e0b"
            strokeWidth="1.5"
          />
          {/* Chai Tea Fill */}
          <path
            d="M5 12 L 23 12 L 20 29 C 20 30.5, 8 30.5, 8 29 Z"
            fill="#92400e"
          />
          {/* Chai Foam Line */}
          <line x1="5" y1="12" x2="23" y2="12" stroke="#fef3c7" strokeWidth="2" />
          {/* Glass Vertical Facets */}
          <line x1="10" y1="5" x2="11" y2="28" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Glass Pointer Tip Dot */}
          <circle cx="14" cy="2" r="1.5" fill="#fef3c7" />
        </svg>
      </div>
    </div>
  );
};


