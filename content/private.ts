import type { MediaAsset, PrivateConfig } from "./types";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "szlkemsa";

/**
 * Crop to an exact box. Used where a container fixes the aspect ratio.
 * `g_auto` keeps the subject in frame; `sanitize` strips EXIF/GPS metadata.
 */
const pvt = (
  publicId: string,
  w: number,
  h: number,
  q = 82
): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},h_${h},c_fill,g_auto,q_${q},f_auto,fl_progressive.sanitize/${publicId}`,
  width: w,
  height: h,
});

/**
 * Scale to a target width while keeping the photo's own aspect ratio.
 * The story/masonry layouts reserve space from these numbers, so they must
 * match what Cloudinary actually returns for a width-only request.
 *
 * `sw` / `sh` are the source dimensions.
 */
const pvtFit = (
  publicId: string,
  sw: number,
  sh: number,
  w = 1200,
  q = 82
): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/image/upload/w_${w},q_${q},f_auto,fl_progressive.sanitize/${publicId}`,
  width: w,
  height: Math.round((w * sh) / sw),
});

const videoUrl = (publicId: string) =>
  `https://res.cloudinary.com/${CLOUD}/video/upload/q_auto,f_auto/${publicId}`;

/**
 * First frame of a video, at the video's own aspect ratio, so the player
 * container can size itself from the poster instead of assuming 16:9.
 */
const videoPoster = (
  publicId: string,
  sw: number,
  sh: number,
  w = 800
): MediaAsset => ({
  src: `https://res.cloudinary.com/${CLOUD}/video/upload/so_0,w_${w},q_70,f_jpg/${publicId}`,
  width: w,
  height: Math.round((w * sh) / sw),
});

