"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import FloatingHearts from "./FloatingHearts";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { hero } = publicContent;
  const reduce = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["-28px", "28px"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.06, 1, 1.06]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-screen w-full overflow-hidden bg-purple-gradient"
    >
      <FloatingHearts />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 lg:items-center gap-12 lg:gap-16">
          <div className="text-cream">
            <motion.span
              {...rise(0.1)}
              className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 bg-cream/10 backdrop-blur px-4 py-1.5 text-[11px] uppercase tracking-romantic text-gold-soft mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold-soft animate-sparkle" />
              {hero.eyebrow}
            </motion.span>

            <motion.h1
              id="hero-heading"
              {...rise(0.22)}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance mb-5"
            >
              {hero.greeting}{" "}
              <span className="inline-block animate-float">❤️</span>
            </motion.h1>

            <motion.p
              {...rise(0.28)}
              className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-gold-soft tracking-wide leading-tight mb-6"
            >
              {hero.name}
            </motion.p>

            <motion.p
              {...rise(0.34)}
              className="font-serif italic text-xl sm:text-2xl text-lavender-soft/90 leading-relaxed mb-8 max-w-xl"
            >
              {hero.tagline}
            </motion.p>

            <div className="space-y-5 mb-10 max-w-xl">
              {hero.message.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  {...rise(0.46 + idx * 0.12)}
                  className="font-serif text-lg sm:text-xl text-cream/85 leading-[1.85]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div {...rise(0.86)} className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="#photos" className="btn-primary">
                {hero.ctaPrimary}
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </Link>
              {hero.signOff && (
                <span className="font-serif italic text-base sm:text-lg text-gold-soft/90 tracking-wide">
                  {hero.signOff}
                </span>
              )}
            </motion.div>
          </div>

          <div className="relative" ref={imageWrapRef}>
            <motion.div
              style={{ y: parallaxY }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold-soft/20 via-purple-400/10 to-transparent blur-2xl" />
              <motion.div
                initial={reduce ? undefined : { clipPath: "inset(12% 12% 12% 12% round 1rem)", opacity: 0, scale: 1.04 }}
                animate={reduce ? undefined : { clipPath: "inset(0% 0% 0% 0% round 1rem)", opacity: 1, scale: 1 }}
                transition={{ duration: 1.25, delay: 0.3, ease: EASE }}
                style={{ scale: imageScale }}
                className="relative"
              >
                <Image
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  width={hero.portrait.width}
                  height={hero.portrait.height}
                  sizes="(min-width: 1024px) 46vw, 90vw"
                  className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-romantic"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none z-20" />
    </section>
  );
}
