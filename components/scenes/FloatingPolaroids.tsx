"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { siteConfig } from "@/lib/config";

interface PolaroidCardProps {
  index: number;
  text: string;
}

function PolaroidCard({ index, text }: PolaroidCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotations = [-6, 4, -3, 5, -4, 3];
  const rotation = rotations[index % rotations.length];

  return (
    <motion.div
      ref={ref}
      className="group relative cursor-pointer"
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 60, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -12, scale: 1.05, rotate: 0, zIndex: 10 }}
    >
      <div className="relative overflow-hidden rounded-3xl bg-slate-950/90 p-5 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-shadow duration-300 group-hover:shadow-[0_28px_80px_rgba(255,209,102,0.25)]">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold shadow-inner">
          <span className="text-lg">✧</span>
        </div>
        <p className="min-h-[5rem] text-sm leading-6 text-white/85 md:text-base">
          {text}
        </p>
      </div>

      <div className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

export default function FloatingPolaroids() {
  return (
    <section className="relative min-h-screen overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a12] to-[#050505]" />

      <div className="relative z-10 px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cinzel text-xs tracking-[0.4em] text-gold/70 uppercase">
            Snapshots
          </p>
          <h2 className="mt-4 font-playfair text-3xl text-white md:text-5xl">
            Moments Frozen in Time
          </h2>
        </motion.div>

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 md:gap-12">
          {siteConfig.polaroids.map((polaroid, i) => (
            <PolaroidCard key={i} index={i} text={polaroid.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
