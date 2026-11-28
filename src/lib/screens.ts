/**
 * Placeholder app screens, drawn on a 2D canvas so they can be used as WebGL textures
 * and as <img> sources. When the real 1080×2340 screenshots are in /public/screens,
 * set USE_REAL_SCREENS to true and they replace these drawings.
 */
export const USE_REAL_SCREENS = false

export type AppScreen = 'home' | 'join' | 'quick-add' | 'briefing' | 'paywall'
export type SafetyScreen = 'alarm' | 'silenced' | 'lit'
export type ScreenKind = AppScreen | SafetyScreen

export const SCREEN_W = 540
export const SCREEN_H = 1170

const C = {
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  muted: '#F1F5F9',
  text: '#0F172A',
  dim: '#475569',
  faint: '#5E6E82',
  hairline: '#E2E8F0',
  brand: '#0F766E',
  bright: '#14B8A6',
  tint: '#CCFBF1',
  soft: '#F0FDFA',
}

const SERIF = '"Instrument Serif", Georgia, serif'
const SANS = 'Inter, system-ui, sans-serif'

type Ctx = CanvasRenderingContext2D

function text(ctx: Ctx, s: string, x: number, y: number, size: number, opts: { weight?: number; color?: string; serif?: boolean; italic?: boolean; align?: CanvasTextAlign } = {}) {
  const { weight = 400, color = C.text, serif = false, italic = false, align = 'left' } = opts
  ctx.font = `${italic ? 'italic ' : ''}${serif ? 400 : weight} ${size}px ${serif ? SERIF : SANS}`
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(s, x, y)
}

function rect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fillStyle = fill
  ctx.fill()
  if (stroke) {
    ctx.lineWidth = 2
    ctx.strokeStyle = stroke
    ctx.stroke()
  }
}

function card(ctx: Ctx, x: number, y: number, w: number, h: number) {
  ctx.save()
  ctx.shadowColor = 'rgba(15,23,42,0.08)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 6
  rect(ctx, x, y, w, h, 28, C.surface)
  ctx.restore()
  rect(ctx, x, y, w, h, 28, 'rgba(0,0,0,0)', C.hairline)
}

function pill(ctx: Ctx, x: number, y: number, w: number, h: number, label: string, fill: string, color: string, size = 24) {
  rect(ctx, x, y, w, h, h / 2, fill)
  text(ctx, label, x + w / 2, y + h / 2 + size * 0.36, size, { weight: 600, color, align: 'center' })
}

function statusBar(ctx: Ctx, dark = false) {
  const col = dark ? '#fff' : C.text
  text(ctx, '9:41', 44, 58, 24, { weight: 600, color: col })
  ctx.fillStyle = col
  ctx.beginPath()
  ctx.arc(SCREEN_W / 2, 46, 13, 0, Math.PI * 2)
  ctx.fillStyle = '#0B0F14'
  ctx.fill()
  ctx.fillStyle = col
  rect(ctx, SCREEN_W - 92, 38, 44, 22, 6, 'rgba(0,0,0,0)', col)
  rect(ctx, SCREEN_W - 88, 42, 30, 14, 3, col)
}

function bell(ctx: Ctx, cx: number, cy: number, s: number, color: string) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.scale(s, s)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(-40, 26)
  ctx.bezierCurveTo(-30, 14, -32, -6, -30, -18)
  ctx.bezierCurveTo(-26, -44, 26, -44, 30, -18)
  ctx.bezierCurveTo(32, -6, 30, 14, 40, 26)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, 34, 10, 0, Math.PI)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, -44, 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function check(ctx: Ctx, cx: number, cy: number, s: number, color: string, width = 10) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(cx - 0.98 * s, cy - 0.28 * s)
  ctx.lineTo(cx - 0.16 * s, cy + 0.54 * s)
  ctx.lineTo(cx + 1.34 * s, cy - 0.96 * s)
  ctx.stroke()
  ctx.restore()
}

