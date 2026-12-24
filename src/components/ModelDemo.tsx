import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import model from '../data/cropModel.json'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Forest } from '../lib/forest'

const INPUTS = [
  { label: 'Nitrogen', min: 0, max: 140, step: 1, unit: '' },
  { label: 'Phosphorus', min: 5, max: 145, step: 1, unit: '' },
  { label: 'Potassium', min: 5, max: 205, step: 1, unit: '' },
  { label: 'Temperature', min: 9, max: 44, step: 0.1, unit: '°C' },
  { label: 'Humidity', min: 14, max: 100, step: 0.1, unit: '%' },
  { label: 'Soil pH', min: 3.5, max: 9.9, step: 0.1, unit: '' },
  { label: 'Rainfall', min: 20, max: 299, step: 0.1, unit: 'mm' },
]
const PRESETS = Object.entries(model.presets)
const NAMES: Record<string, string> = {
  kidneybeans: 'Kidney beans', mothbeans: 'Moth beans', mungbean: 'Mung bean', pigeonpeas: 'Pigeon peas', blackgram: 'Black gram',
}
const nameOf = (crop: string) => NAMES[crop] ?? crop[0].toUpperCase() + crop.slice(1)

export default function ModelDemo() {
  const root = useRef<HTMLDivElement>(null)
  const near = useInView(root, { once: true, margin: '800px' })
  const reducedMotion = useReducedMotion()
  const [forest, setForest] = useState<Forest | null>(null)
  const [failed, setFailed] = useState(false)
  const [values, setValues] = useState<number[]>(PRESETS[0][1])
  const tween = useRef<{ stop: () => void } | null>(null)

  useEffect(() => {
    if (!near) return
    let live = true
    fetch('/models/crop-forest.bin')
      .then((response) => {
        if (!response.ok) throw new Error(`Model request failed: ${response.status}`)
        return response.arrayBuffer()
      })
      .then((buffer) => live && setForest(new Forest(buffer, model.sizes)))
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [near])
  useEffect(() => () => tween.current?.stop(), [])

  const votes = useMemo(() => forest?.votes(values) ?? null, [forest, values])
  const ranked = useMemo(() => {
    const counts = new Map<number, number>()
    votes?.forEach((crop) => counts.set(crop, (counts.get(crop) ?? 0) + 1))
    return [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])
  }, [votes])

  const applyPreset = (goal: number[]) => {
    tween.current?.stop()
    if (reducedMotion) return setValues(goal)
    const from = values
    tween.current = animate(0, 1, {
      duration: 0.9,
      ease: 'easeInOut',
      onUpdate: (t) => setValues(goal.map((end, i) => from[i] + (end - from[i]) * t)),
    })
  }

  return (
    <div className="demo" ref={root}>
      <div className="demo-inputs">
        <div className="presets" role="group" aria-label="Typical conditions for a crop">
          <span>Conditions for</span>
          {PRESETS.map(([crop, goal]) => (
            <button key={crop} onClick={() => applyPreset(goal)}>{nameOf(crop)}</button>
          ))}
        </div>
        {INPUTS.map((input, i) => (
          <label key={input.label}>
            <span>{input.label}</span>
            <output>{values[i].toFixed(input.step < 1 ? 1 : 0)}{input.unit && ` ${input.unit}`}</output>
            <input
              type="range"
              min={input.min}
              max={input.max}
              step={input.step}
              value={values[i]}
              style={{ backgroundSize: `${((values[i] - input.min) / (input.max - input.min)) * 100}% 100%` }}
              onChange={(event) => {
                tween.current?.stop()
                const next = Number(event.target.value)
                setValues((current) => current.map((value, j) => (j === i ? next : value)))
              }}
            />
          </label>
        ))}
      </div>

      <div className="demo-result">
        {failed ? (
          <p>The model could not be loaded. Reload the page to try again.</p>
        ) : (
          <>
            <p>The forest recommends</p>
            <p className="winner" aria-live="polite">{ranked.length ? nameOf(model.classes[ranked[0][0]]) : 'Loading…'}</p>
            <div className="trees" aria-hidden="true">
              {model.sizes.map((_, i) => (
                <i key={i} className={!votes ? '' : votes[i] === ranked[0][0] ? 'first' : votes[i] === ranked[1]?.[0] ? 'second' : ''} />
              ))}
            </div>
            <ul className="tally">
              {ranked.slice(0, 3).map(([crop, count], rank) => (
                <li key={rank}>
                  <i className={rank === 0 ? 'first' : rank === 1 ? 'second' : ''} />
                  {nameOf(model.classes[crop])} <b>{count} of 200 trees</b>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
