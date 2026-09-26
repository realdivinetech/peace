import type { Scripture } from "@/content/types";

interface ScriptureCardProps {
  scripture: Scripture;
}

export default function ScriptureCard({ scripture }: ScriptureCardProps) {
  return (
    <figure className="card-soft border-l-4 border-l-gold pl-5 pr-6 py-6 sm:pl-6 sm:pr-8 sm:py-8">
      <figcaption className="eyebrow mb-4">
        {scripture.reference}
      </figcaption>
      <blockquote className="font-serif italic text-lg sm:text-xl text-purple-950/90 leading-relaxed">
        &ldquo;{scripture.text}&rdquo;
      </blockquote>
      {scripture.note && (
        <p className="mt-4 text-sm text-purple-700/80 border-t border-purple-200/50 pt-4">
          {scripture.note}
        </p>
      )}
    </figure>
  );
}
