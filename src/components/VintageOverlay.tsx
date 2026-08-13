import React from 'react';
import { ActualTimeOfDay } from '../types';

interface VintageOverlayProps {
  timeOfDay?: ActualTimeOfDay;
}

export const VintageOverlay: React.FC<VintageOverlayProps> = ({ timeOfDay = 'night' }) => {
  const getFilterStyle = () => {
    switch (timeOfDay) {
      case 'morning':
        return {
          backdropFilter: 'sepia(0.12) contrast(1.02) saturate(1.05)',
          vignetteOpacity: 'opacity-30',
          grainOpacity: '0.08',
        };
      case 'afternoon':
        return {
          backdropFilter: 'sepia(0.05) contrast(1.00) saturate(1.02)',
          vignetteOpacity: 'opacity-20',
          grainOpacity: '0.05',
        };
      case 'sunset':
        return {
          backdropFilter: 'sepia(0.18) contrast(1.04) saturate(1.12) hue-rotate(-6deg)',
          vignetteOpacity: 'opacity-40',
          grainOpacity: '0.10',
        };
      case 'night':
      default:
        return {
          backdropFilter: 'sepia(0.15) contrast(1.05) saturate(1.08) hue-rotate(-3deg)',
          vignetteOpacity: 'opacity-50',
          grainOpacity: '0.12',
        };
    }
  };

  const currentConfig = getFilterStyle();

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none">
      {/* 90s Sepia Tone & Warm Vintage Color Grade Overlay */}
      <div 
        className="absolute inset-0 bg-amber-950/10 mix-blend-color-burn transition-all duration-1000" 
        style={{
          backdropFilter: currentConfig.backdropFilter,
        }}
      />

      {/* 90s Roadside Vignette Edge Darkening */}
      <div 
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(15,8,4,0.65)_100%)] transition-opacity duration-1000 ${currentConfig.vignetteOpacity}`} 
      />

      {/* Subtle Analog Film Grain / Noise Overlay */}
      <svg className="absolute inset-0 h-full w-full mix-blend-overlay transition-opacity duration-1000" style={{ opacity: currentConfig.grainOpacity }}>
        <filter id="vintage-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.80"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#vintage-film-grain)" />
      </svg>
    </div>
  );
};

