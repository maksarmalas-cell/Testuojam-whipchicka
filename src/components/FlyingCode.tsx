import { useEffect, useRef } from 'react'

// Motion-design-flavored tokens — reads as "this studio lives in After
// Effects and code", not a generic Matrix rain.
const TOKENS = [
  'opacity 0 -> 1',
  'ease: circOut',
  'keyframe(12, 0.4)',
  'render(scene)',
  '<Comp name="ad" />',
  'duration: 0.8s',
  '// scene_04.aep',
  'loop = true',
  'transform: translateY(0)',
  '24fps',
  'export("mp4")',
  'requestAnimationFrame',
  'fadeIn(500)',
  'ease-in-out',
  'compose(layers)',
  'timeline.seek(0)',
  'const ad = render()',
  'precomp("hero")',
  'blend: screen',
  'null.position',
  'stagger: 0.2',
  'onEnded -> replay()',
]

type Particle = {
  text: string
  x: number
  y: number
  speed: number
  opacity: number
  size: number
}

export default function FlyingCode({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frameId: number

    const spawn = (): Particle => ({
      text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
      x: Math.random() * width,
      y: height + Math.random() * 40,
      speed: 0.12 + Math.random() * 0.22,
      opacity: 0.06 + Math.random() * 0.14,
      size: 11 + Math.random() * 5,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = window.devicePixelRatio || 1
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = Array.from({ length: 46 }, () => ({ ...spawn(), y: Math.random() * height }))
    }

    resize()
    window.addEventListener('resize', resize)

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.font = `${p.size}px "JetBrains Mono", ui-monospace, monospace`
        ctx.fillStyle = `rgba(12, 12, 12, ${p.opacity})`
        ctx.fillText(p.text, p.x, p.y)
        p.y -= p.speed
        if (p.y < -20) {
          Object.assign(p, spawn())
        }
      }
      frameId = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
    </div>
  )
}