function eventRow(ctx: Ctx, y: number, title: string, meta: string, action?: 'join' | 'join-outline' | 'chip', chip?: string) {
  card(ctx, 32, y, SCREEN_W - 64, 132)
  rect(ctx, 56, y + 30, 6, 72, 3, action === 'chip' ? C.bright : C.brand)
  text(ctx, title, 84, y + 60, 28, { weight: 600 })
  text(ctx, meta, 84, y + 98, 21, { color: C.faint })
  if (action === 'join') pill(ctx, SCREEN_W - 172, y + 42, 112, 48, 'Join', C.brand, '#fff')
  if (action === 'join-outline') {
    rect(ctx, SCREEN_W - 172, y + 42, 112, 48, 24, C.surface, C.brand)
    text(ctx, 'Join', SCREEN_W - 116, y + 75, 24, { weight: 600, color: C.brand, align: 'center' })
  }
  if (action === 'chip' && chip) pill(ctx, SCREEN_W - 196, y + 46, 136, 40, chip, C.tint, C.brand, 19)
}

function drawHome(ctx: Ctx) {
  statusBar(ctx)
  text(ctx, 'Thursday', 40, 140, 22, { weight: 500, color: C.faint })
  text(ctx, 'Today', 40, 210, 76, { serif: true })
  pill(ctx, 40, 240, 150, 46, 'All lists', C.tint, C.brand, 20)
  pill(ctx, 202, 240, 120, 46, 'Work', C.muted, C.dim, 20)
  pill(ctx, 334, 240, 120, 46, 'Home', C.muted, C.dim, 20)
  eventRow(ctx, 320, 'Standup', '10:00 AM · Zoom', 'join-outline')
  eventRow(ctx, 472, 'Design review', '2:55 PM · Google Meet', 'join')
  eventRow(ctx, 624, 'Call the dentist', 'Reminder', 'chip', '4:30 PM')
  eventRow(ctx, 776, 'Pick up groceries', 'Home list', 'chip', '6:30 PM')
  ctx.save()
  ctx.shadowColor = 'rgba(15,118,110,0.35)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 8
  rect(ctx, SCREEN_W - 136, SCREEN_H - 176, 96, 96, 32, C.brand)
  ctx.restore()
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 7
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(SCREEN_W - 88, SCREEN_H - 150)
  ctx.lineTo(SCREEN_W - 88, SCREEN_H - 106)
  ctx.moveTo(SCREEN_W - 110, SCREEN_H - 128)
  ctx.lineTo(SCREEN_W - 66, SCREEN_H - 128)
  ctx.stroke()
}

function drawJoin(ctx: Ctx) {
  drawHome(ctx)
  ctx.fillStyle = 'rgba(15,23,42,0.35)'
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H)
  const y = 120
  ctx.save()
  ctx.shadowColor = 'rgba(15,23,42,0.25)'
  ctx.shadowBlur = 40
  ctx.shadowOffsetY = 12
  rect(ctx, 24, y, SCREEN_W - 48, 300, 32, C.surface)
  ctx.restore()
  text(ctx, 'TASKPAL · NOW', 56, y + 56, 18, { weight: 600, color: C.brand })
  text(ctx, 'Design review in 5 min', 56, y + 110, 32, { weight: 600 })
  text(ctx, 'Today · 2:55 PM', 56, y + 150, 22, { color: C.faint })
  pill(ctx, 56, y + 190, SCREEN_W - 112, 72, 'Join', C.brand, '#fff', 28)
  rect(ctx, 64, SCREEN_H - 200, SCREEN_W - 128, 80, 40, C.text)
  check(ctx, 112, SCREEN_H - 158, 14, C.bright, 5)
  text(ctx, 'Passcode copied', 148, SCREEN_H - 150, 24, { weight: 500, color: '#fff' })
}

