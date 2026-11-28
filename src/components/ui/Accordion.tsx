import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'

export type AccordionItem = { q: string; a: string }

const ease = [0.22, 1, 0.36, 1] as const

function Row({ item, open, onToggle }: { item: AccordionItem; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <motion.div layout="position" className="border-b border-hairline">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className={`text-lg font-medium transition-colors duration-200 md:text-xl ${open ? 'text-brand' : 'text-text'}`}>{item.q}</span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3, ease }}
            className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${open ? 'border-brand bg-brand-tint text-brand' : 'border-hairline text-text-dim'}`}
          >
            <svg viewBox="0 0 16 16" className="size-4">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-[60ch] pb-6 text-base leading-relaxed text-text-dim md:text-[17px]">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t border-hairline">
      {items.map((item, i) => (
        <Row key={item.q} item={item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  )
}
