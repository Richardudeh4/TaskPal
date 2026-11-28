import { motion, type Variants } from 'motion/react'
import { Fragment } from 'react'
import { useReducedMotion } from '../../lib/useReducedMotion'

type Word = { text: string; accent: boolean }

/** "Never miss the *moment.*" → words, with *wrapped* words marked as accents (may span words). */
function parseTitle(text: string): Word[] {
  let inAccent = false
  return text.split(/\s+/).filter(Boolean).map((raw) => {
    if (raw.startsWith('*')) inAccent = true
    const accent = inAccent
    if (raw.endsWith('*')) inAccent = false
    return { text: raw.replace(/\*/g, ''), accent }
  })
}

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
  /** Control the reveal manually instead of on viewport entry. */
  play?: boolean
  delay?: number
}

const spring = { type: 'spring', stiffness: 140, damping: 16 } as const

export function KineticTitle({ text, as: Tag = 'h2', className = '', id, play, delay = 0 }: Props) {
  const reduced = useReducedMotion()
  const words = parseTitle(text)
  const plain = words.map((w) => w.text).join(' ')

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.06, delayChildren: delay } },
  }
  const word: Variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }
    : { hidden: { y: '110%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: spring } }

  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, amount: 0.4 } }
      : { animate: play ? 'show' : 'hidden' }

  return (
    <Tag id={id} className={`font-serif font-normal tracking-[-0.01em] text-text ${className}`}>
      <span className="sr-only">{plain}</span>
      <motion.span aria-hidden="true" className="block" initial="hidden" variants={container} {...trigger}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pr-[0.06em] pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span variants={word} className={`inline-block will-change-transform ${w.accent ? 'italic text-brand' : ''}`}>
                {w.text}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
