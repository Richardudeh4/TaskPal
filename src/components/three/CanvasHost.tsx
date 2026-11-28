import { PerformanceMonitor } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense, useState, type ReactNode } from 'react'
import { QualityContext } from '../../lib/quality'
import { Lights } from './Lights'

type Props = {
  children: ReactNode
  active: boolean
  reduced: boolean
  mobile: boolean
  fov: number
  cameraZ: number
}

/** The one <Canvas> per section. Drops quality automatically and stops rendering when offscreen. */
export default function CanvasHost({ children, active, reduced, mobile, fov, cameraZ }: Props) {
  // `?quality=low` forces the light path (handy for testing on software WebGL).
  const [high, setHigh] = useState(() => !window.location.search.includes('quality=low'))
  const dpr: [number, number] = !high ? [1, 1] : mobile ? [1, 1.25] : [1, 1.75]
  const frameloop = reduced ? 'demand' : active ? 'always' : 'never'

  return (
    <Canvas
      dpr={dpr}
      frameloop={frameloop}
      camera={{ position: [0, 0, cameraZ], fov }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <PerformanceMonitor onDecline={() => setHigh(false)} flipflops={2}>
        <QualityContext.Provider value={{ high: high && !mobile, reduced, mobile }}>
          <Suspense fallback={null}>
            <Lights />
            {children}
          </Suspense>
        </QualityContext.Provider>
      </PerformanceMonitor>
    </Canvas>
  )
}
