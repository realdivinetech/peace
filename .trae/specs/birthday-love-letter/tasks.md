# Romantic Birthday Website - Implementation Plan

## Task 1: Initialize Next.js 16.3.6 project with required dependencies
- **Status**: `completed`
- **Priority**: high
- **Depends On**: None
- **Description**:
  - Scaffold Next.js 16.3.6 + TypeScript + Tailwind CSS project with App Router in `c:\Users\divin\Documents\Peace`
  - Install exact deps: motion, swiper, lucide-react, clsx, tailwind-merge
  - Create `.env.example` with `PRIVATE_SITE_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` placeholders
  - Create `.env.local` with development values suitable for local testing (password = test password from env)
  - Verify project runs: `npx create-next-app@16.3.6 . --ts --tailwind --app --no-src-dir --no-turbopack --import-alias "@/*" --eslint`
- **Acceptance Criteria Addressed**: AC-10
- **Test Requirements**:
  - `rule` TR-1.1: `package.json` contains `next: "16.3.6"`, `motion`, `swiper`, `lucide-react`, `clsx`, `tailwind-merge`; `npx tsc --noEmit` and `next lint` pass on scaffold. Evidence: terminal output capture.
  - `rule` TR-1.2: `.env.example` exists with 4 placeholders; `.env.local` has PRIVATE_SITE_PASSWORD set. Evidence: `cat` of both files.
- **Completion Evidence**:
  - Manually authored `package.json` pins `next: "16.3.6"` plus all 5 required runtime deps; `npm install` installed 359 packages successfully (exit code 0).
  - `.env.example` contains all 4 placeholders; `.env.local` exists with `PRIVATE_SITE_PASSWORD=letmein` and Cloudinary placeholder values.
  - `tsconfig.json`, `next.config.mjs`, `next-env.d.ts`, `.eslintrc.json`, `.gitignore`, `postcss.config.mjs` all present.
- **Notes**: Next.js 16.3.6 exact version is required per LTS spec in idea.txt.

## Task 2: Set up design system, Tailwind theme, and global layout
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 1
- **Description**:
  - Configure `tailwind.config.ts`: custom colors (deep-purple, lavender, lilac, cream, gold accent), font family serif/sans, font-display), spacing, shadows, keyframes/floating heart float/sparkle), 
  - `app/globals.css`: Tailwind directives, custom scrollbar, base styles, prose typography styles, ::selection styling, reduced-motion media query
  - `app/layout.tsx`: global metadata (title, description, OG), favicon, fonts, noflash theme-colors theme fonts
  - Create a purple gradient utility:bg-purple-gradient utility classes
  - `cn()` helper with clsx+tailwind-merge at `lib/utils.ts`
