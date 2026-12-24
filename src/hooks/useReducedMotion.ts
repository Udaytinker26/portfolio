import { useSyncExternalStore } from 'react'
import { useMediaQuery } from './useMediaQuery'

/** A visitor whose device asks for less motion can still choose to play it here. */
const KEY = 'play-motion'
const listeners = new Set<() => void>()
let playing = false
try {
  playing = localStorage.getItem(KEY) === '1'
} catch {
  // Storage can be blocked; the choice then lasts for this visit only.
}
const mark = () => document.documentElement.toggleAttribute('data-play-motion', playing)
mark()

export function setPlayMotion(value: boolean) {
  playing = value
  mark()
  try {
    localStorage.setItem(KEY, value ? '1' : '0')
  } catch {
    // See above.
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useMotionChoice() {
  const asksForLess = useMediaQuery('(prefers-reduced-motion: reduce)')
  const play = useSyncExternalStore(subscribe, () => playing)
  return { asksForLess, play }
}

export function useReducedMotion() {
  const { asksForLess, play } = useMotionChoice()
  return asksForLess && !play
}
