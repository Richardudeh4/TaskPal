import { motion, useMotionValue, useSpring } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { useReducedMotion } from '../../lib/useReducedMotion'

type Props = { children: ReactNode; className?: string }

const MAX_DEG = 6

/** A bento card that tilts toward the cursor (perspective 900px), lifts 4px and carries a teal light spot. */
export function TiltCard({ children, className = '' }: Props) {
  const reduced = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 18 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    if (reduced || e.pointerType !== 'mouse') return
    ry.set((px - 0.5) * 2 * MAX_DEG)
    rx.set(-(py - 0.5) * 2 * MAX_DEG)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-lg border border-hairline bg-surface shadow-card transition-shadow duration-200 hover:shadow-raised ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: 'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(20,184,166,0.10), transparent 70%)' }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}
