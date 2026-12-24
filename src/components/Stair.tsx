import type { CSSProperties } from 'react'

/** A pipeline drawn as descending steps, with a highlight travelling down them. */
export default function Stair({ steps, gates = [] }: { steps: string[]; gates?: string[] }) {
  return (
    <ol className="stair" style={{ '--n': steps.length } as CSSProperties}>
      {steps.map((step, i) => (
        <li key={step} className={gates.includes(step) ? 'gate' : undefined} style={{ '--i': i } as CSSProperties}>
          {step}
        </li>
      ))}
    </ol>
  )
}
