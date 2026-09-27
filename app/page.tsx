import type { Metadata } from "next";
import Hero from "@/components/Hero";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import WishesBox from "@/components/WishesBox";
import PrivateTeaser from "@/components/PrivateTeaser";
import MusicPlayer from "@/components/MusicPlayer";
import { publicContent } from "@/content/public";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  // `absolute` keeps the root layout's "· Happy Birthday" template off the
  // home tab, which would otherwise read "Happy Birthday · Happy Birthday".
  title: { absolute: SITE_NAME },
  description: publicContent.hero.tagline,
  openGraph: {
    title: SITE_NAME,
    description: publicContent.hero.tagline,
    type: "website",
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
