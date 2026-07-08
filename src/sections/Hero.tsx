import { motion } from 'framer-motion'
import { brand, hero, nav } from '../content'
import ContactButton from '../components/ContactButton'
import VideoBackground from '../components/VideoBackground'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-white">
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <span className="font-display text-2xl">{brand.mark}</span>
        <div className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-ink transition-opacity hover:opacity-60">
              {n.label}
            </a>
          ))}
        </div>
        <ContactButton className="text-sm" />
      </nav>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-5xl px-6 pt-16 text-center md:px-12 md:pt-24"
      >
        <motion.h1
          variants={item}
          className="font-display text-5xl leading-[0.95] tracking-[-2.46px] md:text-7xl lg:text-8xl"
        >
          Hi, we're <span className="italic text-muted">{brand.names[0]}</span> &{' '}
          <span className="italic text-muted">{brand.names[1]}</span>.
        </motion.h1>
        <motion.p variants={item} className="mx-auto mt-8 max-w-xl text-base text-muted md:text-lg">
          {hero.tagline}
        </motion.p>
        <motion.div variants={item} className="mt-10">
          <ContactButton label="Let's Talk" />
        </motion.div>
      </motion.div>

      <VideoBackground src={hero.videoSrc} className="absolute inset-x-0 bottom-0 h-[45vh] w-full" />
    </section>
  )
}
