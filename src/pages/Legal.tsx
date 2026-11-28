import { useEffect } from 'react'
import { CONTACT_EMAIL } from '../lib/site'

type Kind = 'privacy' | 'terms'

const CONTENT: Record<Kind, { title: string; sections: string[] }> = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      'What we collect',
      'Calendar data (stays on device)',
      'Account & sync data (Pro, stored with Supabase)',
      'Payments (Google Play / RevenueCat)',
      'AI quick-add (text sent to our server to be turned into a reminder)',
      'Deleting your account',
      'Contact',
    ],
  },
  terms: {
    title: 'Terms of service',
    sections: ['Using TaskPal', 'TaskPal Pro and billing', 'Your content', 'Acceptable use', 'Disclaimers', 'Changes to these terms', 'Contact'],
  },
}

export function Legal({ kind }: { kind: Kind }) {
  const { title, sections } = CONTENT[kind]
  useEffect(() => {
    document.title = `${title} · TaskPal`
    window.scrollTo(0, 0)
    return () => {
      document.title = 'TaskPal: Never miss the moment'
    }
  }, [title])

  return (
    <article className="mx-auto max-w-[68ch] px-6 pb-28 pt-36 text-[17px] leading-[1.7] text-text-dim">
      <p className="text-sm text-text-faint">Last updated: to be added</p>
      <h1 className="mt-3 font-serif text-[56px] leading-none text-text md:text-[72px]">{title}</h1>
      {sections.map((s) => (
        <section key={s} className="mt-12">
          <h2 className="text-xl font-semibold text-text">{s}</h2>
          <p className="mt-3">
            {s === 'Contact' ? (
              <>
                Questions? Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand underline underline-offset-4 hover:text-brand-pressed">
                  {CONTACT_EMAIL}
                </a>
                .
              </>
            ) : (
              'Placeholder: this section will be written before launch.'
            )}
          </p>
        </section>
      ))}
    </article>
  )
}
