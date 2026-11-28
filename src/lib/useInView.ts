import { useEffect, useRef, useState } from 'react'

type Options = {
  once?: boolean
  amount?: number
  rootMargin?: string
}

/** IntersectionObserver hook. Returns a ref to attach and whether the element is in view. */
export function useInView<T extends Element>({ once = false, amount = 0, rootMargin = '0px' }: Options = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold: amount, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, amount, rootMargin])

  return [ref, inView] as const
}
