import type { MediaAsset, PublicConfig } from "./types";

const CLOUD = "your-cloud-name";

/**
 * Builds a Cloudinary delivery URL plus the intrinsic dimensions that URL was
 * generated at, so `next/image` can reserve space and build a srcset. The real
 * aspect ratio of a swapped-in photo is still respected at render time.
 */
const pub = (
  folder: string,
  file: string,
  w = 1200,
  h = 1500,
  q = 80
): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},q_${q},f_auto,fl_progressive.sanitize/birthday-site/${folder}/${file}`,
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
      ...pub("public/photos", "hero-portrait.jpg", 900, 1125, 82),
      alt: "A portrait, for your birthday.",
    },
  },
  slideshow: {
    eyebrow: "Some Photos",
    title: "You always show up smiling",
  },
  publicPhotos: [
    {
      id: "p1",
      ...pub("public/photos", "smile-01.jpg"),
      alt: "A smile that takes up the whole frame.",
      caption: "Straight out of a good day.",
    },
    {
      id: "p2",
      ...pub("public/photos", "smile-02.jpg"),
      alt: "A candid one that still looks good.",
      caption: "No one warned you I was taking this.",
    },
    {
      id: "p3",
      ...pub("public/photos", "smile-03.jpg"),
      alt: "A quieter one.",
      caption: "The quiet version of you.",
    },
    {
      id: "p4",
      ...pub("public/photos", "smile-04.jpg"),
      alt: "This one deserves a frame.",
      caption: "Look at this face.",
    },
    {
      id: "p5",
      ...pub("public/photos", "smile-05.jpg"),
      alt: "Laughing the way only you laugh.",
      caption: "Laughter that rearranges the room.",
    },
    {
      id: "p6",
      ...pub("public/photos", "smile-06.jpg"),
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
      image: pub("public/funny-moments", "not-hungry.jpg", 800, 600),
      imageAlt: "An empty plate that tells a full story.",
    },
    {
      id: "fm2",
      emoji: "🤣",
      title: "Your reaction when the movie did the thing",
      body:
        "I knew you would react that way, and I still was not prepared. You made the exact sound you always make and I laughed so hard I nearly missed the scene. If they sold your facial expression as a mug, I would buy twelve.",
      image: pub("public/funny-moments", "movie-reaction.jpg", 800, 600),
      imageAlt: "A screenshot that should be in a museum.",
    },
    {
      id: "fm3",
      emoji: "😭",
      title: "The face you make when you lose to a child's game",
      body:
        "You stared at the board. You stared at the rules. You re-read the instructions. You still lost. And then you blamed the chair. I would like to formally submit this as Exhibit A in the 'the chair did nothing' court.",
      image: pub("public/funny-moments", "losing-face.jpg", 800, 600),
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
};

export default publicContent;
