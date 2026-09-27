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
    name: "Peace Ayomide Oloyede",
    tagline:
      "No grand gesture and no long speech — just a small corner of the internet that agrees with me: today is entirely yours.",
    message: [
      "I send the usual birthday post every year, and it never feels like enough room. So this time I built you a page instead, somewhere the message can take as long as it actually needs.",
      "You are the sort of person who makes everything around you easier. The jokes land better, the day gets lighter, and nobody is ever really bored when you are in the room. None of that is an accident, and none of it has gone unnoticed.",
      "So I hope today is slow and good to you: good food, good company, a quiet corner when you want one, and a year ahead that gives back a little of everything you keep handing out.",
    ],
    signOff: "From Love to You",
    ctaPrimary: "See The Photos",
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
      id: "p01",
      ...pub("IMG-20260927-WA0001", 810, 1013),
      alt: "Standing against the wall in a grey tee and blue trousers, glasses on, phone in hand.",
      caption: "Cool without trying.",
    },
    {
      id: "p02",
      ...pub("IMG-20260927-WA0002", 607, 759),
      alt: "Black-and-white close-up of your smile, glasses on and hair clipped back.",
      caption: "Black and white, still the brightest.",
    },
    {
      id: "p03",
      ...pub("IMG-20260927-WA0003", 607, 759),
      alt: "Smiling at the camera indoors, hand resting near your face.",
      caption: "Caught mid-laugh again.",
    },
    {
      id: "p04",
      ...pub("IMG-20260927-WA0004", 607, 759),
      alt: "Arms folded, grinning, indoors.",
      caption: "Arms folded like you already know.",
    },
    {
      id: "p05",
      ...pub("IMG-20260927-WA0005", 810, 1013),
      alt: "White shirt, bow tie and ankara skirt, blazer on, standing by the fence.",
      caption: "Bow tie on, day made.",
    },
    {
      id: "p06",
      ...pub("IMG-20260927-WA0006", 810, 1013),
      alt: "Full length by the wall, handbag held in both hands and bow tie straight.",
      caption: "Waiting on nobody.",
    },
    {
      id: "p07",
      ...pub("IMG-20260927-WA0007", 810, 1013),
      alt: "White dress, black beret and blazer, looking down with a soft smile in the green.",
      caption: "Smiling at something only you can see.",
    },
    {
      id: "p08",
      ...pub("IMG-20260927-WA0008", 810, 1013),
      alt: "Sunglasses and a beret, adjusting your shades in the flowers.",
      caption: "Sun out, shades on.",
    },
    {
      id: "p1",
      ...pub("IMG-20250928-WA0003", 1200, 1500),
      alt: "A portrait that needs no introduction.",
      caption: "Look at you.",
    },
    {
      id: "p2",
      ...pub("IMG-20260313-WA0031", 1200, 1500),
      alt: "You in your purple tie-dye dress and pale blue headwrap, all smile.",
      caption: "Dressed like the day mattered.",
    },
    {
      id: "p3",
      ...pub("IMG-20250824-WA0071", 810, 1013),
      alt: "Standing in your circle-print dress and grey headwrap while the gathering carries on behind you.",
      caption: "Everybody else was mingling. You were the view.",
    },
    {
      id: "p4",
      ...pub("IMG-20250928-WA0004", 1200, 1500),
      alt: "Half profile, full presence.",
      caption: "Look at that profile.",
    },
    {
      id: "p5",
      ...pub("IMG-20260712-WA0011", 1200, 1500),
      alt: "A candid one that still looks good.",
      caption: "No one warned you I was taking this.",
    },
    {
      id: "p6",
      ...pub("IMG-20260301-WA0011", 1200, 1500),
      alt: "In green, outside, mid-stride.",
      caption: "The green was a good idea.",
    },
    {
      id: "p7",
      ...pub("IMG-20260823-WA0003", 1200, 1500),
      alt: "Casual, confident, unbothered.",
      caption: "Off duty and still the best in the room.",
    },
    {
      id: "p8",
      ...pub("IMG-20250928-WA0001", 1200, 1500),
      alt: "Full length, blue gown, holding the night together.",
      caption: "Here’s to another year.",
    },
  ],
  wishes: {
    eyebrow: "From everyone who loves you",
    title: "Birthday Wishes",
    lead: "Leave a note for her — your name and your message. It stays on this page for everyone who opens it after you.",
    nameLabel: "Your name",
    namePlaceholder: "e.g. Tolu",
    messageLabel: "Your wish",
    messagePlaceholder: "Write something sweet…",
    submitLabel: "Send my wish",
    submittingLabel: "Sending…",
    emptyState: "No wishes yet. Be the first to say something kind.",
    countLabel: (n: number) => (n === 1 ? "1 wish" : `${n} wishes`),
    successLabel: "Your wish is up. Thank you.",
    errorLabel: "That didn’t send. Please try once more.",
    tooLongLabel: "A little shorter, please — under 400 characters.",
    refreshLabel: "Refresh wishes",
    loadErrorLabel: "The wishes could not load just now. Tap Refresh to try again.",
    nameRequiredLabel: "Add your name first.",
    messageRequiredLabel: "Write your wish first.",
  },
  privateTeaser: {
    eyebrow: "One more thing",
    heading: "A note, just for you",
    body:
      "There is a small private note attached to this page. It is short, it is quiet, and it was written for one person only.\n\nIt needs a password. You already know it.",
    cta: "Open The Note",
  },
  unlockGate: {
    badge: "Just for you 💜",
    title: "Open The Note",
    name: "Peace Ayomide Oloyede",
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
    title: "Birthday Music",
    src: `https://res.cloudinary.com/${CLOUD}/video/upload/f_mp3,q_auto/your-love.mp3`,
    callToAction: "Tap anywhere to play",
  },
};

export default publicContent;