function drawQuickAdd(ctx: Ctx) {
  statusBar(ctx)
  text(ctx, 'Quick ', 40, 190, 76, { serif: true })
  text(ctx, 'add', 220, 190, 76, { serif: true, italic: true, color: C.brand })
  rect(ctx, 32, 240, SCREEN_W - 64, 200, 28, C.surface, C.brand)
  const lines = ['Dentist Thursday 4:30pm,', 'remind me an hour before']
  lines.forEach((l, i) => text(ctx, l, 60, 304 + i * 44, 27, { color: C.text }))
  rect(ctx, 382, 334, 3, 36, 1, C.bright)
  text(ctx, 'TaskPal understood', 40, 506, 20, { weight: 600, color: C.faint })
  card(ctx, 32, 530, SCREEN_W - 64, 250)
  text(ctx, 'Dentist', 64, 592, 34, { weight: 600 })
  pill(ctx, 64, 620, 108, 44, 'Thu', C.tint, C.brand, 20)
  pill(ctx, 184, 620, 140, 44, '4:30 PM', C.tint, C.brand, 20)
  pill(ctx, 336, 620, 110, 44, 'Event', C.muted, C.dim, 20)
  bell(ctx, 82, 714, 0.32, C.brand)
  text(ctx, 'Reminder 1 hr before', 112, 722, 23, { color: C.dim })
  pill(ctx, 32, SCREEN_H - 170, SCREEN_W - 64, 84, 'Add', C.brand, '#fff', 28)
}

function drawBriefing(ctx: Ctx) {
  rect(ctx, 0, 0, SCREEN_W, 420, 0, C.soft)
  statusBar(ctx)
  text(ctx, 'Good', 40, 190, 76, { serif: true })
  text(ctx, 'morning.', 40, 262, 76, { serif: true, italic: true, color: C.brand })
  text(ctx, "Here's today's plan.", 40, 320, 24, { color: C.dim })
  const rows: [string, string, string][] = [
    ['9:00', 'Standup', 'Zoom'],
    ['11:30', 'Design review', 'Google Meet'],
    ['1:00', 'Lunch with Sam', 'Reminder'],
    ['4:30', 'Dentist', 'Reminder 1 hr before'],
  ]
  rows.forEach(([t, title, meta], i) => {
    const y = 460 + i * 142
    text(ctx, t, 40, y + 46, 24, { weight: 600, color: C.brand })
    rect(ctx, 122, y + 30, 2, 110, 1, C.hairline)
    ctx.beginPath()
    ctx.arc(123, y + 38, 8, 0, Math.PI * 2)
    ctx.fillStyle = i === 0 ? C.bright : C.surface
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = C.bright
    ctx.stroke()
    text(ctx, title, 150, y + 46, 27, { weight: 600 })
    text(ctx, meta, 150, y + 82, 21, { color: C.faint })
  })
}

function drawPaywall(ctx: Ctx) {
  statusBar(ctx)
  text(ctx, 'TaskPal', 40, 200, 84, { serif: true })
  const proX = 40 + ctx.measureText('TaskPal ').width
  text(ctx, 'Pro', proX, 200, 84,{ serif: true, italic: true, color: C.brand })
  pill(ctx, 40, 236, 220, 44, '7-day free trial', C.tint, C.brand, 19)
  const items = ['Backup alerts from our server', 'Sync & backup across devices', 'Plenty of AI quick-adds', 'Share with family or teammates', 'Unlimited lists']
  items.forEach((s, i) => {
    check(ctx, 58, 352 + i * 74, 10, C.brand, 5)
    text(ctx, s, 92, 362 + i * 74, 24, { color: C.text })
  })
  card(ctx, 32, 740, SCREEN_W - 64, 120)
  text(ctx, 'Yearly', 64, 792, 24, { weight: 600 })
  text(ctx, '$29.99/year', 64, 828, 22, { color: C.faint })
  pill(ctx, SCREEN_W - 210, 774, 150, 44, 'Save 37%', C.tint, C.brand, 19)
  pill(ctx, 32, SCREEN_H - 180, SCREEN_W - 64, 84, 'Start free trial', C.brand, '#fff', 28)
}

