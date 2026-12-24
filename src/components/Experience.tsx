import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { experiences, type Experience as Job } from '../data/experience'
import Reveal from './Reveal'

function JobEntry({ job }: { job: Job }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] })
  return (
    <article className="job" ref={ref}>
      <motion.i className="job-line" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
      <div className="job-side">
        <h3>{job.company}</h3>
        <p>{job.role}</p>
        <p>{job.period}</p>
        <p>{job.location}</p>
      </div>
      <div>
        <Reveal><p className="job-lead">{job.summary}</p></Reveal>
        <ul>
          {job.points.map((point) => (
            <li key={point}><Reveal>{point}</Reveal></li>
          ))}
        </ul>
        <p className="tech">{job.tech.join(', ')}</p>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="band">
      <Reveal className="head"><h2>Experience</h2></Reveal>
      {experiences.map((job) => <JobEntry key={job.id} job={job} />)}
    </section>
  )
}
