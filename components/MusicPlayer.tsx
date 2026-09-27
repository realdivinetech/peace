"use client";

import { useCallback, useEffect, useRef } from "react";
import { Music, Play, Pause, X, Volume2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { MusicConfig } from "@/content/types";
import { useMusic } from "./MusicContext";

interface MusicPlayerProps {
  // Passed in rather than imported so this component never pulls
  // `content/private` into a bundle it does not belong to.
  music: MusicConfig;
}

export default function MusicPlayer({ music }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { playing, started, expanded, setPlaying, setStarted, setExpanded } =
    useMusic();

  // Keep React state in sync with the element, which is the source of truth for
  // playback (it can also be paused from the OS/browser media controls).
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, [setPlaying]);

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  // Browsers refuse audible autoplay until the visitor has interacted with the
  // page, so a true "plays on load" is impossible for a cold visit on any
  // browser. Two things are true at once, though: the visitor usually taps
  // straight away, and on Android a gesture-less play() is allowed to "succeed"
  // as muted playback — which shows as "Playing" with no sound. So the rule is:
  // never attempt playback without a real gesture, and never stop retrying until
  // one succeeds. The listeners are never consumed by a failure, because a
  // scroll and a Safari pointerdown are not activation triggers — only the
  // pointerup/touchend/click/keydown that follows them is.
  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      await audio.play();
      setStarted(true);
      setPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [setStarted, setPlaying]);

  // Explicit "tap to begin our song" step: starts playback and opens the card.
  const start = useCallback(async () => {
    if (await startPlayback()) {
      setExpanded(true);
    }
  }, [startPlayback, setExpanded]);

  // The shared playback state survives client-side navigation, so arriving on
  // a page with a different track would otherwise inherit `started` from the
  // previous one and never auto-start. Reconcile against the element instead of
  // a ref: every route mounts a *new* <audio>, so on arrival the element is the
  // only honest source of truth. Without this the card would still read
  // "Playing…" for a track that is sitting silently paused.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setStarted(false);
      setPlaying(false);
    } else {
      setStarted(true);
      setPlaying(true);
    }
  }, [music.src, setStarted, setPlaying]);

  useEffect(() => {
    if (started) return;
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    const attempt = async () => {
      if (cancelled) return;
      if (await startPlayback()) detach();
    };

    const events = [
      "pointerdown",
      "pointerup",
      "touchend",
      "keydown",
      "click",
    ] as const;
    const begin = () => void attempt();
    const opts = { passive: true } as const;
    function detach() {
      cancelled = true;
      for (const event of events) window.removeEventListener(event, begin);
    }
    for (const event of events) window.addEventListener(event, begin, opts);

    // Start on arrival ONLY when this document was already activated — i.e. the
    // visitor got here by tapping through the site, so playback is genuinely
    // allowed. A cold load is deliberately left silent: on Android a gesture-less
    // play() is allowed to "succeed" as muted playback, which leaves the track
    // reporting "Playing" with no sound until someone hits pause then play.
    if (navigator.userActivation?.hasBeenActive) void attempt();

    return detach;
  }, [started, startPlayback]);

  const handlePillClick = useCallback(() => {
    if (started) {
      setExpanded(true);
    } else {
      void start();
    }
  }, [started, start, setExpanded]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        /* ignore — the UI reflects the element's real state via listeners */
      }
    } else {
      audio.pause();
    }
  }, []);

  const handleClose = useCallback(() => setExpanded(false), [setExpanded]);

  // No track configured yet: hide the whole player instead of showing a pill
  // that expands into a card which can never actually play anything.
  if (!music.src) return null;

  return (
    <>
      <audio ref={audioRef} src={music.src} loop preload="auto" />

      <div
        className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6"
        role="region"
        aria-label="Music player"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!expanded ? (
            <motion.button
              key="pill"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={transition}
              onClick={handlePillClick}
              type="button"
              aria-label={
                started ? "Open music player" : `Play ${music.title}`
              }
              className="group flex min-h-[44px] items-center gap-2 rounded-full bg-cream/95 px-4 py-2.5 text-sm font-medium text-purple-900 shadow-romantic ring-1 ring-purple-300/40 backdrop-blur-sm transition-shadow hover:shadow-soft focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <Music className="h-4 w-4 text-purple-700" aria-hidden="true" />
              <span className="max-w-[46vw] truncate sm:max-w-[200px]">
                {started ? music.title : music.callToAction}
              </span>
              {started && playing && (
                <Volume2
                  className="h-3.5 w-3.5 text-purple-700/70"
                  aria-hidden="true"
                />
              )}
            </motion.button>
          ) : (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={transition}
              role="group"
              aria-label="Now playing"
              className="flex w-[min(20rem,calc(100vw-2rem))] items-center gap-3 rounded-2xl bg-cream/95 px-3 py-2.5 shadow-romantic ring-1 ring-purple-300/40 backdrop-blur-sm"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-gradient text-cream"
                aria-hidden="true"
              >
                <Music className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold leading-tight text-purple-900">
                  {music.title}
                </p>
                <p className="mt-0.5 truncate text-xs leading-tight text-purple-900/60">
                  {playing ? "Playing…" : "Paused"}
                  {music.artist ? ` · ${music.artist}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause music" : "Play music"}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-800 text-cream transition-colors hover:bg-purple-700 focus-visible:ring-2 focus-visible:ring-purple-800 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  {playing ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play
                      className="h-4 w-4 translate-x-px"
                      aria-hidden="true"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Minimize music player"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-purple-800/70 transition-colors hover:bg-purple-100 hover:text-purple-900 focus-visible:ring-2 focus-visible:ring-purple-800 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
