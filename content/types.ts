/**
 * Every image in the content config declares intrinsic dimensions so
 * `next/image` can reserve layout space and emit a responsive `srcset`.
 */
export interface MediaAsset {
  src: string;
  width: number;
  height: number;
}

export interface PublicPhoto extends MediaAsset {
  id: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface FunnyMoment {
  id: string;
  emoji: string;
  title: string;
  body: string;
  image?: MediaAsset;
  imageAlt?: string;
}

export interface FavoriteThing {
  emoji: string;
  label: string;
  note?: string;
}

export interface HeroContent {
  eyebrow: string;
  greeting: string;
  tagline: string;
  message: string[];
  ctaPrimary: string;
  ctaSecondary?: string;
  portrait: MediaAsset & { alt: string };
}

export interface TimelineMoment {
  id: string;
  label: string;
  date?: string;
  text: string;
}

export interface Scripture {
  reference: string;
  text: string;
  note?: string;
}

export interface MemoryPhoto extends MediaAsset {
  id: string;
  alt: string;
  caption?: string;
  category?:
    | "random"
    | "funny"
    | "us"
    | "last-birthday"
    | "relive";
}

export interface ReasonCard {
  id: number;
  title: string;
  body: string;
}

export interface VideoMemory {
  id: string;
  title: string;
  caption: string;
  src: string;
  poster: MediaAsset;
  durationLabel?: string;
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  opening?: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    image?: MediaAsset & { alt: string; caption?: string };
    verse?: Scripture;
    timeline?: TimelineMoment[];
    photos?: MemoryPhoto[];
    videos?: VideoMemory[];
    quote?: {
      text: string;
      attribution?: string;
    };
  }[];
}

export interface LoveLetterContent {
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  postscript?: string;
}

export interface PrayerContent {
  title: string;
  opening: string;
  paragraphs: string[];
  closing: string;
}

export interface FinalMessageContent {
  paragraphs: string[];
  finalLine: string;
  closing: string;
  media?:
    | (MediaAsset & { type: "image"; alt: string; caption?: string })
    | (MediaAsset & {
        type: "video";
        poster: MediaAsset;
        alt?: string;
        caption?: string;
      });
}

export interface SlideshowContent {
  eyebrow: string;
  title: string;
}

export interface FunnyMomentsContent {
  eyebrow: string;
  title: string;
}

export interface FavoriteThingsContent {
  eyebrow: string;
  title: string;
}

export interface UnlockGateContent {
  badge: string;
  title: string;
  paragraphs: string[];
  inputLabel: string;
  inputPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  toggleShowLabel: string;
  toggleHideLabel: string;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  lead: string;
}

export interface MusicConfig {
  title: string;
  artist?: string;
  src: string;
  callToAction: string;
}

export interface PublicConfig {
  hero: HeroContent;
  slideshow: SlideshowContent;
  publicPhotos: PublicPhoto[];
  funnyMoments: FunnyMomentsContent;
  funnyMomentCards: FunnyMoment[];
  favoriteThings: FavoriteThingsContent;
  favoriteThingCards: FavoriteThing[];
  privateTeaser: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
  };
  unlockGate: UnlockGateContent;
  music: MusicConfig;
}

export interface PrivateConfig {
  intro: {
    title: string;
    welcomeTop: string;
    welcomeBottom: string;
    beginLabel: string;
    transitionLine: string;
    footerHint: string;
  };
  chapters: StoryChapter[];
  reasonsHeading: SectionHeading;
  reasons: ReasonCard[];
  scripturesHeading: SectionHeading;
  scriptures: Scripture[];
  prayerEyebrow: string;
  prayer: PrayerContent;
  letterHeading: SectionHeading;
  loveLetter: LoveLetterContent;
  finalMessage: FinalMessageContent;
  footerNote: string;
  footerBadge: string;
  music: MusicConfig;
}
