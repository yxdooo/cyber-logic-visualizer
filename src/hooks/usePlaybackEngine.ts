import { useState, useEffect, useCallback, useRef } from 'react';

export interface PlaybackControls {
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  restart: () => void;
  setSpeed: (ms: number) => void;
}

export interface PlaybackState<T> {
  currentFrame: T | null;
  currentIndex: number;
  isPlaying: boolean;
  isFinished: boolean;
  speed: number; // delay in ms
  totalFrames: number;
}

export function usePlaybackEngine<T>(frames: T[], initialSpeed: number = 200): PlaybackState<T> & PlaybackControls {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(initialSpeed);

  // Using refs to hold the latest values for the timeout loop to avoid stale closures
  const speedRef = useRef(speed);
  const isPlayingRef = useRef(isPlaying);
  const currentIndexRef = useRef(currentIndex);

  useEffect(() => {
    speedRef.current = speed;
    isPlayingRef.current = isPlaying;
    currentIndexRef.current = currentIndex;
  }, [speed, isPlaying, currentIndex]);

  const pause = useCallback(() => setIsPlaying(false), []);

  const play = useCallback(() => {
    if (frames.length > 0 && currentIndexRef.current < frames.length - 1) {
      setIsPlaying(true);
    }
  }, [frames.length]);

  const next = useCallback(() => {
    setCurrentIndex((prev) => {
      const nextIndex = Math.min(prev + 1, frames.length - 1);
      if (nextIndex >= frames.length - 1) {
        setIsPlaying(false);
      }
      return nextIndex;
    });
  }, [frames.length]);

  const prev = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, []);

  const setSpeed = useCallback((ms: number) => {
    setSpeedState(Math.max(10, ms)); // minimum 10ms delay
  }, []);

  useEffect(() => {
    let timeoutId: number | undefined;

    const tick = () => {
      if (isPlayingRef.current && currentIndexRef.current < frames.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        timeoutId = window.setTimeout(tick, speedRef.current);
      } else if (currentIndexRef.current >= frames.length - 1) {
        setIsPlaying(false);
      }
    };

    if (isPlaying) {
      timeoutId = window.setTimeout(tick, speedRef.current);
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [isPlaying, frames.length]);

  // Sync index if frames reference changes completely
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [frames]);

  return {
    currentFrame: frames.length > 0 ? frames[currentIndex] : null,
    currentIndex,
    isPlaying,
    isFinished: frames.length > 0 && currentIndex === frames.length - 1,
    speed,
    totalFrames: frames.length,
    play,
    pause,
    next,
    prev,
    restart,
    setSpeed,
  };
}
