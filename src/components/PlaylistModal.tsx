import React from 'react';
import { Music, Play, X, ExternalLink, Disc } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface PlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTrack: (trackIndex: number, title: string) => void;
  currentTrackTitle: string;
}

export const PLAYLIST_TRACKS = [
  { id: 0, title: 'Dooba Dooba Rehta Hoon', artist: 'Silk Route', year: '1998' },
  { id: 1, title: 'Tanha Dil - Memories', artist: 'Shaan', year: '2000' },
  { id: 2, title: 'Pehla Nasha (Acoustic Chai Mix)', artist: 'Udit Narayan & Sadhana Sargam', year: '1992' },
  { id: 3, title: 'Purani Jeans Aur Guitar', artist: 'Ali Haider', year: '1993' },
  { id: 4, title: 'Yeh Shaam Mastani (Lo-Fi Tapri)', artist: 'Kishore Kumar', year: '1971 / 90s Hits' },
  { id: 5, title: 'Tu Aashiqui Hai', artist: 'KK', year: '2003' },
  { id: 6, title: 'Pal - Yaad Aayenge Yeh Pal', artist: 'KK', year: '1999' },
  { id: 7, title: 'Chhaiya Chhaiya (Dholak Beats)', artist: 'Sukhwinder Singh & A.R. Rahman', year: '1998' },
  { id: 8, title: 'Aankhon Mein Tera Hi Chehra', artist: 'Aryans', year: '1999' },
  { id: 9, title: 'Maan Meri Jaan / 90s Cassette Mashup', artist: 'Retro Indie Lo-Fi', year: 'Nostalgia Edition' },
];

export const PlaylistModal: React.FC<PlaylistModalProps> = ({
  isOpen,
  onClose,
  onSelectTrack,
  currentTrackTitle,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-amber-500/30 bg-stone-900/95 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Disc className="h-5 w-5 text-amber-400 animate-spin" />
            <div>
              <h3 className="text-lg font-bold text-amber-100">90s Tapri Cassette Playlist</h3>
              <p className="text-xs text-amber-400/70">Source: YouTube Playlist</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-stone-700 bg-stone-800 p-1.5 text-stone-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1 flex flex-col gap-2">
          {PLAYLIST_TRACKS.map((track) => {
            const isCurrent = currentTrackTitle.toLowerCase().includes(track.title.toLowerCase());
            return (
              <div
                key={track.id}
                onClick={() => {
                  audioEngine.playCassetteClick();
                  onSelectTrack(track.id, `${track.title} - ${track.artist}`);
                  onClose();
                }}
                data-cursor="SELECT 🎵"
                className={`group flex cursor-pointer items-center justify-between rounded-2xl border p-3 transition-all ${
                  isCurrent
                    ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                    : 'border-stone-800 bg-stone-950/60 hover:border-amber-500/40 hover:bg-stone-800/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      isCurrent
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-stone-800 text-amber-300 group-hover:bg-amber-500 group-hover:text-stone-950'
                    }`}
                  >
                    {isCurrent ? <Music className="h-4 w-4 animate-bounce" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-amber-100 group-hover:text-amber-300">
                      {track.title}
                    </h5>
                    <p className="text-xs text-stone-400">
                      {track.artist} • <span className="text-amber-400/80">{track.year}</span>
                    </p>
                  </div>
                </div>

                {isCurrent && (
                  <span className="rounded-full border border-amber-400/50 bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-300">
                    PLAYING
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between items-center text-xs">
          <a
            href="https://www.youtube.com/playlist?list=PLfdfb0LKtKKs8IcyIvtsf_FfmJU-1pbI1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-amber-400/80 hover:text-amber-300 underline"
          >
            <span>Open YouTube Playlist</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-stone-500">10 Classics Loaded</span>
        </div>
      </div>
    </div>
  );
};
