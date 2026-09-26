"use client";

import Image from "next/image";
import type { MemoryPhoto } from "@/content/types";
import { useLightbox } from "@/components/PrivateStoryApp";

interface MemoryGalleryProps {
  photos: MemoryPhoto[];
  onOpen?: (photos: MemoryPhoto[], index: number) => void;
}

export default function MemoryGallery({ photos, onOpen }: MemoryGalleryProps) {
  const lightbox = useLightbox();

  const handleOpen = (index: number) => {
    if (onOpen) {
      onOpen(photos, index);
    } else if (lightbox.openLightbox) {
      lightbox.openLightbox(photos, index);
    }
  };

  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
      {photos.map((photo, index) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => handleOpen(index)}
          className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl bg-purple-100 focus:ring-4 focus:ring-purple-300"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
            // `height: auto` keeps the real aspect ratio of a swapped-in
            // photo, which is what the masonry columns depend on.
            style={{ height: "auto" }}
            className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-950/80 via-purple-950/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {photo.caption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-serif text-cream text-base sm:text-lg leading-snug">
                {photo.caption}
              </p>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

