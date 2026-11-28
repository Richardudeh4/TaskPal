import { Float, Line, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { useQuality } from '../../lib/quality'
import { Particles } from './Particles'
import { Phone } from './Phone'
import { createScreenMaterial } from './screenMaterial'
import { BRAND_BRIGHT } from './ring'
import { getScreenTexture } from './screenTextures'

const PHONE_Y = -0.75
const SERVER_Y = 1.5
const LINE_TOP = SERVER_Y - 0.26
const LINE_BOTTOM = PHONE_Y + 1.12

const clamp = (v: number) => Math.min(1, Math.max(0, v))

/**
 * The safety net, as a two-layer diagram: the alarm shakes, gets silenced by a battery saver,
 * then a backup pulse travels down from the server and the phone lights up with a burst.
 */
export default function SafetyNetScene({ play }: { play: boolean }) {
  const { reduced } = useQuality()
  const tex = useMemo(() => ({ alarm: getScreenTexture('alarm'), silenced: getScreenTexture('silenced'), lit: getScreenTexture('lit') }), [])
  const screen = useMemo(() => createScreenMaterial(tex.alarm), [tex])
  useEffect(() => () => screen.dispose(), [screen])

  const start = useRef<number | null>(null)
  const burstAt = useRef<number | null>(null)
  const phone = useRef<Group>(null)
  const pulse = useRef<Mesh>(null)
  const pulseMat = useRef<MeshBasicMaterial>(null)
  const leds = useRef<Group>(null)

  useFrame(({ clock }) => {
    const now = clock.elapsedTime
    if (!play) {
      start.current = null
      burstAt.current = null
    } else if (start.current === null) {
      start.current = now
    }
    const t = reduced ? 10 : start.current === null ? 0 : now - start.current
    const u = screen.uniforms

    // 1. alarm rings and shakes
    if (phone.current) {
      const shake = t < 1.2 ? Math.sin(t * 38) * 0.07 * (1 - t / 1.2) : 0
      phone.current.rotation.z = shake
    }
    // 2. silenced by the battery saver, 3. lit by the backup alert
    if (t < 2.7) {
      u.uA.value = tex.alarm
      u.uB.value = tex.silenced
      u.uMix.value = clamp((t - 1.2) / 0.35)
    } else {
      u.uA.value = tex.silenced
      u.uB.value = tex.lit
      u.uMix.value = clamp((t - 2.7) / 0.25)
      if (burstAt.current === null && !reduced) burstAt.current = now
    }
    u.uSweep.value = t > 2.7 && t < 3.2 ? -0.2 + ((t - 2.7) / 0.5) * 1.5 : -1

    // backup pulse travelling down
    const k = clamp((t - 1.9) / 0.8)
    if (pulse.current && pulseMat.current) {
      pulse.current.visible = t > 1.9 && t < 2.8
      pulse.current.position.y = LINE_TOP + (LINE_BOTTOM - LINE_TOP) * (k * k)
      pulseMat.current.opacity = 1 - Math.max(0, k - 0.85) / 0.15
    }
    if (leds.current) {
      leds.current.children.forEach((c, i) => {
        c.scale.setScalar(t > 1.7 && t < 2.2 ? 1 + 0.5 * Math.abs(Math.sin(now * 14 + i)) : 1)
      })
    }
  })

  const still = reduced ? 0 : 1

  return (
    <>
      <Float speed={1.1 * still} rotationIntensity={0.08 * still} floatIntensity={0.3 * still}>
        <group position={[0, SERVER_Y, 0]}>
          <RoundedBox args={[1.5, 0.46, 0.4]} radius={0.2} smoothness={6}>
            <meshPhysicalMaterial color="#ffffff" roughness={0.3} clearcoat={0.6} />
          </RoundedBox>
          <group ref={leds} position={[-0.42, 0, 0.21]}>
            {[0, 0.16, 0.32].map((x) => (
              <mesh key={x} position={[x, 0, 0]}>
                <sphereGeometry args={[0.035, 16, 8]} />
                <meshBasicMaterial color={BRAND_BRIGHT} toneMapped={false} />
              </mesh>
            ))}
          </group>
          <mesh position={[0.32, 0, 0.205]}>
            <planeGeometry args={[0.5, 0.05]} />
            <meshBasicMaterial color="#E2E8F0" />
          </mesh>
        </group>
      </Float>

      <Line points={[[0, LINE_TOP, 0], [0, LINE_BOTTOM, 0]]} color={BRAND_BRIGHT} lineWidth={1.5} dashed dashSize={0.06} gapSize={0.06} transparent opacity={0.55} />
      <mesh ref={pulse} visible={false}>
        <sphereGeometry args={[0.07, 24, 12]} />
        <meshBasicMaterial ref={pulseMat} color={BRAND_BRIGHT} transparent toneMapped={false} />
      </mesh>

      <group ref={phone} position={[0, PHONE_Y, 0]} rotation={[0.08, -0.32, 0]}>
        <Phone screen={screen} scale={1.3} />
      </group>
      <Particles count={40} burstAt={burstAt} radius={1.25} position={[0, PHONE_Y, 0.25]} />
    </>
  )
}
