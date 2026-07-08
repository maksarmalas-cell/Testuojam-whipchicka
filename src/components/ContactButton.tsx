import { brand } from '../content'

type ContactButtonProps = {
  label?: string
  className?: string
  invert?: boolean
}

export default function ContactButton({
  label = 'Contact Us',
  className,
  invert = false,
}: ContactButtonProps) {
  const base = invert
    ? 'bg-white text-ink hover:scale-105'
    : 'bg-ink text-white hover:scale-105'

  return (
    <a
      href={`mailto:${brand.email}`}
      className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium transition-transform duration-300 ${base} ${className ?? ''}`}
    >
      {label}
    </a>
  )
}
