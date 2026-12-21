import { motion } from 'framer-motion'
import { Bot, Boxes, BrainCircuit, Code2, Database, Server, Smartphone, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/skills'
import { GradientText } from './GradientText'
import { trackGlow } from '../animations/glow'

const icons: Record<string, LucideIcon> = {
  'Generative AI': BrainCircuit,
  'LLM APIs & Models': Bot,
  Backend: Server,
  Languages: Code2,
  Databases: Database,
  'Frontend & Mobile': Smartphone,
  'Machine Learning': Boxes,
  'Tools & Testing': Wrench,
}

function SkillCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  const Icon = icons[group.category] ?? Code2
  const wide = index === 0

  return (
    <motion.div
      onMouseMove={trackGlow}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`glow-card group relative flex flex-col rounded-3xl border border-line bg-bg-raised/40 p-6 sm:p-8 ${wide ? 'md:col-span-2' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display mt-2 text-2xl font-semibold uppercase tracking-tight text-fg sm:text-[1.7rem]">{group.category}</h3>
          <p className="mt-1.5 text-sm text-muted">{group.blurb}</p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
          <Icon size={20} />
        </span>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-line bg-bg/70 px-3.5 py-1.5 text-sm text-fg/90 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function SkillsMatrix() {
  const total = skillGroups.reduce((n, g) => n + g.skills.length, 0)

  return (
    <section id="skills" className="border-t border-line bg-bg px-5 py-32 sm:px-8 sm:py-40 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          <span className="text-accent">02</span>
          <span aria-hidden="true">—</span>
          <span>Technical Stack</span>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="font-display max-w-3xl font-semibold uppercase leading-[0.95] tracking-tight text-fg" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>
            The <GradientText>systems</GradientText>
            <br />
            behind the work.
          </h2>
          <p className="max-w-sm font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-muted">
            {total} technologies across {skillGroups.length} areas — centred on generative AI and backend engineering.
          </p>
        </div>

        <div className="mt-20 grid gap-5 sm:mt-24 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.category} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
