import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

type AnimatedTextProps = {
  text: string
  className?: string
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.35'],
  })

  const characters = text.split('')

  return (
    <p ref={ref} className={className}>
      {characters.map((char, i) => {
        const start = i / characters.length
        const end = Math.min(start + 1 / characters.length, 1)
        return (
          <Char key={i} char={char} progress={scrollYProgress} start={start} end={end} />
        )
      })}
    </p>
  )
}

function Char({
  char,
  progress,
  start,
  end,
}: {
  char: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  return <motion.span style={{ opacity }}>{char}</motion.span>
}
