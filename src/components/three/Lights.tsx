import { Environment, Lightformer } from '@react-three/drei'

/**
 * Soft daylight studio built from local light panels (no HDR download),
 * plus a key light from the top-left.
 */
export function Lights({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.55 * intensity} />
      <directionalLight position={[-4, 5, 4]} intensity={1.6 * intensity} />
      <directionalLight position={[4, -2, 3]} intensity={0.35 * intensity} color="#CCFBF1" />
      <Environment resolution={128} frames={1} environmentIntensity={0.6 * intensity}>
        <Lightformer intensity={2.2} position={[0, 5, -3]} scale={[12, 3, 1]} />
        <Lightformer intensity={1.4} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1} position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[0, 0, 7]} scale={4} />
        <Lightformer intensity={0.6} color="#7DD3FC" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
    </>
  )
}
