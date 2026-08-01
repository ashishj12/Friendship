"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "@/components/effects/Particles";
import LensFlare from "@/components/effects/LensFlare";
import { siteConfig } from "@/lib/config";

interface OpeningIntroProps {
  onComplete: () => void;
  onStartMusic: () => void;
}

export default function OpeningIntro({ onComplete, onStartMusic }: OpeningIntroProps) {
  const [phase, setPhase] = useState(0);
  const [showTap, setShowTap] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2800),
      setTimeout(() => setPhase(3), 4800),
      setTimeout(() => setPhase(4), 6800),
      setTimeout(() => setShowTap(true), 7500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleTap = () => {
    onStartMusic();
    setPhase(5);
    setTimeout(onComplete, 1500);
  };

  return (
    <AnimatePresence>
      {phase < 5 && (
        <motion.div
          className="fixed inset-0 z-[9000] flex flex-col items-center justify-center bg-[#050505]"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          <Particles count={60} />
          <LensFlare />

          {/* Film studio logo animation */}
          <motion.div
            className="mb-12 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div
              className="relative"
              animate={phase >= 1 ? { rotateY: [0, 360] } : {}}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold/60">
                <span className="font-cinzel text-3xl text-gold">✦</span>
              </div>
              <motion.div
                className="absolute inset-0 rounded-full border border-gold/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <motion.p
              className="mt-4 font-cinzel text-xs tracking-[0.5em] text-gold/60 uppercase"
              initial={{ opacity: 0 }}
              animate={phase >= 1 ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 1 }}
            >
              A Story of Friendship
            </motion.p>
          </motion.div>

          {/* Intro text lines */}
          <motion.p
            className="max-w-lg px-6 text-center font-playfair text-2xl leading-relaxed text-white/90 md:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {siteConfig.intro.line1}
          </motion.p>

          <motion.p
            className="mt-6 max-w-lg px-6 text-center font-playfair text-2xl italic text-gold md:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {siteConfig.intro.line2}
          </motion.p>

          {/* Decorative line */}
          <motion.div
            className="mt-10 h-px w-32 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
            initial={{ scaleX: 0 }}
            animate={phase >= 4 ? { scaleX: 1 } : {}}
            transition={{ duration: 1 }}
          />

          {/* Tap to continue */}
          <AnimatePresence>
            {showTap && (
              <motion.button
                onClick={handleTap}
                className="absolute bottom-16 cursor-pointer font-poppins text-sm tracking-widest text-white/40 uppercase transition-colors hover:text-gold/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                exit={{ opacity: 0 }}
              >
                Tap to begin the journey
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
