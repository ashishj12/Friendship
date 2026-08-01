"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export default function EndingCredits() {
  const containerRef = useRef<HTMLDivElement>(null);
  const creditsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const credits = creditsRef.current;
    if (!container || !credits) return;

    gsap.to(credits, {
      y: "-100%",
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=300%",
        scrub: 1,
        pin: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
        <div ref={creditsRef} className="pb-[100vh] text-center">
          {/* Title card */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="font-cinzel text-sm tracking-[0.5em] text-gold/60 uppercase">
              The End
            </p>
            <h2 className="mt-4 font-playfair text-4xl text-white md:text-6xl">
              Credits
            </h2>
          </motion.div>

          {/* Cast */}
          <div className="mb-16">
            <p className="mb-8 font-cinzel text-xs tracking-[0.4em] text-gold/50 uppercase">
              Cast
            </p>
            {siteConfig.credits.cast.map((entry, i) => (
              <div key={i} className="mb-6">
                <p className="font-poppins text-sm text-white/50">{entry.role}</p>
                <p className="font-playfair text-xl text-white md:text-2xl">{entry.name}</p>
              </div>
            ))}
          </div>

          {/* Crew */}
          <div className="mb-16">
            <p className="mb-8 font-cinzel text-xs tracking-[0.4em] text-gold/50 uppercase">
              Crew
            </p>
            {siteConfig.credits.crew.map((entry, i) => (
              <div key={i} className="mb-6">
                <p className="font-poppins text-sm text-white/50">{entry.role}</p>
                <p className="font-playfair text-lg text-white/80 md:text-xl">{entry.name}</p>
              </div>
            ))}
          </div>

          {/* Final message */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="font-playfair text-2xl text-gold/80 italic md:text-3xl">
              &ldquo;Friendship is the only cement that will ever hold the world together.&rdquo;
            </p>
            <p className="mt-8 font-cinzel text-xs tracking-[0.3em] text-white/30 uppercase">
              Made with love • {new Date().getFullYear()}
            </p>
          </motion.div>

          <div className="h-[50vh]" />
        </div>
      </div>
    </section>
  );
}
