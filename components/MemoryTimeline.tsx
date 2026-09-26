import type { TimelineMoment } from "@/content/types";

interface MemoryTimelineProps {
  moments: TimelineMoment[];
}

export default function MemoryTimeline({ moments }: MemoryTimelineProps) {
  return (
    <ol className="relative pl-6 sm:pl-10">
      <div
        className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px"
        style={{
          background:
            "linear-gradient(180deg, #C9A961 0%, #B192ED 50%, #5531A3 100%)",
        }}
        aria-hidden="true"
      />
      {moments.map((moment, index) => (
        <li key={moment.id} className="relative mb-10 last:mb-0">
          <span
            className="absolute -left-[19px] sm:-left-[30px] top-1.5 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="relative">
              <span className="block w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-purple-500 ring-4 ring-cream shadow-md" />
              <span className="absolute inset-0 rounded-full bg-gold opacity-0 animate-ping" style={{ animationDuration: `${2 + index * 0.4}s` }} />
            </span>
          </span>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
            <h4 className="font-serif text-xl sm:text-2xl text-purple-900">
              {moment.label}
            </h4>
            {moment.date && (
              <span className="text-xs uppercase tracking-romantic text-gold-deep font-medium mt-0.5 sm:mt-0 shrink-0">
                {moment.date}
              </span>
            )}
          </div>
          <p className="mt-2 font-serif text-purple-950/80 text-base sm:text-lg leading-relaxed">
            {moment.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
