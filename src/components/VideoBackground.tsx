import { useEffect, useRef, useState } from 'react'

type VideoBackgroundProps = {
  src: string
  className?: string
}

const FADE = 0.5
const RESTART_PAUSE = 100

export default function VideoBackground({ src, className }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let frameId: number

    const tick = () => {
      if (video.duration) {
        const t = video.currentTime
        const d = video.duration
        if (t < FADE) {
          setOpacity(Math.min(t / FADE, 1))
        } else if (t > d - FADE) {
          setOpacity(Math.max((d - t) / FADE, 0))
        } else {
          setOpacity(1)
        }
      }
      frameId = requestAnimationFrame(tick)
    }

    const handleEnded = () => {
      setOpacity(0)
      video.pause()
      setTimeout(() => {
        video.currentTime = 0
        video.play().catch(() => {})
      }, RESTART_PAUSE)
    }

    video.addEventListener('ended', handleEnded)
    video.play().catch(() => {})
    frameId = requestAnimationFrame(tick)

    return () => {
      video.removeEventListener('ended', handleEnded)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        autoPlay
        style={{ opacity }}
        className="h-full w-full object-cover grayscale contrast-125 transition-opacity duration-100"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
    </div>
  )
}
