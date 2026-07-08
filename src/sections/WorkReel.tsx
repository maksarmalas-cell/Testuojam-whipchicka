import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { marqueeMedia } from '../content'
import MediaTile from '../components/MediaTile'
import FadeIn from '../components/FadeIn'

function tripled<T>(list: T[]): T[] {
  return [...list, ...list, ...list]
}

export default function WorkReel() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const topX = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const bottomX = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  const topRow = tripled(marqueeMedia)
  const bottomRow = tripled([...marqueeMedia].reverse())

  return (
    <section id="work" ref={ref} className="w-full bg-white py-24">
      <FadeIn className="px-6 md:px-12">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
          The Reel
        </span>
      </FadeIn>

      <div className="mt-10 flex flex-col gap-3 overflow-hidden">
        <motion.div style={{ x: topX }} className="flex gap-3">
          {topRow.map((m, i) => (
            <MediaTile key={`top-${i}`} {...m} className="h-[380px] w-auto rounded-2xl" />
          ))}
        </motion.div>
        <motion.div style={{ x: bottomX }} className="flex gap-3">
          {bottomRow.map((m, i) => (
            <MediaTile key={`bottom-${i}`} {...m} className="h-[380px] w-auto rounded-2xl" />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
