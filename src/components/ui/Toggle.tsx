import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type Option<T extends string> = { value: T; label: string; extra?: ReactNode }

type Props<T extends string> = {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  label: string
}

/** Segmented control with a sliding teal pill (shared layout animation). */
export function Toggle<T extends string>({ options, value, onChange, label }: Props<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full border border-hairline bg-surface p-1 shadow-card">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`relative flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200 ${active ? 'text-white' : 'text-text-dim hover:text-text'}`}
          >
            {active && (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{o.label}</span>
            {o.extra ? <span className="relative">{o.extra}</span> : null}
          </button>
        )
      })}
    </div>
  )
}