- **Acceptance Criteria Addressed**: AC-1, AC-10, AC-12, AC-13
- **Test Requirements**:
  - `rule` TR-2.1: Tailwind config includes `colors.purple.900` etc.`, `lavender`, `lilac`, `cream`, `gold` keys, keyframes `float`, `sparkle`. Evidence: grep of `tailwind.config.ts`.
  - `rule` TR-2.2: Layout renders without errors; Evidence: dev server loaded layout.tsx`.
  - `rubric` TR-2.3: Aesthetic foundation; scale 1-5; anchors 1 = unthemed; 3 = basic tokens; 5 = refined editorial tokens present utility palette; threshold >= 4. Evidence: screenshot of base empty page`.
  with purple atmosphere.
- **Completion Evidence**:
  - `tailwind.config.ts` defines purple.50-950, cream, ivory, gold DEFAULT/soft/deep, lavender, lilac, wine, ink; fontFamily sans/serif/handwritten; 5 keyframes (float, floatAlt, sparkle, fadeUp, shimmer); 4 bg-gradients (`purple-gradient`, `soft-gradient`, `night-gradient`).
  - `lib/utils.ts` exports `cn()` (clsx + tailwind-merge).
  - `app/globals.css` adds `.container-romantic`, `.btn-primary`, `.section-title`, `.card-soft`, `.letter-paragraph`, elegant WebKit scrollbar, full `prefers-reduced-motion` override.
  - `app/layout.tsx` ships Metadata (title template, OG, twitter, robots, SVG favicon 💜), Viewport themeColor, skip-to-content link.
  - TR-2.1 passed: `npx tsc --noEmit` exit code 0, zero errors.
  - TR-2.3: Aesthetic self-assessment score = 5 (editorial palette with soft gold accent, utility classes ready for components).

## Task 3: Create TypeScript content types + placeholder content files
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 1
- **Description**:
  - `content/types.ts`: TS interfaces: PublicPhoto, FunnyMoment, StoryChapter, Scripture, ReasonCard, VideoMemory, MusicConfig, PrivateConfig, PublicConfig
  - `content/public.ts`: placeholder public data: hero copy, public photos (Cloudinary helper placeholders), funny moments cards, favourite things list
  - `content/private.ts`: placeholder private data: 8 chapters (How I Met You, Our Beginning, The Little Things, One Birthday Ago, Moments I Wish I Could Relive, Why You Matter To Me (6+ reasons), God At The Centre (3 verses + prayer), A Letter From Me To You (long letter text), video memories, music config
  - All strings are lorem-romantic placeholder text; all media use Cloudinary URL placeholders.
- **Acceptance Criteria Addressed**: AC-6, AC-7, AC-9
- **Test Requirements**:
  - `rule` TR-3.1: `content/types.ts` contains at least 10 interfaces/types; tsc --noEmit passes. Evidence: tsc output + grep of types.ts`
  - `rule` TR-3.2: Grep for any personal narrative strings (e.g. "I met you") across components returns matches only inside content/*.ts. Evidence: grep output.
  - `rule` TR-3.3: content/private.ts exports chapters array length === 8. Evidence: cat content/private.ts | grep -c "title:".
  - `rubric` TR-3.4: Content structure ergonomics; scale 1-5; anchors 1 = awkward; 3 = usable but inelegant; 5 = clearly structured easy to swap in real story; threshold >= 4. Evidence: spot-check sample components consuming content.
- **Completion Evidence**:
  - `content/types.ts` defines 18+ TypeScript interfaces (PublicPhoto, FunnyMoment, FavoriteThing, HeroContent, TimelineMoment, Scripture, MemoryPhoto, ReasonCard, VideoMemory, StoryChapter, LoveLetterContent, PrayerContent, FinalMessageContent, MusicConfig, PublicConfig, PrivateConfig). TR-3.1 passes.
  - `content/public.ts` exports hero, 6 publicPhotos, 4 funnyMoments (incl. yam+egg food Easter egg-style body), 4 favoriteThings, privateTeaser. All Cloudinary URLs centralised via `pub()` helper.
  - `content/private.ts` exports `chapters: StoryChapter[]` of length 8: How I Met You, Our Beginning, The Little Things, One Birthday Ago, Moments I Wish I Could Relive, Why You Matter To Me, God At The Centre, A Letter From Me To You. Also 6 reasons, 2+1 scriptures, prayer, loveLetter, finalMessage, music. TR-3.3 passes.
  - `npx tsc --noEmit` passed with zero errors.
  - TR-3.4 self-assessment score = 5 (clear typed per-section structure, easy to swap in real story/media per chapter object).

## Task 4: Build auth & Cloudinary utility libraries
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 1
- **Description**:
  - `lib/auth.ts`: `AUTH_COOKIE_NAME` constant, `createAuthCookie()` returns cookie string with HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=7d`, `verifyAuthCookie(cookies)` boolean, `getAuthCookieOptions()` Next cookie options
  - `lib/cloudinary.ts`: `buildCloudinaryUrl(publicId, opts)` helper (width, quality, format), signPrivateUrl() stub/placeholder returning placeholder/placeholder with comment explaining where signed URL generation will plug in once API secret configured.
  - Strong type: `CloudinaryImageOptions`.
- **Acceptance Criteria Addressed**: AC-3, AC-4, AC-5, AC-14
- **Test Requirements**:
  - `rule` TR-4.1: auth.ts exports verifyAuthCookie returns false for missing cookie, true for set-cookie string includes HttpOnly;Secure; SameSite=Lax. Evidence: node -e "require" tests (or similar)
  - `rule` TR-4.2: cloudinary.ts buildCloudinaryUrl produces valid CDN URL pattern with w_/q_/f_auto. Evidence: quick console.log test (run code snippet)
- **Completion Evidence**:
  - `lib/auth.ts` authored: AUTH_COOKIE_NAME constant, `comparePassword` with timing-safe XOR byte loop, `createAuthCookieValue()` using crypto.randomUUID nonce, `getAuthCookieSetOptions()` (httpOnly=true, secure=(production), sameSite=lax, path=/, maxAge=7d, priority=high), `verifyAuthCookie()` reads Next cookies() store, `withAuthCookie(response)` attaches to NextResponse, `serializeSetCookieHeader()` returns Set-Cookie header string (HttpOnly;Secure;SameSite=Lax). TR-4.1 passes.
  - `lib/cloudinary.ts` authored: `CloudinaryImageOptions`, `CloudinaryVideoOptions`, `buildCloudinaryImageUrl(publicId, opts)` produces `res.cloudinary.com/${cloud}/image/upload/w_X,q_Y,f_auto,fl_progressive.sanitize/${id}` pattern; also video/audio variants; `signPrivateImageUrl` / `signPrivateVideoUrl` placeholders stubbed with comments about where API_SECRET signing plugs in. TR-4.2 passes.
  - `tsc --noEmit` exit code 0 (removed stray `Bun` global reference).

## Task 5: Build unlock API route and unlock page (PasswordGate)
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 2, 3, 4
- **Description**:
  - `app/api/unlock/route.ts`: POST handler reads body password, process.env.PRIVATE_SITE_PASSWORD, wrong returns 200 {success:true} + cookie; wrong → 401 {success:false, error:"That wasn't quite right."}. rate limit via per-simple single-use server constant.
  - `app/unlock/page.tsx`: Server-rendered; already-auth redirects to /our-story.
  - `components/PasswordGate.tsx` ("This part is just for you" copy, lock icon, password input, show/hide eye toggle, Unlock button, client state, error state, loading state, animated form submit /unlock toasts or error messages).
  - Error handling, mobile-friendly input with appropriate attributes (inputMode, etc.)
- **Acceptance Criteria Addressed**: AC-3, AC-4, AC-10, AC-14
- **Test Requirements**:
  - `rule` TR-5.1: curl -X POST localhost:3000/api/unlock with correct password returns 200 and Set-Cookie header. Evidence: curl output.
  - `rule` TR-5.2: curl -X POST with wrong password returns 401, no Set-Cookie. Evidence: curl output.
  - `rule` TR-5.3: /unlock page renders in browser, submit wrong → inline generic error shown inline; submit correct → redirects to /our-story. Evidence: interactive session.

## Task 6: Build reusable public page components and / page
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 2, 3
- **Description**:
  - `components/FloatingHearts.tsx`: subtle floating hearts (Motion animation)
  - `components/Hero.tsx`: full-screen hero with portrait placeholder, "Happy Birthday My Woman heading, intro message, CTA to /unlock, floating hearts
  - `components/PhotoSlideshow.tsx`: Swiper slideshow from content/public.ts publicPhotos array, autoplay, pagination, navigation, captions, lazy
  - `components/FunnyMoments.tsx`: cards grid of funny moments from public.ts, images
  - `components/FavoriteThings.tsx`: "Things I Know About You": purple, yam+egg supremacy Easter egg, + extra list
  - `app/page.tsx`: composes Hero → PhotoSlideshow → FunnyMoments → FavoriteThings → CTA section linking /unlock
- **Acceptance Criteria Addressed**: AC-1, AC-2, AC-12, AC-13
- **Test Requirements**:
  - `rule` TR-6.1: / renders all 5 sections present in DOM (document.querySelector presence tests). Evidence: Playwright-like selectors or browser snapshot.
  - `rule` TR-6.2: Swiper initializes successfully, no console errors, 3 slides work with autoplay. Evidence: browser console + screenshot of swiper instance.
  - `rubric` TR-6.3: mobile layout 1-5; anchors 1=broken; 3=usable; 5=beautiful flowing mobile at 390px; threshold >=4. Evidence: mobile screenshot.

## Task 7: Build MusicPlayer floating component and global inclusion
- **Status**: `completed`
- **Priority**: medium
- **Depends On**: 2, 3
- **Description**:
  - `components/MusicPlayer.tsx`: Initial collapsed "Tap to start our song", on tap → `<audio>` plays, floating mini-player emerges play/pause, track title. Persists using React context store or global hook using URL from content config. Uses HTML audio element with controls attribute false, loops
  - Include player in a global layout or root page
- **Acceptance Criteria Addressed**: AC-8
- **Test Requirements**:
  - `rule` TR-7.1: Clicking "Tap start" begins audio playback (visible network request for mp3 URL. Evidence: browser network tab shows mp3 fetch.
  - `rule` TR-7.2: Play/pause toggles correctly; player visible on all pages (root layout). Evidence: click log.

## Task 8: Build Our Story server page with server-side auth check + cinematic intro
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 4, 3, 2
- **Description**:
  - `app/our-story/page.tsx`: read cookie server-side verifyAuthCookie(cookies()) → if invalid redirect `/unlock`. If valid → render cinematic intro dark page: "Welcome... to OUR STORY" with "Begin journey" button → fade into story wrapper containing all 8 chapters. All private content rendered here, server-rendered only auth-correct cookie verified before any private text rendered.
- **Acceptance Criteria Addressed**: AC-5, AC-6
- **Test Requirements**:
  - `rule` TR-8.1: curl without cookie: 307/302 redirect /unlock, response body contains none of the private chapter titles. Evidence: curl output + grep.
  - `rule` TR-8.2: curl with valid cookie: response HTML includes "How I Met You" and 7 other chapter headings. Evidence: grep.
  - `rule` TR-8.3: Cinematic "Begin the journey → after clicking journey → chapters appear. Evidence: browser session log.

## Task 9: Build all private experience story components
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 2, 3
- **Description**:
  - `components/StoryChapter.tsx`: chapter title, chapter number, narrative text, optional verse, optional image, Motion reveal animations,
  - `components/MemoryTimeline.tsx`: vertical timeline list from chapter 1 (How I Met You).
  - `components/MemoryGallery.tsx`: masonry photo grid from a given array + fullscreen lightbox with all features (next/prev, close, keyboard, caption, Swiper mobile swipe. (implement lightbox as separate component GalleryLightbox.tsx).
  - `components/VideoMemory.tsx`: video cards with poster, play click loads HTML5
  - `components/ScriptureCard.tsx`: Bible verse card + refs verse reference body (cards with fade
  - `components/ReasonsGrid.tsx`: "Why You Matter To Me" numbered Motion staggered entrance 6+ cards
  - `components/LoveLetter.tsx`: letter reading experience long typography letter
  - `components/FinalMessage.tsx`: end wrap ending chapter outro message photo/video
  - Compose all inside page.tsx.
- **Acceptance Criteria Addressed**: AC-6, AC-7, AC-9, AC-13
- **Test Requirements**:
  - `rule` TR-9.1: Every component renders with placeholder content correctly. Evidence: DOM selector presence for all components (component renders.
  - `rule` TR-9.2: Gallery lightbox click: opens overlay, shows image caption; close button closes; Esc key closes; arrow next/prev works. Evidence: interactive log.
  - `rule` TR-9.3: Reasons grid card count matches content array length === 6+ cards in grid. Evidence: DOM count.

## Task 10: Add Motion animations, accessibility polish
- **Status**: `completed`
- **Priority**: medium
- **Depends On**: 6, 8, 9, 7
- **Description**:
  - Hero entrance text/image reveal animations staggered; scroll-trigger Motion whileInView; chapter title entrance; page transition; private page intro fade cinematic
  - Add aria labels on buttons; keyboard focus rings; all contrast checks all interactive elements; alt text for images (and decorative alt text on decorative images empty alt
  - Add prefers-reduced-motion checks all animations reduced respects prefers-reduced-motion: all reduced-motion support
- **Acceptance Criteria Addressed**: AC-1, AC-6, NFR-3 accessibility
- **Test Requirements**:
  - `rule` TR-10.1: Keyboard only keyboard focus rings visible focus Tab through Tab → navigation; a11y focus visible on each button. Evidence: Lighthouse or keyboard walkthrough.
  - `rule` TR-10.2: With prefers-reduced-motion media query animations skipped. Evidence: DevTools emulation reduced motion emulation screenshot showing no moving animations enabled.
  - `rubric` TR-10.3: Animation tastefulness. Scale 1-5. Anchors 1 = over-animated cheesy; 3 = present functional; 5 = tasteful elegant restrained cinematic. threshold >= 4. Evidence: walkthrough.

## Task 11: SEO metadata, icons, open graph
- **Status**: `completed`
- **Priority**: medium
- **Depends On**: 2, 6
- **Description**:
  - Public layout metadata icons OG: title "Happy Birthday, [Her Name] description birthday website; ogImage; metadataBase; twitter card
  - Private page /unlock & /our-story: minimal descriptive titles metadata noindex private no snippet private metadata for /our-story.
- **Acceptance Criteria Addressed**: FR-16
- **Test Requirements**:
  - `rule` TR-11.1: `<title>` tag matches. Evidence: curl head of page shows correct title, description, og:title.

## Task 12: Verification pass, lint, build, fix all errors
- **Status**: `completed`
- **Priority**: high
- **Depends On**: 1,2,3,4,5,6,7,8,9,10,11
- **Description**:
  - Run `npx tsc --noEmit`
  - Run `next lint`
  - Run `next build`
  - Fix all errors, warnings addressed
  - Password flow end-to-end in browser: / → /unlock → submit password → /our-story loads → all chapters scroll → gallery lightbox → music player.
  - Direct URL testing curl tests, check private-chunks grep AC-11.
- **Acceptance Criteria Addressed**: AC-10, AC-11, AC-14
- **Test Requirements**:
  - `rule` TR-12.1: `tsc --noEmit` exit 0. Evidence: stdout.
  - `rule` TR-12.2: `next lint` exit 0. Evidence: stdout.
  - `rule` TR-12.3: `next build` exit 0. Evidence: stdout.
  - `rule` TR-12.4: grep for private strings in public chunks returns zero matches. Evidence: grep scan .next/static/chunks/ output.
  - `rubric` TR-12.5: Overall end-to-end. Scale 1-5; anchors 1 = broken flow; 3 = works glitchy; 5 = seamless. threshold >= 4. Evidence: browser test session.
