import { useEffect, useRef, type RefObject } from 'react'
import { skillGroups } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

const COUNT = 760
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const NEAREST = 4
/** The spiral carries on past the sun as faint dots that light up in waves. */
const FIELD_REACH = 3.4
const LEVELS = 10
const STREAKS = 16
/** Narrow upright screens put the sun above the name; must match the hero media query in index.css. */
const STACKED = '(max-width: 640px), (max-width: 899px) and (orientation: portrait)'
/** How long the sun keeps looking where a finger last touched it. */
const TOUCH_HOLD = 2600
const COLORS = { core: '#ffd95e', mid: '#ff8f5c', rim: '#d02c5f', skill: '#ffffff', chip: '#fff1ec', chipText: '#2a0d18' }

type Dot = { angle: number; radius: number; skill?: string }

/** Sunflower spiral of dots; each skill takes the free dot closest to its category's sector. */
function buildDots(): Dot[] {
  const dots: Dot[] = Array.from({ length: COUNT }, (_, i) => ({
    angle: i * GOLDEN_ANGLE,
    radius: Math.sqrt((i + 0.5) / COUNT),
  }))
  skillGroups.forEach((group, g) => {
    group.skills.forEach((skill, s) => {
      const angle = (g / skillGroups.length) * Math.PI * 2 + ((s % 3) - 1) * 0.22
      const radius = 0.3 + (s / group.skills.length) * 0.62
      let best: Dot | undefined
      let bestDistance = Infinity
      for (const dot of dots) {
        if (dot.skill) continue
        const distance = Math.hypot(
          Math.cos(dot.angle) * dot.radius - Math.cos(angle) * radius,
          Math.sin(dot.angle) * dot.radius - Math.sin(angle) * radius,
        )
        if (distance < bestDistance) {
          bestDistance = distance
          best = dot
        }
      }
      if (best) best.skill = skill
    })
  })
  return dots
}

const DOTS = buildDots()
const SKILL_DOTS = DOTS.filter((dot) => dot.skill)
const FIELD: Dot[] = Array.from({ length: Math.round(COUNT * (FIELD_REACH ** 2 - 1)) }, (_, i) => ({
  angle: (COUNT + i) * GOLDEN_ANGLE,
  radius: Math.sqrt((COUNT + i + 0.5) / COUNT),
}))
/** Fixed pseudo-random starts, so streaks are spread out but every visit looks composed. */
const streak = (i: number, round: number) => ({
  angle: ((i * 0.618 + round * 0.377) % 1) * Math.PI * 2,
  speed: 0.13 + ((i * 0.733) % 1) * 0.1,
  offset: (i * 0.417) % 1,
})

