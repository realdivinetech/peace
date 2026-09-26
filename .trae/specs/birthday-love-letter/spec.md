# Romantic Birthday Website - Product Requirements Document

## Overview
- **Summary**: A production-quality romantic birthday website with two tiers: a public shareable birthday celebration page and a password-protected private love-story experience. The site functions as a cinematic interactive love letter and memory album.
- **Purpose**: Create an emotional, memorable digital birthday gift — a personal website that feels custom-made for one specific person, not a generic template.
- **Target Users**: Primary: the recipient (girlfriend/woman, mobile-first). Secondary: casual visitors receiving the public link (friends/family).

## Goals
- Deliver a beautiful, mobile-first public birthday page with photos, funny moments, and a teaser to the private area
- Build a secure, password-gated private "Our Story" experience with chapters, photos, videos, Bible verses, a love letter, prayer, and music
- Ensure private content is protected via server-side auth (HTTP-only cookie), not client-side hiding
- Create an elegant editorial/luxury/love-letter aesthetic with purple/lavender/lilac palette and gold accents
- Make all content (text, photos, captions, chapters) easily replaceable via TypeScript config files
- Build a complete functional first version with realistic placeholders so the user can swap in real media/story later

## Non-Goals
- No user registration, database, or multi-user auth system
- No backend CMS or admin panel
- No social sharing of private content, no comment system
- No 3D effects, GSAP, neon cyberpunk, or glassmorphism overload
- No Supabase/Firebase/PostgreSQL persistence layer
- No e-commerce, payments, or transactional features
- No screenshot/screen-recording prevention (acknowledged impossible; only casual access is blocked)

