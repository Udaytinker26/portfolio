import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { certifications, education } from '../data/education'
import { personal } from '../data/personal'
import { skillGroups } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Reveal from './Reveal'

const words = personal.about.split(' ')

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / words.length, (index + 4) / words.length], [0.25, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })

  return (
    <section id="about" className="band">
      <h2 className="sr-only">About</h2>
      <p className="statement" ref={ref}>
        {reducedMotion ? personal.about : words.map((word, i) => <Word key={i} word={word} index={i} progress={scrollYProgress} />)}
      </p>

      <Reveal><h3 className="more">Toolkit</h3></Reveal>
      <dl className="kit">
        {skillGroups.map((group) => (
          <Reveal key={group.category}>
            <dt>{group.category}</dt>
            <dd>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="study">
        <Reveal>
          <h3 className="more">Education</h3>
          <p className="study-title">{education.degree}</p>
          <p>{education.institution}, {education.period}</p>
          <p>CGPA {education.cgpa} out of {education.cgpaScale}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="more">Certifications</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}><b>{cert.name}</b> <span>{cert.issuer}</span></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
