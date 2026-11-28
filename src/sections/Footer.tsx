import { Link } from 'react-router-dom'
import { Logo } from '../components/ui/Nav'
import { CONTACT_EMAIL } from '../lib/site'

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-8 px-6 pb-[max(40px,env(safe-area-inset-bottom))] pt-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-[15px] text-text-dim">Never miss the moment.</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-text-dim">
              <li><Link to="/privacy" className="transition-colors duration-200 hover:text-brand">Privacy policy</Link></li>
              <li><Link to="/terms" className="transition-colors duration-200 hover:text-brand">Terms</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors duration-200 hover:text-brand">Contact</a></li>
            </ul>
          </nav>
          <p className="flex items-center gap-2 text-[13px] text-text-faint">
            © 2026 TaskPal
            <span aria-hidden="true" className="dot-pulse inline-block size-2 rounded-full border-2 border-brand-bright bg-white" />
          </p>
        </div>
      </div>
    </footer>
  )
}
