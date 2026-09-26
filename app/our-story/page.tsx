import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookOpen, Heart, Sparkles } from "lucide-react";

import { verifyAuthCookie } from "@/lib/auth";
import privateContent from "@/content/private";
import PrivateStoryApp from "@/components/PrivateStoryApp";
import StoryChapter from "@/components/StoryChapter";
import ReasonsGrid from "@/components/ReasonsGrid";
import ScriptureCard from "@/components/ScriptureCard";
import LoveLetter from "@/components/LoveLetter";
import FinalMessage from "@/components/FinalMessage";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata: Metadata = {
  title: "Our Story",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default async function OurStoryPage() {
  // The redirect happens before any private content is touched, so an
  // unauthenticated request never receives a single line of the story.
  const authorised = await verifyAuthCookie();
  if (!authorised) {
    redirect("/unlock");
  }

  const {
    chapters,
    reasons,
    reasonsHeading,
    scriptures,
    scripturesHeading,
    prayer,
    prayerEyebrow,
    letterHeading,
    intro,
    footerNote,
    footerBadge,
  } = privateContent;

  const narrativeChapters = chapters.slice(0, 6);
  const godChapter = chapters[6];
  const letterChapter = chapters[7];

  return (
    <PrivateStoryApp intro={intro}>
      <div className="relative">
        <div className="container-romantic pb-24 lg:pb-32 space-y-24 sm:space-y-32 lg:space-y-40">
          {narrativeChapters.map((chapter, idx) => (
            <StoryChapter
              key={chapter.id}
              chapter={chapter}
              isFirst={idx === 0}
            />
          ))}

          <section aria-labelledby="reasons-heading">
            <header className="mb-10 sm:mb-14 text-center">
              <p className="eyebrow mb-5">
                <Sparkles className="h-3 w-3 inline mr-2 -mt-0.5" aria-hidden />
                {reasonsHeading.eyebrow}
              </p>
              <h2
                id="reasons-heading"
                className="section-title text-balance mb-4"
              >
                {reasonsHeading.title}
              </h2>
              <p className="max-w-3xl mx-auto font-serif italic text-xl sm:text-2xl text-purple-800/85 leading-[1.7]">
                {reasonsHeading.lead}
              </p>
            </header>
            <ReasonsGrid reasons={reasons} />
          </section>

          {godChapter && <StoryChapter chapter={godChapter} />}

          <section aria-labelledby="scriptures-heading">
            <header className="mb-10 sm:mb-14 text-center">
              <div className="eyebrow mb-5 inline-flex items-center gap-2">
                <Heart
                  className="h-3 w-3 fill-gold-deep text-gold-deep"
                  aria-hidden
                />
                {scripturesHeading.eyebrow}
              </div>
              <h2
                id="scriptures-heading"
                className="section-title text-balance mb-4"
              >
                {scripturesHeading.title}
              </h2>
              <p className="max-w-3xl mx-auto font-serif italic text-xl sm:text-2xl text-purple-800/85 leading-[1.7]">
                {scripturesHeading.lead}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {scriptures.map((scripture) => (
                <ScriptureCard
                  key={scripture.reference}
                  scripture={scripture}
                />
              ))}
            </div>

            <div className="divider-ornament mt-16 sm:mt-20 text-xl">
              <span aria-hidden="true">✦</span>
            </div>

            <article className="max-w-3xl mx-auto mt-14 sm:mt-20 card-soft p-8 sm:p-12 lg:p-14 border border-gold/30 bg-gradient-to-br from-cream via-cream to-lavender-soft/40">
              <header className="text-center mb-8">
                <p className="eyebrow mb-5 inline-flex items-center gap-2">
                  <BookOpen className="h-3 w-3 text-gold-deep" aria-hidden />
                  {prayerEyebrow}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-purple-950 leading-tight mb-4">
                  {prayer.title}
                </h3>
                <p className="font-serif italic text-lg text-purple-800/80">
                  {prayer.opening}
                </p>
              </header>
              <div className="space-y-6">
                {prayer.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-serif text-lg sm:text-xl text-purple-950/90 leading-[1.9]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-10 sm:mt-12 font-serif italic text-base sm:text-lg text-gold-deep/90 border-t border-gold/25 pt-6">
                {prayer.closing}
              </p>
            </article>
          </section>

          {letterChapter && <StoryChapter chapter={letterChapter} />}

          <section aria-labelledby="letter-heading">
            <header className="mb-10 sm:mb-14 text-center">
              <div className="eyebrow mb-5 inline-flex items-center gap-2">
                <Heart
                  className="h-3 w-3 fill-purple-700 text-purple-700"
                  aria-hidden
                />
                {letterHeading.eyebrow}
              </div>
              <h2
                id="letter-heading"
                className="section-title text-balance mb-4"
              >
                {letterHeading.title}
              </h2>
              <p className="max-w-3xl mx-auto font-serif italic text-xl sm:text-2xl text-purple-800/85 leading-[1.7]">
                {letterHeading.lead}
              </p>
            </header>
            <LoveLetter />
          </section>

          <FinalMessage />
        </div>

        <footer className="mt-8 sm:mt-12 pb-16 text-center">
          <div className="divider-ornament text-gold-deep mb-6">
            <span aria-hidden="true">❦</span>
          </div>
          <p className="font-serif italic text-sm text-purple-800/60 tracking-wide">
            {footerNote}
          </p>
          <p className="mt-2 font-serif text-xs text-purple-800/40 uppercase tracking-romantic">
            {footerBadge}
          </p>
        </footer>
      </div>

      <MusicPlayer music={privateContent.music} />
    </PrivateStoryApp>
  );
}
