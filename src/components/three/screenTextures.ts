import { CanvasTexture, SRGBColorSpace } from 'three'
import { USE_REAL_SCREENS, fontsReady, paintScreen, realScreenUrl, screenCanvas, type AppScreen, type ScreenKind } from '../../lib/screens'

const cache = new Map<ScreenKind, CanvasTexture>()
const APP_SCREENS: readonly AppScreen[] = ['home', 'join', 'quick-add', 'briefing', 'paywall']

/** Shared texture per screen: the drawn placeholder, swapped for the real screenshot when enabled. */
export function getScreenTexture(kind: ScreenKind): CanvasTexture {
  const cached = cache.get(kind)
  if (cached) return cached
  const canvas = screenCanvas(kind)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 4
  cache.set(kind, tex)

  if (!USE_REAL_SCREENS || !APP_SCREENS.includes(kind as AppScreen)) {
    fontsReady.then(() => {
      paintScreen(canvas, kind)
      tex.needsUpdate = true
    })
  }

  const app = APP_SCREENS.find((s) => s === kind)
  if (USE_REAL_SCREENS && app) {
    // Draw the real screenshot into the same canvas, so the texture keeps one image source.
    const img = new Image()
    img.onload = () => {
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      tex.needsUpdate = true
    }
    img.src = realScreenUrl(app)
  }
  return tex
}
