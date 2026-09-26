import Image from "next/image";
import { privateContent } from "@/content/private";

export default function FinalMessage() {
  const { finalMessage } = privateContent;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(177, 146, 237, 0.25) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(201, 169, 97, 0.18) 0%, transparent 55%)",
        }}
      />

      <div className="relative px-2 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center space-y-8 sm:space-y-10">
          {finalMessage.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="font-serif text-xl sm:text-2xl lg:text-3xl text-purple-950/90 leading-[1.75]"
            >
              {para}
            </p>
          ))}

          {finalMessage.media && (
            <figure className="mt-10 sm:mt-14 max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-romantic border border-purple-300/40">
                {finalMessage.media.type === "image" ? (
                  <Image
                    src={finalMessage.media.src}
                    alt={finalMessage.media.alt}
                    width={finalMessage.media.width}
                    height={finalMessage.media.height}
                    sizes="(min-width: 896px) 896px, 92vw"
                    style={{ height: "auto" }}
                    className="w-full object-cover"
                  />
                ) : (
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={finalMessage.media.poster.src}
                    src={finalMessage.media.src}
                    className="w-full h-auto bg-black"
                  />
                )}
              </div>
              {(finalMessage.media.caption ?? finalMessage.media.alt) && (
                <figcaption className="mt-4 font-serif italic text-purple-700/80 text-sm sm:text-base">
                  {finalMessage.media.caption ?? finalMessage.media.alt}
                </figcaption>
              )}
            </figure>
          )}

          <div className="pt-8 sm:pt-14 pb-4">
            <h2
              className="font-serif font-bold tracking-tight text-balance"
              style={{
                fontSize: "clamp(3.25rem, 10vw, 7rem)",
                lineHeight: 1.02,
                background:
                  "linear-gradient(135deg, #5531A3 0%, #8E65E0 45%, #C9A961 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {finalMessage.finalLine}
            </h2>
          </div>

          <p className="font-serif italic text-purple-800/75 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            {finalMessage.closing}
          </p>
        </div>

        <div className="divider-ornament mt-16 sm:mt-20 text-3xl">
          <span aria-hidden="true">✦</span>
          <span aria-hidden="true" className="text-gold">
            ❦
          </span>
          <span aria-hidden="true">✦</span>
        </div>
      </div>
    </section>
  );
}
