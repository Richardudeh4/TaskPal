import { lazy, Suspense, type ReactNode } from 'react'
import { hasWebGL } from '../../lib/pointer'
import { useInView } from '../../lib/useInView'
import { useIsMobile, useReducedMotion } from '../../lib/useReducedMotion'

const CanvasHost = lazy(() => import('../three/CanvasHost'))

type Props = {
  children: ReactNode
  fallback: ReactNode
  className?: string
  fov?: number
  cameraZ?: number
}

/**
 * Mounts a WebGL canvas only when it nears the viewport, pauses its frame loop when offscreen,
 * renders a single still frame for reduced motion, and shows `fallback` without WebGL.
 */
export function LazyCanvas({ children, fallback, className = '', fov = 35, cameraZ = 7 }: Props) {
  const [ref, near] = useInView<HTMLDivElement>({ once: true, rootMargin: '300px 0px' })
  const [visRef, visible] = useInView<HTMLDivElement>({ rootMargin: '80px 0px' })
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const webgl = typeof window !== 'undefined' && hasWebGL()

  return (
    <div ref={ref} className={`relative ${className}`} aria-hidden="true">
      <div ref={visRef} className="absolute inset-0">
        {!webgl ? (
          fallback
        ) : near ? (
          <Suspense fallback={null}>
            <CanvasHost active={visible} reduced={reduced} mobile={mobile} fov={fov} cameraZ={cameraZ}>
              {children}
            </CanvasHost>
          </Suspense>
        ) : null}
      </div>
    </div>
  )
}
