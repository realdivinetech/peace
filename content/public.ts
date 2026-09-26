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
    greeting: "Happy Birthday, My Woman",
    tagline:
      "To the woman who has quietly become one of the most beautiful parts of my story.",
    message: [
      "Before anything else today — before the calls, before the messages, before the noise of a regular weekday — I just want you to know something simple.",
      "You matter. To the people around you, to the ones you love, and most especially to me. Not because of what you do, or how busy you are, or how perfect anything looks — but because of who you are.",
      "I hope today wraps around you softly. I hope you feel loved in ways that words don't quite manage. I hope you are reminded, in small quiet moments, that this life would be noticeably dimmer without you in it.",
    ],
    ctaPrimary: "There's More To This Story",
    ctaSecondary: "Keep Scrolling",
    portrait: {
      ...pub("public/photos", "hero-portrait.jpg", 900, 1125, 82),
      alt: "A quiet portrait of the most beautiful woman I know.",
    },
  },
  slideshow: {
    eyebrow: "Her Photo Slideshow",
    title: "Look at this face 😍",
  },
  publicPhotos: [
    {
      id: "p1",
      ...pub("public/photos", "smile-01.jpg"),
      alt: "One of those smiles that stops me mid-sentence.",
      caption: "The smile that always gets me.",
    },
    {
      id: "p2",
      ...pub("public/photos", "smile-02.jpg"),
      alt: "A candid moment I am very glad I kept.",
      caption: "You really thought I wouldn't save this.",
    },
    {
      id: "p3",
      ...pub("public/photos", "smile-03.jpg"),
      alt: "A soft, quiet version of her that I love.",
      caption: "One of my favourite versions of you.",
    },
    {
      id: "p4",
      ...pub("public/photos", "smile-04.jpg"),
      alt: "A photo that should probably be framed.",
      caption: "Look at this face.",
    },
    {
      id: "p5",
      ...pub("public/photos", "smile-05.jpg"),
      alt: "Laughing the way only she laughs.",
      caption: "Laughter that rearranges the room.",
    },
    {
      id: "p6",
      ...pub("public/photos", "smile-06.jpg"),
      alt: "A gentle look the camera barely caught.",
      caption: "Quietly, without trying.",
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
        "You stared at the board. You stared at the rules. You re-read the instructions. You still lost. And then you blamed the chair. I would like to formally submit this as Exhibit A in the 'why I love you' court.",
      image: pub("public/funny-moments", "losing-face.jpg", 800, 600),
      imageAlt: "Determination mixed with betrayal.",
    },
    {
      id: "fm4",
      emoji: "🥹",
      title: "When you pretend you are not sleepy",
      body:
        "'I'm fine, I just need a minute.' Three seconds later your head is on my shoulder and your eyes are closed. You are the most predictable thing I have ever loved and I would not change it for anything.",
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
    eyebrow: "If you are her — keep reading.",
    heading: "Some stories are meant for two people.",
    body:
      "The page you are on is safe to share with anyone. The message, the photographs, the quiet little joke about yam and egg — all of it was written knowing your friends or family might one day see it.\n\nBut there is another part to this story. The part about how we met. The part about how it felt when I started to realize you mattered. The photographs nobody else has seen, the videos I keep going back to, the prayers I whisper for us, and one long letter I have been trying to write since the day I met you.\n\nThat part is just for you.",
    cta: "Enter My Heart",
  },
  unlockGate: {
    badge: "This part is just for you. 💜",
    title: "Unlock Our Story",
    paragraphs: [
      "There are memories here that belong to us.",
      "Some things aren't meant for everyone… they're meant for the two of us.",
    ],
    inputLabel: "Our Story Password",
    inputPlaceholder: "Our Story",
    submitLabel: "Unlock",
    submittingLabel: "Unlocking…",
    toggleShowLabel: "Show password",
    toggleHideLabel: "Hide password",
  },
};

export default publicContent;
