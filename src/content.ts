/**
 * ─────────────────────────────────────────────────────────────────────────
 * M&K CONTENT FILE — this is the ONLY file you need to edit to update the
 * site: names, tagline, about copy, services, work-reel media, and projects.
 *
 * TO ADD/REMOVE AN AD:
 *   - Marquee reel  -> push/remove a MediaItem in `marqueeMedia`.
 *   - A project card -> push/remove an entry in `projects` (each project's
 *     `media` array can hold 2–4 MediaItems).
 *   Every list renders however many items you give it — there is no
 *   hardcoded count anywhere in the components.
 *
 * MEDIA RULES:
 *   - Use a URL ending in .mp4 or .webm for video, anything else renders as
 *     an <img>. All tiles are portrait 9:16 — crop/export your ads that way.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type MediaItem = {
  src: string
  alt: string
}

export const brand = {
  names: ['Maksimilian', 'Kristupas'] as [string, string],
  mark: 'M&K®',
  email: 'maks.armalas@gmail.com',
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  tagline:
    "Two friends crafting scroll-stopping video ads in After Effects. Through the noise, we make brands impossible to ignore.",
  // Ambient looping background clip for the lower hero. Swap for a real reel cut.
  videoSrc: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
}

export const about = {
  text:
    "We are Maksimilian and Kristupas, two friends who spend most of our days inside After Effects and love every frame of it. We craft motion ads that grab attention in the first second and hold it until the last. Let's make something people can't scroll past!",
}

export type Service = {
  number: string
  name: string
  description: string
}

export const services: Service[] = [
  {
    number: '01',
    name: 'Ad Concepts',
    description:
      'Ideas first. We shape raw briefs into scripts and storyboards built to stop thumbs mid-scroll.',
  },
  {
    number: '02',
    name: 'Motion Design',
    description:
      'Kinetic typography, fluid transitions, and detail-obsessed animation — crafted frame by frame in After Effects.',
  },
  {
    number: '03',
    name: 'Video Ads',
    description:
      'Short-form spots for Meta, TikTok, and pre-roll, cut and paced to convert on every screen size.',
  },
  {
    number: '04',
    name: 'Sound & Pacing',
    description:
      'Rhythm sells. Every cut and keyframe synced to sound design that makes the ad feel alive.',
  },
  {
    number: '05',
    name: 'Motion Branding',
    description:
      'Logo stings, intros, and motion systems that keep your brand moving consistently everywhere it shows up.',
  },
]

// Portrait 9:16 stills — tripled per row inside the component, not here.
export const marqueeMedia: MediaItem[] = [
  { src: 'https://picsum.photos/id/1015/540/960', alt: 'Motion ad still 1' },
  { src: 'https://picsum.photos/id/1025/540/960', alt: 'Motion ad still 2' },
  { src: 'https://picsum.photos/id/1035/540/960', alt: 'Motion ad still 3' },
  { src: 'https://picsum.photos/id/1045/540/960', alt: 'Motion ad still 4' },
  { src: 'https://picsum.photos/id/1055/540/960', alt: 'Motion ad still 5' },
  { src: 'https://picsum.photos/id/1065/540/960', alt: 'Motion ad still 6' },
]

export type Project = {
  number: string
  category: string
  name: string
  media: MediaItem[]
}

export const projects: Project[] = [
  {
    number: '01',
    category: 'Client Spot',
    name: 'Nextlevel Studio',
    media: [
      { src: 'https://picsum.photos/id/1074/540/960', alt: 'Nextlevel Studio frame 1' },
      { src: 'https://picsum.photos/id/1084/540/960', alt: 'Nextlevel Studio frame 2' },
      { src: 'https://picsum.photos/id/1080/540/960', alt: 'Nextlevel Studio frame 3' },
    ],
  },
  {
    number: '02',
    category: 'Brand Film',
    name: 'Aura Identity',
    media: [
      { src: 'https://picsum.photos/id/1011/540/960', alt: 'Aura Identity frame 1' },
      { src: 'https://picsum.photos/id/1005/540/960', alt: 'Aura Identity frame 2' },
    ],
  },
  {
    number: '03',
    category: 'Product Launch',
    name: 'Solaris Digital',
    media: [
      { src: 'https://picsum.photos/id/1039/540/960', alt: 'Solaris Digital frame 1' },
      { src: 'https://picsum.photos/id/1043/540/960', alt: 'Solaris Digital frame 2' },
      { src: 'https://picsum.photos/id/1052/540/960', alt: 'Solaris Digital frame 3' },
      { src: 'https://picsum.photos/id/1059/540/960', alt: 'Solaris Digital frame 4' },
    ],
  },
]

export const footer = {
  kicker: 'Got an idea worth animating?',
  smallPrint: '© 2026 Maksimilian & Kristupas — ads made in After Effects',
}
