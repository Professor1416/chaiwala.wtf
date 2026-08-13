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
    const currentTrackIndexRef = useRef<number>(0);

    useImperativeHandle(ref, () => ({
      nextTrack: () => {
        if (onTimeUpdate) onTimeUpdate(0, 0);
        currentTrackIndexRef.current = (currentTrackIndexRef.current + 1) % PLAYLIST_TRACKS.length;
        const track = PLAYLIST_TRACKS[currentTrackIndexRef.current];
        if (track && onTrackChange) {
          onTrackChange(`${track.title} - ${track.artist}`);
        }
        if (playerRef.current) {
          isChangingTrackRef.current = true;
          if (typeof playerRef.current.nextVideo === 'function') {
            playerRef.current.nextVideo();
          }
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        }
      },
      prevTrack: () => {
        if (onTimeUpdate) onTimeUpdate(0, 0);
        currentTrackIndexRef.current =
          (currentTrackIndexRef.current - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
        const track = PLAYLIST_TRACKS[currentTrackIndexRef.current];
        if (track && onTrackChange) {
          onTrackChange(`${track.title} - ${track.artist}`);
        }
        if (playerRef.current) {
          isChangingTrackRef.current = true;
          if (typeof playerRef.current.previousVideo === 'function') {
            playerRef.current.previousVideo();
          }
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        }
      },
      playTrackAt: (index: number) => {
        if (onTimeUpdate) onTimeUpdate(0, 0);
        currentTrackIndexRef.current = index % PLAYLIST_TRACKS.length;
        const track = PLAYLIST_TRACKS[currentTrackIndexRef.current];
        if (track && onTrackChange) {
          onTrackChange(`${track.title} - ${track.artist}`);
        }
        if (playerRef.current && typeof playerRef.current.playVideoAt === 'function') {
          isChangingTrackRef.current = true;
          playerRef.current.playVideoAt(index);
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        }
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
                // YT.PlayerState.ENDED is 0 -> auto advance to next song
                isChangingTrackRef.current = true;
                currentTrackIndexRef.current = (currentTrackIndexRef.current + 1) % PLAYLIST_TRACKS.length;
                if (typeof event.target.nextVideo === 'function') {
                  event.target.nextVideo();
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


