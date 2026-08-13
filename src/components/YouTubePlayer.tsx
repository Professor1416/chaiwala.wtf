import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';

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
  seekToRatio: (ratio: number) => void;
  seekToSeconds: (seconds: number) => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const YouTubePlayer = forwardRef<YouTubePlayerRef, YouTubePlayerProps>(
  ({ playlistId, isPlaying, volume, onTrackChange, onPlaybackChange, onTimeUpdate }, ref) => {
    const playerRef = useRef<any>(null);
    const [isReady, setIsReady] = useState(false);
    const isChangingTrackRef = useRef<boolean>(false);

    useImperativeHandle(ref, () => ({
      nextTrack: () => {
        if (onTimeUpdate) onTimeUpdate(0, 0);
        if (playerRef.current) {
          isChangingTrackRef.current = true;
          if (typeof playerRef.current.playVideoAt === 'function') {
            const randomIdx = Math.floor(Math.random() * 200);
            playerRef.current.playVideoAt(randomIdx);
          } else if (typeof playerRef.current.nextVideo === 'function') {
            playerRef.current.nextVideo();
          }
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        }
      },
      prevTrack: () => {
        if (onTimeUpdate) onTimeUpdate(0, 0);
        if (playerRef.current) {
          isChangingTrackRef.current = true;
          if (typeof playerRef.current.playVideoAt === 'function') {
            const randomIdx = Math.floor(Math.random() * 200);
            playerRef.current.playVideoAt(randomIdx);
          } else if (typeof playerRef.current.previousVideo === 'function') {
            playerRef.current.previousVideo();
          }
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        }
      },
      seekToRatio: (ratio: number) => {
        if (playerRef.current && typeof playerRef.current.getDuration === 'function' && typeof playerRef.current.seekTo === 'function') {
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
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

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
            onReady: (event: any) => {
              setIsReady(true);
              event.target.setVolume(Math.round(volume * 100));
              if (typeof event.target.setShuffle === 'function') {
                event.target.setShuffle(true);
              }
              // Play a random song from the playlist on page load/refresh
              if (typeof event.target.playVideoAt === 'function') {
                const initialRandomIdx = Math.floor(Math.random() * 200);
                event.target.playVideoAt(initialRandomIdx);
              }
              if (isPlaying) {
                isChangingTrackRef.current = true;
                event.target.playVideo();
              } else {
                // Pause so it doesn't auto-start audio if user hasn't interacted
                event.target.pauseVideo();
              }
            },
            onStateChange: (event: any) => {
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
                  // Keep playing if user is changing tracks
                  if (typeof event.target.playVideo === 'function') {
                    event.target.playVideo();
                  }
                } else {
                  if (onPlaybackChange) onPlaybackChange(false);
                }
              } else if (event.data === 0) {
                // YT.PlayerState.ENDED is 0 -> auto advance to next song
                isChangingTrackRef.current = true;
                if (typeof event.target.playVideoAt === 'function') {
                  const randomIdx = Math.floor(Math.random() * 200);
                  event.target.playVideoAt(randomIdx);
                } else if (typeof event.target.nextVideo === 'function') {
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
        if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function' && typeof playerRef.current.getDuration === 'function') {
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

