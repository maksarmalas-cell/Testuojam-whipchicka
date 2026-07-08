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
  videoSrc: 'https://videos.pexels.com/video-files/3582428/3582428-hd_1920_1080_24fps.mp4',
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
// Mixed themes on purpose: UGC filming, social/Meta ads, poster design, the
// editing suite, and organic motion-graphics color — the range of work a
// short-form ad studio actually touches.
export const marqueeMedia: MediaItem[] = [
  {
    src: 'https://images.pexels.com/photos/6347899/pexels-photo-6347899.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Creator filming a UGC-style vlog on her phone with a ring light',
  },
  {
    src: 'https://images.pexels.com/photos/6963589/pexels-photo-6963589.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Scrolling an Instagram feed on a smartphone',
  },
  {
    src: 'https://images.pexels.com/photos/3964840/pexels-photo-3964840.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Vivid multicolor advertising poster on a street billboard',
  },
  {
    src: 'https://images.pexels.com/photos/8100060/pexels-photo-8100060.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Editor working at a desktop with video editing software open',
  },
  {
    src: 'https://images.pexels.com/photos/29706072/pexels-photo-29706072.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Vibrant swirling liquid pattern, motion-graphics-style abstract color',
  },
  {
    src: 'https://images.pexels.com/photos/16045125/pexels-photo-16045125.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Instant camera lit with rainbow neon gradient light',
  },
  {
    src: 'https://images.pexels.com/photos/32769415/pexels-photo-32769415.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Cinematic golden-hour portrait, warm brand-film color grade',
  },
  {
    src: 'https://images.pexels.com/photos/33206676/pexels-photo-33206676.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
    alt: 'Smartphone screen showing a grid of social media app icons',
  },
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
      {
        src: 'https://images.pexels.com/photos/12432856/pexels-photo-12432856.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Creator recording a vlog-style UGC ad in front of a mirror',
      },
      {
        src: 'https://images.pexels.com/photos/6347558/pexels-photo-6347558.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Talking-to-camera influencer content moment',
      },
      {
        src: 'https://images.pexels.com/photos/18610082/pexels-photo-18610082.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Hand holding a phone showing the Instagram app icon',
      },
    ],
  },
  {
    number: '02',
    category: 'Brand Film',
    name: 'Aura Identity',
    media: [
      {
        src: 'https://images.pexels.com/photos/30359546/pexels-photo-30359546.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Moody portrait bathed in warm golden light, cinematic brand-film grade',
      },
      {
        src: 'https://images.pexels.com/photos/33026407/pexels-photo-33026407.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Silhouette against warm backlight, editorial fashion-film still',
      },
      {
        src: 'https://images.pexels.com/photos/30794939/pexels-photo-30794939.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Silhouette against a vivid warm sunset sky',
      },
    ],
  },
  {
    number: '03',
    category: 'Product Launch',
    name: 'Solaris Digital',
    media: [
      {
        src: 'https://images.pexels.com/photos/6867267/pexels-photo-6867267.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Wireless earbuds glowing under vivid purple and magenta neon light',
      },
      {
        src: 'https://images.pexels.com/photos/35976902/pexels-photo-35976902.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Minimalist cosmetic jar glowing under purple light on a concrete pedestal',
      },
      {
        src: 'https://images.pexels.com/photos/17810098/pexels-photo-17810098.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Wireless earbuds case dramatically lit in red and blue',
      },
      {
        src: 'https://images.pexels.com/photos/10600740/pexels-photo-10600740.jpeg?auto=compress&cs=tinysrgb&w=540&h=960&fit=crop',
        alt: 'Bold collage wall of overlapping colorful campaign posters',
      },
    ],
  },
]

export const footer = {
  kicker: 'Got an idea worth animating?',
  smallPrint: '© 2026 Maksimilian & Kristupas — ads made in After Effects',
}
