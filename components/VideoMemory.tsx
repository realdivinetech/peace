"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoMemory } from "@/content/types";

interface VideoMemoryProps {
  videos: VideoMemory[];
}

export default function VideoMemory({ videos }: VideoMemoryProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
      {videos.map((video) => {
        const isPlaying = playingId === video.id;
        return (
          <figure
            key={video.id}
            className="group relative rounded-2xl overflow-hidden bg-purple-900 shadow-card border border-purple-200/50"
          >
            <div
              className="relative"
              style={{
                aspectRatio: `${video.poster.width} / ${video.poster.height}`,
              }}
            >
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => setPlayingId(video.id)}
                  aria-label={`Play ${video.title}`}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={video.poster.src}
                    alt=""
                    width={video.poster.width}
                    height={video.poster.height}
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-purple-950/10 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream/90 backdrop-blur shadow-romantic transition-transform duration-300 group-hover:scale-110">
                      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping" />
                      <Play
                        size={28}
                        strokeWidth={2.5}
                        className="text-purple-800 relative ml-1"
                        fill="currentColor"
                      />
                    </span>
                  </div>
                  {video.durationLabel && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 text-cream text-xs font-medium backdrop-blur-sm border border-white/10">
                      {video.durationLabel}
                    </span>
                  )}
                </button>
              ) : (
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={video.poster.src}
                    src={video.src}
                    className="w-full h-full object-cover bg-black"
                    autoPlay
                  />

              )}
            </div>
            <figcaption className="p-4 sm:p-5">
              <h4 className="font-serif text-xl text-purple-950 leading-tight">
                {video.title}
              </h4>
              <p className="mt-1.5 text-sm sm:text-base text-purple-800/80 leading-relaxed">
                {video.caption}
              </p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
