import { useSyncExternalStore } from 'react'

function subscribeTo(query: string) {
  return (onChange: () => void) => {
    const mql = window.matchMedia(query)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }
}

const subscribers = new Map<string, (cb: () => void) => () => void>()

export function useMediaQuery(query: string): boolean {
  let subscribe = subscribers.get(query)
  if (!subscribe) {
    subscribe = subscribeTo(query)
    subscribers.set(query, subscribe)
  }
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_QUERY).matches
}

export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_QUERY)
}

export function useIsMobile(): boolean {
  return !useMediaQuery('(min-width: 768px)')
}
