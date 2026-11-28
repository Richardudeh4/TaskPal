import { lazy } from 'react'
import { KineticTitle } from '../components/ui/KineticTitle'
import { LazyCanvas } from '../components/ui/LazyCanvas'
import { Reveal, RevealItem } from '../components/ui/Reveal'
import { useInView } from '../lib/useInView'

const SafetyNetScene = lazy(() => import('../components/three/SafetyNetScene'))

export function SafetyNet() {
  const [ref, inView] = useInView<HTMLDivElement>({ amount: 0.45 })
  return (
    <section aria-labelledby="safety-title" className="bg-brand-soft">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <span className="inline-flex rounded-full bg-brand-tint px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand">TaskPal Pro</span>
          <KineticTitle id="safety-title" text="A second alarm *you never see.*" className="mt-6 text-[48px] leading-[1] md:text-[68px]" />
          <Reveal>
            <RevealItem>
              <p className="mt-7 max-w-[40ch] text-xl leading-relaxed text-text">
                If your phone silences or kills TaskPal's alarm, our server sends a backup alert.
              </p>
            </RevealItem>
            <RevealItem>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-text-dim">
                Android battery savers can delay alarms. TaskPal shows you exactly how to make reminders bulletproof on your phone, and has a backup when they still slip.
              </p>
            </RevealItem>
          </Reveal>
        </div>
        <div ref={ref} className="relative">
          <LazyCanvas
            className="h-[460px] md:h-[560px]"
            fallback={<img src="/brand/mark.svg" alt="" className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2" />}
          >
            <SafetyNetScene play={inView} />
          </LazyCanvas>
          <p className="sr-only">
            Diagram: the phone's alarm is silenced by a battery saver, then a backup alert from the TaskPal server reaches the phone.
          </p>
        </div>
      </div>
    </section>
  )
}
