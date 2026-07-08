import { brand, footer } from '../content'
import Magnet from '../components/Magnet'
import FadeIn from '../components/FadeIn'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative -mt-16 flex w-full flex-col items-center rounded-t-[60px] bg-ink px-6 py-32 text-center text-white md:px-12"
    >
      <FadeIn>
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
          {footer.kicker}
        </span>
      </FadeIn>

      <FadeIn delay={0.1}>
        <h2 className="mt-6 font-display text-[clamp(3rem,12vw,160px)] leading-none tracking-[-2px]">
          Let's <span className="italic text-white/50">talk.</span>
        </h2>
      </FadeIn>

      <FadeIn delay={0.2} className="mt-16">
        <Magnet padding={80} strength={0.4}>
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center justify-center rounded-full bg-white px-10 py-6 text-lg font-medium text-ink transition-transform duration-300 hover:scale-105 md:text-2xl"
          >
            {brand.email}
          </a>
        </Magnet>
      </FadeIn>

      <p className="mt-24 text-sm text-white/40">{footer.smallPrint}</p>
    </section>
  )
}
