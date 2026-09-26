import { publicContent } from "@/content/public";

export default function FavoriteThings() {
  const { favoriteThings, favoriteThingCards } = publicContent;

  return (
    <section
      aria-labelledby="favorites-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-soft-gradient"
    >
      <div className="container-romantic">
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/50 bg-purple-100/60 px-4 py-1.5 text-[11px] uppercase tracking-romantic text-purple-700 mb-5">
            <span aria-hidden="true">💜</span>
            {favoriteThings.eyebrow}
          </span>
          <h2
            id="favorites-heading"
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {favoriteThings.title}
          </h2>
          <div className="divider-ornament mt-8">
            <span className="text-gold-deep" aria-hidden="true">
              ❖
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {favoriteThingCards.map((thing, idx) => (
            <div
              key={`${thing.label}-${idx}`}
              className="group relative rounded-2xl border border-purple-200/60 bg-white/80 backdrop-blur-sm shadow-card p-6 flex flex-col items-center text-center gap-4 hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl lg:text-5xl animate-float" style={{ animationDelay: `${idx * 0.15}s` }} aria-hidden="true">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
