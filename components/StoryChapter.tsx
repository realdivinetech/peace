import Image from "next/image";
import type { StoryChapter as StoryChapterType } from "@/content/types";
import ScriptureCard from "./ScriptureCard";
import MemoryTimeline from "./MemoryTimeline";
import MemoryGallery from "./MemoryGallery";
import VideoMemory from "./VideoMemory";
import type { MemoryPhoto } from "@/content/types";

interface StoryChapterProps {
  chapter: StoryChapterType;
  isLast?: boolean;
  isFirst?: boolean;
  onOpenLightbox?: (photos: MemoryPhoto[], index: number) => void;
}

export default function StoryChapter({
  chapter,
  isLast = false,
  isFirst = false,
  onOpenLightbox,
}: StoryChapterProps) {
  return (
    <section
      id={chapter.id}
      data-chapter-first={isFirst ? "true" : undefined}
      className="scroll-mt-24"
    >
      <header className="mb-10 sm:mb-14 text-center">
        <p className="eyebrow mb-5">
          Chapter {chapter.number}
        </p>
        <h2 className="section-title text-balance">
          {chapter.title}
        </h2>
        {chapter.opening && (
          <p className="mt-6 max-w-3xl mx-auto font-serif italic text-xl sm:text-2xl text-purple-800/85 leading-[1.7]">
            {chapter.opening}
          </p>
        )}
      </header>

      <div className="space-y-12 sm:space-y-16">
        {chapter.sections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-6 sm:space-y-8">
            {section.heading && (
              <h3 className="font-serif text-2xl sm:text-3xl text-purple-900 leading-tight">
                {section.heading}
              </h3>
            )}

            {section.paragraphs && section.paragraphs.length > 0 && (
              <div className="space-y-5">
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="letter-paragraph">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {section.image && (
              <figure className="relative max-w-4xl mx-auto">
                <div className="overflow-hidden rounded-xl shadow-card">
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    width={section.image.width}
                    height={section.image.height}
                    sizes="(min-width: 1024px) 896px, 92vw"
                    style={{ height: "auto" }}
                    className="w-full object-cover"
                  />
                </div>
                {section.image.caption && (
                  <figcaption className="mt-3 text-center font-serif italic text-purple-700/80 text-sm sm:text-base">
                    {section.image.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {section.quote && (
              <blockquote className="relative max-w-3xl mx-auto my-4 px-8 sm:px-12 py-8 sm:py-10 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold-soft/15 via-cream to-purple-50/60 shadow-card">
                <span
                  className="absolute top-3 left-4 sm:top-5 sm:left-7 font-serif text-7xl sm:text-8xl text-gold/40 leading-none select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative font-serif text-xl sm:text-2xl lg:text-3xl text-purple-950/90 italic leading-[1.55] text-center">
                  {section.quote.text}
                </p>
                {section.quote.attribution && (
                  <footer className="mt-5 text-center text-sm uppercase tracking-romantic text-gold-deep font-medium">
                    — {section.quote.attribution}
                  </footer>
                )}
              </blockquote>
            )}

            {section.verse && <ScriptureCard scripture={section.verse} />}

            {section.timeline && section.timeline.length > 0 && (
              <div className="max-w-3xl mx-auto">
                <MemoryTimeline moments={section.timeline} />
              </div>
            )}

            {section.photos && section.photos.length > 0 && (
              <MemoryGallery
                photos={section.photos}
                onOpen={onOpenLightbox}
              />
            )}

            {section.videos && section.videos.length > 0 && (
              <VideoMemory videos={section.videos} />
            )}
          </div>
        ))}
      </div>

      {!isLast && (
        <div className="divider-ornament mt-16 sm:mt-24 text-2xl">
          <span aria-hidden="true">✦</span>
        </div>
      )}
    </section>
  );
}
