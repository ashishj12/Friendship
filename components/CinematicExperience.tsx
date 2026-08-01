"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "@/hooks/useLenis";
import { useMusic } from "@/hooks/useMusic";
import { siteConfig } from "@/lib/config";
import FilmGrain from "@/components/effects/FilmGrain";
import MusicPlayer from "@/components/ui/MusicPlayer";
import OpeningIntro from "@/components/scenes/OpeningIntro";
import LoadingMemories from "@/components/scenes/LoadingMemories";
import InteractiveHeart from "@/components/scenes/InteractiveHeart";
import HeroReveal from "@/components/scenes/HeroReveal";
import FloatingPolaroids from "@/components/scenes/FloatingPolaroids";
import MemoryTimeline from "@/components/scenes/MemoryTimeline";
import MemoryTunnel from "@/components/scenes/MemoryTunnel";
import PhotoMosaic from "@/components/scenes/PhotoMosaic";
import Letter from "@/components/scenes/Letter";
import StarrySky from "@/components/scenes/StarrySky";
import EndingCredits from "@/components/scenes/EndingCredits";

type AppPhase = "intro" | "loading" | "main";

export default function CinematicExperience() {
  const [phase, setPhase] = useState<AppPhase>("intro");
  useLenis();

  const { isPlaying, isMuted, volume, play, toggle, toggleMute, setVolume } =
    useMusic({
      src: siteConfig.musicPath,
      volume: 0.35,
    });

  const handleIntroComplete = useCallback(() => setPhase("loading"), []);
  const handleLoadingComplete = useCallback(() => setPhase("main"), []);
  const handleStartMusic = useCallback(() => play(), [play]);

  return (
    <>
      <FilmGrain />

      {phase === "intro" && (
        <OpeningIntro
          onComplete={handleIntroComplete}
          onStartMusic={handleStartMusic}
        />
      )}

      {phase === "loading" && (
        <LoadingMemories onComplete={handleLoadingComplete} />
      )}

      {phase === "main" && (
        <main className="relative bg-[#050505]">
          <HeroReveal />
          <FloatingPolaroids />
          <MemoryTimeline />
          <MemoryTunnel />
          <PhotoMosaic />
          <InteractiveHeart />
          <Letter />
          <StarrySky />
          <EndingCredits />
        </main>
      )}

      {phase !== "intro" && (
        <MusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          onToggle={toggle}
          onToggleMute={toggleMute}
          onVolumeChange={setVolume}
        />
      )}
    </>
  );
}
