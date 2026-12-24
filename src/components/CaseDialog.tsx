import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/projects'
import Stair from './Stair'

export default function CaseDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  // Native <dialog> handles focus trapping, Escape and returning focus.
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="case"
      aria-labelledby="case-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="case-body">
        <button className="case-close" onClick={onClose} aria-label="Close case study"><X size={22} /></button>
        <p>{project.subtitle}</p>
        <h2 id="case-title">{project.title}</h2>
        <p className="case-lead">{project.overview}</p>
        {project.image && <img src={project.image} alt={`Preview of ${project.title}`} width={2000} height={1250} />}
        <div className="case-cols">
          <div>
            <h3>What it does</h3>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h3>Built with</h3>
            <p>{project.tech.join(', ')}</p>
          </div>
          <div>
            <h3>How it works</h3>
            <Stair steps={project.architecture} gates={project.gates} />
          </div>
        </div>
        <div className="actions">
          {project.github && <a className="btn" href={project.github} target="_blank" rel="noreferrer">View code <ArrowUpRight size={18} /></a>}
          {!project.github && <p>The code is private. I’m happy to walk through it in an interview.</p>}
        </div>
      </div>
    </dialog>
  )
}
