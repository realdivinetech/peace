import type { MediaAsset, PublicConfig } from "./types";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "szlkemsa";

/**
 * Builds a Cloudinary delivery URL cropped to an exact box, plus the intrinsic
 * dimensions that box was generated at, so `next/image` can reserve space.
 *
 * - `g_auto` asks Cloudinary to choose a crop that keeps the subject in frame.
 * - `sanitize` strips EXIF/GPS metadata before delivery.
 */
const pub = (
  publicId: string,
  w: number,
  h: number,
  q = 80
): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},h_${h},c_fill,g_auto,q_${q},f_auto,fl_progressive.sanitize/${publicId}`,
  width: w,
  height: h,
});

export const publicContent: PublicConfig = {
  hero: {
    eyebrow: "Today, the world celebrates you",
    greeting: "Happy Birthday",
    tagline:
      "No long speech and no big gesture. Just a small corner of the internet that says you deserve a good day.",
    message: [
      "I wanted to do something a little different this year instead of the usual message dropped under a post.",
      "You are one of those people who makes everything around you easier. The jokes land better, the day feels lighter, and nobody is ever really bored when you are in the room.",
      "So I hope today is slow and good to you. Good food, good company, quiet corners when you want them, and a year ahead that is kinder than the last one.",
    ],
    ctaPrimary: "Take A Look",
    ctaSecondary: "Keep Scrolling",
    portrait: {
      ...pub("birthday-card", 900, 1125, 85),
      alt: "Your birthday card.",
    },
  },
  slideshow: {
    eyebrow: "Some Photos",
    title: "You always show up smiling",
  },
  publicPhotos: [
    {
      id: "p1",
      ...pub("IMG-20251104-WA0018", 1200, 1500),
      alt: "A smile that takes up the whole frame.",
      caption: "Straight out of a good day.",
    },
    {
      id: "p2",
      ...pub("IMG-20251228-WA0014", 1200, 1500),
      alt: "A candid one that still looks good.",
      caption: "No one warned you I was taking this.",
    },
    {
      id: "p3",
      ...pub("IMG-20251009-WA0016", 1200, 1500),
      alt: "A quieter one.",
      caption: "The quiet version of you.",
    },
    {
      id: "p4",
      ...pub("IMG-20251010-WA0028", 1200, 1500),
      alt: "This one deserves a frame.",
      caption: "Look at this face.",
    },
    {
      id: "p5",
      ...pub("IMG-20250824-WA0076", 1200, 1500),
      alt: "Laughing the way only you laugh.",
      caption: "Laughter that rearranges the room.",
    },
    {
      id: "p6",
      ...pub("IMG-20251010-WA0021", 1200, 1500),
      alt: "The camera barely caught this one.",
      caption: "Barely caught, kept anyway.",
    },
  ],
  funnyMoments: {
    eyebrow: "The Funniest Things",
    title: "Proof that I am not making this up",
  },
  funnyMomentCards: [
    {
      id: "fm1",
      emoji: "😂",
      title: "That one time you said you weren't hungry",
      body:
        "You looked at the plate like you had never seen food before in your entire life. Then ordered your own. Then finished mine. We will never speak of this again except every single time I want to make you laugh.",
      image: pub("IMG-20260104-WA0016", 800, 600),
      imageAlt: "An empty plate that tells a full story.",
    },
    {
      id: "fm2",
      emoji: "🤣",
      title: "Your reaction when the movie did the thing",
      body:
        "I knew you would react that way, and I still was not prepared. You made the exact sound you always make and I laughed so hard I nearly missed the scene. If they sold your facial expression as a mug, I would buy twelve.",
      image: pub("IMG-20250918-WA0034", 800, 600),
      imageAlt: "A screenshot that should be in a museum.",
    },
    {
      id: "fm3",
      emoji: "😭",
      title: "The face you make when you lose to a child's game",
      body:
        "You stared at the board. You stared at the rules. You re-read the instructions. You still lost. And then you blamed the chair. I would like to formally submit this as Exhibit A in the 'the chair did nothing' court.",
      image: pub("IMG-20250918-WA0031", 800, 600),
      imageAlt: "Determination mixed with betrayal.",
    },
    {
      id: "fm4",
      emoji: "🥹",
      title: "When you pretend you are not sleepy",
      body:
        "'I'm fine, I just need a minute.' Three seconds later your head is on someone's shoulder and your eyes are closed. You are the most predictable person in this room and it is genuinely endearing.",
    },
  ],
  favoriteThings: {
    eyebrow: "Things I Know About You",
    title: "Yam + Egg 🍳 supremacy",
  },
  favoriteThingCards: [
    {
      emoji: "💜",
      label: "Purple",
      note: "The colour of the sky just after sunset, and of nearly every item you look at twice.",
    },
    {
      emoji: "🍳",
      label: "Yam + Egg",
      note: "Not a suggestion. Not a preference. A quiet supremacy we all agreed to long ago.",
    },
    {
      emoji: "🤍",
      label: "Quiet, soft days",
      note: "No plans, no rush, just you, the room, and the slow kind of afternoon.",
    },
    {
      emoji: "🎬",
      label: "Rewatching the same movie",
      note: "You already know every line. That is clearly not the point.",
    },
  ],
  privateTeaser: {
    eyebrow: "One more thing",
    heading: "Know My Heart",
    body:
      "Everything above is the part anyone can read. The greeting, the photos, the jokes — all of it was written knowing your friends might one day see it.\n\nBut there is another page. Quieter, longer, and made without anybody else in mind. It is not in a hurry and it is not for a crowd.\n\nOnly you would know what to do with it.",
    cta: "Enter My Heart",
  },
  unlockGate: {
    badge: "Just for you 💜",
    title: "Enter My Heart",
    paragraphs: [
      "Some things are not meant for everyone.",
      "There is a little more here, and it was always going to be just for you.",
    ],
    inputLabel: "Password",
    inputPlaceholder: "Type it here",
    submitLabel: "Enter",
    submittingLabel: "Opening…",
    toggleShowLabel: "Show password",
    toggleHideLabel: "Hide password",
  },
  // The everyone-facing track. Plays for any visitor on the public page.
  music: {
    title: "Your Love",
    artist: "Moses Bliss feat. Chandler Moore",
    src: `https://res.cloudinary.com/${CLOUD}/video/upload/f_mp3,q_auto/your-love.mp3`,
    callToAction: "Tap for music",
  },
};

export default publicContent;
