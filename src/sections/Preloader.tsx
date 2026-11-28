import { motion, useAnimate } from 'motion/react'
import { useEffect, useId } from 'react'
import { CHECK_PATH, RING_PATH } from '../components/ui/BrandMark'

const ease = [0.22, 1, 0.36, 1] as const
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

/**
 * First-visit intro (≤1.4s): the ring draws clockwise, the moment dot pops, the check draws,
 * then the mark flies into the nav logo slot (measured shared-element move) as the page fades in.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const id = useId()
  const [scope, animate] = useAnimate<HTMLDivElement>()

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      await wait(950)
      const slot = document.getElementById('nav-mark-slot')
      const mark = scope.current?.querySelector<HTMLElement>('[data-mark]')
      if (!cancelled && slot && mark && scope.current) {
        const to = slot.getBoundingClientRect()
        const from = mark.getBoundingClientRect()
        await Promise.all([
          animate(
            mark,
            {
              x: to.left + to.width / 2 - (from.left + from.width / 2),
              y: to.top + to.height / 2 - (from.top + from.height / 2),
              scale: to.width / from.width,
            },
            { duration: 0.45, ease },
          ),
          animate(scope.current, { backgroundColor: 'rgba(247,248,250,0)' }, { duration: 0.45, ease }),
        ])
      }
      if (!cancelled) onDone()
    }
    run()
    return () => {
      cancelled = true
    }
  }, [animate, onDone, scope])

  return (
    <motion.div
      ref={scope}
      className="fixed inset-0 z-[70] grid place-items-center"
      style={{ backgroundColor: 'rgba(247,248,250,1)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      aria-hidden="true"
    >
      <span data-mark className="block size-28">
        <svg viewBox="0 0 1024 1024" className="size-full">
          <defs>
            <linearGradient id={id} x1="230" y1="820" x2="800" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#0F766E" />
              <stop offset="1" stopColor="#14B8A6" />
            </linearGradient>
          </defs>
          <motion.path
            d={RING_PATH}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth="96"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          />
          <motion.circle
            cx="724.1"
            cy="299.9"
            r="54"
            fill="#FFFFFF"
            stroke="#14B8A6"
            strokeWidth="14"
            style={{ transformOrigin: '724.1px 299.9px', transformBox: 'view-box' }}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.15, 1] }}
            transition={{ duration: 0.3, delay: 0.6, times: [0, 0.6, 1] }}
          />
          <motion.path
            d={CHECK_PATH}
            fill="none"
            stroke="#0F766E"
            strokeWidth="58"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease, delay: 0.65 }}
          />
        </svg>
      </span>
    </motion.div>
  )
}
