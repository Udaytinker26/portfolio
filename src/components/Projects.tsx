import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, type Project } from '../data/projects'
import ProjectCard, { ProjectTile } from './ProjectCard'
import ProjectModal from './ProjectModal'
import { GradientText } from './GradientText'

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="relative border-t border-line bg-bg px-5 py-32 sm:px-8 sm:py-40 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          <span className="text-accent">04</span>
          <span aria-hidden="true">—</span>
          <span>Selected Work</span>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display max-w-3xl font-semibold uppercase leading-[0.95] tracking-tight text-fg"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
          >
            <GradientText>Things</GradientText> I've built.
          </motion.h2>
          <p className="max-w-sm font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted">
            {projects.length} projects — AI systems, APIs, mobile apps and web. Click any card for the full case study.
          </p>
        </div>

        <div className="mt-20 space-y-8 sm:mt-24 sm:space-y-10">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>

        <div className="mt-28 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          <span>More Projects</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => (
            <ProjectTile key={project.id} project={project} index={index} onOpen={() => setActiveProject(project)} />
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
