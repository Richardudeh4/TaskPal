import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { lockScroll, scrollToTarget } from '../../lib/lenis'
import { NAV_LINKS, PLAY_URL } from '../../lib/site'
import { BrandMark, PlayIcon } from './BrandMark'
import { MagneticButton } from './MagneticButton'

const ease = [0.22, 1, 0.36, 1] as const

type LogoProps = { showMark?: boolean; slotId?: string; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void }

export function Logo({ showMark = true, slotId, onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2 rounded-full" aria-label="TaskPal home">
      <span id={slotId} className="relative block size-7">
        {showMark && <BrandMark size="100%" className="absolute inset-0" />}
      </span>
      <span className="font-serif text-[26px] leading-none text-text">TaskPal</span>
    </Link>
  )
}

function useAnchor() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (id: string, after?: () => void) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    after?.()
    if (pathname === '/') {
      scrollToTarget(`#${id}`)
      history.replaceState(null, '', `#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }
}

export function Nav({ showMark = true }: { showMark?: boolean }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const anchor = useAnchor()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    if (Math.abs(v - prev) < 4) return
    setHidden(v > prev && v > 160)
  })

  useEffect(() => {
    lockScroll(menu)
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [menu])

  const onLogo = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault()
      scrollToTarget(0)
    }
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(16px,env(safe-area-inset-top))]"
        animate={{ y: hidden && !menu ? '-130%' : '0%' }}
        transition={{ duration: 0.45, ease }}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[1100px] items-center justify-between rounded-full border border-hairline bg-white/70 pl-5 pr-2 backdrop-blur-xl transition-shadow duration-300 ${scrolled ? 'shadow-raised' : 'shadow-card'}`}
        >
          <Logo showMark={showMark} slotId="nav-mark-slot" onClick={onLogo} />
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  onClick={anchor(l.id)}
                  className="group relative py-1 text-[14px] text-text-dim transition-colors duration-200 hover:text-text"
                >
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-px w-0 bg-brand transition-all duration-200 ease-out-expo group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <MagneticButton href={PLAY_URL}>
                <PlayIcon />
                Get it on Google Play
              </MagneticButton>
            </span>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
              className="grid size-11 place-items-center rounded-full text-text lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-surface px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="flex h-14 items-center justify-between pl-2">
              <Logo onClick={(e) => { onLogo(e); setMenu(false) }} />
              <motion.button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenu(false)}
                className="grid size-11 place-items-center rounded-full text-text"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease }}
                autoFocus
              >
                <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </motion.button>
            </div>
            <ul className="mt-10 flex flex-col gap-2">
              {NAV_LINKS.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.a
                    href={`/#${l.id}`}
                    onClick={anchor(l.id, () => setMenu(false))}
                    className="block py-1 font-serif text-[40px] leading-tight text-text"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.06 }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="mt-auto"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.45 }}
            >
              <MagneticButton href={PLAY_URL} size="lg" className="w-full">
                <PlayIcon />
                Get it on Google Play
              </MagneticButton>
              <p className="mt-3 text-center text-sm text-text-faint">iPhone coming soon</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