function drawSafety(ctx: Ctx, kind: SafetyScreen) {
  const lit = kind === 'lit'
  const silenced = kind === 'silenced'
  ctx.fillStyle = lit ? C.brand : silenced ? '#E5E7EB' : C.surface
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H)
  statusBar(ctx, lit)
  const cy = 500
  if (lit) {
    ctx.beginPath()
    ctx.arc(SCREEN_W / 2, cy, 120, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    ctx.fill()
    check(ctx, SCREEN_W / 2 - 8, cy, 44, '#fff', 18)
    text(ctx, 'Backup alert', SCREEN_W / 2, 720, 40, { serif: true, color: '#fff', align: 'center' })
    text(ctx, 'Standup · now', SCREEN_W / 2, 770, 26, { weight: 500, color: C.tint, align: 'center' })
    pill(ctx, 80, 860, SCREEN_W - 160, 80, 'Join', '#fff', C.brand, 28)
    return
  }
  ctx.beginPath()
  ctx.arc(SCREEN_W / 2, cy, 120, 0, Math.PI * 2)
  ctx.fillStyle = silenced ? '#D1D5DB' : C.tint
  ctx.fill()
  bell(ctx, SCREEN_W / 2, cy + 6, 1.4, silenced ? '#9CA3AF' : C.brand)
  if (silenced) {
    ctx.strokeStyle = '#6B7280'
    ctx.lineWidth = 12
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(SCREEN_W / 2 - 80, cy - 80)
    ctx.lineTo(SCREEN_W / 2 + 80, cy + 80)
    ctx.stroke()
    rect(ctx, SCREEN_W / 2 - 60, 720, 104, 52, 10, 'rgba(0,0,0,0)', '#6B7280')
    rect(ctx, SCREEN_W / 2 + 46, 736, 10, 20, 3, '#6B7280')
    rect(ctx, SCREEN_W / 2 - 52, 728, 24, 36, 4, '#F59E0B')
    text(ctx, 'Battery saver', SCREEN_W / 2, 830, 26, { weight: 500, color: '#6B7280', align: 'center' })
    return
  }
  text(ctx, 'Standup · now', SCREEN_W / 2, 720, 40, { serif: true, align: 'center' })
  text(ctx, 'Zoom', SCREEN_W / 2, 770, 26, { color: C.faint, align: 'center' })
}

export function paintScreen(canvas: HTMLCanvasElement, kind: ScreenKind) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, SCREEN_W, SCREEN_H)
  ctx.fillStyle = C.surface
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H)
  switch (kind) {
    case 'home': drawHome(ctx); break
    case 'join': drawJoin(ctx); break
    case 'quick-add': drawQuickAdd(ctx); break
    case 'briefing': drawBriefing(ctx); break
    case 'paywall': drawPaywall(ctx); break
    default: drawSafety(ctx, kind)
  }
}

const canvases = new Map<ScreenKind, HTMLCanvasElement>()

export function screenCanvas(kind: ScreenKind): HTMLCanvasElement {
  let canvas = canvases.get(kind)
  if (!canvas) {
    canvas = document.createElement('canvas')
    canvas.width = SCREEN_W
    canvas.height = SCREEN_H
    paintScreen(canvas, kind)
    canvases.set(kind, canvas)
  }
  return canvas
}

/** Resolves once the serif and sans faces are ready, so canvas text isn't drawn in a fallback font. */
export const fontsReady: Promise<void> =
  typeof document === 'undefined'
    ? Promise.resolve()
    : Promise.all([
        document.fonts.load('64px "Instrument Serif"'),
        document.fonts.load('italic 64px "Instrument Serif"'),
        document.fonts.load('400 24px Inter'),
        document.fonts.load('600 24px Inter'),
      ])
        .then(() => undefined)
        .catch(() => undefined)

export function realScreenUrl(kind: AppScreen) {
  return `/screens/${kind}.png`
}

/** URL for an <img>: the real screenshot when available, otherwise the drawn placeholder. */
export async function screenImageUrl(kind: AppScreen): Promise<string> {
  if (USE_REAL_SCREENS) return realScreenUrl(kind)
  await fontsReady
  const canvas = screenCanvas(kind)
  paintScreen(canvas, kind)
  return canvas.toDataURL('image/png')
}
