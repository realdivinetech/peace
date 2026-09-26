import Image from "next/image";
import { publicContent } from "@/content/public";

export default function FunnyMoments() {
  const { funnyMoments, funnyMomentCards } = publicContent;

  return (
    <section
      aria-labelledby="funny-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-cream"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <span className="eyebrow mb-5">{funnyMoments.eyebrow}</span>
          <h2
            id="funny-heading"
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {funnyMoments.title}
          </h2>
          <div className="divider-ornament mt-8">
            <span aria-hidden="true">✦</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {funnyMomentCards.map((moment) => (
            <article
              key={moment.id}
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
