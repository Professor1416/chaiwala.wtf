import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { PLAYLIST_TRACKS } from '../data/playlist';

interface YouTubePlayerProps {
  playlistId: string;
  isPlaying: boolean;
  volume: number;
  onTrackChange?: (title: string) => void;
  onPlaybackChange?: (isPlaying: boolean) => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

export interface YouTubePlayerRef {
  nextTrack: () => void;
  prevTrack: () => void;
  playTrackAt: (index: number) => void;
  seekToRatio: (ratio: number) => void;
  seekToSeconds: (seconds: number) => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  playVideoAt: (index: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  setShuffle: (shuffleState: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVideoData?: () => { title?: string };
}

interface YTEvent {
  target: YTPlayerInstance;
  data: number;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        config: {
          height: string;
          width: string;
          playerVars: Record<string, unknown>;
          events: {
            onReady?: (event: YTEvent) => void;
            onStateChange?: (event: YTEvent) => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

export const YouTubePlayer = forwardRef<YouTubePlayerRef, YouTubePlayerProps>(
  ({ playlistId, isPlaying, volume, onTrackChange, onPlaybackChange, onTimeUpdate }, ref) => {
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const [isReady, setIsReady] = useState(false);
    const isChangingTrackRef = useRef<boolean>(false);

    const TOTAL_TRACKS = PLAYLIST_TRACKS.length; // 298 tracks

    // Shuffle queue refs: 298-song shuffled queue with pointer and played count
    const shuffledQueueRef = useRef<number[]>([]);
    const queuePointerRef = useRef<number>(0);
    const playedCountRef = useRef<number>(0);

    // Unbiased Fisher-Yates shuffle algorithm
    const createFisherYatesShuffle = (total: number, lastPlayedTrack?: number): number[] => {
      const arr = Array.from({ length: total }, (_, i) => i);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      // Guarantee no immediate repetition across shuffle cycles
      if (lastPlayedTrack !== undefined && arr.length > 1 && arr[0] === lastPlayedTrack) {
        const swapIdx = Math.floor(Math.random() * (arr.length - 1)) + 1;
        [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
      }
      return arr;
    };

    // Initialize 298-song shuffled queue with random starting position on page load / refresh
    if (shuffledQueueRef.current.length === 0) {
      const newQueue = createFisherYatesShuffle(TOTAL_TRACKS);
      shuffledQueueRef.current = newQueue;
      const randomStart = Math.floor(Math.random() * TOTAL_TRACKS);
      queuePointerRef.current = randomStart;
      playedCountRef.current = 0;
    }

    const playCurrentPointer = () => {
      if (onTimeUpdate) onTimeUpdate(0, 0);
      const playlistIndex = shuffledQueueRef.current[queuePointerRef.current];
      const track = PLAYLIST_TRACKS[playlistIndex];
      if (track && onTrackChange) {
        onTrackChange(`${track.title} - ${track.artist}`);
      }
      if (playerRef.current && typeof playerRef.current.playVideoAt === 'function') {
        isChangingTrackRef.current = true;
        playerRef.current.playVideoAt(playlistIndex);
        if (typeof playerRef.current.playVideo === 'function') {
          playerRef.current.playVideo();
        }
      }
    };

    useImperativeHandle(ref, () => ({
      nextTrack: () => {
        playedCountRef.current += 1;
        if (playedCountRef.current >= TOTAL_TRACKS) {
          // All 298 songs consumed in this cycle! Create fresh shuffled queue with no immediate repetition
          const lastTrack = shuffledQueueRef.current[queuePointerRef.current];
          shuffledQueueRef.current = createFisherYatesShuffle(TOTAL_TRACKS, lastTrack);
          queuePointerRef.current = 0;
          playedCountRef.current = 0;
        } else {
          queuePointerRef.current = (queuePointerRef.current + 1) % TOTAL_TRACKS;
        }
        playCurrentPointer();
      },
      prevTrack: () => {
        if (playedCountRef.current > 0) {
          playedCountRef.current -= 1;
        }
        queuePointerRef.current = (queuePointerRef.current - 1 + TOTAL_TRACKS) % TOTAL_TRACKS;
        playCurrentPointer();
      },
      playTrackAt: (index: number) => {
        const foundPointer = shuffledQueueRef.current.indexOf(index);
        if (foundPointer !== -1) {
          queuePointerRef.current = foundPointer;
        } else {
          shuffledQueueRef.current[queuePointerRef.current] = index;
        }
        playCurrentPointer();
      },
      seekToRatio: (ratio: number) => {
        if (
          playerRef.current &&
          typeof playerRef.current.getDuration === 'function' &&
          typeof playerRef.current.seekTo === 'function'
        ) {
          const dur = playerRef.current.getDuration() || 0;
          if (dur > 0) {
            const targetSec = Math.max(0, Math.min(dur, ratio * dur));
            playerRef.current.seekTo(targetSec, true);
            if (onTimeUpdate) onTimeUpdate(targetSec, dur);
          }
        }
      },
      seekToSeconds: (seconds: number) => {
        if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
          const dur = playerRef.current.getDuration() || 0;
          playerRef.current.seekTo(seconds, true);
          if (onTimeUpdate) onTimeUpdate(seconds, dur);
        }
      },
    }));

    useEffect(() => {
      // Load YT API script if not present
      if (!window.YT) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
          initPlayer();
        };
      } else {
        initPlayer();
      }

      function initPlayer() {
        if (playerRef.current) return;

        playerRef.current = new window.YT.Player('yt-hidden-player', {
          height: '0',
          width: '0',
          playerVars: {
            listType: 'playlist',
            list: playlistId,
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            loop: 1,
          },
          events: {
            onReady: (event: YTEvent) => {
              setIsReady(true);
              event.target.setVolume(Math.round(volume * 100));

              const initialPlaylistIndex = shuffledQueueRef.current[queuePointerRef.current];
              if (typeof event.target.playVideoAt === 'function') {
                event.target.playVideoAt(initialPlaylistIndex);
              }

              const track = PLAYLIST_TRACKS[initialPlaylistIndex];
              if (track && onTrackChange) {
                onTrackChange(`${track.title} - ${track.artist}`);
              }

              if (isPlaying) {
                isChangingTrackRef.current = true;
                event.target.playVideo();
              } else {
                event.target.pauseVideo();
              }
            },
            onStateChange: (event: YTEvent) => {
              // YT.PlayerState.PLAYING is 1
              if (event.data === 1) {
                isChangingTrackRef.current = false;
                if (playerRef.current?.getVideoData) {
                  const videoData = playerRef.current.getVideoData();
                  if (videoData && videoData.title && onTrackChange) {
                    onTrackChange(videoData.title);
                  }
                }
                if (onPlaybackChange) onPlaybackChange(true);
              } else if (event.data === 2) {
                // YT.PlayerState.PAUSED is 2
                if (isChangingTrackRef.current) {
                  if (typeof event.target.playVideo === 'function') {
                    event.target.playVideo();
                  }
                } else {
                  if (onPlaybackChange) onPlaybackChange(false);
                }
              } else if (event.data === 0) {
                // YT.PlayerState.ENDED is 0 -> auto advance to next song in 298-song shuffled queue
                isChangingTrackRef.current = true;
                if (onTimeUpdate) onTimeUpdate(0, 0);

                playedCountRef.current += 1;
                if (playedCountRef.current >= TOTAL_TRACKS) {
                  const lastTrack = shuffledQueueRef.current[queuePointerRef.current];
                  shuffledQueueRef.current = createFisherYatesShuffle(TOTAL_TRACKS, lastTrack);
                  queuePointerRef.current = 0;
                  playedCountRef.current = 0;
                } else {
                  queuePointerRef.current = (queuePointerRef.current + 1) % TOTAL_TRACKS;
                }

                const nextIndex = shuffledQueueRef.current[queuePointerRef.current];
                const track = PLAYLIST_TRACKS[nextIndex];
                if (track && onTrackChange) {
                  onTrackChange(`${track.title} - ${track.artist}`);
                }
                if (typeof event.target.playVideoAt === 'function') {
                  event.target.playVideoAt(nextIndex);
                }
                if (typeof event.target.playVideo === 'function') {
                  event.target.playVideo();
                }
              }
            },
          },
        });
      }
    }, [playlistId]);

    // Continuous audio position sync
    useEffect(() => {
      if (!isReady || !onTimeUpdate) return;
      const interval = setInterval(() => {
        if (
          playerRef.current &&
          typeof playerRef.current.getCurrentTime === 'function' &&
          typeof playerRef.current.getDuration === 'function'
        ) {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          onTimeUpdate(cur, dur);
        }
      }, 200);

      return () => clearInterval(interval);
    }, [isReady, onTimeUpdate]);

    // Handle play / pause toggle
    useEffect(() => {
      if (!playerRef.current || !isReady) return;
      try {
        if (isPlaying) {
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      } catch (e) {
        console.warn('YT Playback error', e);
      }
    }, [isPlaying, isReady]);

    // Handle volume changes
    useEffect(() => {
      if (!playerRef.current || !isReady) return;
      try {
        playerRef.current.setVolume(Math.round(volume * 100));
      } catch (e) {
        console.warn('YT Volume error', e);
      }
    }, [volume, isReady]);

    return <div id="yt-hidden-player" className="hidden" />;
  }
);


