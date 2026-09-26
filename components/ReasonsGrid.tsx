"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReasonCard } from "@/content/types";

interface ReasonsGridProps {
  reasons: ReasonCard[];
}

function formatNumber(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export default function ReasonsGrid({ reasons }: ReasonsGridProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {reasons.map((reason, idx) => (
        <motion.article
          key={reason.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.55,
            delay: shouldReduceMotion ? 0 : (idx % 3) * 0.1,
            ease: [0.22, 0.61, 0.36, 1],
          }}
          className="group relative card-soft p-7 sm:p-8 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-3 font-serif text-[8rem] sm:text-[9rem] leading-none text-gold/10 pointer-events-none select-none"
          >
            {formatNumber(reason.id)}
          </div>
          <div className="relative">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-gold-soft to-gold text-purple-950 font-serif text-xl shadow-glow mb-5">
              {formatNumber(reason.id)}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-purple-950 leading-tight mb-3">
              {reason.title}
            </h3>
            <p className="text-purple-900/80 text-base sm:text-lg leading-relaxed">
              {reason.body}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
