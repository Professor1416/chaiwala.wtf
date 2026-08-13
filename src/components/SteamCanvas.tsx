import React, { useEffect, useRef } from 'react';

interface SteamCanvasProps {
  activeState: 'arrival' | 'bench';
  chaiLiquidLevel: number; // 0 to 1
  isRainActive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  color: string;
}

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
}

export const SteamCanvas: React.FC<SteamCanvasProps> = ({
  activeState,
  chaiLiquidLevel,
  isRainActive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep state values in refs to avoid destroying/re-creating animation loop
  const activeStateRef = useRef(activeState);
  const chaiLevelRef = useRef(chaiLiquidLevel);
  const isRainActiveRef = useRef(isRainActive);

  useEffect(() => {
    activeStateRef.current = activeState;
  }, [activeState]);

  useEffect(() => {
    chaiLevelRef.current = chaiLiquidLevel;
  }, [chaiLiquidLevel]);

  useEffect(() => {
    isRainActiveRef.current = isRainActive;
  }, [isRainActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const particles: Particle[] = [];
    const rainDrops: RainDrop[] = [];

    // Initialize rain drops (fewer drops if reduced motion)
    const dropCount = prefersReducedMotion ? 20 : 60;
    for (let i = 0; i < dropCount; i++) {
      rainDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 15 + Math.random() * 25,
        speed: prefersReducedMotion ? 4 + Math.random() * 6 : 8 + Math.random() * 12,
        alpha: 0.15 + Math.random() * 0.25,
      });
    }

    // Spawn steam particle
    const createSteamParticle = (originX: number, originY: number) => {
      const angle = (Math.random() - 0.5) * 0.8 - Math.PI / 2;
      const speed = prefersReducedMotion ? 0.2 + Math.random() * 0.5 : 0.5 + Math.random() * 1.2;
      particles.push({
        x: originX + (Math.random() - 0.5) * 20,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 4 + Math.random() * 12,
        alpha: 0,
        maxAlpha: 0.18 + Math.random() * 0.15,
        life: 0,
        maxLife: 100 + Math.random() * 120,
        color: '255, 235, 205',
      });
    };

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      const currentState = activeStateRef.current;
      const currentChaiLevel = chaiLevelRef.current;
      const currentRain = isRainActiveRef.current;

      // 1. Steam Sources depending on view
      if (currentState === 'bench') {
        // Chai glass steam location (bottom-center area of bench)
        const glassX = width * 0.5;
        const glassY = height * 0.65;

        // Only emit steam if chai is not empty
        if (currentChaiLevel > 0.1 && frameCount % 3 === 0) {
          createSteamParticle(glassX, glassY);
        }

        // Kettle steam from top-left background tapri stove
        if (frameCount % 4 === 0) {
          createSteamParticle(width * 0.22, height * 0.38);
        }
      } else {
        // Arrival view: central tapri stove steam
        if (frameCount % 3 === 0) {
          createSteamParticle(width * 0.5, height * 0.52);
        }
      }

      // Update & Draw Steam Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx + Math.sin(p.life * 0.04) * 0.4; // Wavy movement
        p.y += p.vy;
        p.radius += 0.18; // Expand as steam ascends

        // Fade in and fade out
        if (p.life < p.maxLife * 0.2) {
          p.alpha = (p.life / (p.maxLife * 0.2)) * p.maxAlpha;
        } else {
          p.alpha = (1 - p.life / p.maxLife) * p.maxAlpha;
        }

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, p.radius
        );
        gradient.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        gradient.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Atmospheric Rain Drops
      if (currentRain) {
        ctx.strokeStyle = 'rgba(255, 220, 180, 0.18)';
        ctx.lineWidth = 1.2;
        for (let i = 0; i < rainDrops.length; i++) {
          const drop = rainDrops[i];
          drop.y += drop.speed;
          drop.x += 1; // Slanted rain wind

          if (drop.y > height) {
            drop.y = -drop.length;
            drop.x = Math.random() * width;
          }

          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x + 2, drop.y + drop.length);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden="true"
    />
  );
};
