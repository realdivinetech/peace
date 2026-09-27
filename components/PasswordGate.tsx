"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Heart } from "lucide-react";
import { GENERIC_ERROR, UNLOCK_SUCCESS_REDIRECT } from "@/lib/auth-shared";
import { publicContent } from "@/content/public";

export default function PasswordGate() {
  const router = useRouter();
  const copy = publicContent.unlockGate;
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        body: JSON.stringify({ password }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.status === 401 || res.status === 429 || res.status === 400) {
        setError(GENERIC_ERROR);
        return;
      }

      if (!res.ok) {
        setError(GENERIC_ERROR);
        return;
      }

      const data = (await res.json()) as { success: boolean; redirect?: string };
      if (data.success) {
        router.push(data.redirect || UNLOCK_SUCCESS_REDIRECT);
        router.refresh();
      } else {
        setError(GENERIC_ERROR);
      }
    } catch {
      setError(GENERIC_ERROR);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="card-soft p-8 sm:p-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft/20 px-4 py-1.5 text-[11px] uppercase tracking-romantic text-gold-deep mb-5">
            <Heart className="h-3 w-3" />
            {copy.badge}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-purple-950 leading-tight text-balance mb-4">
            {copy.title}
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-purple-700 leading-tight mb-5">
            {copy.name}
          </p>

          <div className="space-y-3 text-purple-900/70 text-base leading-relaxed">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex justify-center mb-7">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl scale-125" />
            <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-purple-100 via-lavender-soft to-gold-soft/40 flex items-center justify-center border border-purple-200/60 shadow-card">
              <Lock className="h-9 w-9 text-purple-700" strokeWidth={1.75} />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="gate-password"
              className="sr-only"
            >
              {copy.inputLabel}
            </label>
            <div className="relative">
              <input
                id="gate-password"
                name="story-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={copy.inputPlaceholder}
                inputMode="text"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                autoComplete="off"
                required
                disabled={submitting}
                className="w-full h-14 px-5 pr-14 rounded-xl2 border border-purple-200/70 bg-white/80 backdrop-blur-sm text-purple-950 placeholder:text-purple-400/70 shadow-sm transition focus:border-purple-400 focus:bg-white disabled:opacity-60 disabled:cursor-not-allowed text-base"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center rounded-lg text-purple-500 hover:text-purple-700 hover:bg-purple-100/60 transition disabled:opacity-40"
                disabled={submitting}
                aria-label={
                  showPassword ? copy.toggleHideLabel : copy.toggleShowLabel
                }
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" strokeWidth={1.75} />
                ) : (
                  <Eye className="h-5 w-5" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl2 border border-rose-200/70 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 backdrop-blur-sm"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 text-base leading-none">⚠</span>
                <span className="font-medium">{error}</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !password}
            className="btn-primary w-full h-14 !rounded-xl2 !py-0 text-base"
          >
            {submitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
                <span>{copy.submittingLabel}</span>
              </>
            ) : (
              <>
                <Heart className="h-4 w-4" strokeWidth={1.75} />
                <span>{copy.submitLabel}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
