"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FunnyMoments() {
  const { funnyMoments, funnyMomentCards } = publicContent;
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
      aria-labelledby="funny-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-cream"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <motion.span {...reveal(0)} className="eyebrow inline-block">
            {funnyMoments.eyebrow}
          </motion.span>
          <motion.h2
            id="funny-heading"
            {...reveal(0.1)}
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {funnyMoments.title}
          </motion.h2>
          <motion.div {...reveal(0.2)} className="divider-ornament mt-8">
            <span aria-hidden="true">✦</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {funnyMomentCards.map((moment, idx) => (
            <motion.article
              key={moment.id}
              {...reveal(0.15 + (idx % 3) * 0.12)}
              className="card-soft p-6 lg:p-7 flex flex-col gap-5 hover:shadow-soft transition-shadow duration-300"
            >
              <div className="text-4xl" aria-hidden="true">
                {moment.emoji}
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-purple-950 leading-snug">
                {moment.title}
              </h3>
              <p className="font-serif text-base lg:text-lg text-purple-900/80 leading-[1.75]">
                {moment.body}
              </p>
              {moment.image && (
                <Image
                  src={moment.image.src}
                  alt={moment.imageAlt || moment.title}
                  width={moment.image.width}
                  height={moment.image.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 90vw"
                  className="w-full aspect-[4/3] object-cover rounded-xl shadow-card mt-auto"
                />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
