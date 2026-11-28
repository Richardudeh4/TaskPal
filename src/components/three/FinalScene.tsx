import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import type { MotionValue } from 'motion/react'
import { useCallback, useRef } from 'react'
import type { Group } from 'three'
import { CLOSE } from '../../lib/close'
import { pointer } from '../../lib/pointer'
import { useQuality } from '../../lib/quality'
import { MomentRing, RingBackdrop } from './MomentRing'
import { Particles } from './Particles'
import { GAP_CENTER, TAU } from './ring'

const DEG = Math.PI / 180
const clamp = (v: number) => Math.min(1, Math.max(0, v))

/** The loop closes: the dot runs the full circle, the check draws in, a soft flash and a burst. */
export default function FinalScene({ progress }: { progress: MotionValue<number> }) {
  const { reduced, mobile } = useQuality()
  const tilt = useRef<Group>(null)
  const burstAt = useRef<number | null>(null)

  const drive = useCallback(() => {
    if (reduced) return { dotAngle: GAP_CENTER, trail: 1, check: 1, glow: 0.3 }
    const p = progress.get()
    const k = clamp((p - CLOSE.travelStart) / (CLOSE.travelEnd - CLOSE.travelStart))
    const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
    return {
      dotAngle: GAP_CENTER - eased * TAU,
      trail: eased,
      check: clamp((p - CLOSE.travelEnd) / (CLOSE.checkEnd - CLOSE.travelEnd)),
      glow: Math.exp(-Math.pow((p - CLOSE.flash) / 0.035, 2)),
    }
  }, [progress, reduced])

  useFrame(({ clock }, delta) => {
    const p = progress.get()
    if (!reduced) {
      if (p >= CLOSE.flash && burstAt.current === null) burstAt.current = clock.elapsedTime
      if (p < CLOSE.travelEnd - 0.08) burstAt.current = null
    }
    if (tilt.current && !reduced) {
      easing.dampE(tilt.current.rotation, [-pointer.y * 8 * DEG, pointer.x * 8 * DEG, 0], 0.3, delta)
    }
  })

  return (
    <group position={[0, mobile ? 1.15 : 0.95, 0]} scale={mobile ? 0.34 : 0.56}>
      <RingBackdrop size={5} strength={0.4} />
      <group ref={tilt}>
        <MomentRing drive={drive} />
      </group>
      <Particles count={60} burstAt={burstAt} radius={2.6} size={0.045} duration={2.2} position={[0, 0, 0.3]} />
    </group>
  )
}
