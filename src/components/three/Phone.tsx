import { RoundedBox } from '@react-three/drei'
import type { ThreeElements } from '@react-three/fiber'
import type { ShaderMaterial } from 'three'
import { PHONE, SCREEN } from './screenMaterial'

type Props = ThreeElements['group'] & { screen: ShaderMaterial }

/** A code-built phone: satin aluminium body, inset black glass, punch-hole camera, live screen. */
export function Phone({ screen, ...group }: Props) {
  const front = PHONE.d / 2
  return (
    <group {...group}>
      <RoundedBox args={[PHONE.w, PHONE.h, PHONE.d]} radius={PHONE.r} smoothness={6} bevelSegments={6} creaseAngle={0.4}>
        <meshPhysicalMaterial color="#E9ECEF" roughness={0.38} metalness={0.65} clearcoat={0.3} clearcoatRoughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[PHONE.w - 0.022, PHONE.h - 0.022, 0.004]} radius={0.09} smoothness={4} position={[0, 0, front - 0.001]}>
        <meshPhysicalMaterial color="#05070A" roughness={0.08} metalness={0.1} clearcoat={1} />
      </RoundedBox>
      <mesh position={[0, 0, front + 0.0025]} material={screen}>
        <planeGeometry args={[SCREEN.w, SCREEN.h]} />
      </mesh>
      <mesh position={[0, SCREEN.h / 2 - 0.045, front + 0.003]}>
        <circleGeometry args={[0.014, 24]} />
        <meshBasicMaterial color="#05070A" />
      </mesh>
      <mesh position={[PHONE.w / 2 + 0.004, 0.32, 0]}>
        <boxGeometry args={[0.012, 0.16, 0.03]} />
        <meshStandardMaterial color="#D9DDE2" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[PHONE.w / 2 + 0.004, 0.08, 0]}>
        <boxGeometry args={[0.012, 0.09, 0.03]} />
        <meshStandardMaterial color="#D9DDE2" roughness={0.4} metalness={0.7} />
      </mesh>
    </group>
  )
}
