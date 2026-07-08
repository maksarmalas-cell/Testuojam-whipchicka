# M&K — Motion Ads Portfolio (build spec)

Build a one-page portfolio website at the ROOT of this repository (it is brand
new and empty). When finished and verified, commit with clear messages and push
to origin main. Do not open a PR.

## Who we are
- Names, exactly: Maksimilian & Kristupas. Brand mark in the nav: "M&K®".
- Two friends making short-form video ads in After Effects.
- Contact email: maks.armalas@gmail.com (contact buttons = mailto links).

## Stack
- React + TypeScript + Vite, Tailwind CSS, Framer Motion, Lucide icons.
- Google Fonts: Instrument Serif (display headings), Inter (body).
- Dev server on port 5180. `npm run build` must pass with zero errors.

## Design tokens
- Light editorial look: white background, black text, muted gray #6F6F6F for
  secondary text and italicized name accents.
- Dark sections use #0C0C0C with white text (dividers rgba(255,255,255,0.15)).
- Section headings: Instrument Serif, font-size clamp(3rem, 12vw, 160px),
  line-height 1, letter-spacing -2px, one word italicized in gray.
- CTA buttons: rounded-full black pill, white text, slight scale-up on hover.
- Alternating sections overlap the previous one with large rounded top corners
  (rounded-t-[60px], negative top margin) so the page feels layered.

## Sections, in order
1. HERO (white, min-h-screen)
   - Nav: "M&K®" logo left; links Home / Work / About / Services / Contact;
     black pill "Contact Us" right.
   - H1: Hi, we're *Maksimilian* & *Kristupas*. (names italic, gray #6F6F6F);
     size 5xl→8xl responsive, line-height 0.95, letter-spacing -2.46px.
   - Tagline under it: "Two friends crafting scroll-stopping video ads in
     After Effects. Through the noise, we make brands impossible to ignore."
   - Entrance: headline, tagline, CTA fade-and-rise in sequence (0.8s
     ease-out, 0.2s stagger).
   - Looping ambient video background positioned in the lower part of the
     hero. IMPORTANT: the native loop attribute causes a visible jump — loop
     manually instead: fade opacity in over 0.5s at clip start, fade out over
     the last 0.5s, on `ended` pause 100ms, reset to 0, replay. Blend it into
     the page with a white gradient overlay (white → transparent → white).
2. MARQUEE WORK REEL (white, id="work")
   - Kicker "THE REEL" (small, uppercase, tracking-widest, gray).
   - Two rows of portrait 9:16 tiles (height 380px, rounded-2xl, gap 12px).
   - Rows translate horizontally with scroll (offset factor ~0.3), top row
     moving one way, bottom row the opposite — a scroll-driven parallax
     marquee. Triple the media list per row so it never runs out.
3. ABOUT (white, id="about", min-h-screen, centered)
   - Heading: About *us*.
   - Paragraph with character-by-character scroll reveal: every character
     animates opacity 0.2 → 1 as the paragraph crosses the viewport (Framer
     Motion useScroll + useTransform). Text: "We are Maksimilian and
     Kristupas, two friends who spend most of our days inside After Effects
     and love every frame of it. We craft motion ads that grab attention in
     the first second and hold it until the last. Let's make something people
     can't scroll past!"
   - Contact button below.
4. SERVICES (dark #0C0C0C, id="services", rounded top overlapping previous)
   - Heading: Services. Five rows, thin white/15 dividers, staggered fade-in.
     Each row: giant display number + uppercase name + one-line description:
     01 Ad Concepts — Ideas first. We shape raw briefs into scripts and
        storyboards built to stop thumbs mid-scroll.
     02 Motion Design — Kinetic typography, fluid transitions, and
        detail-obsessed animation — crafted frame by frame in After Effects.
     03 Video Ads — Short-form spots for Meta, TikTok, and pre-roll, cut and
        paced to convert on every screen size.
     04 Sound & Pacing — Rhythm sells. Every cut and keyframe synced to sound
        design that makes the ad feel alive.
     05 Motion Branding — Logo stings, intros, and motion systems that keep
        your brand moving consistently everywhere it shows up.
5. PROJECTS (white, rounded top overlapping the dark section)
   - Heading: Projects. Cards stack with a sticky scroll effect: each card is
     sticky at top calc(5rem + index * 28px), height 85vh, and scales down
     ~0.03 per level as the next card slides over it (Framer Motion
     useScroll on the container). Card: rounded-[60px], 2px black/15 border,
     soft shadow; header row = giant display number + small uppercase
     category + serif project name + a "Live project" pill button; body =
     2–4 portrait 9:16 media tiles side by side (rounded, object-cover).
   - Seed three placeholder projects: 01 Client Spot "Nextlevel Studio",
     02 Brand Film "Aura Identity", 03 Product Launch "Solaris Digital".
6. FOOTER / CONTACT (dark #0C0C0C, id="contact", rounded top)
   - Kicker: "Got an idea worth animating?" — heading: Let's *talk.*
   - The email as a big inverted pill button wrapped in a magnetic hover
     (button drifts toward the cursor within ~80px, springs back on leave).
   - Small print: "© 2026 Maksimilian & Kristupas — ads made in After Effects".

## Non-negotiable requirements
- Our ads are VERTICAL (9:16). Build one reusable MediaTile component used by
  both marquee and projects: given a URL ending in .mp4/.webm it renders
  <video autoplay muted loop playsinline>; anything else renders <img>.
  All tiles are portrait 9:16.
- ALL editable content lives in ONE file, src/content.ts: names, email,
  tagline, about text, services, marquee media list, projects list — with
  comments explaining how to add/remove an ad. Components must adapt to any
  list length; no hardcoded counts anywhere.
- Reusable components: FadeIn (scroll-in reveal), Magnet (magnetic hover with
  padding/strength props), AnimatedText (per-character reveal),
  VideoBackground (manual-loop hero video), MediaTile, ContactButton.
- Use tasteful placeholder media (e.g. muted dark abstract/motion-design
  stills or clips) — I will swap in real ads via content.ts later.
- README: how to run, folder structure, and exactly where to swap in real
  content (all answers should point to src/content.ts).

## Definition of done
- `npm run build` passes; dev server renders all six sections with the
  animations working (verify in a browser, not just by compiling).
- Committed and pushed to origin main of this repository.
