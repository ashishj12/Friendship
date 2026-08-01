"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/config";

export default function PhotoMosaic() {
  const [phase, setPhase] = useState<"scatter" | "gather" | "message">(
    "scatter",
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const tiles = siteConfig.polaroids.map((entry) => entry.text);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setPhase("gather"), 500);
          setTimeout(() => setPhase("message"), 3500);
        }
      },
      { threshold: 0.3 },
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const heartPositions = (index: number, total: number) => {
    const t = (index / total) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    return { x: x * 8, y: y * 8 };
  };

  const scatterPositions = (index: number) => {
    const angle = (index / tiles.length) * Math.PI * 2;
    const radius = 200 + (index % 3) * 80;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      rotate: (index % 5) * 15 - 30,
    };
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-24"
    >
      <div className="absolute inset-0 bg-[#050505]" />

      <div className="relative z-10 flex h-[500px] w-full items-center justify-center md:h-[600px]">
        {tiles.map((text, i) => {
          const scatter = scatterPositions(i);
          const heart = heartPositions(i, tiles.length);

          return (
            <motion.div
              key={`${i}-${text}`}
              className="absolute flex h-20 w-24 items-center justify-center rounded-3xl border border-white/10 bg-slate-950/95 px-4 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:h-24 md:w-28"
              initial={{
                x: scatter.x,
                y: scatter.y,
                rotate: scatter.rotate,
                opacity: 0,
                scale: 0.5,
              }}
              animate={
                phase === "scatter"
                  ? {
                      x: scatter.x,
                      y: scatter.y,
                      rotate: scatter.rotate,
                      opacity: 1,
                      scale: 1,
                    }
                  : phase === "gather"
                    ? {
                        x: heart.x,
                        y: heart.y,
                        rotate: 0,
                        opacity: 1,
                        scale: 0.85,
                      }
                    : {
                        x: heart.x,
                        y: heart.y,
                        rotate: 0,
                        opacity: 0,
                        scale: 0.3,
                      }
              }
              transition={{
                duration: phase === "gather" ? 2.5 : 1.5,
                delay: phase === "gather" ? i * 0.05 : 0,
                ease: "easeInOut",
              }}
            >
              <p className="font-poppins text-[10px] leading-tight text-white/80 md:text-xs">
                {text}
              </p>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {phase === "message" && (
          <motion.div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <motion.h2
              className="font-cinzel text-4xl tracking-wider text-gold md:text-7xl lg:text-8xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, type: "spring" }}
              style={{
                textShadow:
                  "0 0 40px rgba(255,209,102,0.5), 0 0 80px rgba(255,209,102,0.2)",
              }}
            >
              {siteConfig.finaleMessage}
            </motion.h2>
            <motion.p
              className="mt-6 max-w-2xl text-center font-playfair text-xl text-white/70 italic md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              {siteConfig.friendName} ❤️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
