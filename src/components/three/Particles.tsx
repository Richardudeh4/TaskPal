import { useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { Color, Object3D, SphereGeometry, Vector3, type InstancedMesh } from 'three'

type Props = {
  count: number
  /** Clock time (seconds) of the burst; null when idle. */
  burstAt: RefObject<number | null>
  radius?: number
  size?: number
  duration?: number
  position?: [number, number, number]
}

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const dummy = new Object3D()

/** A short-lived burst of teal and white spheres that flies out, slows, and settles away. */
export function Particles({ count, burstAt, radius = 1.6, size = 0.035, duration = 1.8, position = [0, 0, 0] }: Props) {
  const mesh = useRef<InstancedMesh>(null)
  const geometry = useMemo(() => new SphereGeometry(1, 10, 8), [])
  const seeds = useMemo(() => {
    const rand = seeded(count * 97 + 13)
    return Array.from({ length: count }, () => {
      const theta = rand() * Math.PI * 2
      const z = rand() * 1.2 - 0.6
      const r = Math.sqrt(1 - z * z)
      return {
        dir: new Vector3(Math.cos(theta) * r, Math.sin(theta) * r, z * 0.6),
        speed: 0.55 + rand() * 0.6,
        scale: 0.6 + rand() * 0.9,
      }
    })
  }, [count])

  useEffect(() => () => geometry.dispose(), [geometry])

  useLayoutEffect(() => {
    const m = mesh.current
    if (!m) return
    const teal = new Color('#14B8A6')
    const white = new Color('#ffffff')
    for (let i = 0; i < count; i++) m.setColorAt(i, i % 3 === 0 ? white : teal)
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [count])

  useFrame(({ clock }) => {
    const m = mesh.current
    if (!m) return
    const start = burstAt.current
    const age = start === null ? -1 : clock.elapsedTime - start
    const live = age >= 0 && age <= duration
    m.visible = live
    if (!live) return
    const k = age / duration
    const travel = 1 - Math.pow(1 - Math.min(1, k * 1.6), 3)
    const fade = 1 - Math.pow(k, 2)
    seeds.forEach((s, i) => {
      dummy.position.copy(s.dir).multiplyScalar(travel * radius * s.speed)
      dummy.position.y -= k * k * 0.25
      dummy.scale.setScalar(size * s.scale * fade)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, count]} position={position} visible={false} frustumCulled={false}>
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}
