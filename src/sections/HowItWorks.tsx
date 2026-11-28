import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { lazy, useEffect, useRef, useState } from 'react'
import { RING_PATH } from '../components/ui/BrandMark'
import { KineticTitle } from '../components/ui/KineticTitle'
import { LazyCanvas } from '../components/ui/LazyCanvas'
import { screenImageUrl, type AppScreen } from '../lib/screens'
import { useInView } from '../lib/useInView'
import { useMediaQuery } from '../lib/useReducedMotion'

const HowScene = lazy(() => import('../components/three/HowScene'))

type Chapter = { title: string; body: string; screen: AppScreen }

const CHAPTERS: Chapter[] = [
  { title: 'Bring your *calendar?*', body: 'TaskPal reads your calendar on this phone and picks out meeting links. Nothing is uploaded.', screen: 'home' },
  { title: 'Set up one-tap *Join.*', body: 'TaskPal spots the link and puts a Join button right on the reminder. Join opens Zoom, Meet or Teams and copies the passcode for you.', screen: 'join' },
  { title: 'Just say it. TaskPal *plans* it.', body: "Type or say what's coming up. TaskPal turns it into an event, task or reminder with the right time and alerts.", screen: 'quick-add' },
  { title: 'Make reminders *bulletproof.*', body: 'TaskPal fires right on the minute, 5 minutes before and at the start. At a real meeting, the reminder comes back in 2 minutes, up to 5 times.', screen: 'briefing' },
]

const DEG = Math.PI / 180
const tip = (p: number) => {
  const a = (-13 + p * 296) * DEG
  return { x: 512 + 300 * Math.cos(a), y: 512 + 300 * Math.sin(a) }
}

/** Mobile: a CSS phone showing the chapter's screen, swapped in when the chapter scrolls into view. */
function PhoneImage({ screen }: { screen: AppScreen }) {
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, rootMargin: '200px 0px' })
  const [src, setSrc] = useState<string | null>(null)
  useEffect(() => {
    if (!inView) return
    let live = true
    screenImageUrl(screen).then((url) => live && setSrc(url))
    return () => {
      live = false
    }
  }, [inView, screen])
  return (
    <div ref={ref} className="mx-auto w-[200px] [perspective:900px]">
      <div className="rounded-[34px] bg-[#E9ECEF] p-[7px] shadow-raised [transform:rotateY(-12deg)_rotateX(4deg)]">
        <div className="aspect-[540/1170] overflow-hidden rounded-[28px] bg-[#05070A]">
          {src && (
            <motion.img
              key={src}
              src={src}
              alt=""
              className="size-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const section = useRef<HTMLElement>(null)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(v * CHAPTERS.length)))))

  const dotX = useTransform(scrollYProgress, (p) => tip(p).x)
  const dotY = useTransform(scrollYProgress, (p) => tip(p).y)

  return (
    <section ref={section} id="how" aria-labelledby="how-title" className="relative bg-surface lg:h-[400vh]">
      <h2 id="how-title" className="sr-only">How it works</h2>
      <div className="mx-auto max-w-[1200px] px-6 lg:grid lg:h-full lg:grid-cols-2 lg:gap-12">
        <div className="py-24 lg:py-0">
          <p className="mb-10 text-xs font-semibold uppercase tracking-[0.12em] text-brand lg:hidden">How it works</p>
          {CHAPTERS.map((c, i) => (
            <article
              key={c.title}
              className={`flex flex-col justify-center transition-opacity duration-500 ease-out-expo lg:h-screen ${i > 0 ? 'mt-24 lg:mt-0' : ''} ${desktop && active !== i ? 'opacity-30' : 'opacity-100'}`}
            >
              {!desktop && <PhoneImage screen={c.screen} />}
              <div className="mt-10 text-center lg:mt-0 lg:text-left">
                <span className="text-sm font-medium tabular-nums text-text-faint">0{i + 1} / 04</span>
                <KineticTitle text={c.title} as="h3" className="mt-3 text-[40px] leading-[1.02] md:text-[48px]" />
                <p className="mx-auto mt-5 max-w-[42ch] text-lg leading-relaxed text-text-dim lg:mx-0">{c.body}</p>
              </div>
            </article>
          ))}
        </div>

        {desktop && (
          <div className="relative">
            <div className="sticky top-0 flex h-screen items-center">
              <div className="absolute left-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">How it works</span>
                <svg viewBox="0 0 1024 1024" className="size-20" aria-hidden="true">
                  <path d={RING_PATH} fill="none" stroke="#E2E8F0" strokeWidth="64" strokeLinecap="round" />
                  <motion.path d={RING_PATH} fill="none" stroke="#14B8A6" strokeWidth="64" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
                  <motion.circle r="58" fill="#fff" stroke="#14B8A6" strokeWidth="18" style={{ cx: dotX, cy: dotY }} />
                </svg>
                <span className="font-serif text-2xl tabular-nums text-text">
                  {active + 1}
                  <span className="text-text-faint">/4</span>
                </span>
              </div>
              <LazyCanvas
                className="ml-auto h-[86vh] w-[86%]"
                fov={32}
                cameraZ={8}
                fallback={<div className="absolute inset-0 grid place-items-center"><PhoneImage screen={CHAPTERS[active].screen} /></div>}
              >
                <HowScene progress={scrollYProgress} />
              </LazyCanvas>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
