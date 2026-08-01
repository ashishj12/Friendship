"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Howl } from "howler";

interface UseMusicOptions {
  src: string;
  volume?: number;
}

export function useMusic({ src, volume = 0.4 }: UseMusicOptions) {
  const howlRef = useRef<Howl | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentVolume, setCurrentVolume] = useState(volume);
  const [hasInteracted, setHasInteracted] = useState(false);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    howlRef.current = new Howl({
      src: [src],
      loop: true,
      volume: 0,
      html5: true,
      preload: true,
    });

    return () => {
      howlRef.current?.unload();
    };
  }, [src]);

  const fadeTo = useCallback((targetVolume: number, duration = 2000) => {
    const howl = howlRef.current;
    if (!howl) return;

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    const startVolume = howl.volume();
    const steps = 40;
    const stepTime = duration / steps;
    const volumeStep = (targetVolume - startVolume) / steps;
    let currentStep = 0;

    fadeIntervalRef.current = setInterval(() => {
      currentStep++;
      const newVol = startVolume + volumeStep * currentStep;
      howl.volume(Math.max(0, Math.min(1, newVol)));

      if (currentStep >= steps) {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      }
    }, stepTime);
  }, []);

  const play = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;

    setHasInteracted(true);
    if (!howl.playing()) {
      howl.play();
    }
    fadeTo(isMuted ? 0 : currentVolume);
    setIsPlaying(true);
  }, [fadeTo, isMuted, currentVolume]);

  const pause = useCallback(() => {
    fadeTo(0, 1500);
    setTimeout(() => {
      howlRef.current?.pause();
      setIsPlaying(false);
    }, 1500);
  }, [fadeTo]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const toggleMute = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;

    if (isMuted) {
      howl.volume(currentVolume);
      setIsMuted(false);
    } else {
      howl.volume(0);
      setIsMuted(true);
    }
  }, [isMuted, currentVolume]);

  const setVolume = useCallback(
    (vol: number) => {
      setCurrentVolume(vol);
      if (!isMuted && howlRef.current) {
        howlRef.current.volume(vol);
      }
    },
    [isMuted]
  );

  return {
    isPlaying,
    isMuted,
    volume: currentVolume,
    hasInteracted,
    play,
    pause,
    toggle,
    toggleMute,
    setVolume,
  };
}
