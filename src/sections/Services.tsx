import { services } from '../content'
import FadeIn from '../components/FadeIn'

export default function Services() {
  return (
    <section
      id="services"
      className="relative -mt-16 w-full rounded-t-[60px] bg-ink px-6 py-24 text-white md:px-12"
    >
      <FadeIn>
        <h2 className="font-display text-[clamp(3rem,12vw,160px)] leading-none tracking-[-2px]">
          Services.
        </h2>
      </FadeIn>

      <div className="mt-16 flex flex-col">
        {services.map((s, i) => (
          <FadeIn key={s.number} delay={i * 0.1}>
            <div className="flex flex-col gap-2 border-t border-white/15 py-8 md:flex-row md:items-center md:gap-10 md:py-10">
              <span className="font-display text-4xl text-white/40 md:w-24 md:text-5xl">
                {s.number}
              </span>
              <div className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-baseline md:justify-between md:gap-10">
                <h3 className="text-sm font-semibold uppercase tracking-widest md:w-64">
                  {s.name}
                </h3>
                <p className="max-w-xl text-white/70">{s.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
        <div className="border-t border-white/15" />
      </div>
    </section>
  )
}
