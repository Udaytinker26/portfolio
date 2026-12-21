import type { MouseEvent } from 'react'

/** Tracks the pointer to drive the per-card glow (--mx / --my). */
export function trackGlow(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
