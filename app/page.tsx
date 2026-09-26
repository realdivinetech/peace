import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import FunnyMoments from "@/components/FunnyMoments";
import FavoriteThings from "@/components/FavoriteThings";
import { publicContent } from "@/content/public";

export const metadata: Metadata = {
  title: `${publicContent.hero.greeting} — A Birthday Letter`,
  description: publicContent.hero.tagline,
  openGraph: {
    title: `${publicContent.hero.greeting} — A Birthday Letter`,
    description: publicContent.hero.tagline,
    type: "website",
  },
};

export default function Home() {
  const { privateTeaser } = publicContent;
  const teaserParagraphs = privateTeaser.body.split("\n\n");

  return (
    <div className="min-h-screen bg-cream">
      <Hero />

      <PhotoSlideshow />

      <FunnyMoments />

      <FavoriteThings />

      <section
        aria-labelledby="private-teaser-heading"
        className="relative py-20 sm:py-24 lg:py-28 bg-soft-gradient overflow-hidden"
      >
        <div className="container-romantic">
          <div className="max-w-3xl mx-auto text-center">
            <span className="eyebrow mb-5">{privateTeaser.eyebrow}</span>
            <h2
              id="private-teaser-heading"
              className="section-title mt-5 text-balance mb-8"
            >
              {privateTeaser.heading}
            </h2>

            <div className="divider-ornament mb-10">
              <span aria-hidden="true">✦</span>
            </div>

            <div className="space-y-6 mb-12 text-left sm:text-center">
              {teaserParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="letter-paragraph text-purple-950/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex justify-center">
              <Link href="/unlock" className="btn-primary">
                {privateTeaser.cta}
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
          </div>
        </div>
      </section>
    </div>
  );
}
