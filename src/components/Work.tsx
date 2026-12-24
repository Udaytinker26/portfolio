import { useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { agent, assistant, chatbot, cropModel, desktopAgent, knowledgeBot, mandi, rag, recommender, worktrack, type Project } from '../data/projects'
import CaseDialog from './CaseDialog'
import DesktopDemo from './DesktopDemo'
import KnowledgeDemo from './KnowledgeDemo'
import ModelDemo from './ModelDemo'
import PriceChart from './PriceChart'
import Reveal from './Reveal'
import Stair from './Stair'
import { ChatVisual, EditorVisual, RagVisual, StreamVisual } from './visuals'

/** Chapter title that drifts sideways as it is scrolled past. */
function Chapter({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ['9%', '0%', '0%'])
  return (
    <div className="chapter" ref={ref}>
      <motion.h2 style={{ x }}>{title}</motion.h2>
      <p>{children}</p>
    </div>
  )
}

function Details({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <>
      {project.facts && (
        <ul className="facts">
          {project.facts.map((fact) => <li key={fact.label}><b>{fact.value}</b> {fact.label}</li>)}
        </ul>
      )}
      <p className="tech">{project.tech.join(', ')}</p>
      <div className="actions">
        <button className="btn" onClick={() => onOpen(project)} aria-label={`Case study: ${project.title}`}>Case study</button>
        {project.github && (
          <a className="btn ghost" href={project.github} target="_blank" rel="noreferrer" aria-label={`Code for ${project.title}`}>Code <ArrowUpRight size={18} /></a>
        )}
      </div>
    </>
  )
}

function Card({ project, tone, wide, onOpen, children }: { project: Project; tone: string; wide?: boolean; onOpen: (project: Project) => void; children: ReactNode }) {
  return (
    <Reveal className={wide ? 'cell wide' : 'cell'}>
      <article className="card">
        <div className={`visual ${tone}`}>{children}</div>
        <div className="card-copy">
          <p className="sub">{project.subtitle}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Details project={project} onOpen={onOpen} />
        </div>
      </article>
    </Reveal>
  )
}

export default function Work() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="work" className="band work">
      <Chapter title="Machine learning">A trained model you can test right here, not a screenshot of one.</Chapter>
      <Reveal>
        <article className="card lab">
          <div className="lab-head">
            <div>
              <h3>{cropModel.title}</h3>
              <p>{cropModel.description}</p>
            </div>
            <div><Details project={cropModel} onOpen={setOpen} /></div>
          </div>
          <ModelDemo />
        </article>
      </Reveal>

      <Chapter title="LLMs and agents">Agents that use a computer for you, and chatbots that answer from your own data.</Chapter>
      <div className="cards">
        <Reveal className="cell wide">
          <article className="card lab">
            <div className="lab-head">
              <div>
                <p className="sub">{desktopAgent.subtitle}</p>
                <h3>{desktopAgent.title}</h3>
              </div>
              <div>
                <p>{desktopAgent.description}</p>
                <Details project={desktopAgent} onOpen={setOpen} />
              </div>
            </div>
            <DesktopDemo />
          </article>
        </Reveal>
        <Card project={knowledgeBot} tone="cobalt" wide onOpen={setOpen}><KnowledgeDemo /></Card>
        <Card project={agent} tone="crimson" onOpen={setOpen}><Stair steps={agent.architecture} gates={agent.gates} /></Card>
        <Card project={chatbot} tone="coral" onOpen={setOpen}><ChatVisual /></Card>
        <Card project={rag} tone="indigo" wide onOpen={setOpen}><RagVisual /></Card>
        <Card project={recommender} tone="marigold" onOpen={setOpen}>
          <div className="shot"><img src={recommender.image} alt="API response with a ranked shortlist of assessments" loading="lazy" /></div>
        </Card>
        <Card project={assistant} tone="teal" onOpen={setOpen}><EditorVisual /></Card>
      </div>

      <Chapter title="Data engineering and science">Getting the data right, then finding out what it says.</Chapter>
      <div className="cards">
        <Card project={worktrack} tone="plum" wide onOpen={setOpen}><StreamVisual /></Card>
        <Reveal className="cell wide">
          <article className="card flip">
            <PriceChart />
            <div className="card-copy">
              <p className="sub">{mandi.subtitle}</p>
              <h3>{mandi.title}</h3>
              <p>{mandi.description}</p>
              <Details project={mandi} onOpen={setOpen} />
            </div>
          </article>
        </Reveal>
      </div>

      {open && <CaseDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
