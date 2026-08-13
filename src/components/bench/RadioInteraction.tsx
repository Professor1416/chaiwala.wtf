import React from 'react';
import { Radio as RadioIcon, Play, Pause, Volume2 } from 'lucide-react';

interface RadioInteractionProps {
  radioFreq: number;
  isPlaying: boolean;
  currentTrackTitle?: string;
  onTuneRadio: () => void;
  onTogglePlay?: () => void;
}

export const RadioInteraction: React.FC<RadioInteractionProps> = ({
  radioFreq,
  isPlaying,
  currentTrackTitle = '90s Hindi Hits',
  onTuneRadio,
  onTogglePlay,
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onTuneRadio}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTuneRadio();
        }
      }}
      aria-label={isPlaying ? "Tune transistor radio station" : "Turn on transistor radio"}
      data-cursor="TUNE RADIO 📻"
      className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-amber-500/40 bg-stone-900/90 p-3 sm:p-4 transition-all hover:border-amber-400 hover:bg-stone-800 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 shadow-xl w-full max-w-[210px]"
    >
      {/* Physical 90s Transistor Radio Box Visual */}
      <div className={`relative flex h-28 sm:h-32 w-full flex-col justify-between rounded-xl border-2 ${
        isPlaying ? 'border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.4)]' : 'border-amber-800/80'
      } bg-gradient-to-br from-stone-900 via-amber-950 to-stone-950 p-2.5 shadow-2xl transition-all`}>
        {/* Telescopic Antenna */}
        <div className="absolute -top-7 right-5 w-1 h-8 bg-stone-300 rounded-t transform -rotate-12 border-t-2 border-amber-300 shadow" />

        {/* Radio Header & Brand */}
        <div className="flex items-center justify-between border-b border-amber-900/60 pb-1">
          <span className="text-[9px] font-mono font-bold tracking-widest text-amber-300/90 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            MURPHY RADIO • 1994
          </span>
          <div className="flex items-center gap-1.5">
            {onTogglePlay && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePlay();
                }}
                className="p-0.5 text-amber-300 hover:text-amber-100 rounded focus:outline-none focus:ring-1 focus:ring-amber-300"
                aria-label={isPlaying ? "Pause radio" : "Play radio"}
                title={isPlaying ? "Power Off" : "Power On"}
              >
                {isPlaying ? <Pause className="w-3 h-3 fill-amber-300" /> : <Play className="w-3 h-3 fill-amber-300" />}
              </button>
            )}
            <RadioIcon className={`w-3 h-3 ${isPlaying ? 'text-amber-400 animate-pulse' : 'text-stone-500'}`} />
            <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-stone-600'}`} />
          </div>
        </div>

        {/* Center Section: Speaker Grille with Vibration & Frequency Display */}
        <div className="flex items-center justify-between my-auto gap-2">
          {/* Speaker Grille with Subtle Vibration Effect when playing */}
          <div className={`h-11 sm:h-14 flex-1 rounded bg-stone-950 p-1 flex flex-col justify-between border border-stone-800 relative overflow-hidden ${
            isPlaying ? 'animate-pulse' : ''
          }`}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`h-0.5 w-full rounded-full transition-all ${
                  isPlaying ? 'bg-amber-500/80' : 'bg-stone-700/80'
                }`}
              />
            ))}
            {isPlaying && (
              <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay animate-ping pointer-events-none" />
            )}
          </div>

          {/* Glowing Frequency & Track Display Knob */}
          <div className={`flex flex-col items-center justify-center h-12 w-14 sm:h-14 sm:w-16 rounded-lg border-2 ${
            isPlaying
              ? 'border-amber-300 bg-stone-950 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.8)]'
              : 'border-amber-700 bg-stone-950 text-stone-400'
          } p-1 text-center transition-all`}>
            <span className="text-[10px] sm:text-xs font-mono font-black tracking-tighter text-amber-300">
              {radioFreq} FM
            </span>
            <span className="text-[7px] font-mono font-bold uppercase text-amber-400/90 truncate w-full mt-0.5">
              {isPlaying ? 'ON AIR 🔴' : 'OFF LINE'}
            </span>
          </div>
        </div>

        {/* Current Song Title Ticker Display */}
        <div className="w-full bg-stone-950/90 rounded border border-amber-900/40 px-1.5 py-0.5 overflow-hidden">
          <p className="text-[8px] font-mono text-amber-200 truncate tracking-wide">
            {isPlaying ? `🎵 ${currentTrackTitle}` : '📻 TAP TO TUNE STATIONS'}
          </p>
        </div>
      </div>

      <div className="mt-2 text-center">
        <span className="text-xs sm:text-sm font-black text-amber-100 group-hover:text-amber-300 flex items-center gap-1 justify-center">
          Transistor Radio 📻
        </span>
        <span className="text-[10px] text-amber-400/80 font-mono block mt-0.5">
          {isPlaying ? 'TAP TO CHANGE FREQUENCY' : 'TAP TO TURN ON MUSIC'}
        </span>
      </div>
    </div>
  );
};
