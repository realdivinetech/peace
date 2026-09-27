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
  // WhatsApp video notes already arrive as a circle inside a black portrait
  // frame, so they are re-framed into a true circle instead of a tall black card.
  const circles = videos.every((video) => video.shape === "circle");

  return (
    <div
      className={
        circles
          ? "grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
          : "grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
      }
    >
      {videos.map((video) => {
        const isPlaying = playingId === video.id;
        return (
          <figure
            key={video.id}
            className={`group relative rounded-2xl overflow-hidden shadow-card border border-purple-200/50 ${
              circles ? "bg-cream pt-5 pb-4" : "bg-purple-900"
            }`}
          >
            <div
              className={
                circles
                  ? "relative mx-auto w-44 sm:w-52 aspect-square rounded-full overflow-hidden ring-2 ring-gold/50 shadow-romantic"
                  : "relative"
              }
              style={
                circles
                  ? undefined
                  : { aspectRatio: `${video.poster.width} / ${video.poster.height}` }
              }
            >
              {video.autoplay ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  poster={video.poster.src}
                  src={video.src}
                  aria-label={video.title}
                  className={`w-full h-full bg-black ${
                    // The note's circle sits centred in a 360x640 frame; 52%
                    // lines the square crop up with it instead of clipping it.
                    circles
                      ? "object-cover object-[center_52%]"
                      : "object-cover"
                  }`}
                />
              ) : !isPlaying ? (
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
            <figcaption className={`bg-cream ${circles ? "px-5 pt-4 text-center" : "p-4 sm:p-5"}`}>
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
