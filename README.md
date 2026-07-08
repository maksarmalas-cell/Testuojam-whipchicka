# M&K — Motion Ads Portfolio

One-page portfolio for Maksimilian & Kristupas, built with React, TypeScript,
Vite, Tailwind CSS, and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Folder structure

```
src/
  content.ts        <- ALL editable copy and media lives here (see below)
  App.tsx            top-level page, renders the six sections in order
  index.css          Tailwind entrypoint + base styles
  components/         reusable building blocks
    FadeIn.tsx         scroll-in fade/rise wrapper
    Magnet.tsx          magnetic hover wrapper (padding/strength props)
    AnimatedText.tsx    per-character scroll reveal for the About paragraph
    FlyingCode.tsx       canvas hero background of drifting code snippets
    MediaTile.tsx        renders <video> for .mp4/.webm src, <img> otherwise
    ContactButton.tsx    mailto pill button
  sections/            the six page sections
    Hero.tsx, WorkReel.tsx, About.tsx, Services.tsx, Projects.tsx, Contact.tsx
```

## Swapping in real content

Everything you'd want to change — names, tagline, about copy, services,
the work-reel media, and the project cards — lives in **`src/content.ts`**.
Each list (marquee media, project media, services, projects) renders however
many items you give it; there's no hardcoded count in any component.

- To add/remove a reel clip: edit `marqueeMedia`.
- To add/remove a project: edit `projects` (each project has its own
  `media` array, 2–4 items).
- Media URLs ending in `.mp4`/`.webm` render as video; anything else renders
  as an image. All tiles are portrait 9:16 — export your ads that way.
