import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { KineticTitle } from '../components/ui/KineticTitle'
import { Reveal, RevealItem } from '../components/ui/Reveal'
import { TiltCard } from '../components/ui/TiltCard'
import { useInView } from '../lib/useInView'
import { useReducedMotion } from '../lib/useReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const

/** Steps through `steps` phases with the given durations (ms) while `running`. */
function usePhase(durations: number[], running: boolean) {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setPhase((p) => (p + 1) % durations.length), durations[phase])
    return () => window.clearTimeout(t)
  }, [phase, running, durations])
  return phase
}

function Card({ title, body, children, className = '' }: { title: string; body: string; children: ReactNode; className?: string }) {
  return (
    <TiltCard className={`flex flex-col ${className}`}>
      <div className="flex h-full flex-col p-7">
        <div className="flex min-h-[170px] flex-1 items-center justify-center">{children}</div>
        <h3 className="mt-6 font-serif text-[28px] leading-tight text-text">{title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-text-dim">{body}</p>
      </div>
    </TiltCard>
  )
}

const JOIN_STEPS = [700, 1100, 1300, 1800]

function JoinDemo({ running }: { running: boolean }) {
  const reduced = useReducedMotion()
  const phase = usePhase(JOIN_STEPS, running && !reduced)
  const p = reduced ? 3 : phase
  return (
    <div className="relative h-[170px] w-full max-w-[380px]">
      <AnimatePresence>
        {p >= 1 && (
          <motion.div
            key="note"
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-x-0 top-4 flex items-center gap-3 rounded-md border border-hairline bg-surface px-4 py-3.5 shadow-raised"
          >
            <span className="h-10 w-1 rounded-full bg-brand" />
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-text">Design review in 5 min</span>
              <span className="mt-0.5 block text-[13px] text-text-faint">Today · 2:55 PM · Zoom</span>
            </span>
            <motion.span
              animate={p === 2 ? { scale: [1, 1.08, 1], boxShadow: ['0 0 0 0 rgba(20,184,166,0.5)', '0 0 0 10px rgba(20,184,166,0)', '0 0 0 0 rgba(20,184,166,0)'] } : { scale: 1 }}
              transition={{ duration: 0.9, ease }}
              className="rounded-full bg-brand px-4 py-1.5 text-[13px] font-semibold text-white"
            >
              Join
            </motion.span>
          </motion.div>
        )}
        {p >= 3 && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-text px-4 py-2 text-[13px] font-medium text-white shadow-raised"
          >
            <svg viewBox="0 0 16 16" className="size-3.5 text-brand-bright" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Passcode copied
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function BriefingDemo({ running }: { running: boolean }) {
  const reduced = useReducedMotion()
  const phase = usePhase([2600, 2600], running && !reduced)
  const night = phase === 1
  return (
    <div className="relative h-[150px] w-[220px]">
      <div className="absolute inset-x-0 top-0 h-[122px] overflow-hidden">
      <svg viewBox="0 0 220 130" className="absolute inset-0 h-[130px] w-[220px]" aria-hidden="true">
        <path d="M20 120 A90 90 0 0 1 200 120" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="4 6" />
        <line x1="10" y1="120" x2="210" y2="120" stroke="#E2E8F0" strokeWidth="2" />
      </svg>
      <motion.div
        className="absolute left-0 top-0 size-full"
        animate={{ rotate: night ? 180 : 0 }}
        transition={{ duration: 1.6, ease }}
        style={{ transformOrigin: '110px 120px' }}
      >
        <span className="absolute left-[95px] top-[15px] grid size-[30px] place-items-center rounded-full bg-[#FDE68A] shadow-[0_0_24px_rgba(253,230,138,0.9)]" />
        <span className="absolute left-[95px] top-[195px] size-[30px] rotate-180">
          <svg viewBox="0 0 30 30" className="size-full" aria-hidden="true">
            <path d="M20 4a12 12 0 1 0 6 18A10 10 0 0 1 20 4Z" fill="#0F766E" />
          </svg>
        </span>
      </motion.div>
      </div>
      <AnimatePresence mode="wait">
        <motion.span
          key={night ? 'eve' : 'morn'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-x-0 bottom-0 text-center text-xs font-medium text-text-faint"
        >
          {night ? "Tomorrow's plan" : "Today's plan"}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function RepeatsDemo({ running }: { running: boolean }) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className={`flex gap-2 ${running ? '' : 'paused'}`}>
      {days.map((d, i) => (
        <span
          key={i}
          className="day-dot grid size-9 place-items-center rounded-full bg-surface-muted text-[13px] font-semibold text-text-faint"
          style={{ animationDelay: `${i * 0.18}s` }}
        >
          {d}
        </span>
      ))}
    </div>
  )
}

function ListsDemo({ running }: { running: boolean }) {
  const reduced = useReducedMotion()
  const phase = usePhase([1400, 2400], running && !reduced)
  const stacked = reduced || phase === 1
  const lists = [
    { name: 'Work', color: '#0F766E' },
    { name: 'Home', color: '#7DD3FC' },
    { name: 'Family', color: '#F59E0B' },
  ]
  return (
    <div className="relative h-[130px] w-[200px]">
      {lists.map((l, i) => (
        <motion.div
          key={l.name}
          className="absolute left-0 flex items-center gap-3"
          animate={stacked ? { x: 0, y: 10 + i * 40 } : { x: 60 + i * 26, y: 50 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.06 }}
        >
          <span className="size-4 rounded-full ring-4 ring-white" style={{ background: l.color }} />
          <motion.span
            animate={{ opacity: stacked ? 1 : 0, width: stacked ? 120 : 0 }}
            transition={{ duration: 0.5, ease, delay: stacked ? 0.15 + i * 0.06 : 0 }}
            className="overflow-hidden whitespace-nowrap rounded-full bg-surface-muted px-3 py-1 text-[13px] font-medium text-text"
          >
            {l.name}
          </motion.span>
        </motion.div>
      ))}
    </div>
  )
}

function UndoDemo({ running }: { running: boolean }) {
  const reduced = useReducedMotion()
  const phase = usePhase([1400, 1500, 900], running && !reduced)
  const deleted = !reduced && phase >= 1
  return (
    <div className="relative h-[130px] w-full max-w-[260px]">
      <AnimatePresence>
        {!deleted && (
          <motion.div
            key="item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.45, ease }}
            className="absolute inset-x-0 top-4 flex items-center gap-3 rounded-md border border-hairline bg-surface px-4 py-3 shadow-card"
          >
            <span className="size-4 rounded-full border-2 border-border" />
            <span className="text-[14px] font-medium text-text">Call the dentist</span>
          </motion.div>
        )}
        {deleted && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="absolute inset-x-0 bottom-3 flex items-center justify-between rounded-full bg-text px-4 py-2.5 text-[13px] text-white shadow-raised"
          >
            Deleted
            <motion.span
              animate={phase === 2 ? { scale: [1, 0.9, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="font-semibold text-brand-bright"
            >
              Undo
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PROMPT = 'Dentist Thursday 4:30pm, remind me an hour before'

function QuickAddDemo({ running }: { running: boolean }) {
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const [cycle, setCycle] = useState(0)
  const done = reduced || typed >= PROMPT.length
  const [morphed, setMorphed] = useState(false)

  useEffect(() => {
    if (!running || reduced) return
    if (typed < PROMPT.length) {
      const t = window.setTimeout(() => setTyped((n) => n + 1), 35)
      return () => window.clearTimeout(t)
    }
    const m = window.setTimeout(() => setMorphed(true), 550)
    const r = window.setTimeout(() => {
      setMorphed(false)
      setTyped(0)
      setCycle((c) => c + 1)
    }, 6000 - PROMPT.length * 35)
    return () => {
      window.clearTimeout(m)
      window.clearTimeout(r)
    }
  }, [running, reduced, typed, cycle])

  const show = reduced || (done && morphed)

  return (
    <div className="flex min-h-[150px] w-full max-w-[560px] items-center">
      <AnimatePresence mode="popLayout" initial={false}>
        {!show ? (
          <motion.div
            key={`input-${cycle}`}
            layoutId="qa"
            exit={{ opacity: 0, filter: 'blur(4px)' }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="flex w-full items-center gap-3 rounded-full border border-border bg-surface px-5 py-4 shadow-card"
          >
            <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-brand" aria-hidden="true">
              <path d="M10 2l1.6 4.4L16 8l-4.4 1.6L10 14l-1.6-4.4L4 8l4.4-1.6L10 2Z" fill="currentColor" />
            </svg>
            <span className="min-w-0 flex-1 truncate text-[15px] text-text">
              {PROMPT.slice(0, typed)}
              <span className="caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-brand-bright" />
            </span>
          </motion.div>
        ) : (
          <motion.div
            key={`card-${cycle}`}
            layoutId="qa"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="w-full rounded-lg border border-hairline bg-surface p-5 shadow-raised"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Reminder</span>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[15px]">
              {['Dentist', 'Thu', '4:30 PM', 'Reminder 1 hr before'].map((chip, i) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.07 }}
                  className={i === 0 ? 'font-semibold text-text' : 'rounded-full bg-brand-tint px-3 py-1 text-[13px] font-medium text-brand'}
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Demo({ children }: { children: (running: boolean) => ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ amount: 0.3 })
  return (
    <div ref={ref} className="flex w-full justify-center" aria-hidden="true">
      {children(inView)}
    </div>
  )
}

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto max-w-[1200px] px-6 py-28 md:py-36">
      <KineticTitle id="features-title" text="Your day, *on time.*" className="text-center text-[52px] leading-none md:text-[80px]" />
      <Reveal className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <RevealItem className="md:col-span-2">
          <Card title="One-tap Join." body="Zoom · Meet · Teams. The passcode is copied when you join." className="h-full">
            <Demo>{(r) => <JoinDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
        <RevealItem>
          <Card title="Morning & evening briefings." body="See today's plan when you wake up, and tomorrow's before bed." className="h-full">
            <Demo>{(r) => <BriefingDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
        <RevealItem>
          <Card title="Repeats that just work." body="Daily, weekly, every weekday, or your own pattern." className="h-full">
            <Demo>{(r) => <RepeatsDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
        <RevealItem>
          <Card title="Lists for everything." body="Work, home, family. Colour-coded and tidy." className="h-full">
            <Demo>{(r) => <ListsDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
        <RevealItem>
          <Card title="Undo anything." body="Deleted by mistake? One tap brings it back." className="h-full">
            <Demo>{(r) => <UndoDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
        <RevealItem className="md:col-span-2 lg:col-span-3">
          <Card title="AI quick-add." body="Type or say what's coming up. TaskPal turns it into an event, task or reminder with the right time and alerts." className="h-full">
            <Demo>{(r) => <QuickAddDemo running={r} />}</Demo>
          </Card>
        </RevealItem>
      </Reveal>
    </section>
  )
}
