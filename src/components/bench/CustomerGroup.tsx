import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomerGroup: React.FC = React.memo(() => {
  const customer1HeadRef = useRef<SVGGElement>(null);
  const customer2HeadRef = useRef<SVGGElement>(null);
  const customer1ArmRef = useRef<SVGGElement>(null);
  const customer2ArmRef = useRef<SVGGElement>(null);

  // Subtle natural conversations, sipping gestures, head nods
  useEffect(() => {
    // Customer 1 subtle head nodding while talking
    const head1Tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
    if (customer1HeadRef.current) {
      head1Tl
        .to(customer1HeadRef.current, { rotation: 4, transformOrigin: '50% 100%', duration: 1.2, ease: 'sine.inOut' })
        .to(customer1HeadRef.current, { rotation: -2, duration: 1.0, ease: 'sine.inOut' })
        .to(customer1HeadRef.current, { rotation: 0, duration: 0.8, ease: 'sine.inOut' });
    }

    // Customer 2 listening and nodding in agreement
    const head2Tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2 });
    if (customer2HeadRef.current) {
      head2Tl
        .to(customer2HeadRef.current, { rotation: -5, transformOrigin: '50% 100%', duration: 1.4, ease: 'sine.inOut' })
        .to(customer2HeadRef.current, { rotation: 2, duration: 1.1, ease: 'sine.inOut' })
        .to(customer2HeadRef.current, { rotation: 0, duration: 0.9, ease: 'sine.inOut' });
    }

    // Customer 1 taking a sip of chai occasionally
    const sip1Tl = gsap.timeline({ repeat: -1, repeatDelay: 6 });
    if (customer1ArmRef.current) {
      sip1Tl
        .to(customer1ArmRef.current, { y: -12, rotation: -8, transformOrigin: '0% 100%', duration: 1.5, ease: 'power1.inOut' })
        .to(customer1ArmRef.current, { y: -12, rotation: -8, duration: 1.2 }) // Hold at mouth
        .to(customer1ArmRef.current, { y: 0, rotation: 0, duration: 1.5, ease: 'power1.inOut' });
    }

    // Customer 2 making a hand gesture while speaking
    const gesture2Tl = gsap.timeline({ repeat: -1, repeatDelay: 8 });
    if (customer2ArmRef.current) {
      gesture2Tl
        .to(customer2ArmRef.current, { rotation: 10, transformOrigin: '100% 100%', duration: 1.2, ease: 'sine.inOut' })
        .to(customer2ArmRef.current, { rotation: 0, duration: 1.2, ease: 'sine.inOut' });
    }

    return () => {
      head1Tl.kill();
      head2Tl.kill();
      sip1Tl.kill();
      gesture2Tl.kill();
    };
  }, []);

  return (
    <div className="relative z-15 pointer-events-none select-none flex flex-col items-center">
      {/* Side Bench Container */}
      <div className="relative w-36 xs:w-44 sm:w-60 h-36 xs:h-44 sm:h-52 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]">
        <svg viewBox="0 0 220 200" className="w-full h-full">
          {/* Side Wooden Bench Structure */}
          <path d="M 10 160 L 210 160 L 210 175 L 10 175 Z" fill="#451a03" stroke="#270e02" strokeWidth="2" />
          <line x1="30" y1="175" x2="30" y2="200" stroke="#270e02" strokeWidth="6" />
          <line x1="190" y1="175" x2="190" y2="200" stroke="#270e02" strokeWidth="6" />

          {/* CUSTOMER 1 (Left Person, facing profile right toward Customer 2) */}
          <g id="customer1">
            {/* Body / Sweater */}
            <path d="M 30 110 Q 60 105 80 115 L 85 160 L 25 160 Z" fill="#1e3a8a" stroke="#172554" strokeWidth="1.5" />
            {/* Muffler / Scarf around neck */}
            <path d="M 40 110 Q 55 120 70 110 L 65 130 L 45 130 Z" fill="#991b1b" />

            {/* Head Profile */}
            <g id="cust1Head" ref={customer1HeadRef}>
              <ellipse cx="52" cy="85" rx="16" ry="20" fill="#d97706" />
              {/* Ear */}
              <circle cx="42" cy="87" r="3.5" fill="#b45309" />
              {/* Hair / Cap */}
              <path d="M 36 78 Q 50 62 66 74 Z" fill="#18181b" />
              <path d="M 34 78 Q 52 66 68 78 Z" fill="#27272a" />
              {/* Nose & Mustache profile */}
              <path d="M 66 84 L 72 88 L 65 91 Z" fill="#d97706" />
              <path d="M 62 92 Q 68 91 66 95 Z" fill="#18181b" />
            </g>

            {/* Arm holding Cutting Chai Glass */}
            <g id="cust1Arm" ref={customer1ArmRef}>
              <path d="M 65 122 L 80 135 L 72 145 Z" fill="#1e3a8a" />
              <circle cx="80" cy="135" r="4" fill="#d97706" />
              {/* Small Cutting Chai Glass */}
              <rect x="78" y="125" width="6" height="10" rx="1" fill="#fef08a" fillOpacity="0.8" stroke="#ca8a04" strokeWidth="1" />
              <rect x="78" y="129" width="6" height="6" fill="#92400e" />
            </g>
          </g>

          {/* CUSTOMER 2 (Right Person, facing profile left toward Customer 1) */}
          <g id="customer2">
            {/* Body / Jacket */}
            <path d="M 135 115 Q 160 105 185 110 L 195 160 L 130 160 Z" fill="#064e3b" stroke="#022c22" strokeWidth="1.5" />

            {/* Head Profile */}
            <g id="cust2Head" ref={customer2HeadRef}>
              <ellipse cx="162" cy="82" rx="16" ry="20" fill="#b45309" />
              {/* Ear */}
              <circle cx="172" cy="84" r="3.5" fill="#92400e" />
              {/* Hair */}
              <path d="M 148 76 Q 162 62 176 74 Z" fill="#09090b" />
              {/* Glasses frame */}
              <circle cx="155" cy="82" r="5" fill="none" stroke="#ca8a04" strokeWidth="1.5" />
            </g>

            {/* Arm gesturing or holding tea */}
            <g id="cust2Arm" ref={customer2ArmRef}>
              <path d="M 140 125 L 125 138 L 132 148 Z" fill="#064e3b" />
              <circle cx="125" cy="138" r="4" fill="#b45309" />
              {/* Small Chai Glass */}
              <rect x="121" y="130" width="6" height="10" rx="1" fill="#fef08a" fillOpacity="0.8" stroke="#ca8a04" strokeWidth="1" />
              <rect x="121" y="134" width="6" height="6" fill="#92400e" />
            </g>
          </g>
        </svg>

        {/* Small Ambient Tag */}
        <div className="text-center font-mono text-[9px] text-amber-300/60 tracking-widest mt-0.5">
          TAPRI FRIENDS • CHAI PE CHARCHA
        </div>
      </div>
    </div>
  );
});

