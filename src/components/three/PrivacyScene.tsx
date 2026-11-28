import { useFrame } from '@react-three/fiber'
import { useCallback, useRef } from 'react'
import type { Group } from 'three'
import { useQuality } from '../../lib/quality'
import { MomentRing, RingBackdrop } from './MomentRing'

/** The Moment Ring at small scale, turning slowly, its check softly glowing. */
export default function PrivacyScene() {
  const { reduced } = useQuality()
  const spin = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (spin.current && !reduced) spin.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.6
  })

  const drive = useCallback((t: number) => ({ glow: reduced ? 0.25 : 0.2 + 0.2 * Math.sin(t * 1.6) }), [reduced])

  return (
    <>
      <RingBackdrop size={4.4} strength={0.4} />
      <group ref={spin} scale={0.78}>
        <MomentRing drive={drive} />
      </group>
    </>
  )
}
