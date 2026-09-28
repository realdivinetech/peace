import type { Metadata } from "next";
import Hero from "@/components/Hero";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import WishesBox from "@/components/WishesBox";
import PrivateTeaser from "@/components/PrivateTeaser";
import MusicPlayer from "@/components/MusicPlayer";
import { publicContent } from "@/content/public";
import { SITE_NAME, SITE_NAME_FULL, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  // `absolute` keeps the root layout's "· Happy Birthday" template off the
  // home tab, which would otherwise read "Happy Birthday · Happy Birthday".
  title: { absolute: SITE_NAME },
  description: publicContent.hero.tagline,
  // The home page replaces the layout's `openGraph` object wholesale, so the
  // link identity has to be restated here: `url` is what a chat app cites as
  // the source of the preview, and `siteName` is the line above the title.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_NAME,
    description: publicContent.hero.tagline,
    type: "website",
    url: getSiteUrl().toString(),
    siteName: SITE_NAME_FULL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: publicContent.hero.tagline,
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Hero />

      <PhotoSlideshow />

      <WishesBox />

      <PrivateTeaser />

      <MusicPlayer music={publicContent.music} />
    </div>
  );
}
