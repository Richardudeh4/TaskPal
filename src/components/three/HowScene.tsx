import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import type { MotionValue } from 'motion/react'
import { useEffect, useMemo, useRef } from 'react'
import type { Group } from 'three'
import { useQuality } from '../../lib/quality'
import { RingBackdrop, SoftShadow } from './MomentRing'
import { Phone } from './Phone'
import { createScreenMaterial } from './screenMaterial'
import { getScreenTexture } from './screenTextures'

const DEG = Math.PI / 180
const CHAPTERS = ['home', 'join', 'quick-add', 'briefing'] as const

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** The pinned phone: turns 3/4 → front → 3/4 per chapter and cross-fades screens with a light sweep. */
export default function HowScene({ progress }: { progress: MotionValue<number> }) {
  const { reduced } = useQuality()
  const textures = useMemo(() => CHAPTERS.map((k) => getScreenTexture(k)), [])
  const screen = useMemo(() => createScreenMaterial(textures[0]), [textures])
  useEffect(() => () => screen.dispose(), [screen])
  const phone = useRef<Group>(null)

  useFrame((_, delta) => {
    const x = clamp(progress.get(), 0, 0.9999) * CHAPTERS.length
    const c = Math.floor(x)
    const f = x - c
    const last = c >= CHAPTERS.length - 1
    const u = screen.uniforms
    u.uA.value = textures[c]
    u.uB.value = textures[Math.min(c + 1, CHAPTERS.length - 1)]
    u.uMix.value = last ? 0 : smooth(0.8, 0.97, f)
    u.uSweep.value = !last && f > 0.76 ? -0.2 + ((f - 0.76) / 0.24) * 1.5 : -1

    const g = phone.current
    if (!g) return
    const swing = reduced ? 1 : Math.sin(Math.PI * f)
    easing.dampE(g.rotation, [8 * DEG * (1 - swing), -25 * DEG * (1 - swing), 0], 0.2, delta)
  })

  const still = reduced ? 0 : 1

  return (
    <>
      <RingBackdrop z={-2} size={3.3} strength={0.35} />
      <Float speed={1.2 * still} rotationIntensity={0.15 * still} floatIntensity={0.4 * still}>
        <group ref={phone} rotation={[8 * DEG, -25 * DEG, 0]}>
          <Phone screen={screen} scale={2.15} />
        </group>
      </Float>
      <SoftShadow y={-1.95} width={2} height={0.32} opacity={0.25} />
    </>
  )
}
