export type AppState = 'arrival' | 'bench';

export type TimeOfDayMode = 'auto' | 'morning' | 'afternoon' | 'sunset' | 'night';
export type ActualTimeOfDay = 'morning' | 'afternoon' | 'sunset' | 'night';

export interface NostalgicQuote {
  id: number;
  quote: string;
  subtext: string;
  source?: string;
}

export interface TrackInfo {
  title: string;
  artist: string;
  year: string;
}

export interface AmbientState {
  rain: boolean;
  boilingTea: boolean;
  radioStatic: boolean;
  streetTraffic: boolean;
  crickets: boolean;
  volume: number; // 0 to 1
}
