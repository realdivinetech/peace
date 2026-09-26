import { privateContent } from "@/content/private";

export default function LoveLetter() {
  const { loveLetter } = privateContent;

  return (
    <section className="relative rounded-3xl overflow-hidden bg-night-gradient shadow-romantic border border-purple-400/20">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, #C9A961 0%, transparent 40%), radial-gradient(circle at 80% 90%, #B192ED 0%, transparent 45%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A961' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-28">
        <article className="mx-auto max-w-2xl text-cream">
          <style>{`
            .love-letter-content ::selection {
              background-color: rgba(201, 169, 97, 0.4);
              color: #FBF7F2;
            }
          `}</style>
          <div className="love-letter-content">
            <p className="font-serif italic text-2xl sm:text-3xl mb-10 text-gold-soft">
              {loveLetter.salutation}
            </p>

            <div className="space-y-6 sm:space-y-7">
              {loveLetter.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-serif text-lg sm:text-xl lg:text-[1.375rem] leading-[1.95] text-cream/95 first-letter:text-4xl first-letter:sm:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-gold first-letter:mr-2 first-letter:float-left first-letter:leading-[0.85] first-letter:mt-1.5"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-14 sm:mt-16 space-y-4">
              <p className="font-serif italic text-xl sm:text-2xl text-cream/90">
                {loveLetter.closing}
              </p>
              <p
                className="font-handwritten text-4xl sm:text-5xl text-gold pt-2"
                style={{ fontFamily: "'Segoe Script', 'Bradley Hand', cursive" }}
              >
                {loveLetter.signature}
              </p>
            </div>

            {loveLetter.postscript && (
              <p className="mt-12 pt-8 border-t border-cream/15 font-serif italic text-base sm:text-lg text-cream/75 leading-relaxed">
                {loveLetter.postscript}
              </p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
