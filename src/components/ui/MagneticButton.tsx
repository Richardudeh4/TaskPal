import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'
import { useReducedMotion } from '../../lib/useReducedMotion'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  size?: 'md' | 'lg'
  className?: string
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  ariaLabel?: string
}

const MAX = 8
const LABEL = 3

const styles = {
  primary: 'bg-brand text-white shadow-glow hover:bg-brand-pressed',
  outline: 'bg-surface text-brand ring-1 ring-inset ring-border hover:ring-brand hover:bg-brand-soft',
}
const sizes = { md: 'h-11 px-5 text-[15px]', lg: 'h-14 px-7 text-base' }

/** A CTA that leans toward the cursor (≤8px) while its label counter-moves (≤3px). */
export function MagneticButton({ href, children, variant = 'primary', size = 'md', className = '', onClick, ariaLabel }: Props) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 })
  const lx = useTransform(sx, (v) => (-v / MAX) * LABEL)
  const ly = useTransform(sy, (v) => (-v / MAX) * LABEL)

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    x.set(Math.max(-1, Math.min(1, dx)) * MAX)
    y.set(Math.max(-1, Math.min(1, dy)) * MAX)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 ${styles[variant]} ${sizes[size]} ${className}`}
    >
      <motion.span className="inline-flex items-center gap-2" style={{ x: lx, y: ly }}>
        {children}
      </motion.span>
    </motion.a>
  )
}
