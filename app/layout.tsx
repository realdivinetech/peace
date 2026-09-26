import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MusicProvider } from "@/components/MusicContext";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: SITE_NAME,
    template: "%s · Happy Birthday",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "birthday",
    "love letter",
    "anniversary",
    "romantic",
    "memories",
    "gift",
  ],
  authors: [{ name: "With love" }],
  openGraph: {
    type: "website",
    url: getSiteUrl().toString(),
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: false,
    googleBot: {
      index: true,
      follow: false,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext y='.9em' font-size='56'%3E%F0%9F%92%9C%3C/text%3E%3C/svg%3E" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#2A1654" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-soft-gradient selection:bg-purple-200">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-purple-gradient focus:px-4 focus:py-2 focus:text-sm focus:text-cream focus:shadow-romantic"
        >
          Skip to content
        </a>
        {/*
          MusicProvider lives in its own module (components/MusicContext.tsx)
          so the root layout never pulls in `content/private.ts`. The player UI
          is rendered by /our-story only, which keeps private story text and
          media URLs out of the bundles for `/` and `/unlock` (AC-11 / NFR-4).
        */}
        <MusicProvider>
          <main id="main" className="relative">
            {children}
          </main>
        </MusicProvider>
      </body>
    </html>
  );
}
