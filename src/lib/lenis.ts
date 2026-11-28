import Lenis from 'lenis'
import { cancelFrame, frame } from 'motion/react'
import { useEffect } from 'react'
import { prefersReducedMotion, useReducedMotion } from './useReducedMotion'

let lenis: Lenis | null = null

/** Starts Lenis (lerp 0.1) on motion's frame loop, so scroll and UI animation share one rAF. */
export function useLenisSetup() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ lerp: 0.1 })
    const tick = ({ timestamp }: { timestamp: number }) => instance.raf(timestamp)
    frame.update(tick, true)
    lenis = instance
    return () => {
      cancelFrame(tick)
      instance.destroy()
      lenis = null
    }
  }, [reduced])
}

const NAV_OFFSET = -96

export function scrollToTarget(target: string | number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : NAV_OFFSET, immediate })
    return
  }
  const behavior: ScrollBehavior = prefersReducedMotion() || immediate ? 'auto' : 'smooth'
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior })
    return
  }
  const el = document.querySelector(target)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
    window.scrollTo({ top, behavior })
  }
}

export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}
