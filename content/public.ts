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

/**
 * Builds a Cloudinary delivery URL that *pads* into the same 4:5 box instead of
 * cropping it. Designed artwork — birthday posters with type set into the
 * corners — keeps every word visible, with `b_auto` matching the padding to the
 * artwork's dominant colour so the letterboxing reads as part of the design.
 */
const poster = (publicId: string, w = 810, h = 1013): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},h_${h},c_pad,b_auto,q_85,f_auto,fl_progressive.sanitize/${publicId}`,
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
      id: "n1",
      ...poster("IMG-20260927-WA0010"),
      alt: "A gold birthday poster: you in your yellow tee, pushing your glasses up between sunflowers, with birthday banners down the side.",
      caption: "God’s gift. Best friend. Partner.",
    },
    {
      id: "n2",
      ...poster("IMG-20260927-WA0011"),
      alt: "A magenta poster for World Ayomide’s Day, your portrait in colour above a smaller black-and-white one.",
      caption: "The whole day is yours.",
    },
    {
      id: "n3",
      ...poster("IMG-20260927-WA0012"),
      alt: "A white and gold poster reading Celebrating a Special Day, with you and an older woman side by side above a birthday message.",
      caption: "Celebrating a special day.",
    },
    {
      id: "n4",
      ...poster("IMG-20260927-WA0013"),
      alt: "A soft floral poster: your portrait above the words Peace Ayomide, with a smaller full-length shot of you beneath.",
      caption: "Happy birthday, Peace.",
    },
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
    {
      id: "e1",
      ...pub("89049208b6334ab982191feca91a774a", 810, 1013),
      alt: "A black-and-white street selfie: cap pulled down, braids out, the road behind you.",
      caption: "Still the best thing on this street.",
    },
    {
      id: "e2",
      ...pub("IMG-20250916-WA0001", 810, 1013),
      alt: "Full length beside the car, navy blazer over a white shirt, red earth and a wide cloudy sky.",
      caption: "Dressed and somewhere to be.",
    },
    {
      id: "e3",
      ...pub("IMG-20250916-WA0002", 810, 1013),
      alt: "A close smile in a printed headwrap and striped top, warm wall behind.",
      caption: "Warm wall, warmer smile.",
    },
    {
      id: "e4",
      ...pub("IMG-20250928-WA0108", 810, 1013),
      alt: "Chin propped on your hand at the table, a plate in front of you and a grin you can hear.",
      caption: "Good food, better company.",
    },
    {
      id: "e5",
      ...pub("IMG-20260111-WA0016", 810, 1013),
      alt: "Close-up and laughing, headwrap on, braids falling over your shoulder.",
      caption: "Laugh like that again.",
    },
    {
      id: "e6",
      ...pub("IMG-20260111-WA0006", 810, 1013),
      alt: "A soft smile against the wall, headwrap tied high and one hand half raised.",
      caption: "Caught between poses.",
    },
    {
      id: "e7",
      ...pub("IMG-20251228-WA0010", 810, 1013),
      alt: "Grinning in a white headwrap, beaded braids down, warm wall behind.",
      caption: "Radiant, as usual.",
    },
    {
      id: "e8",
      ...pub("IMG-20251228-WA0012", 810, 1013),
      alt: "Striped top and headwrap tied up, laughing at something just off camera.",
      caption: "Another one for the album.",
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
