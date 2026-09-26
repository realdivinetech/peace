"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

const SYMBOLS = ["💜", "🤍", "✨"] as const;
const BASE_COUNT = 12;

type HeartConfig = {
  id: number;
  left: string;
  startY: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  symbol: (typeof SYMBOLS)[number];
};

/**
 * Deterministic PRNG (mulberry32).
 *
 * These hearts are generated during render, and this component is server-rendered
 * for the initial HTML, so `Math.random()` would produce a different tree on the
 * server than on the client and trigger a hydration mismatch. A seeded generator
 * gives identical output on both sides and keeps the drift animation stable
 * across re-renders.
 */
function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateHearts(count: number, seed: number): HeartConfig[] {
  const rand = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    const duration = rand() * 8 + 7;
    return {
      id: i,
      left: `${(rand() * 100).toFixed(3)}%`,
      startY: rand() * 60 - 20,
      size: rand() * 16 + 12,
      opacity: rand() * 0.3 + 0.2,
      duration,
      delay: rand() * duration,
      symbol: SYMBOLS[Math.floor(rand() * SYMBOLS.length)],
    };
  });
}

interface FloatingHeartsProps {
  density?: number;
  seed?: number;
  className?: string;
}

export default function FloatingHearts({
  density = 1,
  seed = 20240914,
  className = "fixed inset-0",
}: FloatingHeartsProps) {
  const shouldReduceMotion = useReducedMotion();
  const count = Math.max(2, Math.round(BASE_COUNT * density));
  const hearts = useMemo(() => generateHearts(count, seed), [count, seed]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none z-10 overflow-hidden select-none ${className}`}
    >
      {hearts.map((h) =>
        shouldReduceMotion ? (
          <span
            key={h.id}
            style={{
              position: "absolute",
              left: h.left,
              top: `${h.startY + 60}%`,
              fontSize: `${h.size}px`,
              opacity: h.opacity,
            }}
          >
            {h.symbol}
          </span>
        ) : (
          <motion.span
            key={h.id}
            style={{
              position: "absolute",
              left: h.left,
              bottom: 0,
              fontSize: `${h.size}px`,
              opacity: h.opacity,
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: "-120vh", opacity: h.opacity }}
            transition={{
              duration: h.duration,
              repeat: Infinity,
              ease: "linear",
              delay: h.delay,
            }}
          >
            {h.symbol}
          </motion.span>
        )
      )}
    </div>
  );
}