export const privateContent: PrivateConfig = {
  intro: {
    title: "Welcome...",
    welcomeTop: "Welcome",
    welcomeBottom: "to OUR STORY",
    beginLabel: "Begin the journey",
    transitionLine: "Let's go back to where it all started.",
    footerHint: "Press Begin whenever you are ready",
  },
  chapters: [
    {
      id: "ch1",
      number: "One",
      title: "How I Met You",
      opening:
        "Some people remember the exact minute. The exact weather. The exact thing the other person was wearing. For me it was quieter than that — like noticing light coming through a window you had walked past a hundred times.",
      sections: [
        {
          heading: "The first time I noticed you",
          paragraphs: [
            "I don't think I have ever told you the whole truth about this. The first time I really saw you, I wasn't trying to. We were all somewhere ordinary — one of those days that starts like every other normal day — and then suddenly there you were, and the room felt quieter and louder at the same time, and I remember thinking: oh. So this is what people mean.",
            "I didn't say anything. I told myself it was nothing. I told myself I was being dramatic. I told myself a lot of things that were not true, because it felt safer than admitting you had rearranged something inside me in the space of a single ordinary afternoon.",
          ],
          image: {
            ...pvtFit("IMG-20250817-WA0016", 810, 1080),
            alt: "A photograph from around the time we first met.",
            caption: "I didn't know yet that the day would matter.",
          },
        },
        {
          heading: "The first real conversation",
          paragraphs: [
            "I don't think you remember the same parts that I do. That is one of my favourite things about us. You will tell a story about a day and I will have a completely different version, and somehow both of them are true, and somehow both of them are mine now.",
            "What I do remember is how easy it was. How I didn't have to try. How I kept waiting for a silence that would feel awkward and it never arrived. How I left that conversation and checked my phone twice to make sure I hadn't imagined it.",
          ],
          timeline: [
            {
              id: "tl-1",
              label: "First time I noticed you",
              text: "I didn't say anything. You were just... there. And I kept looking.",
            },
            {
              id: "tl-2",
              label: "The first conversation",
              text: "Longer than it should have been. Neither of us was in a hurry.",
            },
            {
              id: "tl-3",
              label: "When I started getting attached",
              text: "Slowly. Like getting used to daylight.",
            },
            {
              id: "tl-4",
              label: "When I realized you mattered",
              text: "A Tuesday. I was doing something completely unrelated and I thought of you and smiled and I thought: oh, no. This is real now.",
            },
            {
              id: "tl-5",
              label: "Us",
              text: "Still going. Still surprising me every day.",
            },
          ],
        },
      ],
    },
    {
      id: "ch2",
      number: "Two",
      title: "Our Beginning",
      opening:
        "Some stories begin loudly. Ours became beautiful quietly.",
      sections: [
        {
          paragraphs: [
            "I don't think either of us knew what we were doing at first. I think we were both just trying to be kind, and careful, and honest, and then one day we looked up and there was a whole thing between us that neither of us had quite planned on.",
            "That is my favourite kind of love story. The kind that doesn't make a lot of noise. The kind that grows when you are not watching. The kind where one morning you wake up and realize the person you are texting first and last is the person you want to keep texting first and last for a very long time.",
          ],
          quote: {
            text: "Some stories begin loudly. Ours became beautiful quietly.",
          },
          image: {
            ...pvtFit("IMG-20251009-WA0013", 1920, 2560),
            alt: "An early photograph of the two of us.",
            caption: "Before I called you mine. Before I knew how.",
          },
        },
      ],
    },
    {
      id: "ch3",
      number: "Three",
      title: "The Little Things",
      opening:
        "The big moments are easy to write about. It is the small ones that keep showing up when I close my eyes.",
      sections: [
        {
          paragraphs: [
            "The way you rearrange pillows. The way you talk to yourself when you think nobody can hear you. The way you pronounce certain words and you will never believe me that you do it. The way you get slightly quieter in a crowded room, and slightly louder when you are talking about something you love.",
            "The way you ask for my opinion like it actually matters. The way you remember things I forgot I told you. The way you are soft with people who have done nothing to deserve your softness. The way you are still learning, still growing, still trying to be better today than you were yesterday.",
            "These are the things I think about at 3 a.m. when sleep is being uncooperative. These are the things that, taken together, make the reason I love you feel too large to ever fit inside one letter.",
          ],
          photos: [
            {
              id: "lt-1",
              ...pvtFit("IMG-20251104-WA0017", 1920, 2560),
              alt: "A small, perfect ordinary moment.",
              caption: "My favourite kind of memory.",
              category: "random",
            },
            {
              id: "lt-2",
              ...pvtFit("IMG-20251104-WA0016", 1920, 2560),
              alt: "A candid nobody was ready for.",
              caption: "You had no idea I was looking.",
              category: "random",
            },
            {
              id: "lt-3",
              ...pvtFit("IMG-20251009-WA0019", 1920, 2560),
              alt: "An ordinary day that I still think about.",
              caption: "You were tired. You were beautiful.",
              category: "random",
            },
          ],
        },
      ],
    },
    {
      id: "ch4",
      number: "Four",
      title: "One Birthday Ago",
      opening:
        "I didn't know then that I would be here again, celebrating you with even more reasons to love you.",
      sections: [
        {
          paragraphs: [
            "A year ago I was writing something else for this same day, wondering if I was getting any of it right. Wondering if I would ever find the exact words. Wondering if you would ever know how deeply, actually, quietly, I meant all of it.",
            "I still don't have the exact words. I still wonder if I am getting any of it right. But I do know this: I love you more now than I did last year. I know more about you now than I did last year. And I am more grateful for you now than I was last year.",
            "Some things only get better the second time around.",
          ],
          photos: [
            {
              id: "lb-1",
              ...pvtFit("IMG-20250928-WA0100", 1927, 2560),
              alt: "The two of us standing together in front of the church.",
              caption: "Outside the church — you in blue, me in green.",
              category: "last-birthday",
            },
            {
              id: "lb-2",
              ...pvtFit("IMG-20250928-WA0114", 1927, 2560),
              alt: "You laughing at the restaurant table in your blue gown.",
              caption: "Dinner, and that laugh you kept trying to hide.",
              category: "last-birthday",
            },
            {
              id: "lb-3",
              ...pvtFit("IMG-20250928-WA0093", 810, 1080),
              alt: "Me at the restaurant table in my green shirt.",
              caption: "We said we would leave after one plate.",
              category: "last-birthday",
            },
          ],
          quote: {
            text: "I didn't know then that I'd be here again, celebrating you with even more reasons to love you.",
          },
        },
      ],
    },
    {
      id: "ch5",
      number: "Five",
      title: "Moments I Wish I Could Relive",
      opening:
        "If I could reach back into the past and pull any five minutes into the present, these are the first ones I would choose.",
      sections: [
        {
          paragraphs: [
            "There are days when every memory feels like a coin in my pocket and I keep pulling them out just to look at them again. I don't know if other people love this way — with a kind of quiet, greedy nostalgia for things that already happened and days that already ended — but it is how I love you.",
            "Here are a few of the photographs and small videos that live in that part of my chest.",
          ],
          photos: [
            {
              id: "r1",
              ...pvtFit("IMG-20250928-WA0110", 1927, 2560),
              alt: "One of my favourite days with you.",
              caption: "I could describe every second.",
              category: "random",
            },
            {
              id: "r2",
              ...pvtFit("IMG-20250914-WA0016", 1920, 2560),
              alt: "A small moment I keep returning to.",
              caption: "I almost didn't take this. Thank God I did.",
              category: "random",
            },
            {
              id: "r3",
              ...pvtFit("IMG-20251228-WA0013", 1920, 2560),
              alt: "The two of us, somewhere I wish we still were.",
              caption: "Us.",
              category: "us",
            },
            {
              id: "r4",
              ...pvtFit("IMG-20250824-WA0055", 1080, 810),
              alt: "A funny moment I would never delete.",
              caption: "You have never been more you than you were in this exact frame.",
              category: "funny",
            },
            {
              id: "r5",
              ...pvtFit("IMG-20250914-WA0020", 1920, 2560),
              alt: "A quiet photograph that means everything.",
              caption: "Before anyone else was awake.",
              category: "relive",
            },
            {
              id: "r6",
              ...pvtFit("IMG-20251104-WA0015", 1920, 2560),
              alt: "One of my favourite versions of us.",
              caption: "I want a thousand more just like this.",
              category: "us",
            },
          ],
          videos: [
            {
              id: "v1",
              title: "That moment",
              caption: "I replayed this for a week straight.",
              src: videoUrl("VID-20260104-WA0015"),
              poster: videoPoster("VID-20260104-WA0015", 720, 1280),
              durationLabel: "0:22",
            },
            {
              id: "v2",
              title: "You laughing",
              caption: "My favourite sound on purpose.",
              src: videoUrl("VID-20260104-WA0018"),
              poster: videoPoster("VID-20260104-WA0018", 720, 1280),
              durationLabel: "0:31",
            },
          ],
        },
      ],
    },
    {
      id: "ch6",
      number: "Six",
      title: "Why You Matter To Me",
      opening: "This list will never be finished. I will keep adding to it for the rest of my life.",
      sections: [
        {
          paragraphs: [
            "I could give you a list as long as every day we have ever spent together. But even six — six carefully chosen reasons — will have to be enough for today, because I don't think I could finish the real one before midnight.",
          ],
        },
      ],
    },
    {
      id: "ch7",
      number: "Seven",
      title: "God At The Centre",
      opening:
        "I don't just want to love you. I want us to grow together in God.",
      sections: [
        {
          paragraphs: [
            "Anyone can love anyone, for a little while. Anyone can be kind, for an afternoon. Anyone can be patient, until they are tired of it. But the kind of love I want for us is the kind that outlives moods, and bad days, and disagreements, and the long slow unglamorous middle parts of a life together.",
            "That love doesn't come from me. It comes from somewhere better. And I have been praying, quietly and consistently, that we would both keep becoming the kind of people who are capable of receiving it.",
          ],
          verse: {
            reference: "Ecclesiastes 4:9–10",
            text: "Two are better than one, because they have a good reward for their toil. For if they fall, one will lift up his fellow. But woe to him who is alone when he falls and has not another to lift him up!",
          },
        },
      ],
    },
    {
      id: "ch8",
      number: "Eight",
      title: "A Letter From Me To You",
      opening:
        "If you only read one part of this whole page, let it be this part.",
      sections: [
        {
          paragraphs: [
            "My woman,",
            "Every now and then I think about the fact that none of this had to happen. That any small thing could have gone differently — a different day, a different decision, a different two minutes — and I would have walked through my life never getting to know you.",
            "That thought terrifies me. And it also makes every ordinary moment with you feel like a gift I didn't quite earn.",
            "I am not perfect with you. I know that. There are days I am too quiet, or too busy, or too caught up in whatever small thing I happen to be worrying about, and I forget to say the things out loud that I feel the most deeply. I am sorry for those days. I am working on them.",
            "But I want you to know, here, in a place I have written slowly and carefully and with every single thing I know how to feel, that you are one of the very best parts of my entire life. Not the loudest part. Not the most impressive part. Not the part that people ask about first. But the softest. The steadiest. The part that makes the rest of everything make sense.",
            "Thank you for being patient with me. Thank you for letting me learn how to love you properly. Thank you for every conversation that lasted too late, every text I was happy to see, every time you saw me in a mood I didn't want to explain and loved me anyway. Thank you for being the kind of person I can trust with my quiet, my worries, my hopes, and the slow unformed parts of me that are still becoming something.",
            "I love you. Not the performative version of those words that people say on the internet. I mean them in the old, quiet, keep-my-promises way. I mean them on your best days and on the days you don't feel like yourself and on the days when loving anybody feels hard, including me.",
            "Happy Birthday, My Woman.",
            "Thank you for being born. Thank you for being you. Thank you for being mine.",
          ],
          quote: {
            text: "Thank you for being the kind of person I can trust with my quiet.",
            attribution: "Me, to you, always.",
          },
        },
      ],
    },
  ],
  reasonsHeading: {
    eyebrow: "A list I will never finish writing",
    title: "Why You Matter To Me",
    lead: "This list will never be finished. I will keep finding new things to add for the rest of my life.",
  },
  reasons: [
    {
      id: 1,
      title: "You make ordinary days feel different.",
      body: "A walk, a meal, a car ride, a long quiet evening — nothing is just nothing anymore once you are in the room. You are the seasoning on every small thing.",
    },
    {
      id: 2,
      title: "You challenge me to become better.",
      body: "Not by nagging, not by lecturing, not by asking me to be somebody else. Just by being the kind of person you are. I watch you and I think: I want to be that patient, that kind, that honest, too.",
    },
    {
      id: 3,
      title: "You have a place in my prayers.",
      body: "Not sometimes. Not when things are hard. Every single day. For your safety, for your peace, for whatever it is that you are carrying that you don't tell anyone about.",
    },
    {
      id: 4,
      title: "I can laugh with you.",
      body: "The ugly kind of laughing. The unflattering kind. The kind that hurts and goes on too long and makes the person next to you turn their head. I never have to perform humour with you.",
    },
    {
      id: 5,
      title: "I can be myself around you.",
      body: "Even the parts of myself that I am still a little bit shy about. Even the parts I don't like all that much. You have a way of making all of me feel welcome.",
    },
    {
      id: 6,
      title: "You are part of my favourite story.",
      body: "Not the story I tell other people. The story I quietly tell myself, at night, when I am reviewing my life and wondering if I am on the right path. You are in every good paragraph of that story.",
    },
  ],
  scripturesHeading: {
    eyebrow: "Words that have kept me grounded",
    title: "Scriptures I hold over us",
    lead: "The kind of love I want for us is not the kind I can build on my own. These are the promises I stand on.",
  },
  scriptures: [
    {
      reference: "1 Corinthians 13:4–7",
      text: "Love is patient and kind; love does not envy or boast; it is not arrogant or rude. It does not insist on its own way; it is not irritable or resentful; it does not rejoice at wrongdoing, but rejoices with the truth. Love bears all things, believes all things, hopes all things, endures all things.",
    },
    {
      reference: "Proverbs 3:5–6",
      text: "Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.",
      note: "For the days we don't have the answers — and I know there will be many.",
    },
  ],
  prayerEyebrow: "A quiet place",
  prayer: {
    title: "My Prayer For Us",
    opening: "I pray these words often. Today I am writing them down so you can keep them.",
    paragraphs: [
      "Father, thank You for her. For the specific, unrepeatable, one-of-a-kind gift that she is. Thank You for every line of her face, every pattern of her thoughts, every quirk that makes her herself. Thank You for giving her the capacity to love as deeply as she does, and thank You that somehow, in Your kindness, I get to be one of the people she loves.",
      "Protect her, in ways I cannot. Keep her safe on days I am not there. Guard her heart against the things that come to steal her peace. Remind her, in the small still moments, that she is deeply loved — by You, first, and then by me, and by all the people who are lucky enough to truly know her.",
      "Shape both of us. Grow us. Soften us. Make us the kind of people who forgive quickly, and listen carefully, and keep our promises, and choose each other on the days we are tired of choosing anything at all.",
      "And if You are willing — please, give us many, many more years. More birthdays. More Tuesdays. More arguments that don't matter and more conversations that matter too much to end. Give us a slow, ordinary, faithful kind of life together. The kind people write poems about but rarely get to actually live.",
      "In Jesus' name. Amen.",
    ],
    closing: "— and I will keep praying this, every morning, for the rest of my life.",
  },
  letterHeading: {
    eyebrow: "If you only read one part",
    title: "A letter from me to you",
    lead: "The part I rewrote the most. The part I still cannot read out loud without getting teary. Don't rush it.",
  },
  loveLetter: {
    salutation: "My woman,",
    paragraphs: [
      "If you are reading this paragraph, it means you made it through the rest of the page, and you are still here. That means something to me. More than I can quite say.",
      "I want you to know something that I don't think I have ever managed to actually say out loud without my heart getting in the way: before I met you, I didn't know what it felt like to be fully known and still liked anyway. I didn't know what it felt like to carry another person's joy around inside my own chest. I didn't know what it felt like to watch someone sleep, or eat, or talk to a stranger, or laugh too loud in public, and think: I want every possible version of this. Every single one.",
      "That is what you taught me. Without trying. Without a big speech. Just by being you — quietly, completely, unapologetically you.",
      "I don't know what the next years hold for us. I don't know what days we will walk through together, or what hard things will arrive uninvited, or what beautiful things will come out of nowhere and rearrange everything for the better. I don't need to know. All I need to know is this: whatever it is, I want to go through it with you.",
      "Thank you for today. Thank you for last year. Thank you for the day we first met, and the day we will celebrate ten years from now, and every small ordinary unremarkable Tuesday in between. Thank you for being patient with every version of me I have ever been, and every version I am still on my way to becoming.",
    ],
    closing: "With everything I know how to feel.",
    signature: "Me.",
    postscript:
      "P.S. — After you finish crying (because I know you will, because you always do, and because I love that about you), remember: this is not the end of the story. This is just another chapter.",
  },
  finalMessage: {
    paragraphs: [
      "And this isn't the end of our story.",
      "This is just another chapter.",
      "Happy Birthday, My Woman.",
    ],
    finalLine: "I love you.",
    closing:
      "— written slowly, rewritten three times, and meant every single word of it.",
    media: {
      ...pvtFit("IMG-20260111-WA0011", 810, 1080, 1600),
      type: "image",
      alt: "The last photograph of us that I will include today. For now.",
    },
  },
  // The two-of-us track. Only ever loaded on the authenticated /our-story route.
  music: {
    title: "For Life",
    artist: "Moses Bliss",
    src: `https://res.cloudinary.com/${CLOUD}/video/upload/f_mp3,q_auto/for-life.mp3`,
    callToAction: "Tap to begin our song",
  },
  footerNote:
    "Made slowly, carefully, and with every good thing I know how to give.",
  footerBadge: "💜 Happy Birthday, My Woman",
};

export default privateContent;
