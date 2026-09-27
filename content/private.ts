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
 * Scale to a target width while keeping the photo’s own aspect ratio.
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
 * Autoplay videos are capped at 720px wide and encoded once per delivery, so a
 * 40MB camera original never has to finish downloading before it can move.
 */
const autoVideoUrl = (publicId: string) =>
  `https://res.cloudinary.com/${CLOUD}/video/upload/w_720,c_limit,q_auto,f_auto,vc_auto/${publicId}`;

/**
 * First frame of a video, at the video’s own aspect ratio, so the player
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
    title: "For your eyes only",
    welcomeTop: "Welcome, Peace",
    welcomeBottom: "to OUR STORY",
    beginLabel: "Begin the journey",
    transitionLine: "Let’s go back to where it all started.",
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
          heading: "The day you collected my number",
          paragraphs: [
            "I have thought about this day more times than you might expect. We were in the prayer unit, and you came to collect my number — and the honest truth is that I had been planning to get yours that same day. You simply got there first. I remember telling myself it was a small thing. It was not a small thing. It was the beginning of everything I am writing to you here.",
            "Then we started talking. Nearly every day, about everything — the serious things, the silly things, the kind of conversations that end at an hour when responsible people are asleep. It was easy in a way that nothing else in my life had ever been easy. No pretending. No rehearsing. No carefully managed version of me. Just us, talking, and the slow realisation that I had found someone I never wanted to stop talking to.",
          ],
          image: {
            ...pvtFit("IMG-20251010-WA0029", 1920, 2560),
            alt: "The two of us standing together in a green field.",
            caption: "I didn’t know yet that the day would matter.",
          },
        },
        {
          heading: "When I knew it was more than that",
          paragraphs: [
            "Somewhere inside those conversations we noticed it — that we had a great deal in common. The same kind of heart. The same kind of faith. The same way of noticing the world. And then, before either of us had agreed to it, there were feelings. Real ones. The kind you cannot talk yourself out of.",
            "I did not plan to fall for you. I was not even looking. But I did, quietly and completely, and I stopped pretending otherwise. You rearranged something inside me on an ordinary afternoon, and you have never put it back.",
          ],
          timeline: [
            {
              id: "tl-1",
              label: "You collected my number",
              text: "I had been planning to ask for yours that same day. You beat me to it.",
            },
            {
              id: "tl-2",
              label: "We started talking",
              text: "Almost every time. About anything. Neither of us ever ran out of words.",
            },
            {
              id: "tl-3",
              label: "We realised how much we had in common",
              text: "The same kind of heart. I noticed it long before I admitted it.",
            },
            {
              id: "tl-4",
              label: "When the feelings became obvious",
              text: "A Tuesday. I was doing something completely unrelated, I thought of you, I smiled, and I thought: oh, no. This is real now.",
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
        "Some stories begin loudly. Ours became beautiful quietly. Neither of us went looking for it, and both of us are thanking God that it found us anyway.",
      sections: [
        {
          paragraphs: [
            "I need you to remember this with me, because it still amazes me. We were not expecting to be in a relationship. Not then, not with each other. We were two people who had started talking and had not yet admitted to ourselves what that was turning into. And then, in the middle of all that ordinary, God made it happen.",
            "The key to your heart was with the Holy Spirit, and it was released to me. I have always known that is where it was kept. That is the only way I can explain it. I did not charm my way in. I did not perform my way in. Something was opened, and I walked through it, and I have never once wanted to walk back out.",
            "For about a week we were so obsessed with each other. The butterflies were too much — the good kind, the kind that make a grown man grin at his phone for no reason. You were the first thought and the last. Everything sounded better. Everything felt possible. If that was a phase, it never left, and I never asked it to.",
            "Along the way, we stepped it up properly. I informed the pastor, and he counselled us a little. And what he said settled something in both of us: that this was not a passing feeling, not a mood, not something to manage quietly on the side. It was something being built — slowly, deliberately, with God in the middle of it.",
          ],
          quote: {
            text: "You let me in before I had earned it. I have been trying to earn it ever since.",
          },
          image: {
            ...pvtFit("IMG-20251009-WA0013", 1920, 2560),
            alt: "An early photograph of you.",
            caption: "Before I called you mine. Before I knew how.",
          },
          videos: [
            {
              id: "v-early",
              title: "Us being happy together",
              caption:
                "No occasion and no plan. Just one of the first afternoons I would happily live inside again.",
              src: autoVideoUrl("VID_20250913_154449"),
              poster: videoPoster("VID_20250913_154449", 1080, 1920),
              autoplay: true,
            },
          ],
        },
        {
          heading: "The proof I did not have to think about",
          paragraphs: [
            "I gave you the only pair of sneakers I have ever bought with my own money. It was not easy — they cost me something real, and there was no cupboard full of them waiting behind me. But giving them to you felt very easy anyway, and that is exactly how I knew. You do not think your way into a decision like that. You just know.",
            "I mentioned it to my mum, and she was delighted. That mattered to me more than I let on at the time, because my mother does not hand out delight carelessly. She was delighted, and I thought: all right, then. This is the one.",
          ],
          quote: {
            text: "Nobody gives away the only pair they ever bought unless they have already decided she is the one.",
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
            "The way you rearrange pillows. The way you talk to yourself when you think nobody can hear you. The way you pronounce certain words — and you will never believe me that you do it. The way you get slightly quieter in a crowded room, and slightly louder when you are talking about something you love.",
            "The way you ask for my opinion like it actually matters. The way you remember things I forgot I told you. The way you are soft with people who have done nothing to deserve your softness. The way you are still learning, still growing, still trying to be better today than you were yesterday.",
            "These are the things I think about at 3 a.m. when sleep is being uncooperative. These are the things that, taken together, make the reason I love you too large to ever fit inside one letter.",
          ],
          photos: [
            {
              id: "lt-1",
              ...pvtFit("IMG-20250928-WA0119", 1927, 2560),
              alt: "You at the table in your blue top, laughing before the plates arrived.",
              caption: "My favourite kind of memory.",
              category: "random",
            },
            {
              id: "lt-2",
              ...pvtFit("IMG-20251010-WA0024", 810, 1080),
              alt: "You in the middle of everyone, arms open, mid-celebration.",
              caption: "Everybody was there. I was only looking at you.",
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
          videos: [
            {
              id: "vn-1",
              title: "A video note from you",
              caption:
                "The circular kind you send when a text will not be enough. I have watched this one more times than I will admit.",
              src: videoUrl("PTV-20260301-WA0032"),
              poster: videoPoster("PTV-20260301-WA0032", 360, 640, 480),
              autoplay: true,
              shape: "circle",
            },
            {
              id: "vn-2",
              title: "Another one, just because",
              caption:
                "You in a frame, on a day that needed nothing else from it.",
              src: videoUrl("PTV-20260303-WA0003"),
              poster: videoPoster("PTV-20260303-WA0003", 360, 640, 480),
              autoplay: true,
              shape: "circle",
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
        "I didn’t know then that I would be here again, celebrating you with even more reasons to love you.",
      sections: [
        {
          paragraphs: [
            "A year ago I was writing something else for this same day, wondering if I was getting any of it right. Wondering if I would ever find the exact words. Wondering if you would ever know how deeply, actually, quietly, I meant all of it.",
            "I still don’t have the exact words. I still wonder if I am getting any of it right. But I do know this: I love you more now than I did last year. I know more about you now than I did last year. And I am more grateful for you now than I was last year.",
            "And if this is what the second year gives me, I cannot wait for the third.",
          ],
          photos: [
            {
              id: "lb-1",
              ...pvtFit("IMG-20250928-WA0092", 1927, 2560),
              alt: "The two of us standing together outside the church.",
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
              ...pvtFit("IMG-20250928-WA0096", 1927, 2560),
              alt: "Me at the restaurant table in my green shirt.",
              caption: "I went the extra mile for this — and it was worth every step.",
              category: "last-birthday",
            },
          ],
          quote: {
            text: "Some things only get better the second time around.",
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
            "There are days when every memory feels like a coin in my pocket and I keep pulling them out just to look at them again. I don’t know if other people love this way — with a kind of quiet, greedy nostalgia for things that already happened and days that already ended — but it is how I love you.",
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
              ...pvtFit("IMG-20250928-WA0008", 1920, 2560),
              alt: "A photograph I nearly did not take.",
              caption: "I almost didn’t take this. Thank God I did.",
              category: "random",
            },
            {
              id: "r3",
              ...pvtFit("IMG-20250928-WA0091", 1920, 2560),
              alt: "The two of us outside, both dressed up.",
              caption: "Us.",
              category: "us",
            },
            {
              id: "r4",
              ...pvtFit("IMG-20250824-WA0071", 810, 1080),
              alt: "You in your circle-print dress and grey headwrap, mid-laugh.",
              caption: "You have never been more you than you were in this exact frame.",
              category: "funny",
            },
            {
              id: "r5",
              ...pvtFit("IMG-20250928-WA0007", 1920, 2560),
              alt: "A quiet photograph that means everything.",
              caption: "Late at night, and still my favourite part of any day.",
              category: "relive",
            },
            {
              id: "r6",
              ...pvtFit("IMG-20251104-WA0015", 1920, 2560),
              alt: "You outdoors with your file, mid-walk.",
              caption: "I want a thousand more just like this.",
              category: "relive",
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
              src: videoUrl("VID_20250928_145005"),
              poster: videoPoster("VID_20250928_145005", 1080, 1920),
              durationLabel: "0:15",
            },
            {
              id: "v3",
              title: "One of the happiest videos of us",
              caption:
                "This one starts on your face and gets better from there. It plays by itself because I never want to press play on it manually again.",
              src: autoVideoUrl("VID_20260222_155747"),
              poster: videoPoster("VID_20260222_155747", 1080, 1920),
              autoplay: true,
            },
          ],
        },
      ],
    },
    {
      id: "ch6",
      number: "Six",
      title: "Why You Matter To Me",
      opening:
        "I do not have a favourite reason. I have tried to choose one more than once, and every time another one taps me on the shoulder.",
      sections: [
        {
          paragraphs: [
            "I could give you one line for every single day we have ever spent together. Even so, seven — seven carefully chosen reasons — will have to be enough for today, because I don’t think I could finish the real one before the day is out.",
          ],
        },
      ],
    },
    {
      id: "ch7",
      number: "Seven",
      title: "God At The Centre",
      opening:
        "I don’t just want to love you. I want us to grow together in God.",
      sections: [
        {
          paragraphs: [
            "Anyone can love anyone, for a little while. Anyone can be kind, for an afternoon. Anyone can be patient, until they are tired of it. But the kind of love I want for us is the kind that outlives moods, and bad days, and disagreements, and the long, slow, unglamorous middle parts of a life together.",
            "That love doesn’t come from me. It comes from somewhere better. And I have been praying, quietly and consistently, that we would both keep becoming the kind of people who are capable of receiving it.",
            "I did not get here by accident, and I did not get here quickly. The more I look back over my life, the more obvious it becomes: you and I, together, are the perfect will of God. I have come to realise it, and I have accepted it — not reluctantly, not because it is convenient, but because it is plain to me now, the way anything is plain once somebody turns a light on. So many things in my life have proved it. Every closed door, every delay, every almost that did not happen, every strange sideways thing that had to happen first. It is visible to me. I have seen it, and I have stopped arguing with it.",
            "We both know why we are here. What was revealed to us, what we saw, what we keep coming back to — that is my conviction, and that conviction is the only reason I am still standing. Not stubbornness. Not habit. Conviction.",
            "Our story has not been a smooth one, and I will not insult you by pretending it has. There have been days when it might have looked like there was no light at the end of the tunnel, especially after the mistake I made some time ago. I carry that. I am not writing around it. I know exactly what it cost you, and I am sorry.",
            "But there is light at the end of it. I have never been more sure of anything: what God joined, and what He revealed, does not end in the dark. So let me say it plainly, here, in this small quiet place I built for you. I know I may have done things in the past that affected us — things I noticed, and a good number I never did. I am asking you to forgive me — openly, and for all of it. The old things. The old things are passed away, and everything after them can be new. I am hopeful for a new beginning with you: a clean page, the same two people, and this time we do it honestly, carefully, and with God in the middle.",
            "I am not perfect. I am learning to love you the way you actually want to be loved, not the way that is easy for me. I am trying my best, and I will keep trying for as long as you let me.",
          ],
          verse: {
            reference: "Ecclesiastes 4:9–10",
            text: "Two are better than one, because they have a good reward for their toil. For if they fall, one will lift up his fellow. But woe to him who is alone when he falls and has not another to lift him up!",
          },
          quote: {
            text: "I have stopped asking whether this is His will. I have started thanking Him for it.",
          },
        },
      ],
    },
  ],
  reasonsHeading: {
    eyebrow: "A list I will never finish writing",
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
      body: "Not sometimes. Not when things are hard. Every single day. For your safety, for your peace, for whatever it is that you are carrying that you don’t tell anyone about.",
    },
    {
      id: 4,
      title: "I can laugh with you.",
      body: "The ugly kind of laughing. The unflattering kind. The kind that hurts and goes on too long and makes the person next to you turn their head. I never have to perform humour with you.",
    },
    {
      id: 5,
      title: "I can be myself around you.",
      body: "Even the parts of myself that I am still a little bit shy about. Even the parts I don’t like all that much. You have a way of making all of me feel welcome.",
    },
    {
      id: 6,
      title: "You are part of my favourite story.",
      body: "Not the story I tell other people. The story I quietly tell myself, at night, when I am reviewing my life and wondering if I am on the right path. You are in every good paragraph of that story.",
    },
    {
      id: 7,
      title: "You are the only name in the room.",
      body: "There was never a shortlist. There was never a Plan B quietly waiting in the corner. On the days I was difficult, on the days I got it wrong — you were still the only one. Some people are easy to imagine replacing. You are not, and I have stopped pretending I ever wanted to.",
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
      note: "For the days we don’t have the answers — and I know there will be many.",
    },
    {
      reference: "2 Corinthians 5:17",
      text: "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.",
      note: "This is the one I hold over everything that has already been forgiven.",
    },
    {
      reference: "Isaiah 43:19",
      text: "Behold, I am doing a new thing; now it springs forth, do you not perceive it? I make a way in the wilderness and rivers in the desert.",
      note: "The one I keep coming back to when I look at everything that had to line up before we ever met.",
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
      "And if You are willing — please, give us many, many more years. More birthdays. More Tuesdays. More arguments that don’t matter and more conversations that matter too much to end. Give us a slow, ordinary, faithful kind of life together. The kind people write poems about but rarely get to actually live.",
      "In Jesus’ name. Amen.",
    ],
    closing: "— and I will keep praying this, every morning, for the rest of my life.",
  },
  letterHeading: {
    eyebrow: "If you only read one part",
    title: "A letter from me to you",
    lead: "The part I rewrote the most. The part I still cannot read out loud without getting teary. Don’t rush it.",
  },
  loveLetter: {
    salutation: "My woman,",
    paragraphs: [
      "If you are reading this paragraph, it means you made it through the rest of the page, and you are still here. That means something to me. More than I can quite say.",
      "Every now and then I think about the fact that none of this had to happen. That any small thing could have gone differently — a different day, a different decision, a different two minutes — and I would have walked through my life never getting to know you.",
      "That thought terrifies me. And it also makes every ordinary moment with you feel like a gift I didn’t quite earn.",
      "I want you to know something that I don’t think I have ever managed to actually say out loud without my heart getting in the way: before I met you, I didn’t know what it felt like to be fully known and still liked anyway. I didn’t know what it felt like to carry another person’s joy around inside my own chest. I didn’t know what it felt like to watch someone sleep, or eat, or talk to a stranger, or laugh too loud in public, and think: I want every possible version of this. Every single one.",
      "That is what you taught me. Without trying. Without a big speech. Just by being you — quietly, completely, unapologetically you.",
      "But I want you to know, here, in a place I have written slowly and carefully and with every single thing I know how to feel, that you are one of the very best parts of my entire life. Not the loudest part. Not the most impressive part. Not the part that people ask about first. But the softest. The steadiest. The part that makes the rest of everything make sense.",
      "I have told you this before and I will keep telling you until it settles permanently: you are irreplaceable. Not in the way people say it in songs. In the practical, daily, unglamorous way — in the way that I have met other people and still come home to your voice in my head. There is no upgrade. There is no better version of you waiting somewhere. There is only you, and the ordinary miracle that you are mine.",
      "Replacing you was never an option. I choose you — today, again, and however many tomorrows I am given. On the days I get it wrong, and on the days I get it right. You are still the only one.",
      "I am not perfect with you, and I know it. There are days I am too quiet, or too busy, or too caught up in whatever small thing I happen to be worrying about, and I forget to say out loud the things I feel the most deeply. If any of that ever made you feel like an afterthought — through silence, through pride, through a mistake I regret — I am sorry. You were never the difficult part. You were never the reason anything was hard. I was, sometimes, and I am working on it with the seriousness it deserves.",
      "Thank you for being patient with me. Thank you for letting me learn how to love you properly. Thank you for every conversation that lasted too late, every text I was happy to see, every time you saw me in a mood I didn’t want to explain and loved me anyway. Thank you for being the kind of person I can trust with my quiet, my worries, my hopes, and the slow unformed parts of me that are still becoming something.",
      "I don’t know what the next years hold for us. I don’t know what days we will walk through together, or what hard things will arrive uninvited, or what beautiful things will come out of nowhere and rearrange everything for the better. I don’t need to know. All I need to know is this: whatever it is, I want to go through it with you — and I am hopeful for it. Not the careful, guarded kind of hopeful. The real kind. I have never wanted a beginning more.",
      "Thank you for today. Thank you for last year. Thank you for the day we first met, and the day we will celebrate ten years from now, and every small ordinary unremarkable Tuesday in between. Thank you for being patient with every version of me I have ever been, and every version I am still on my way to becoming.",
      "I love you. Not the performative version of those words that people say on the internet. I mean them in the old, quiet, keep-my-promises way. I mean them on your best days and on the days you don’t feel like yourself and on the days when loving anybody feels hard, including me.",
      "You are one of the best things that has ever happened to me. Not one of the best things I have. One of the best things that happened to me — like weather, like luck, like grace. I did not arrange you. You arrived, and everything after you has been brighter.",
      "I have never taken my own birthday seriously. Not since I was a child. I don’t know why; it has always just been a date to me. But I will absolutely celebrate yours — for as long as it makes you happy, which I intend to be forever. Your day is a reminder that you arrived, and that the world got louder and warmer on the same afternoon.",
      "Thank you for being born. Thank you for being you. Thank you for being mine.",
    ],
    closing: "With everything I know how to feel.",
    signature: "Me.",
    postscript:
      "P.S. — After you finish crying (because I know you will, because you always do, and because I love that about you), remember: this is not the end of the story. This is just another chapter.",
  },
  finalMessage: {
    paragraphs: [
      "One more thing, and then I will let you go and enjoy your day.",
      "There is still so much of ours left to write, and I already cannot wait for the next part of it.",
      "Happy Birthday, My Woman. I hope today is slow, and sweet, and impossible to forget.",
    ],
    finalLine: "I love you.",
    closing:
      "— written slowly, rewritten three times, and meant every single word of it.",
    media: {
      ...pvtFit("IMG-20260927-WA0009", 810, 1080, 1600),
      type: "image",
      alt: "The most recent photograph of you that I will include today. For now.",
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
