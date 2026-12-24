import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Pause, Play } from 'lucide-react'
import { personal } from '../data/personal'
import { useIsTouchDevice } from '../hooks/useMediaQuery'
import { setPlayMotion, useMotionChoice } from '../hooks/useReducedMotion'
import SunField from './SunField'

const ease = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const touch = useIsTouchDevice()
  const { asksForLess, play } = useMotionChoice()

  return (
    <section id="top" className="hero" ref={ref}>
      <SunField host={ref} />
      <div className="hero-copy">
        <h1 aria-label={personal.name}>
          {personal.name.split(' ').map((word, i) => (
            <span className="mask" key={i} aria-hidden="true">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}>
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="hero-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }}>
          <p className="hero-lead">{personal.headline}</p>
          <p className="hero-intro">{personal.intro}</p>
          <div className="actions">
            <a className="btn" href="#work">See my work <ArrowDown size={18} /></a>
            <a className="btn ghost" href={personal.resumeUrl} download="Uday-Tinker-Resume.pdf">Resume <Download size={18} /></a>
          </div>
        </motion.div>
        {asksForLess && (
          <button className="motion-switch" aria-label={play ? 'Stop animation' : 'Play animation'} onClick={() => setPlayMotion(!play)}>
            {play ? <Pause size={16} /> : <Play size={16} />} {play ? 'Stop' : 'Play'}
          </button>
        )}
      </div>
      <motion.p className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}>
        <b lang="hi">उदय</b>
        <span>
          Uday means sunrise. {touch ? 'Touch' : 'Move across'} this one and it finds my nearest skills, much like vector search finds context.
        </span>
      </motion.p>
    </section>
  )
}
