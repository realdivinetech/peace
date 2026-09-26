import type { Metadata } from "next";
import Hero from "@/components/Hero";
import PhotoSlideshow from "@/components/PhotoSlideshow";
import FunnyMoments from "@/components/FunnyMoments";
import FavoriteThings from "@/components/FavoriteThings";
import PrivateTeaser from "@/components/PrivateTeaser";
import MusicPlayer from "@/components/MusicPlayer";
import { publicContent } from "@/content/public";

export const metadata: Metadata = {
  title: publicContent.hero.greeting,
  description: publicContent.hero.tagline,
  openGraph: {
    title: publicContent.hero.greeting,
    description: publicContent.hero.tagline,
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Hero />

      <PhotoSlideshow />

      <FunnyMoments />

      <FavoriteThings />

      <PrivateTeaser />

      <MusicPlayer music={publicContent.music} />
    </div>
  );
}
