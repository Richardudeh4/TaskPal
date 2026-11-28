import { useId } from 'react'

export const RING_PATH = 'M804.3,444.5 A300 300 0 1 1 579.5,219.7'
export const CHECK_PATH = 'M414,484 L496,566 L646,416'

type Props = { size?: number | string; className?: string }

/** The TaskPal mark: a ring with a 64° gap at 45°, the moment dot in the gap, and a check. */
export function BrandMark({ size = 28, className }: Props) {
  const id = useId()
  return (
    <svg viewBox="0 0 1024 1024" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="230" y1="820" x2="800" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0F766E" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path d={RING_PATH} fill="none" stroke={`url(#${id})`} strokeWidth="96" strokeLinecap="round" />
      <path d={CHECK_PATH} fill="none" stroke="#0F766E" strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="724.1" cy="299.9" r="54" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="14" />
    </svg>
  )
}

export function PlayIcon({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" focusable="false">
      <path d="M4 2.6c0-.8.9-1.3 1.6-.9l8 5.4c.6.4.6 1.3 0 1.7l-8 5.4c-.7.4-1.6-.1-1.6-.9V2.6Z" fill="currentColor" />
    </svg>
  )
}
