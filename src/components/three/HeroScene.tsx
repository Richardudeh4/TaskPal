import { Float, Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import type { MotionValue } from 'motion/react'
import { useCallback, useRef, type ReactNode } from 'react'
import type { Group } from 'three'
import { pointer } from '../../lib/pointer'
import { useQuality } from '../../lib/quality'
import { MomentRing, RingBackdrop, SoftShadow } from './MomentRing'
import { GAP_CENTER, TAU } from './ring'

const DEG = Math.PI / 180

type CardProps = {
  base: [number, number, number]
  phase: number
  depth: number
  delay: number
  progress: MotionValue<number>
  children: ReactNode
}

function OrbitCard({ base, phase, depth, delay, progress, children }: CardProps) {
  const group = useRef<Group>(null)
  const fade = useRef<HTMLDivElement>(null)
  const { reduced } = useQuality()

  useFrame(({ clock }) => {
    const g = group.current
    if (!g) return
    const t = reduced ? 0 : clock.elapsedTime
    g.position.set(
      base[0] + Math.sin(t * 0.32 + phase) * 0.1 + pointer.x * depth * 0.18,
      base[1] + Math.cos(t * 0.27 + phase) * 0.08 + pointer.y * depth * 0.12,
      base[2],
    )
    if (fade.current) fade.current.style.opacity = String(Math.max(0, 1 - progress.get() * 2.4))
  })

  return (
    <group ref={group} position={base}>
      <Html center pointerEvents="none" zIndexRange={[20, 0]}>
        {/* <Html> renders into its own React root, so the entrance is a CSS keyframe, not motion. */}
        <div ref={fade}>
          <div className="card-in" style={{ animationDelay: `${reduced ? 0 : delay}s` }}>
            {children}
          </div>
        </div>
      </Html>
    </group>
  )
}

const cardClass = 'rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,.06),0_4px_16px_rgba(15,23,42,.05)] font-sans text-[#0F172A] select-none'

function Cards({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      <OrbitCard base={[-1.3, 0.95, 0.9]} phase={0} depth={1.2} delay={1.1} progress={progress}>
        <div className={`${cardClass} flex w-[270px] items-center gap-3 whitespace-nowrap px-4 py-3.5`}>
          <span className="h-10 w-1 rounded-full bg-[#0F766E]" />
          <span className="flex-1">
            <span className="block text-[15px] font-semibold leading-tight">Design review in 5 min</span>
            <span className="mt-1 block text-[13px] text-[#5E6E82]">Today · 2:55 PM</span>
          </span>
          <span className="rounded-full bg-[#0F766E] px-3.5 py-1.5 text-[13px] font-semibold text-white">Join</span>
        </div>
      </OrbitCard>
      <OrbitCard base={[1.2, -1.35, 0.6]} phase={2} depth={0.8} delay={1.35} progress={progress}>
        <div className={`${cardClass} w-[250px] px-4 py-3.5`}>
          <span className="flex items-center gap-2 text-[15px] font-semibold">
            <span className="size-2 rounded-full bg-[#14B8A6]" />
            Standup · now
          </span>
          <span className="mt-1 block text-[13px] text-[#5E6E82]">Zoom · Passcode copied when you join</span>
        </div>
      </OrbitCard>
      <OrbitCard base={[-1.45, -1.45, -0.2]} phase={4} depth={0.5} delay={1.6} progress={progress}>
        <div className={`${cardClass} flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-medium`}>
          <svg viewBox="0 0 16 16" className="size-4 text-[#0F766E]" aria-hidden="true">
            <path d="M8 1.8c-2.3 0-3.8 1.8-3.8 4v2.4L3 10.6h10l-1.2-2.4V5.8c0-2.2-1.5-4-3.8-4ZM6.4 12.4a1.6 1.6 0 0 0 3.2 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          Tomorrow · 9:00 AM
        </div>
      </OrbitCard>
    </>
  )
}

/** "The Moment Ring": teal glass logo that tilts to the cursor and, on scroll, turns and loops its dot. */
export default function HeroScene({ progress }: { progress: MotionValue<number> }) {
  const { reduced, mobile } = useQuality()
  const tilt = useRef<Group>(null)
  const turn = useRef<Group>(null)

  useFrame((_, delta) => {
    const p = progress.get()
    if (tilt.current && !reduced) {
      easing.dampE(tilt.current.rotation, [-pointer.y * 12 * DEG, pointer.x * 12 * DEG, 0], 0.25, delta)
    }
    if (turn.current) {
      turn.current.rotation.y = p * Math.PI * 0.5
      turn.current.position.z = -p * 2.5
    }
  })

  const drive = useCallback(() => {
    const p = progress.get()
    return { dotAngle: GAP_CENTER - p * TAU, trail: p }
  }, [progress])

  const still = reduced ? 0 : 1

  return (
    <>
      <RingBackdrop size={4.4} strength={0.45} />
      <group position={mobile ? [0, 1.36, 0] : [0.1, 0.15, 0]} scale={mobile ? 0.3 : 0.8}>
        <Float speed={1.4 * still} rotationIntensity={0.3 * still} floatIntensity={0.6 * still}>
          <group ref={tilt}>
            <group ref={turn}>
              <MomentRing drive={drive} />
            </group>
            {!mobile && <Cards progress={progress} />}
          </group>
        </Float>
        {!mobile && <SoftShadow y={-2.05} width={3.4} height={0.45} opacity={0.25} />}
      </group>
    </>
  )
}
