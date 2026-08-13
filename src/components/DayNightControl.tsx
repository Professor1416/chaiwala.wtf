import React, { useState, useEffect } from 'react';
import { Sun, Sunrise, Sunset, Moon, Clock, Sparkles, Check, ChevronDown } from 'lucide-react';
import { TimeOfDayMode, ActualTimeOfDay } from '../types';
import { audioEngine } from '../utils/audioEngine';

interface DayNightControlProps {
  timeMode: TimeOfDayMode;
  effectiveTimeOfDay: ActualTimeOfDay;
  onSelectMode: (mode: TimeOfDayMode) => void;
}

export const DayNightControl: React.FC<DayNightControlProps> = ({
  timeMode,
  effectiveTimeOfDay,
  onSelectMode,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formattedTime, setFormattedTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setFormattedTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  const getModeInfo = (time: ActualTimeOfDay) => {
    switch (time) {
      case 'morning':
        return {
          title: 'Morning Dawn Tapri',
          desc: 'Soft morning sunlight, crisp air, & fresh ginger tea',
          icon: Sunrise,
          badgeColor: 'border-amber-400/40 bg-amber-950/80 text-amber-200',
          iconColor: 'text-amber-400',
        };
      case 'afternoon':
        return {
          title: 'Afternoon Daylight',
          desc: 'Bright afternoon bustle, chatter, & cutting chai',
          icon: Sun,
          badgeColor: 'border-yellow-400/40 bg-stone-900/80 text-yellow-200',
          iconColor: 'text-yellow-400',
        };
      case 'sunset':
        return {
          title: 'Golden Hour Sunset',
          desc: 'Warm golden sunset sky, evening gossip, & hot samosas',
          icon: Sunset,
          badgeColor: 'border-orange-400/40 bg-orange-950/80 text-orange-200',
          iconColor: 'text-orange-400',
        };
      case 'night':
      default:
        return {
          title: 'Cozy Night Street Lamp',
          desc: 'Glowing roadside bulb, cool breeze, & late night radio',
          icon: Moon,
          badgeColor: 'border-blue-400/40 bg-slate-900/80 text-blue-200',
          iconColor: 'text-blue-300',
        };
    }
  };

  const currentInfo = getModeInfo(effectiveTimeOfDay);
  const ActiveIcon = currentInfo.icon;

  const modeOptions: { id: TimeOfDayMode; label: string; timeRange: string; icon: React.ElementType }[] = [
    { id: 'auto', label: 'Auto (System Clock)', timeRange: `Local Time (${formattedTime})`, icon: Clock },
    { id: 'morning', label: 'Morning Dawn', timeRange: '05:00 AM - 11:00 AM', icon: Sunrise },
    { id: 'afternoon', label: 'Afternoon Sun', timeRange: '11:00 AM - 05:00 PM', icon: Sun },
    { id: 'sunset', label: 'Golden Sunset', timeRange: '05:00 PM - 08:00 PM', icon: Sunset },
    { id: 'night', label: 'Cozy Night', timeRange: '08:00 PM - 05:00 AM', icon: Moon },
  ];

  return (
    <div className="relative pointer-events-auto shrink-0">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => {
          audioEngine.playCassetteClick();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Tapri atmosphere lighting mode"
        data-cursor="LIGHTING 💡"
        className={`flex items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400 ${currentInfo.badgeColor}`}
      >
        <ActiveIcon className={`h-3.5 w-3.5 shrink-0 ${currentInfo.iconColor}`} />
        <span className="hidden md:inline font-mono tracking-wide">
          {timeMode === 'auto' ? `AUTO (${effectiveTimeOfDay.toUpperCase()})` : effectiveTimeOfDay.toUpperCase()}
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] opacity-90 border-l border-amber-500/30 pl-1.5 sm:pl-2">
          {formattedTime}
        </span>
        <ChevronDown className={`h-3 w-3 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-72 sm:w-80 rounded-2xl border border-amber-500/30 bg-stone-900/95 p-3 sm:p-3.5 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Tapri Atmosphere</span>
              </div>
              <span className="font-mono text-[10px] text-stone-400 bg-stone-800/80 px-2 py-0.5 rounded-full">
                {formattedTime}
              </span>
            </div>

            <p className="text-[11px] text-stone-300 mb-3 italic leading-tight bg-amber-950/40 border border-amber-500/20 rounded-lg p-2">
              "{currentInfo.desc}"
            </p>

            <div className="flex flex-col gap-1.5">
              {modeOptions.map((opt) => {
                const IconComp = opt.icon;
                const isSelected = timeMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      audioEngine.playCassetteClick();
                      onSelectMode(opt.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-all ${
                      isSelected
                        ? 'border border-amber-500/50 bg-amber-500/20 text-amber-200 font-bold'
                        : 'text-stone-300 hover:bg-stone-800/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComp className={`h-4 w-4 ${isSelected ? 'text-amber-400' : 'text-stone-400'}`} />
                      <div className="text-left">
                        <div className="font-medium">{opt.label}</div>
                        <div className="text-[10px] text-stone-400 font-mono">{opt.timeRange}</div>
                      </div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-amber-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
