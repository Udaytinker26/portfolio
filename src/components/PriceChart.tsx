import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { firstYear, mandiPrices } from '../data/mandiPrices'

const COLORS = ['#c98a12', '#e5487a', '#4f7df0']
const YEARS = mandiPrices[0].values.map((_, i) => firstYear + i)
const MAX = 10000
const PAD = { top: 18, right: 76, bottom: 30, left: 56 }
const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`

export default function PriceChart() {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(640)
  const [hover, setHover] = useState<number | null>(null)
  const height = width < 520 ? 280 : 380

  useEffect(() => {
    if (!box.current) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  const x = (i: number) => PAD.left + (i / (YEARS.length - 1)) * (width - PAD.left - PAD.right)
  const y = (value: number) => PAD.top + (1 - value / MAX) * (height - PAD.top - PAD.bottom)
  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const at = event.clientX - event.currentTarget.getBoundingClientRect().left
    const i = Math.round(((at - PAD.left) / (width - PAD.left - PAD.right)) * (YEARS.length - 1))
    setHover(Math.min(Math.max(i, 0), YEARS.length - 1))
  }
  const onKey = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    setHover((i) => Math.min(Math.max((i ?? 6) + step, 0), YEARS.length - 1))
  }

  return (
    <figure className="chart">
      <figcaption>Median price per quintal, Jaipur district markets</figcaption>
      <ul className="legend">
        {mandiPrices.map((series, s) => <li key={series.crop}><i style={{ background: COLORS[s] }} />{series.crop}</li>)}
      </ul>
      <div className="plot" ref={box}>
        <svg
          width={width}
          height={height}
          role="img"
          tabIndex={0}
          aria-label="Line chart of yearly median prices for guar, mustard and wheat, 2006 to 2025. Guar jumps to 10,000 rupees in 2012. Use the arrow keys to read each year."
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
          onKeyDown={onKey}
          onBlur={() => setHover(null)}
        >
          {[0, 2500, 5000, 7500, 10000].map((tick) => (
            <g key={tick}>
              <line x1={PAD.left} x2={width - PAD.right} y1={y(tick)} y2={y(tick)} className="grid" />
              <text x={PAD.left - 8} y={y(tick) + 4} textAnchor="end">{rupees(tick)}</text>
            </g>
          ))}
          {YEARS.map((year, i) => (i % (width < 520 ? 6 : 3) === 0 ? <text key={year} x={x(i)} y={height - 8} textAnchor="middle">{year}</text> : null))}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={height - PAD.bottom} className="cross" />}
          {mandiPrices.map((series, s) => (
            <g key={series.crop}>
              <path d={`M${series.values.map((value, i) => `${x(i)},${y(value)}`).join('L')}`} stroke={COLORS[s]} pathLength={1} className="line" />
              {hover !== null && <circle cx={x(hover)} cy={y(series.values[hover])} r={5} fill={COLORS[s]} className="dot" />}
              <text x={width - PAD.right + 10} y={y(series.values.at(-1)!) + 4} className="name">{series.crop}</text>
            </g>
          ))}
        </svg>
        {hover !== null && (
          <div className="tip" role="status" style={{ left: Math.min(Math.max(x(hover) + (hover > YEARS.length / 2 ? -172 : 14), 0), width - 158) }}>
            <b>{YEARS[hover]}</b>
            {mandiPrices.map((series, s) => (
              <span key={series.crop}><i style={{ background: COLORS[s] }} />{series.crop}<b>{rupees(series.values[hover])}</b></span>
            ))}
          </div>
        )}
      </div>
      <details>
        <summary>Show as table</summary>
        <div className="scroll" tabIndex={0} role="region" aria-label="Price table">
          <table>
            <thead><tr><th>Year</th>{mandiPrices.map((series) => <th key={series.crop}>{series.crop}</th>)}</tr></thead>
            <tbody>
              {YEARS.map((year, i) => (
                <tr key={year}><td>{year}</td>{mandiPrices.map((series) => <td key={series.crop}>{rupees(series.values[i])}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
