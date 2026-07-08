import { about } from '../content'
import AnimatedText from '../components/AnimatedText'
import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'

export default function About() {
  return (
    <section id="about" className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 py-24 text-center md:px-12">
      <FadeIn>
        <h2 className="font-display text-[clamp(3rem,12vw,160px)] leading-none tracking-[-2px]">
          About <span className="italic text-muted">us</span>.
        </h2>
      </FadeIn>

      <AnimatedText
        text={about.text}
        className="mx-auto mt-10 w-full max-w-3xl text-xl leading-relaxed md:text-2xl"
      />

      <div className="mt-12">
        <ContactButton />
      </div>
    </section>
  )
}