## Background & Context
- Full spec exists in [idea.txt](file:///c:/Users/divin/Documents/Peace/idea.txt) (1615 lines) covering stack, architecture, design, 25+ sections, chapter breakdown, and privacy model.
- Recipient's favourite colour: purple. Favourite food: yam + egg (Easter egg detail).
- Stack: Next.js 16.3.6 App Router, TypeScript, Tailwind CSS, Motion (`motion/react`), Swiper, Lucide React.
- Privacy: server-side password comparison (`PRIVATE_SITE_PASSWORD` env var), HTTP-only secure cookie, private media Cloudinary signed URLs (abstraction in place).
- Media: Cloudinary CDN with public/private folders; no large videos committed to git.

## Functional Requirements
- **FR-1**: Public landing page at `/` with Hero, birthday message, photo slideshow (Swiper), funny moments cards, favourite-things section, and CTA to private area.
- **FR-2**: Public page Swiper slideshow supports touch, autoplay, pagination, lazy loading, captions, and configurable slides.
- **FR-3**: Password page at `/unlock` with romantic copy, password input, show/hide toggle, loading and error states.
- **FR-4**: API route `POST /api/unlock` that compares password against `PRIVATE_SITE_PASSWORD` server-side and sets a secure HTTP-only cookie on success.
- **FR-5**: Private page `/our-story` verifies the auth cookie server-side; redirects to `/unlock` if missing/invalid.
- **FR-6**: Private experience cinematic intro ("Welcome to Our Story") with dark screen → fade-in transition into chapter one.
- **FR-7**: Eight story chapters: How I Met You, Our Beginning, The Little Things, One Birthday Ago, Moments I Wish I Could Relive, Why You Matter To Me, God At The Centre, A Letter From Me To You.
- **FR-8**: Memory gallery with masonry layout and fullscreen lightbox (next/prev, close, swipe, keyboard nav, captions).
- **FR-9**: Scripture cards section with editable verses (Ecclesiastes 4:9, 1 Cor 13:4-7, Prov 3:5-6 placeholders) and personal prayer section.
- **FR-10**: "Why You Matter To Me" animated numbered cards grid with configurable count.
- **FR-11**: Long-form love letter section with large readable typography and generous whitespace.
- **FR-12**: Video memory cards with poster thumbnails, lazy-load-on-play, and mobile controls.
- **FR-13**: Persistent floating music player: "Tap to start our song" → user-initiated playback → play/pause, track title, persists across navigation where possible; no autoplay-with-sound on load.
- **FR-14**: Final message section ending like the conclusion of a love letter ("Happy Birthday, My Woman. I love you.").
- **FR-15**: All copy, captions, photos, chapter text, verses, prayer, reasons, and letter live in `content/public.ts` and `content/private.ts` with TypeScript types — no hard-coded personal text inside JSX components.
- **FR-16**: SEO/OG metadata on public page (title, description, OG image); no private info in metadata.

## Non-Functional Requirements
- **NFR-1**: Performance: lazy-loaded below-fold images, responsive image sizes via Cloudinary transforms, video poster thumbnails, `preload="metadata"` for videos, private media not loaded before auth.
- **NFR-2**: Mobile-first responsive design (phone primary); all components usable and beautiful on 360px–430px widths.
- **NFR-3**: Accessibility: semantic HTML, accessible buttons, keyboard nav, visible focus states, alt text, sensible contrast, `prefers-reduced-motion` respected.
- **NFR-4**: Privacy: private password never in client JS; `/our-story` content never rendered server-side without cookie; private-config module never bundled for public routes.
- **NFR-5**: Code quality: clean TypeScript, component separation by responsibility, no massive components, lint + typecheck + build all pass with zero errors.
- **NFR-6**: Animations tasteful and restrained (Motion for page entrance, text/image reveal, staggered cards, scroll-trigger, floating hearts, chapter transitions); no over-animation.
- **NFR-7**: Build size: no unnecessary deps; server components where possible, client only where interactivity is required.

## Constraints
- **Technical**: Next.js 16.3.6 exact version; App Router only; Motion package (not Framer Motion); Swiper; Lucide React; optionally clsx + tailwind-merge. No Firebase, Prisma, Supabase DB, Three.js, GSAP, Redux.
- **Business**: Purple/lavender/lilac/cream/gold palette only; no neon; no generic SaaS/dashboard/glassmorphism aesthetic. Editorial romantic luxury feel.
- **Dependencies**: Cloudinary account for media (URLs can be placeholder until configured); env vars: `PRIVATE_SITE_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
- **Deployment**: Vercel target (aligns with Next.js + HTTP-only cookies).

## Assumptions
- Placeholder images and Cloudinary URL helpers are acceptable for v1; user will swap in real media URLs.
- A single shared password (env var) is sufficient privacy for this personal gift (matches idea.txt §19/§26 caveat re: screenshot limitation).
- Music file will be MP3 hosted on Cloudinary or public folder.
- User will provide real story text; placeholder lorem-style romantic copy is acceptable in v1.

## Open Questions
- [ ] What name should appear on the birthday heading (e.g. "Happy Birthday, Amarachi")? Use placeholder "[Her Name]" for now.
- [ ] What is the "Our Song" / artist name placeholder? Use "Our Song" as the placeholder.
- [ ] Any specific emoji/aesthetic preferences beyond what's in idea.txt? Default to hearts, subtle sparkle, and yam+egg Easter egg.

## Acceptance Criteria

### AC-1: Public landing page renders with all required sections
- **Type**: `rule`
- **Given**: Next.js dev server is running
- **When**: A visitor navigates to `/`
- **Then**: They see (in order) Hero with birthday heading + message, PhotoSlideshow, FunnyMoments section, FavoriteThings (purple + yam+egg Easter egg), and CTA button linking to `/unlock`
- **Pass Condition**: All 5 sections are present in the DOM and visually styled with purple palette
- **Evidence**: Screenshot of `/` and DOM inspection via browser dev tools

### AC-2: Swiper slideshow is interactive
- **Type**: `rule`
- **Given**: Public page is open
- **When**: User swipes/drags or waits for autoplay
- **Then**: Slides advance; pagination dots update; captions render; navigation arrows optional
- **Pass Condition**: At least 3 placeholder slides advance automatically and on swipe; no console errors
- **Evidence**: Browser console empty + interactive session recording

### AC-3: Password page submits to API route correctly
- **Type**: `rule`
- **Given**: `PRIVATE_SITE_PASSWORD=letmein` is set in `.env.local`
- **When**: User enters `letmein` and clicks Unlock
- **Then**: `POST /api/unlock` returns 200 with JSON `{ success: true }`; `Set-Cookie` header present with `HttpOnly`, `Secure`, `SameSite`; user is redirected to `/our-story`
- **Pass Condition**: Network tab shows 200, cookie present in Application tab, navigation to `/our-story` succeeds
- **Evidence**: Network capture + cookie inspection

### AC-4: Wrong password returns error without leaking info
- **Type**: `rule`
- **Given**: User enters wrong password
- **When**: They click Unlock
- **Then**: API returns 401 `{ success: false, error: "That wasn't quite right." }`; no cookie is set; no password hints are given
- **Pass Condition**: 401 status, generic error message, no Set-Cookie header
- **Evidence**: Network capture + UI shows inline error

### AC-5: Direct access to /our-story redirects without auth cookie
- **Type**: `rule`
- **Given**: No valid auth cookie in the browser
- **When**: User directly navigates to `/our-story`
- **Then**: Server redirects to `/unlock` (307/302) before rendering any private content
- **Pass Condition**: Navigation resolves at `/unlock`; private chapter text never appears in raw HTML response
- **Evidence**: curl/Network tab showing redirect + response body contains no private text

### AC-6: Authorized /our-story renders cinematic intro + all 8 chapters
- **Type**: `rule`
- **Given**: Valid auth cookie
- **When**: User lands on `/our-story`
- **Then**: They see dark cinematic "Welcome to Our Story" → [Begin journey] → fades into Chapter 1; all 8 chapter headings appear on scroll
- **Pass Condition**: DOM contains all 8 chapter headings (How I Met You, Our Beginning, The Little Things, One Birthday Ago, Moments I Wish I Could Relive, Why You Matter To Me, God At The Centre, A Letter From Me To You) after intro
- **Evidence**: Screenshot of intro + chapter headings in DOM

### AC-7: Memory gallery has fullscreen lightbox with navigation
- **Type**: `rule`
- **Given**: User is on `/our-story` in the Memories chapter
- **When**: They click a photo
- **Then**: Fullscreen overlay opens with image, caption, next/prev controls, close button; keyboard Esc + arrow-keys work; swipe on mobile
- **Pass Condition**: Clicking 3 different photos all open viewer; Esc closes it; → and ← arrow keys cycle images
- **Evidence**: Interactive session log

### AC-8: Music player requires user tap and persists controls
- **Type**: `rule`
- **Given**: Music URL configured
- **When**: User taps "Tap to start our song"
- **Then**: Audio begins; floating player appears with play/pause, track title, pause works, re-play works
- **Pass Condition**: Audio playback starts only after user gesture; no console errors; controls function
- **Evidence**: Browser Media tab + click-log

### AC-9: All content is editable via config files (no hard-coded personal copy in JSX)
- **Type**: `rule`
- **Given**: The repository
- **When**: Searching for placeholder story strings / captions across all files
- **Then**: Every personal string exists in `content/public.ts` or `content/private.ts`; components import from content files
- **Pass Condition**: Grep for lorem/placeholder text only matches content/*.ts and component tests; JSX files contain no inline story copy
- **Evidence**: Grep output showing all copy centralized

### AC-10: Build and type-check pass cleanly
- **Type**: `rule`
- **Given**: All dependencies installed
- **When**: Running `npx tsc --noEmit`, `next lint`, and `next build`
- **Then**: All three commands exit with code 0 and no errors or warnings
- **Pass Condition**: Exit code 0 for all three; output contains no error lines
- **Evidence**: Terminal output capture of each command

### AC-11: Private config is not in public JS bundles
- **Type**: `rule`
- **Given**: Production build output
- **When**: Inspecting public chunks for strings imported from `content/private.ts`
- **Then**: No private chapter text, private captions, or prayer text appears in chunks loaded on `/` or `/unlock`
- **Pass Condition**: Grep of `.next/static/chunks/**/*.js` for private strings returns no matches before auth
- **Evidence**: grep scan of build chunks

### AC-12: Mobile responsiveness
- **Type**: `rubric`
- **Dimension**: Layout fidelity and usability on 390px viewport
- **Scale**: 1-5
- **Anchors**: 1 = major overflow/breakage on public or private page; 3 = mostly usable but some sections crowd or have awkward spacing; 5 = every section beautifully composed on mobile, touch targets ≥44px, no horizontal scroll
- **Pass Threshold**: >= 4
- **Evidence**: Mobile screenshots of `/`, `/unlock`, and `/our-story` key sections at 390px wide

### AC-13: Romantic editorial aesthetic quality
- **Type**: `rubric`
- **Dimension**: Visual design matches "luxury romantic editorial + cinematic photo album + handwritten love letter"
- **Scale**: 1-5
- **Anchors**: 1 = looks generic/SaaS/dashboard; 3 = pleasant but still template-like; 5 = clearly custom-made, elegant typography pairing, tasteful purple palette with gold accents, no neon/glassmorphism, restrained animation
- **Pass Threshold**: >= 4
- **Evidence**: Full-page screenshots of all sections

### AC-14: Security and privacy posture
- **Type**: `rubric`
- **Dimension**: Server-side auth boundary correctness and secret hygiene
- **Scale**: 1-5
- **Anchors**: 1 = password or private data in client bundle; 3 = cookie set but missing HttpOnly/Secure or direct `/our-story` leaks content; 5 = password comparison server-only, cookie HttpOnly+Secure+SameSite, direct `/our-story` redirects, env vars never in client, private media abstraction ready for signed URLs
- **Pass Threshold**: >= 5
- **Evidence**: Code review of `/api/unlock/route.ts`, `/our-story/page.tsx`, `lib/auth.ts`, and `.env.example`
