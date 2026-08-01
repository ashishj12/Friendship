"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

function generateHeartPoints(count: number, cx: number, cy: number, scale: number) {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    points.push({ x: cx + x * scale, y: cy + y * scale });
  }
  return points;
}

export default function StarrySky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [formed, setFormed] = useState(false);
  const starsRef = useRef<Star[]>([]);
  const heartTargetsRef = useRef<{ x: number; y: number }[]>([]);
  const animationRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    const starCount = Math.min(800, Math.floor((window.innerWidth * window.innerHeight) / 3000));
    starsRef.current = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random(),
      twinkleSpeed: Math.random() * 2 + 1,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    heartTargetsRef.current = generateHeartPoints(
      starCount,
      canvas.width / 2,
      canvas.height / 2,
      Math.min(canvas.width, canvas.height) * 0.015
    );

    startTimeRef.current = performance.now();

    const draw = (time: number) => {
      const elapsed = (time - startTimeRef.current) / 1000;
      const shouldForm = elapsed > 4;
      if (shouldForm && !formed) setFormed(true);

      const formProgress = shouldForm ? Math.min((elapsed - 4) / 3, 1) : 0;
      const ease = formProgress * formProgress * (3 - 2 * formProgress);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Shooting stars
      if (Math.random() < 0.002) {
        const sx = Math.random() * canvas.width;
        const sy = Math.random() * canvas.height * 0.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 80, sy + 40);
        ctx.strokeStyle = "rgba(255,255,255,0.6)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      starsRef.current.forEach((star, i) => {
        const target = heartTargetsRef.current[i];
        let x = star.x;
        let y = star.y;

        if (shouldForm && target) {
          x = star.x + (target.x - star.x) * ease;
          y = star.y + (target.y - star.y) * ease;
        }

        const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(elapsed * star.twinkleSpeed + star.twinkleOffset));
        const color = formProgress > 0.5
          ? `rgba(255, ${100 + formProgress * 100}, ${150 + formProgress * 50}, ${twinkle})`
          : `rgba(255, 255, 255, ${twinkle * star.opacity})`;

        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(draw);
    };

    animationRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [formed]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={formed ? { opacity: 1 } : {}}
        transition={{ duration: 2, delay: 1 }}
      >
        <p className="font-playfair text-2xl text-white/80 italic md:text-4xl">
          Written in the stars
        </p>
        <p className="mt-2 font-cinzel text-xs tracking-[0.4em] text-gold/60 uppercase">
          Our friendship
        </p>
      </motion.div>
    </section>
  );
}
