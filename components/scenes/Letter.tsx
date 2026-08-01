"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

export default function Letter() {
  const paragraphs = [
    siteConfig.letter.greeting,
    ...siteConfig.letter.paragraphs,
    siteConfig.letter.closing,
    siteConfig.letter.signature,
  ];

  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080810] to-[#050505]" />

      <motion.div
        className="relative z-10 mb-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="font-cinzel text-xs tracking-[0.4em] text-gold/70 uppercase">
          A Letter For {siteConfig.friendName}
        </p>
        <h2 className="mt-4 font-playfair text-3xl text-white md:text-5xl">
          From My Heart
        </h2>
      </motion.div>

      <motion.div
        className="relative z-10 mx-4 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="relative overflow-hidden rounded-[2rem] bg-[#FFF8F0] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:p-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
            }}
          />

          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/5 to-transparent" />

          <div className="relative space-y-6 font-playfair text-base leading-relaxed text-gray-800 md:text-lg md:leading-loose">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "font-semibold" : ""}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="absolute -bottom-4 -right-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-800 shadow-lg md:-bottom-6 md:-right-6 md:h-20 md:w-20">
            <span className="text-2xl">❤️</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
