/** Window-wide pointer, normalised to -1..1 (x right, y up). Mutable on purpose: read inside frame loops. */
export const pointer = { x: 0, y: 0, clientX: 0, clientY: 0 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.clientX = e.clientX
      pointer.clientY = e.clientY
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

let webgl: boolean | null = null

export function hasWebGL(): boolean {
  if (webgl !== null) return webgl
  try {
    const canvas = document.createElement('canvas')
    webgl = Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    webgl = false
  }
  return webgl
}

export const EASE = [0.22, 1, 0.36, 1] as const
