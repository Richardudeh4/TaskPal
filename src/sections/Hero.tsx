import { motion, useAnimationFrame, useScroll } from 'motion/react'
import { lazy, useRef } from 'react'
import { BrandMark, PlayIcon } from '../components/ui/BrandMark'
import { KineticTitle } from '../components/ui/KineticTitle'
import { LazyCanvas } from '../components/ui/LazyCanvas'
import { MagneticButton } from '../components/ui/MagneticButton'
import { scrollToTarget } from '../lib/lenis'
import { pointer } from '../lib/pointer'
import { PLAY_URL } from '../lib/site'
import { useReducedMotion } from '../lib/useReducedMotion'

const HeroScene = lazy(() => import('../components/three/HeroScene'))
const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })

  // Dot grid parallax and the cursor glow share motion's frame loop.
  const state = useRef({ gx: 0, gy: 0, cx: 0, cy: 0, over: false })
  useAnimationFrame(() => {
    if (reduced) return
    const s = state.current
    s.gx += (pointer.x * 12 - s.gx) * 0.06
    s.gy += (-pointer.y * 12 - s.gy) * 0.06
    if (grid.current) grid.current.style.transform = `translate3d(${s.gx}px, ${s.gy}px, 0)`
    const el = stage.current
    const g = glow.current
    if (el && g) {
      const r = el.getBoundingClientRect()
      s.cx += (pointer.clientX - r.left - s.cx) * 0.1
      s.cy += (pointer.clientY - r.top - s.cy) * 0.1
      g.style.transform = `translate3d(${s.cx - 140}px, ${s.cy - 140}px, 0)`
    }
  })

  const setOver = (over: boolean) => {
    state.current.over = over
    if (glow.current) glow.current.style.opacity = over && !reduced ? '1' : '0'
  }

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" className="relative isolate min-h-svh overflow-hidden">
      {/* aurora */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora-a absolute -right-[10%] -top-[20%] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(20,184,166,0.16),transparent)] blur-3xl" />
        <div className="aurora-b absolute -bottom-[30%] -left-[15%] size-[65vmax] rounded-full bg-[radial-gradient(closest-side,rgba(125,211,252,0.12),transparent)] blur-3xl" />
        <div
          ref={grid}
          className="absolute -inset-8 opacity-25"
          style={{ backgroundImage: 'radial-gradient(#CBD5E1 1.2px, transparent 1.2px)', backgroundSize: '48px 48px' }}
        />
      </div>

      {/* 3D stage: right half on desktop, behind the copy on mobile */}
      <div
        ref={stage}
        onPointerEnter={() => setOver(true)}
        onPointerLeave={() => setOver(false)}
        className="absolute inset-0 overflow-hidden md:left-[44%]"
      >
        <LazyCanvas
          className="size-full"
          fallback={<img src="/brand/mark.svg" alt="" className="absolute left-1/2 top-[30%] w-40 -translate-x-1/2 -translate-y-1/2 opacity-90 md:top-1/2 md:w-72" />}
        >
          <HeroScene progress={scrollYProgress} />
        </LazyCanvas>
        <div
          ref={glow}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 size-[280px] rounded-full opacity-0 transition-opacity duration-300"
          style={{ background: 'radial-gradient(closest-side, rgba(20,184,166,0.08), transparent)' }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-[1200px] items-end px-6 pb-14 pt-32 md:items-center md:pb-0">
        <div className="mx-auto max-w-[620px] text-center md:mx-0 md:w-[54%] md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand"
          >
            <BrandMark size={14} />
            Reminders that never miss
          </motion.span>
          <KineticTitle
            as="h1"
            id="hero-title"
            text="Never miss the *moment.*"
            delay={0.2}
            className="mt-6 text-[72px] leading-[0.95] md:text-[96px] lg:text-[112px]"
          />
          <motion.p
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
            className="mx-auto mt-6 max-w-[34ch] text-lg leading-relaxed text-text-dim md:mx-0 md:text-xl"
          >
            Your day is planned around the moments that matter. When a meeting starts, one tap and you're in.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row md:items-center"
          >
            <MagneticButton href={PLAY_URL} size="lg">
              <PlayIcon />
              Get it on Google Play
            </MagneticButton>
            <a
              href="#how"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#how')
              }}
              className="rounded-full px-4 py-3 text-[15px] font-medium text-brand transition-colors duration-200 hover:text-brand-pressed"
            >
              See how it works ↓
            </a>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.85 }}
            className="mt-5 text-sm text-text-faint"
          >
            No account needed · Works offline · iPhone coming soon
          </motion.p>
        </div>
      </div>

      {/* text equivalent of the 3D notification cards */}
      <ul className="sr-only">
        <li>Design review in 5 min · Today · 2:55 PM · Join</li>
        <li>Standup · now · Zoom · Passcode copied when you join</li>
        <li>Tomorrow · 9:00 AM</li>
      </ul>

      <div aria-hidden="true" className="absolute bottom-6 left-1/2 z-10 hidden h-10 w-px -translate-x-1/2 overflow-hidden bg-hairline md:block">
        <span className="scroll-cue absolute left-1/2 top-0 size-[5px] -translate-x-1/2 rounded-full bg-brand-bright" />
      </div>
    </section>
  )
}
