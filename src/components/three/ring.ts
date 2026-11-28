import {
  CanvasTexture,
  Color,
  CurvePath,
  DoubleSide,
  LineCurve3,
  QuadraticBezierCurve3,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const DEG = Math.PI / 180

/** Ring geometry from the brand mark: radius 300 → 1.5 units, 64° gap centred at 45°. */
export const RING_R = 1.5
export const RING_TUBE = 0.24
export const GAP = 64 * DEG
export const GAP_CENTER = 45 * DEG
export const ARC_START = GAP_CENTER + GAP / 2 // 77°: the ring runs counter-clockwise from here…
export const ARC_LEN = Math.PI * 2 - GAP // …for 296°, ending at 13°.
export const TAU = Math.PI * 2

export const BRAND = '#0F766E'
export const BRAND_BRIGHT = '#14B8A6'

export function ringPoint(angle: number, radius = RING_R, z = 0): Vector3 {
  return new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, z)
}

/** The ring arc with rounded caps, merged into one geometry so it needs one (transmission) material. */
export function createRingGeometry(): BufferGeometry {
  const torus = new TorusGeometry(RING_R, RING_TUBE, 32, 128, ARC_LEN)
  torus.rotateZ(ARC_START)
  const caps = [ARC_START, ARC_START + ARC_LEN].map((a) => {
    const s = new SphereGeometry(RING_TUBE, 32, 16)
    const p = ringPoint(a)
    s.translate(p.x, p.y, p.z)
    return s
  })
  const merged = mergeGeometries([torus, ...caps])
  torus.dispose()
  caps.forEach((c) => c.dispose())
  return merged
}

/** The check, from the mark's path (414,484)→(496,566)→(646,416), with a rounded corner. */
export function createCheckCurve(): CurvePath<Vector3> {
  const map = (x: number, y: number) => new Vector3((x - 512) * 0.005, -(y - 512) * 0.005, 0)
  const p0 = map(414, 484)
  const p1 = map(496, 566)
  const p2 = map(646, 416)
  const a = p1.clone().add(p0.clone().sub(p1).normalize().multiplyScalar(0.07))
  const b = p1.clone().add(p2.clone().sub(p1).normalize().multiplyScalar(0.07))
  const path = new CurvePath<Vector3>()
  path.add(new LineCurve3(p0, a))
  path.add(new QuadraticBezierCurve3(a, p1, b))
  path.add(new LineCurve3(b, p2))
  return path
}

export function createCheckGeometry(radius = 0.12): TubeGeometry {
  return new TubeGeometry(createCheckCurve(), 96, radius, 16, false)
}

/**
 * Shades only part of a torus: from uStart, clockwise, for uLen radians.
 * Used for the dot's trailing arc and the closing loop.
 */
export function createArcMaterial(color = BRAND_BRIGHT): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    uniforms: {
      uStart: { value: GAP_CENTER },
      uLen: { value: 0 },
      uColor: { value: new Color(color) },
      uOpacity: { value: 0.9 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      varying vec3 vNormal;
      void main() {
        vPos = position;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uStart;
      uniform float uLen;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vPos;
      varying vec3 vNormal;
      const float TAU = 6.28318530718;
      void main() {
        float a = atan(vPos.y, vPos.x);
        float d = mod(uStart - a, TAU);
        if (d > uLen) discard;
        vec3 n = normalize(vNormal);
        float light = 0.6 + 0.4 * max(dot(n, normalize(vec3(-0.4, 0.6, 1.0))), 0.0);
        float fres = pow(1.0 - abs(n.z), 2.0);
        vec3 col = uColor * light + fres * 0.25;
        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  })
}

/** A soft teal radial gradient, used for the glass backdrop and glow sprites. */
export function createRadialTexture(inner: string, outer: string, size = 256): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, inner)
    g.addColorStop(1, outer)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}
