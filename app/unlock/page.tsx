import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { verifyAuthCookie } from "@/lib/auth";
import PasswordGate from "@/components/PasswordGate";
import FloatingHearts from "@/components/FloatingHearts";

export const metadata: Metadata = {
  title: "Unlock Our Story",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function UnlockPage() {
  const isAuthed = await verifyAuthCookie();

  if (isAuthed) {
    redirect("/our-story");
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-10 sm:py-16 overflow-hidden">
      <FloatingHearts density={0.6} seed={77113} />

      <div className="relative z-10 w-full animate-fade-up">
        <PasswordGate />
      </div>
    </div>
  );
}