export default function SunField({ host }: { host: RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const section = host.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !section || !ctx) return

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let R = 0
    let frame = 0
    let visible = true
    let last = 0
    let clock = reducedMotion ? 10 : 0
    let pickedAt = -1
    let picked: Dot[] = []
    let pointer: { x: number; y: number } | null = null
    let mouse: { x: number; y: number } | null = null
    let quiet: { left: number; top: number; right: number; bottom: number }[] = []
    let field = FIELD
    let stacked = false
    let floor = 0
    let release = 0
    const query = { x: 0, y: 0 }
    const labelY: number[] = []

    // When stacked, the sun also rises from behind the name as it grows.
    const position = (dot: Dot, spin: number, grow: number) => ({
      x: cx + Math.cos(dot.angle + spin) * dot.radius * R * grow,
      y: cy + Math.sin(dot.angle + spin) * dot.radius * R * grow + (stacked ? (1 - grow) * R : 0),
    })

    /** Dims the background around text so it stays easy to read. */
    const calm = (x: number, y: number) => {
      let amount = 1
      for (const box of quiet) {
        const away = Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom))
        amount = Math.min(amount, 0.22 + Math.min(away / (stacked ? 60 : 110), 1) * 0.78)
      }
      return amount
    }

    const drawBackground = (spin: number) => {
      // Dots are grouped by brightness so each group is a single fill.
      const groups: Path2D[] = Array.from({ length: LEVELS }, () => new Path2D())
      const size = Math.max(R * 0.0085, 2)
      for (const dot of field) {
        const x = cx + Math.cos(dot.angle + spin) * dot.radius * R
        const y = cy + Math.sin(dot.angle + spin) * dot.radius * R
        if (x < -8 || y < -8 || x > width + 8 || y > height + 8) continue
        const arrived = reducedMotion ? 1 : Math.min(Math.max(clock * 1.1 - dot.radius, 0), 1)
        const crest = Math.max(Math.sin(dot.radius * 4.6 - clock * 1.15 + Math.sin(dot.angle * 3 + clock * 0.2) * 0.35), 0) ** 3
        const touch = mouse ? Math.exp(-((x - mouse.x) ** 2 + (y - mouse.y) ** 2) / 14000) : 0
        const light = Math.min((0.13 + crest * 0.75 + touch * 0.6) * calm(x, y) * arrived, 1)
        const level = Math.min(Math.floor(light * LEVELS), LEVELS - 1)
        const r = size * (0.75 + light * 0.9)
        groups[level].moveTo(x + r, y)
        groups[level].arc(x, y, r, 0, Math.PI * 2)
      }
      groups.forEach((path, level) => {
        ctx.globalAlpha = 0.12 + (level / LEVELS) * 0.68
        ctx.fillStyle = level > 5 ? COLORS.mid : COLORS.rim
        ctx.fill(path)
      })

      // Streaks of light curve in from the edges and fade as they reach the sun.
      if (!reducedMotion) {
        ctx.lineCap = 'round'
        ctx.strokeStyle = COLORS.core
        const count = stacked ? STREAKS / 2 : STREAKS
        for (let i = 0; i < count; i++) {
          const { speed, offset } = streak(i, 0)
          const travelled = clock * speed + offset
          const t = travelled % 1
          const { angle } = streak(i, Math.floor(travelled))
          const at = (when: number) => {
            const reach = R * (1.02 + (1 - when) * 2)
            const turn = angle + when * 0.9
            return { x: cx + Math.cos(turn) * reach, y: cy + Math.sin(turn) * reach }
          }
          const fade = Math.sin(t * Math.PI) * Math.min(clock / 3, 1)
          for (let k = 0; k < 12; k++) {
            const a = at(t - k * 0.013)
            const b = at(t - (k + 1) * 0.013)
            ctx.globalAlpha = Math.max(fade * (1 - k / 12) * 1.2 * calm(a.x, a.y), 0)
            ctx.lineWidth = 3.2 * (1 - k / 14)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const draw = () => {
      const intro = Math.min(clock / 1.8, 1)
      const grow = 1 - Math.pow(1 - intro, 4)
      const spin = reducedMotion ? 0 : clock * 0.012
      ctx.clearRect(0, 0, width, height)
      drawBackground(spin)

      // With no pointer over the sun, the query drifts on its own.
      const target = pointer ?? {
        x: cx + Math.cos(clock * 0.31) * R * 0.5,
        y: stacked ? cy - R * 0.15 + Math.sin(clock * 0.47) * R * 0.4 : cy + Math.sin(clock * 0.47) * R * 0.5,
      }
      const follow = reducedMotion || clock < 0.05 ? 1 : pointer ? 0.16 : 0.05
      query.x += (target.x - query.x) * follow
      query.y += (target.y - query.y) * follow

      const spread = (R * 0.17) ** 2
      const base = R * (stacked ? 0.0145 : 0.0125)
      for (const dot of DOTS) {
        const { x, y } = position(dot, spin, grow)
        const near = Math.exp(-((x - query.x) ** 2 + (y - query.y) ** 2) / spread)
        const wave = reducedMotion ? 0 : Math.sin(dot.radius * 9 - clock * 1.4) * 0.16
        const size = base * (dot.skill ? 1.45 : 0.8 + dot.radius * 0.4 + wave) * (1 + near * 0.7) * grow
        ctx.fillStyle = dot.skill ? COLORS.skill : dot.radius < 0.45 ? COLORS.core : dot.radius < 0.76 ? COLORS.mid : COLORS.rim
        if (stacked) ctx.globalAlpha = calm(x, y)
        ctx.beginPath()
        ctx.arc(x, y, Math.max(size, 0), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (intro < 0.7) return

      if (reducedMotion || clock - pickedAt > (pointer ? 0.12 : 0.9)) {
        pickedAt = clock
        const distance = (dot: Dot) => {
          const p = position(dot, spin, grow)
          return (p.x - query.x) ** 2 + (p.y - query.y) ** 2
        }
        picked = [...SKILL_DOTS].sort((a, b) => distance(a) - distance(b)).slice(0, NEAREST)
      }

      const found = picked.map((dot) => ({ dot, ...position(dot, spin, grow) })).sort((a, b) => a.y - b.y)
      const font = stacked ? 14 : 16
      const row = font * 2.1
      ctx.font = `600 ${font}px "Anek Latin Variable", sans-serif`
      const widths = found.map(({ dot }) => ctx.measureText(dot.skill!).width + font * 1.5)
      const widest = Math.max(...widths)
      const gap = Math.min(R * 0.3, 110)
      const right = query.x + gap + widest < width - 12
      const edge = right ? query.x + gap : Math.max(query.x - gap, widest + 12)
      const top = Math.min(Math.max(query.y - (row * (NEAREST - 1)) / 2, stacked ? 82 : 90), floor - row * NEAREST - 8 + font)

      ctx.strokeStyle = COLORS.chip
      ctx.lineWidth = 1.75
      ctx.lineCap = 'round'
      found.forEach(({ x, y }, i) => {
        const goal = top + i * row
        labelY[i] = labelY[i] === undefined || reducedMotion ? goal : labelY[i] + (goal - labelY[i]) * 0.2
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.bezierCurveTo((x + edge) / 2, y, (x + edge) / 2, labelY[i], edge, labelY[i])
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x, y, base * 2.6, 0, Math.PI * 2)
        ctx.stroke()
      })
      // Labels go last so no line crosses their text.
      ctx.textBaseline = 'middle'
      found.forEach(({ dot }, i) => {
        const left = right ? edge : edge - widths[i]
        // A thick round-capped line, since older phones have no roundRect.
        ctx.lineWidth = font * 1.8
        ctx.beginPath()
        ctx.moveTo(left + font * 0.9, labelY[i])
        ctx.lineTo(left + widths[i] - font * 0.9, labelY[i])
        ctx.stroke()
        ctx.fillStyle = COLORS.chipText
        ctx.fillText(dot.skill!, left + font * 0.75, labelY[i] + 1)
      })
    }

    const loop = (now: number) => {
      clock += Math.min((now - last) / 1000, 0.05)
      last = now
      draw()
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (reducedMotion) return draw()
      if (!visible) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = section.clientWidth
      height = section.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const origin = section.getBoundingClientRect()
      stacked = window.matchMedia(STACKED).matches
      floor = height
      if (stacked) {
        floor = section.querySelector('h1')!.getBoundingClientRect().top - origin.top
        R = Math.min(width * 0.49, (floor - 44) / 1.42)
        cx = width / 2
        cy = floor - R * 0.42
      } else {
        R = Math.min(width * 0.28, height * 0.47)
        cx = width - R * 0.92
        cy = height * 0.53
      }
      const farthest = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) / R
      // Phones get every other background dot, which keeps the spiral and halves the work.
      field = FIELD.filter((dot, i) => dot.radius < farthest + 0.05 && (!stacked || i % 2 === 0))
      quiet = [...section.querySelectorAll(`${stacked ? 'h1 .mask' : 'h1'}, .hero-copy p, .actions, .hero-note`)].map((element) => {
        const box = element.getBoundingClientRect()
        return { left: box.left - origin.left, right: box.right - origin.left, top: box.top - origin.top, bottom: box.bottom - origin.top }
      })
      section.style.setProperty('--sun-x', `${cx}px`)
      section.style.setProperty('--sun-y', `${cy}px`)
      section.style.setProperty('--sun-r', `${R}px`)
      draw()
    }

    const onPointer = (event: PointerEvent) => {
      clearTimeout(release)
      const box = section.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      mouse = { x, y }
      pointer = Math.hypot(x - cx, y - cy) < R * 1.05 ? { x, y } : null
      if (reducedMotion) draw()
    }
    const forget = () => {
      pointer = null
      mouse = null
    }
    // Lifting a finger also counts as leaving, so a tap is held for a moment.
    const onLeave = (event: PointerEvent) => {
      clearTimeout(release)
      if (event.pointerType === 'mouse') forget()
      else release = window.setTimeout(forget, TOUCH_HOLD)
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(section)
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    views.observe(section)
    section.addEventListener('pointermove', onPointer)
    section.addEventListener('pointerdown', onPointer)
    section.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(release)
      sizes.disconnect()
      views.disconnect()
      section.removeEventListener('pointermove', onPointer)
      section.removeEventListener('pointerdown', onPointer)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [host, reducedMotion])

  return <canvas ref={canvasRef} className="sun" aria-hidden="true" />
}
