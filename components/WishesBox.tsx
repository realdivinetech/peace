"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { publicContent } from "@/content/public";

const EASE = [0.22, 1, 0.36, 1] as const;
const MAX_MESSAGE_LENGTH = 400;
const POLL_MS = 30000;

interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

type Status = "idle" | "loading" | "posting" | "success" | "error";

function formatWhen(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * The public birthday wall: anyone who opens the page can leave a short
 * plain-text wish for her. Wishes persist server-side (see `lib/wishes.ts`),
 * publish immediately, and refresh on a slow poll so the wall feels alive.
 */
export default function WishesBox() {
  const { wishes } = publicContent;
  const reduce = useReducedMotion();

  const [list, setList] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/wishes", { cache: "no-store" });
      if (!response.ok) {
        setFailed(true);
        return;
      }
      const data = (await response.json()) as {
        success?: boolean;
        wishes?: Wish[];
      };
      if (data.success && Array.isArray(data.wishes)) {
        setList(data.wishes);
        setLoaded(true);
        setFailed(false);
      } else {
        setFailed(true);
      }
    } catch {
      // Polling is best-effort; a later poll can still recover the wall.
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    const kick = window.setTimeout(() => void load(), 0);
    pollRef.current = setInterval(() => void load(), POLL_MS);
    return () => {
      window.clearTimeout(kick);
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [load]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "posting") return;

    if (!name.trim()) {
      setNotice(wishes.nameRequiredLabel);
      setStatus("error");
      return;
    }

    if (!message.trim()) {
      setNotice(wishes.messageRequiredLabel);
      setStatus("error");
      return;
    }

    if (message.trim().length > MAX_MESSAGE_LENGTH) {
      setNotice(wishes.tooLongLabel);
      setStatus("error");
      return;
    }

    setStatus("posting");
    setNotice("");

    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, website: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        wish?: Wish | null;
        error?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.error || wishes.errorLabel);
      }

      if (data.wish) {
        setList((current) => [data.wish as Wish, ...current]);
      } else {
        await load();
      }

      setName("");
      setMessage("");
      setNotice(wishes.successLabel);
      setStatus("success");
    } catch (error) {
      setNotice(
        error instanceof Error && error.message ? error.message : wishes.errorLabel
      );
      setStatus("error");
    }
  }

  const remaining = MAX_MESSAGE_LENGTH - message.length;
  const counterTone =
    remaining < 0
      ? "text-rose-600"
      : remaining < 60
        ? "text-purple-700"
        : "text-purple-950/45";

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-cream scroll-mt-24"
    >
      <div className="container-romantic">
        <div className="text-center mb-10 lg:mb-14">
          <motion.span {...reveal(0)} className="eyebrow inline-block">
            {wishes.eyebrow}
          </motion.span>
          <motion.h2
            id="wishes-heading"
            {...reveal(0.1)}
            className="section-title mt-5 text-center text-balance max-w-2xl mx-auto"
          >
            {wishes.title}
          </motion.h2>
          <motion.div {...reveal(0.16)} className="divider-ornament mt-8">
            <span aria-hidden="true">✦</span>
          </motion.div>
          <motion.p
            {...reveal(0.2)}
            className="mx-auto mt-6 max-w-2xl text-balance font-serif text-base sm:text-lg text-purple-900/80 leading-[1.75]"
          >
            {wishes.lead}
          </motion.p>
        </div>

        <motion.div
          {...reveal(0.24)}
          className="card-soft mx-auto max-w-3xl p-6 sm:p-8"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="wish-name"
                  className="block text-xs font-semibold uppercase tracking-[0.2em] text-purple-950/60"
                >
                  {wishes.nameLabel}
                </label>
                <input
                  id="wish-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={60}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={wishes.namePlaceholder}
                  className="w-full rounded-full border border-purple-900/15 bg-white/90 px-5 py-3 font-serif text-base text-purple-950 placeholder:text-purple-950/35 shadow-sm outline-none transition focus:border-purple-700/50 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wish-website"
                  className="hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  Website
                </label>
                <input
                  id="wish-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                  className="hidden"
                />
                <div className="flex items-center justify-between gap-3 px-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-purple-950/45">
                    {loaded ? wishes.countLabel(list.length) : "\u00A0"}
                  </span>
                  <button
                    type="button"
                    onClick={() => void load()}
                    className="text-xs uppercase tracking-[0.2em] text-purple-700/70 underline-offset-4 transition hover:text-purple-900 hover:underline"
                  >
                    {wishes.refreshLabel}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="wish-message"
                className="block text-xs font-semibold uppercase tracking-[0.2em] text-purple-950/60"
              >
                {wishes.messageLabel}
              </label>
              <textarea
                id="wish-message"
                name="message"
                required
                rows={4}
                maxLength={MAX_MESSAGE_LENGTH + 40}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={wishes.messagePlaceholder}
                className="w-full resize-none rounded-3xl border border-purple-900/15 bg-white/90 px-5 py-4 font-serif text-base leading-relaxed text-purple-950 placeholder:text-purple-950/35 shadow-sm outline-none transition focus:border-purple-700/50 focus:ring-2 focus:ring-purple-500/20"
              />
              <div className="flex items-center justify-end px-1">
                <span
                  className={`text-xs tabular-nums ${counterTone}`}
                  aria-live="polite"
                >
                  {remaining}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "posting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-gradient px-8 py-4 text-sm font-medium text-cream shadow-romantic ring-1 ring-white/20 transition-all duration-300 hover:shadow-soft focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "posting" ? wishes.submittingLabel : wishes.submitLabel}
              </button>

              {notice && (
                <p
                  role="status"
                  className={`text-center text-sm font-serif ${
                    status === "success" ? "text-purple-800" : "text-rose-600"
                  }`}
                >
                  {notice}
                </p>
              )}
            </div>
          </form>
        </motion.div>

        <div className="mx-auto mt-10 max-w-4xl space-y-4">
          {!loaded &&
            (failed ? (
              <p
                role="status"
                className="text-center font-serif text-base text-rose-600/90"
              >
                {wishes.loadErrorLabel}
              </p>
            ) : (
              <p className="text-center font-serif text-sm text-purple-950/50">
                Loading wishes…
              </p>
            ))}

          {loaded && list.length === 0 && (
            <p className="text-center font-serif text-base text-purple-950/60">
              {wishes.emptyState}
            </p>
          )}

          {list.map((wish, index) => (
            <motion.article
              key={wish.id}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 14 },
                    animate: { opacity: 1, y: 0 },
                    transition: {
                      duration: 0.5,
                      delay: Math.min(index, 6) * 0.05,
                      ease: EASE,
                    },
                  })}
              className="card-soft flex flex-col gap-2 px-6 py-5 sm:px-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-lg text-purple-950">
                  {wish.name}
                </h3>
                <time
                  dateTime={wish.createdAt || undefined}
                  className="text-xs uppercase tracking-[0.18em] text-purple-950/40"
                >
                  {formatWhen(wish.createdAt)}
                </time>
              </div>
              <p className="whitespace-pre-wrap break-words font-serif text-base leading-[1.75] text-purple-900/85">
                {wish.message}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
