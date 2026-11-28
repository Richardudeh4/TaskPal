import { Accordion, type AccordionItem } from '../components/ui/Accordion'
import { KineticTitle } from '../components/ui/KineticTitle'

const ITEMS: AccordionItem[] = [
  { q: 'Do I need an account?', a: 'No. TaskPal works fully offline on your phone. Sign in only if you want sync, backup or sharing (Pro).' },
  { q: 'Does TaskPal upload my calendar?', a: 'No. TaskPal reads your calendar on your phone to find meetings and links. Nothing is uploaded.' },
  { q: 'Which meeting apps work with Join?', a: 'Zoom, Google Meet and Microsoft Teams. TaskPal opens the meeting and copies the passcode for you.' },
  {
    q: 'Why do reminders sometimes arrive late on Android?',
    a: "Some phones' battery savers delay apps. TaskPal walks you through the fix for your phone, and Pro adds a backup alert from our server.",
  },
  { q: 'Is there an iPhone version?', a: 'Coming soon. TaskPal launches on Android first.' },
  { q: 'Can I cancel Pro?', a: 'Anytime, in Google Play. You keep everything on your phone either way.' },
]

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto grid max-w-[1100px] gap-12 px-6 py-28 md:grid-cols-[1fr_1.6fr] md:py-36">
      <KineticTitle id="faq-title" text="FAQ" className="text-[48px] leading-[1] md:text-[64px]" />
      <Accordion items={ITEMS} />
    </section>
  )
}
