import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from './components/ui/Nav'
import { useLenisSetup } from './lib/lenis'
import { prefersReducedMotion } from './lib/useReducedMotion'
import { Home } from './pages/Home'
import { Legal } from './pages/Legal'
import { Footer } from './sections/Footer'
import { Preloader } from './sections/Preloader'

const INTRO_KEY = 'taskpal:intro-seen'

function shouldShowIntro(pathname: string) {
  if (pathname !== '/' || prefersReducedMotion()) return false
  try {
    return !localStorage.getItem(INTRO_KEY)
  } catch {
    return false
  }
}

export default function App() {
  useLenisSetup()
  const { pathname } = useLocation()
  const [intro, setIntro] = useState(() => shouldShowIntro(pathname))

  const finishIntro = useCallback(() => {
    try {
      localStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* storage unavailable: the intro simply shows again next time */
    }
    setIntro(false)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
        <AnimatePresence>{intro && <Preloader key="intro" onDone={finishIntro} />}</AnimatePresence>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:shadow-raised"
        >
          Skip to content
        </a>
        <Nav showMark={!intro} />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
    </MotionConfig>
  )
}
