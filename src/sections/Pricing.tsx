import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { KineticTitle } from '../components/ui/KineticTitle'
import { MagneticButton } from '../components/ui/MagneticButton'
import { Reveal, RevealItem } from '../components/ui/Reveal'
import { Toggle } from '../components/ui/Toggle'
import { PLAY_URL } from '../lib/site'

type Billing = 'monthly' | 'yearly'

const FREE = ['Unlimited reminders and meetings', 'One-tap Join', 'Repeats', 'Morning & evening briefings', 'Up to 3 lists', '5 AI quick-adds a month']
const PRO = [
  'Backup alerts from our server',
  'Sync & backup across your devices',
  'Plenty of AI quick-adds every day',
  'Share items and lists with family or teammates',
  'Unlimited lists',
]

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Each digit rolls like an odometer when the value changes. */
function Odometer({ value }: { value: string }) {
  return (
    <span className="inline-flex overflow-hidden tabular-nums" aria-hidden="true">
      <AnimatePresence initial={false} mode="popLayout">
        {value.split('').map((ch, i) => {
          const pos = value.length - i
          if (!/\d/.test(ch)) {
            return (
              <motion.span layout key={`sep-${pos}`} className="inline-block">
                {ch}
              </motion.span>
            )
          }
          const d = Number(ch)
          return (
            <motion.span
              layout
              key={`d-${pos}`}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="relative inline-block h-[1em] overflow-hidden leading-none"
            >
              <span className="invisible">0</span>
              <motion.span
                className="absolute inset-x-0 top-0 flex flex-col"
                animate={{ y: `${-d * 10}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              >
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n} className="block h-[1em] leading-none">
                    {n}
                  </span>
                ))}
              </motion.span>
            </motion.span>
          )
        })}
      </AnimatePresence>
    </span>
  )
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('yearly')
  const yearly = billing === 'yearly'
  const price = yearly ? '29.99' : '3.99'

  return (
    <section id="pro" aria-labelledby="pro-title" className="bg-surface">
      <div className="mx-auto max-w-[1100px] px-6 py-28 md:py-36">
        <div className="text-center">
          <KineticTitle id="pro-title" text="Never miss *what matters.*" className="text-[48px] leading-[1] md:text-[76px]" />
          <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-text-dim">
            TaskPal is free for everything on one phone. TaskPal Pro adds a safety net behind every reminder, and keeps your day with you everywhere.
          </p>
          <div className="mt-10">
            <Toggle<Billing>
              label="Billing period"
              value={billing}
              onChange={setBilling}
              options={[
                { value: 'monthly', label: 'Monthly' },
                {
                  value: 'yearly',
                  label: 'Yearly',
                  extra: <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${yearly ? 'bg-white/20 text-white' : 'bg-brand-tint text-brand'}`}>Save 37%</span>,
                },
              ]}
            />
          </div>
        </div>

        <Reveal className="mt-14 grid items-stretch gap-6 md:grid-cols-2">
          <RevealItem className="order-2 md:order-1">
            <div className="flex h-full flex-col rounded-lg border border-hairline bg-surface p-8 shadow-card">
              <h3 className="font-serif text-[32px] leading-none text-text">Free</h3>
              <p className="mt-6 flex items-baseline gap-1 text-text">
                <span className="font-serif text-[64px] leading-none">$0</span>
              </p>
              <p className="mt-2 h-5 text-sm text-text-faint" />
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-[15px] text-text">
                {FREE.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <MagneticButton href={PLAY_URL} variant="outline" size="lg" className="mt-10 w-full">
                Get TaskPal free
              </MagneticButton>
            </div>
          </RevealItem>

          <RevealItem className="order-1 md:order-2">
            <div className="pro-border flex h-full flex-col rounded-lg bg-surface p-8 shadow-glow">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-serif text-[32px] leading-none text-text">
                  TaskPal <span className="italic text-brand">Pro</span>
                </h3>
                <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand">7-day free trial</span>
              </div>
              <p className="mt-6 flex items-baseline gap-1 text-text">
                <span className="sr-only">{yearly ? '$29.99 per year' : '$3.99 per month'}</span>
                <span className="flex font-serif text-[64px] leading-none">
                  <span aria-hidden="true">$</span>
                  <Odometer value={price} />
                </span>
                <span className="text-base text-text-faint" aria-hidden="true">/{yearly ? 'year' : 'month'}</span>
              </p>
              <p className="mt-2 h-5 text-sm text-text-faint">{yearly ? 'just $2.50/month' : 'or $29.99/year'}</p>
              <p className="mt-8 text-[15px] font-medium text-text">Everything in Free, plus:</p>
              <ul className="mt-3 flex flex-1 flex-col gap-3 text-[15px] text-text">
                {PRO.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <MagneticButton href={PLAY_URL} size="lg" className="mt-10 w-full">
                Start free trial
              </MagneticButton>
            </div>
          </RevealItem>
        </Reveal>

        <p className="mx-auto mt-10 max-w-[60ch] text-center text-[13px] leading-relaxed text-text-faint">
          Billed through Google Play. Cancel anytime. Pro belongs to your account, so it works on all your devices.
        </p>
      </div>
    </section>
  )
}
