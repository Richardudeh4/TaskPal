import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { lazy, useRef, useState } from 'react'
import { BrandMark, PlayIcon } from '../components/ui/BrandMark'
import { KineticTitle } from '../components/ui/KineticTitle'
import { LazyCanvas } from '../components/ui/LazyCanvas'
import { MagneticButton } from '../components/ui/MagneticButton'
import { CLOSE } from '../lib/close'
import { PLAY_URL } from '../lib/site'
import { useReducedMotion } from '../lib/useReducedMotion'

const FinalScene = lazy(() => import('../components/three/FinalScene'))
const ease = [0.22, 1, 0.36, 1] as const

export function FinalCTA() {
  const section = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const [revealed, setRevealed] = useState(false)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v >= CLOSE.copy) setRevealed(true)
  })
  const show = reduced || revealed

  return (
    <section ref={section} aria-labelledby="final-title" className="relative h-[220vh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-end overflow-hidden pb-[max(10vh,env(safe-area-inset-bottom))]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_38%,rgba(20,184,166,0.10),transparent)]" />
        <LazyCanvas
          className="absolute! inset-0"
          fallback={<BrandMark size={200} className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2" />}
        >
          <FinalScene progress={scrollYProgress} />
        </LazyCanvas>
        <div className="relative z-10 px-6 text-center">
          <KineticTitle id="final-title" text="Watch the loop *close.*" play={show} className="text-[56px] leading-[0.95] md:text-[96px]" />
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={show ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 24, filter: 'blur(6px)' }}
            transition={{ duration: 0.8, ease, delay: show ? 0.35 : 0 }}
            className="flex flex-col items-center"
          >
            <p className="mt-5 text-lg text-text-dim md:text-xl">Start planning in under a minute.</p>
            <MagneticButton href={PLAY_URL} size="lg" className="mt-8">
              <PlayIcon />
              Get it on Google Play
            </MagneticButton>
            <p className="mt-4 text-sm text-text-faint">iPhone coming soon</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
