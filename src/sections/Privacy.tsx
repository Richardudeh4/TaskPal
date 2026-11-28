import { lazy, type ReactNode } from 'react'
import { BrandMark } from '../components/ui/BrandMark'
import { KineticTitle } from '../components/ui/KineticTitle'
import { LazyCanvas } from '../components/ui/LazyCanvas'
import { Reveal, RevealItem } from '../components/ui/Reveal'

const PrivacyScene = lazy(() => import('../components/three/PrivacyScene'))

const icon = 'size-6 text-brand'
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const POINTS: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Nothing is uploaded.',
    body: 'Calendar reading happens on the device.',
    icon: (
      <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" {...stroke} />
        <path d="M9.5 12.5l1.8 1.8 3.4-3.6" {...stroke} />
      </svg>
    ),
  },
  {
    title: 'No account needed.',
    body: 'TaskPal works fully offline. Sign in only if you want sync.',
    icon: (
      <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
        <circle cx="12" cy="8.5" r="3.5" {...stroke} />
        <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5M4 4l16 16" {...stroke} />
      </svg>
    ),
  },
  {
    title: 'Only what you plan.',
    body: 'TaskPal only alerts you for things you plan.',
    icon: (
      <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
        <path d="M12 3.5c-3.3 0-5.5 2.5-5.5 5.7v3.3L5 15.5h14l-1.5-3V9.2c0-3.2-2.2-5.7-5.5-5.7ZM9.8 18.5a2.3 2.3 0 0 0 4.4 0" {...stroke} />
      </svg>
    ),
  },
]

export function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="mx-auto max-w-[1100px] px-6 py-28 text-center md:py-36">
      <LazyCanvas
        className="mx-auto size-[240px]"
        cameraZ={6.2}
        fallback={<BrandMark size={120} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />}
      >
        <PrivacyScene />
      </LazyCanvas>
      <KineticTitle id="privacy-title" text="Your calendar stays on *your* phone." className="mx-auto mt-8 max-w-[14ch] text-[48px] leading-[1] md:text-[72px]" />
      <Reveal className="mt-16 grid gap-10 text-left md:grid-cols-3 md:gap-8">
        {POINTS.map((p) => (
          <RevealItem key={p.title} className="border-t border-hairline pt-6">
            {p.icon}
            <h3 className="mt-4 text-lg font-semibold text-text">{p.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-text-dim">{p.body}</p>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  )
}
