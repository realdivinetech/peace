"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The gateway from the public birthday page into the private story.
 *
 * Kept as a client component purely so it can stagger its own entrance.
 * The copy itself still comes from `content/public.ts`.
 */
export default function PrivateTeaser() {
  const { privateTeaser } = publicContent;
  const paragraphs = privateTeaser.body.split("\n\n");
  const reduce = useReducedMotion();

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26, filter: "blur(6px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section
      id="enter-my-heart"
      aria-labelledby="private-teaser-heading"
      className="relative py-24 sm:py-28 lg:py-36 bg-soft-gradient overflow-hidden scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-300/20 blur-[110px]"
      />

      <div className="container-romantic relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            {...reveal(0)}
            className="eyebrow inline-block"
          >
            {privateTeaser.eyebrow}
          </motion.span>

          <motion.h2
            id="private-teaser-heading"
            {...reveal(0.1)}
            className="section-title mt-6 text-balance mb-8"
          >
            {privateTeaser.heading}
          </motion.h2>

          <motion.div
            {...reveal(0.2)}
            className="mx-auto mb-12 flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-purple-300" />
            <motion.span
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="text-2xl text-gold-deep"
            >
              ✦
            </motion.span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-purple-300" />
          </motion.div>

          <div className="space-y-7 mb-14 text-left sm:text-center">
            {paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                {...reveal(0.3 + idx * 0.12)}
                className="letter-paragraph text-purple-950/85"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div {...reveal(0.6)} className="flex justify-center">
            <Link
              href="/unlock"
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-purple-gradient px-8 py-4 text-sm font-medium text-cream shadow-romantic ring-1 ring-white/20 transition-all duration-300 hover:shadow-soft focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full ring-1 ring-gold-soft/40"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <span className="relative">{privateTeaser.cta}</span>
              <svg
                className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
