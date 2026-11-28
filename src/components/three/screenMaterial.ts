import { ShaderMaterial, type Texture } from 'three'

export const PHONE = { w: 0.75, h: 1.6, d: 0.08, r: 0.1 }
export const SCREEN = { w: 0.69, h: 1.54, r: 0.085 }

/**
 * Screen shader: cross-fades two textures (uMix), adds a moving specular stripe (uSweep, -1 = off),
 * and masks the plane to a rounded rectangle.
 */
export function createScreenMaterial(initial: Texture): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      uA: { value: initial },
      uB: { value: initial },
      uMix: { value: 0 },
      uSweep: { value: -1 },
      uDim: { value: 1 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uA;
      uniform sampler2D uB;
      uniform float uMix;
      uniform float uSweep;
      uniform float uDim;
      varying vec2 vUv;
      float sdRound(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
      }
      void main() {
        vec2 p = (vUv - 0.5) * vec2(${SCREEN.w.toFixed(3)}, ${SCREEN.h.toFixed(3)});
        float d = sdRound(p, vec2(${(SCREEN.w / 2).toFixed(3)}, ${(SCREEN.h / 2).toFixed(3)}), ${SCREEN.r.toFixed(3)});
        if (d > 0.0) discard;
        vec3 a = texture2D(uA, vUv).rgb;
        vec3 b = texture2D(uB, vUv).rgb;
        vec3 col = mix(a, b, uMix) * uDim;
        float s = vUv.x * 0.55 + (1.0 - vUv.y) * 0.45;
        float stripe = uSweep < -0.5 ? 0.0 : smoothstep(0.09, 0.0, abs(s - uSweep));
        col += stripe * 0.45;
        // faint glass reflection
        col += smoothstep(0.55, 1.0, vUv.y) * 0.03;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
}

