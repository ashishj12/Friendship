"use client";

import { motion } from "framer-motion";
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from "react-icons/fa";

interface MusicPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  onToggle: () => void;
  onToggleMute: () => void;
  onVolumeChange: (volume: number) => void;
}

export default function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  onToggle,
  onToggleMute,
  onVolumeChange,
}: MusicPlayerProps) {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-[10000] flex items-center gap-3 rounded-full border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      <button
        onClick={onToggle}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold transition-colors hover:bg-gold/30"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} className="ml-0.5" />}
      </button>

      <button
        onClick={onToggleMute}
        className="text-white/60 transition-colors hover:text-white"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
        className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/20 accent-gold [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gold"
        aria-label="Volume"
      />
    </motion.div>
  );
}
