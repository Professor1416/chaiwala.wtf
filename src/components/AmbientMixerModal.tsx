import React from 'react';
import { CloudRain, Flame, Radio, Volume2, X, Sparkles, Utensils } from 'lucide-react';
import { AmbientState } from '../types';
import { audioEngine } from '../utils/audioEngine';

interface AmbientMixerModalProps {
  isOpen: boolean;
  onClose: () => void;
  ambient: AmbientState;
  onToggleAmbient: (key: keyof AmbientState) => void;
}

export const AmbientMixerModal: React.FC<AmbientMixerModalProps> = ({
  isOpen,
  onClose,
  ambient,
  onToggleAmbient,
}) => {
  if (!isOpen) return null;

  const sounds = [
    {
      key: 'rain' as const,
      label: 'Monsoon Rain',
      desc: 'Soft rain patter on the tapri tin roof',
      icon: CloudRain,
      active: ambient.rain,
      triggerSound: () => audioEngine.playGlassClink(),
    },
    {
      key: 'boilingTea' as const,
      label: 'Boiling Tea Ketli',
      desc: 'Brass kettle simmering with cardamom chai',
      icon: Flame,
      active: ambient.boilingTea,
      triggerSound: () => audioEngine.playKettleWhistle(),
    },
    {
      key: 'radioStatic' as const,
      label: 'Radio Static Tune',
      desc: '90s frequency tuning crackle',
      icon: Radio,
      active: ambient.radioStatic,
      triggerSound: () => audioEngine.playRadioStatic(),
    },
    {
      key: 'streetTraffic' as const,
      label: 'Street Ambience',
      desc: 'Faraway scooter horn & 90s street chatter',
      icon: Utensils,
      active: ambient.streetTraffic,
      triggerSound: () => audioEngine.playGlassClink(),
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tapri Ambient Soundscape Mixer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-amber-500/30 bg-stone-900/95 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-amber-400" />
            <h3 className="text-lg font-bold text-amber-100">Tapri Ambient Soundscape</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ambient soundscape modal"
            className="rounded-xl border border-stone-700 bg-stone-800 p-1.5 text-stone-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {sounds.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => {
                  s.triggerSound();
                  onToggleAmbient(s.key);
                }}
                aria-pressed={s.active}
                aria-label={`Toggle ${s.label}`}
                data-cursor="TOGGLE 🔊"
                className={`flex w-full cursor-pointer items-center justify-between text-left rounded-2xl border p-3.5 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  s.active
                    ? 'border-amber-400/80 bg-amber-500/15 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'border-stone-800 bg-stone-950/60 opacity-60 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      s.active ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-amber-100">{s.label}</h5>
                    <p className="text-xs text-stone-400">{s.desc}</p>
                  </div>
                </div>

                <div
                  className={`h-5 w-10 rounded-full p-0.5 transition-colors ${
                    s.active ? 'bg-amber-500' : 'bg-stone-800'
                  }`}
                >
                  <div
                    className={`h-4 w-4 rounded-full bg-stone-950 transition-transform ${
                      s.active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-amber-300/60 font-serif italic">
          Mix these ambient sounds with the 90s cassette radio for full immersion.
        </p>
      </div>
    </div>
  );
};

