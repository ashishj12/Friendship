"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Particles from "@/components/effects/Particles";
import LensFlare from "@/components/effects/LensFlare";
import { siteConfig } from "@/lib/config";
import { useMouseParallax } from "@/hooks/useLenis";

gsap.registerPlugin(ScrollTrigger);

export default function HeroReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const offset = useMouseParallax(15);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    if (!section || !background) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    tl.to(background, { scale: 1.05, y: -40 }, 0);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-end justify-center overflow-hidden"
    >
      <Particles count={50} />
      <LensFlare />

      <motion.div
        ref={backgroundRef}
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#111827] via-[#0b1120] to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,209,102,0.15),_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_25%)]" />
      </motion.div>

      <motion.div
        className="relative z-10 mb-20 max-w-3xl px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1.2 }}
      >
        <motion.div
          className="mb-4 h-px w-16 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        />
        <p className="font-playfair text-2xl leading-relaxed text-white/90 italic md:text-4xl">
          &ldquo;{siteConfig.heroQuote}&rdquo;
        </p>
        <motion.p
          className="mt-6 font-cinzel text-sm tracking-[0.3em] text-gold/70 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          For {siteConfig.friendName}
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-poppins text-[10px] tracking-widest text-white/30 uppercase">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
