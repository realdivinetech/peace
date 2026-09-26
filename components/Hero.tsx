import Image from "next/image";
import Link from "next/link";
import FloatingHearts from "./FloatingHearts";
import { publicContent } from "@/content/public";

export default function Hero() {
  const { hero } = publicContent;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-screen w-full overflow-hidden bg-purple-gradient"
    >
      <FloatingHearts />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 lg:items-center gap-12 lg:gap-16">
          <div className="text-cream">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 bg-cream/10 backdrop-blur px-4 py-1.5 text-[11px] uppercase tracking-romantic text-gold-soft mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-soft animate-sparkle" />
              {hero.eyebrow}
            </span>

            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance mb-5"
            >
              {hero.greeting}{" "}
              <span className="inline-block animate-float">❤️</span>
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-lavender-soft/90 leading-relaxed mb-8 max-w-xl">
              {hero.tagline}
            </p>

            <div className="space-y-5 mb-10 max-w-xl">
              {hero.message.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-serif text-lg sm:text-xl text-cream/85 leading-[1.85]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Link href="/unlock" className="btn-primary">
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold-soft/20 via-purple-400/10 to-transparent blur-2xl" />
              <Image
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                width={hero.portrait.width}
                height={hero.portrait.height}
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-romantic"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none z-20" />
    </section>
  );
}
