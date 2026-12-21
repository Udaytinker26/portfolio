import type { CSSProperties } from 'react'
import { trackGlow } from '../animations/glow'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'

type ProjectCardProps = {
  project: Project
  onOpen: () => void
  reverse?: boolean
}

function Cover({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-bg-raised ${className}`}>
      <img
        src={images.projects[project.id]}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
      {project.note && (
        <span className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-bg/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted backdrop-blur">
          {project.note}
        </span>
      )}
      <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-bg/70 text-fg backdrop-blur transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
        <ArrowUpRight size={17} />
      </span>
    </div>
  )
}


export default function ProjectCard({ project, onOpen, reverse = false }: ProjectCardProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.button
      onMouseMove={trackGlow}
      onClick={onOpen}
      data-cursor="project"
      aria-haspopup="dialog"
      initial={reducedMotion ? false : { opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--accent-card': project.accent } as CSSProperties}
      className="glow-card group relative grid w-full items-center gap-10 rounded-3xl border border-line bg-bg-raised/40 p-5 text-left sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:p-10"
    >
      <Cover project={project} className={`aspect-[16/10] ${reverse ? 'lg:order-2' : ''}`} />

      <div className="relative">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs">
          <span className="text-muted">{project.number}</span>
          <span className="h-px w-8 bg-line" />
          <span style={{ color: project.accent }}>{project.category}</span>
        </div>
        <h3
          className="font-display mt-5 font-semibold uppercase leading-[0.95] tracking-tight text-fg transition-transform duration-500 group-hover:translate-x-1"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3.4rem)' }}
        >
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{project.subtitle}</p>
        )}
        <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{project.description}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="rounded-full border border-line bg-bg/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              {tech}
            </span>
          ))}
        </div>
        <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-fg">
          View Case Study
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </div>
    </motion.button>
  )
}

export function ProjectTile({ project, onOpen, index }: { project: Project; onOpen: () => void; index: number }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.button
      onMouseMove={trackGlow}
      onClick={onOpen}
      data-cursor="project"
      aria-haspopup="dialog"
      initial={reducedMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ '--accent-card': project.accent } as CSSProperties}
      className="glow-card group relative flex h-full w-full flex-col rounded-3xl border border-line bg-bg-raised/40 p-4 text-left transition-transform duration-500 hover:-translate-y-1.5 sm:p-5"
    >
      <Cover project={project} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col px-1 pb-1 pt-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span style={{ color: project.accent }}>{project.category}</span>
          <span className="text-muted">{project.number}</span>
        </div>
        <h3 className="font-display mt-3 text-2xl font-semibold uppercase leading-tight tracking-tight text-fg">{project.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.tech.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  )
}
