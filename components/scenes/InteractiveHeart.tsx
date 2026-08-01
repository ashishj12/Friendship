"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/config";

export default function InteractiveHeart() {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isBeating, setIsBeating] = useState(true);
  const allRevealed = revealedCount >= siteConfig.heartMessages.length;

  const handleClick = () => {
    if (revealedCount < siteConfig.heartMessages.length) {
      setRevealedCount((c) => c + 1);
      setIsBeating(true);
    }
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0510] to-[#050505]" />

      <motion.div
        className="relative z-10 mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="font-cinzel text-xs tracking-[0.4em] text-gold/70 uppercase">
          Click the Heart
        </p>
        <h2 className="mt-4 font-playfair text-3xl text-white md:text-5xl">
          Hidden Messages
        </h2>
      </motion.div>

      {/* Glowing heart */}
      <motion.button
        onClick={handleClick}
        className="relative z-10 cursor-pointer"
        animate={isBeating ? { scale: [1, 1.08, 1, 1.05, 1] } : {}}
        transition={{ duration: 0.8, repeat: isBeating ? Infinity : 0, repeatDelay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Click to reveal a message"
      >
        <svg
          viewBox="0 0 100 90"
          className="h-32 w-32 md:h-40 md:w-40"
          fill="none"
        >
          <defs>
            <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFB3C6" />
              <stop offset="50%" stopColor="#FF6B8A" />
              <stop offset="100%" stopColor="#C9184A" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M50 82 C20 55, 0 35, 15 18 C25 8, 40 12, 50 25 C60 12, 75 8, 85 18 C100 35, 80 55, 50 82Z"
            fill="url(#heartGlow)"
            filter="url(#glow)"
          />
        </svg>

        {/* Pulse rings */}
        <motion.div
          className="absolute inset-0 rounded-full border border-pink/30"
          animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>

      {!allRevealed && (
        <motion.p
          className="relative z-10 mt-6 font-poppins text-sm text-white/40"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {revealedCount === 0 ? "Tap to reveal" : `${siteConfig.heartMessages.length - revealedCount} more to discover`}
        </motion.p>
      )}

      {/* Revealed messages */}
      <div className="relative z-10 mt-12 flex max-w-lg flex-col items-center gap-4 px-6">
        <AnimatePresence>
          {siteConfig.heartMessages.slice(0, revealedCount).map((msg, i) => (
            <motion.div
              key={i}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center backdrop-blur-xl"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              <p className="font-playfair text-lg text-white/90 italic md:text-xl">
                &ldquo;{msg}&rdquo;
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
