"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export default function MemoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = container.querySelectorAll(".memory-scene");

    sections.forEach((section, i) => {
      const caption = section.querySelector(".memory-caption");
      const subtitle = section.querySelector(".memory-subtitle");
      const card = section.querySelector(".memory-card");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      if (card) {
        tl.fromTo(
          card,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          0,
        );
      }
      if (caption) {
        tl.fromTo(
          caption,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.2,
        );
      }
      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.4 },
          0.1,
        );
      }

      if (i < sections.length - 1) {
        tl.to(section, { opacity: 0, duration: 0.3 }, 0.8);
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {siteConfig.memories.map((memory, i) => (
        <section
          key={i}
          className="memory-scene relative flex h-screen items-end overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220] via-[#141b2e] to-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,209,102,0.12),_transparent_32%)]" />

          <div className="memory-card relative z-10 mx-auto mb-16 flex max-w-3xl flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.5)] md:mb-24">
            <p className="memory-subtitle text-xs tracking-[0.4em] text-gold/80 uppercase">
              {memory.subtitle}
            </p>
            <h2 className="font-playfair text-3xl leading-snug text-white md:text-5xl lg:text-6xl text-center">
              {memory.caption}
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-gold/60 to-transparent" />
          </div>
        </section>
      ))}
    </div>
  );
}
