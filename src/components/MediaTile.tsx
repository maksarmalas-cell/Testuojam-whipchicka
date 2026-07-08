import type { MediaItem } from '../content'

type MediaTileProps = MediaItem & {
  className?: string
  style?: React.CSSProperties
}

const VIDEO_EXTENSIONS = ['.mp4', '.webm']

export default function MediaTile({ src, alt, className, style }: MediaTileProps) {
  const isVideo = VIDEO_EXTENSIONS.some((ext) => src.toLowerCase().endsWith(ext))
  const base = 'aspect-[9/16] flex-shrink-0 object-cover grayscale contrast-125'

  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className={`${base} ${className ?? ''}`}
        style={style}
        aria-label={alt}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${base} ${className ?? ''}`}
      style={style}
      loading="lazy"
    />
  )
}
