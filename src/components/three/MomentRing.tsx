import { MeshTransmissionMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, SphereGeometry, TorusGeometry, type Group, type Mesh, type MeshStandardMaterial, type Sprite, type SpriteMaterial } from 'three'
import { useQuality } from '../../lib/quality'
import {
  BRAND,
  BRAND_BRIGHT,
  GAP_CENTER,
  RING_R,
  RING_TUBE,
  createArcMaterial,
  createCheckCurve,
  createCheckGeometry,
  createRadialTexture,
  createRingGeometry,
  ringPoint,
} from './ring'

/** What a scene can drive each frame. Angles in radians; the rest 0..1. */
export type RingDrive = {
  /** Where the moment dot sits on the ring (default: in the gap). */
  dotAngle: number
  /** Length of the trailing arc behind the dot, as a fraction of a full turn. */
  trail: number
  /** How much of the check is drawn. */
  check: number
  /** Extra glow on the dot and check (bloom-like flash). */
  glow: number
}

type Props = {
  drive?: (elapsed: number) => Partial<RingDrive>
}

/** The transmission buffer has no background of its own; give it the page colour so the glass reads light. */
const PAGE_BG = new Color('#F7F8FA')

const DEFAULT: RingDrive = { dotAngle: GAP_CENTER, trail: 0, check: 1, glow: 0 }

/** The logo in 3D: teal glass ring, glossy moment dot, satin check, and an optional trailing arc. */
export function MomentRing({ drive }: Props) {
  const { high, reduced } = useQuality()

  const res = useMemo(() => {
    const curve = createCheckCurve()
    return {
      ring: createRingGeometry(),
      check: createCheckGeometry(0.12),
      curve,
      cap: new SphereGeometry(0.124, 24, 12),
      dot: new SphereGeometry(0.2, 48, 24),
      rim: new TorusGeometry(0.215, 0.028, 16, 64),
      trail: new TorusGeometry(RING_R, RING_TUBE * 1.06, 24, 256),
      trailMat: createArcMaterial(BRAND_BRIGHT),
      glowTex: createRadialTexture('rgba(20,184,166,0.9)', 'rgba(20,184,166,0)'),
    }
  }, [])

  useEffect(
    () => () => {
      res.ring.dispose()
      res.check.dispose()
      res.cap.dispose()
      res.dot.dispose()
      res.rim.dispose()
      res.trail.dispose()
      res.trailMat.dispose()
      res.glowTex.dispose()
    },
    [res],
  )

  const dotGroup = useRef<Group>(null)
  const checkMesh = useRef<Mesh>(null)
  const tipCap = useRef<Mesh>(null)
  const startCap = useRef<Mesh>(null)
  const checkMat = useRef<MeshStandardMaterial>(null)
  const glow = useRef<Sprite>(null)
  const glowMat = useRef<SpriteMaterial>(null)

  const checkCount = res.check.index?.count ?? 0

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const d = { ...DEFAULT, ...drive?.(t) }

    if (dotGroup.current) {
      const p = ringPoint(d.dotAngle)
      dotGroup.current.position.set(p.x, p.y, 0)
      const pulse = reduced ? 1 : 1 + 0.08 * (0.5 + 0.5 * Math.sin((t / 2.4) * Math.PI * 2))
      dotGroup.current.scale.setScalar(pulse * (1 + d.glow * 0.25))
    }

    res.trailMat.uniforms.uLen.value = Math.max(0, d.trail) * Math.PI * 2
    res.trailMat.uniforms.uStart.value = GAP_CENTER

    const c = Math.min(1, Math.max(0, d.check))
    res.check.setDrawRange(0, Math.floor((checkCount * c) / 6) * 6)
    if (startCap.current) startCap.current.visible = c > 0.01
    if (tipCap.current) {
      tipCap.current.visible = c > 0.01
      tipCap.current.position.copy(res.curve.getPointAt(Math.max(0.001, c)))
    }
    if (checkMat.current) checkMat.current.emissiveIntensity = 0.15 + d.glow * 1.4

    if (glow.current && glowMat.current) {
      glow.current.position.copy(ringPoint(d.dotAngle, RING_R, 0.05))
      glow.current.scale.setScalar(1.1 + d.glow * 1.8)
      glowMat.current.opacity = 0.35 + d.glow * 0.65
    }
  })

  const checkStart = res.curve.getPointAt(0)

  return (
    <group>
      <mesh geometry={res.ring}>
        {high ? (
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            thickness={0.6}
            roughness={0.08}
            transmission={1}
            chromaticAberration={0.04}
            anisotropicBlur={0.1}
            ior={1.4}
            color="#A7F3E4"
            attenuationColor={BRAND_BRIGHT}
            attenuationDistance={2.4}
            background={PAGE_BG}
            backside={false}
            envMapIntensity={0.9}
          />
        ) : (
          <meshPhysicalMaterial color="#5EC9B8" roughness={0.18} metalness={0} clearcoat={1} clearcoatRoughness={0.08} sheen={0.4} sheenColor="#CCFBF1" />
        )}
      </mesh>

      <mesh geometry={res.trail} material={res.trailMat} renderOrder={2} />

      <group position={[0, 0, 0.3]}>
        <mesh ref={checkMesh} geometry={res.check}>
          <meshStandardMaterial ref={checkMat} color={BRAND} roughness={0.42} metalness={0.15} emissive={BRAND_BRIGHT} emissiveIntensity={0.15} />
        </mesh>
        <mesh ref={startCap} geometry={res.cap} position={checkStart}>
          <meshStandardMaterial color={BRAND} roughness={0.42} metalness={0.15} />
        </mesh>
        <mesh ref={tipCap} geometry={res.cap}>
          <meshStandardMaterial color={BRAND} roughness={0.42} metalness={0.15} />
        </mesh>
      </group>

      <sprite ref={glow} renderOrder={3}>
        <spriteMaterial ref={glowMat} map={res.glowTex} transparent depthWrite={false} opacity={0.35} toneMapped={false} />
      </sprite>

      <group ref={dotGroup}>
        <mesh geometry={res.dot}>
          <meshPhysicalMaterial color="#ffffff" roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh geometry={res.rim}>
          <meshBasicMaterial color={BRAND_BRIGHT} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

/** A blurred teal gradient behind the glass, so the transmission has something soft to refract. */
export function RingBackdrop({ z = -1.6, size = 7, strength = 0.55 }: { z?: number; size?: number; strength?: number }) {
  const tex = useMemo(() => createRadialTexture(`rgba(20,184,166,${strength})`, 'rgba(125,211,252,0)'), [strength])
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <mesh position={[0, 0, z]} renderOrder={-1}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

/**
 * A soft elliptical contact shadow that faces the camera. (A ground-plane shadow is seen
 * edge-on by this straight-ahead camera, so it would read as a hard band.)
 */
export function SoftShadow({ y = -2, width = 3.2, height = 0.5, opacity = 0.22 }: { y?: number; width?: number; height?: number; opacity?: number }) {
  const tex = useMemo(() => createRadialTexture(`rgba(15,23,42,${opacity})`, 'rgba(15,23,42,0)'), [opacity])
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <mesh position={[0, y, -0.4]} scale={[width, height, 1]} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
