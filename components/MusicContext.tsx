"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * Music playback state, deliberately isolated in its own module.
 *
 * This file MUST NOT import `content/private` (or any other module that does).
 * `app/layout.tsx` renders `MusicProvider` around every route, so anything this
 * module imports ends up in the client bundle for `/` and `/unlock` too. Keeping
 * the context free of private data is what stops the private story text and
 * media URLs from being shipped to public routes (AC-11 / NFR-4).
 *
 * The audio element itself lives in `MusicPlayer`, which receives its track as
 * a prop — `publicContent.music` on `/`, `privateContent.music` on
 * `/our-story` — so no module here ever imports the story content directly.
 */
export type MusicContextValue = {
  playing: boolean;
  started: boolean;
  expanded: boolean;
  setPlaying: (v: boolean) => void;
  setStarted: (v: boolean) => void;
  setExpanded: (v: boolean) => void;
};

const MusicContext = createContext<MusicContextValue | undefined>(undefined);

export function MusicProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <MusicContext.Provider
      value={{ playing, started, expanded, setPlaying, setStarted, setExpanded }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}
