"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "@/components/effects/Particles";
import { siteConfig } from "@/lib/config";

interface LoadingMemoriesProps {
  onComplete: () => void;
}

export default function LoadingMemories({ onComplete }: LoadingMemoriesProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = prev < 70 ? Math.random() * 8 + 2 : Math.random() * 3 + 0.5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setDone(true), 600);
      setTimeout(onComplete, 2000);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[8000] flex flex-col items-center justify-center bg-[#050505]"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Particles count={40} />

          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="mb-8 font-cinzel text-sm tracking-[0.4em] text-gold/70 uppercase"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {siteConfig.loadingText}
            </motion.p>

            {/* Loading bar container */}
            <div className="relative h-1 w-64 overflow-hidden rounded-full bg-white/10 md:w-80">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold via-pink to-purple"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute inset-y-0 rounded-full bg-white/30 blur-sm"
                style={{ width: `${progress}%` }}
              />
            </div>

            <motion.p
              className="mt-4 font-poppins text-xs text-white/40 tabular-nums"
              key={Math.floor(progress)}
            >
              {Math.floor(progress)}%
            </motion.p>
          </motion.div>

          {/* Flash on complete */}
          {progress >= 100 && (
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 0.8 }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
