"use client";

import { motion, useReducedMotion } from "motion/react";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FavoriteThings() {
  const { favoriteThings, favoriteThingCards } = publicContent;
  const reduce = useReducedMotion();

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section
      aria-labelledby="favorites-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-gradient"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <motion.span
            {...reveal(0)}
            className="inline-flex items-center gap-2 rounded-full border border-purple-300/50 bg-purple-100/60 px-4 py-1.5 text-[11px] uppercase tracking-romantic text-purple-700 mb-5"
          >
            <span className="text-gold-deep" aria-hidden="true">
              ✦
            </span>
            {favoriteThings.eyebrow}
          </motion.span>
          <motion.h2
            id="favorites-heading"
            {...reveal(0.1)}
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {favoriteThings.title}
          </motion.h2>
          <motion.div {...reveal(0.2)} className="divider-ornament mt-8">
            <span className="text-gold-deep" aria-hidden="true">
              ❦
            </span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {favoriteThingCards.map((thing, idx) => (
            <motion.div
              key={`${thing.label}-${idx}`}
              {...reveal(0.15 + (idx % 4) * 0.1)}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -8,
                      scale: 1.02,
                      transition: { type: "spring", stiffness: 320, damping: 24 },
                    }
              }
              className="group relative rounded-2xl border border-purple-200/60 bg-white/80 backdrop-blur-sm shadow-card p-6 flex flex-col items-center text-center gap-4 hover:shadow-soft transition-shadow duration-300"
            >
              <div
                className="text-4xl lg:text-5xl animate-float"
                style={{ animationDelay: `${idx * 0.15}s` }}
                aria-hidden="true"
              >
                {thing.emoji}
              </div>
              <h3 className="font-serif text-xl text-purple-950">
                {thing.label}
              </h3>
              {thing.note && (
                <p className="font-serif italic text-sm lg:text-base text-purple-900/75 leading-[1.7]">
                  {thing.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
