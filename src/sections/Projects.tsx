import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { projects, type Project } from '../content'
import MediaTile from '../components/MediaTile'
import FadeIn from '../components/FadeIn'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (index + 1) * 0.03])

  return (
    <div
      ref={ref}
      className="sticky"
      style={{ top: `calc(5rem + ${index * 28}px)` }}
    >
      <motion.div
        style={{ scale }}
        className="h-[85vh] w-full origin-top overflow-y-auto rounded-[60px] border-2 border-black/15 bg-white p-8 shadow-xl md:p-12"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline gap-4 md:gap-8">
            <span className="font-display text-5xl text-black/30 md:text-6xl">
              {project.number}
            </span>
            <div>
              <span className="block text-xs font-medium uppercase tracking-widest text-muted">
                {project.category}
              </span>
              <h3 className="font-display text-3xl md:text-5xl">{project.name}</h3>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-transform duration-300 hover:scale-105"
          >
            Live project
          </a>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto">
          {project.media.map((m, i) => (
            <MediaTile
              key={i}
              {...m}
              className="h-[50vh] max-h-[520px] w-auto rounded-3xl"
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="relative -mt-16 w-full rounded-t-[60px] bg-white px-6 pb-24 pt-24 md:px-12">
      <FadeIn>
        <h2 className="font-display text-[clamp(3rem,12vw,160px)] leading-none tracking-[-2px]">
          Projects.
        </h2>
      </FadeIn>

      <div className="relative mt-16">
        {projects.map((project, i) => (
          <div key={project.number} className="pb-8">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
