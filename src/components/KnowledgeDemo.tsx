import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, FileText, FileType2 } from 'lucide-react'

const SOURCES = [
  { name: 'leave-policy.pdf', kind: 'PDF', icon: FileText },
  { name: 'orders', kind: 'Database', icon: Database },
  { name: 'setup-guide.docx', kind: 'Document', icon: FileType2 },
]
const QUESTIONS = [
  { ask: 'How many leave days carry over?', source: 0, answer: 'Up to 10 unused days carry over to the next year.' },
  { ask: 'How many orders are still open?', source: 1, answer: '42 orders are open. 7 of them are older than a week.' },
  { ask: 'How do I reset the device?', source: 2, answer: 'Hold the power button for 12 seconds until the light blinks twice.' },
]

export default function KnowledgeDemo() {
  const [added, setAdded] = useState([true, true, false])
  const [active, setActive] = useState(0)
  const question = QUESTIONS[active]
  const known = added[question.source]
  const text = known
    ? question.answer
    : `I can’t find that in the knowledge base. Add ${SOURCES[question.source].name} and I can answer it.`

  return (
    <div className="kb">
      <p className="kb-title">Knowledge base</p>
      <div className="kb-sources">
        {SOURCES.map(({ name, kind, icon: Icon }, i) => (
          <button
            key={name}
            aria-pressed={added[i]}
            className={known && question.source === i ? 'used' : undefined}
            onClick={() => setAdded((current) => current.map((on, j) => (j === i ? !on : on)))}
          >
            <Icon size={24} />
            <b>{name}</b>
            <span>{kind}, {added[i] ? 'added' : 'tap to add'}</span>
          </button>
        ))}
      </div>
      <p className="kb-title">Ask it something</p>
      <div className="kb-asks">
        {QUESTIONS.map((item, i) => (
          <button key={item.ask} aria-pressed={i === active} onClick={() => setActive(i)}>{item.ask}</button>
        ))}
      </div>
      <div className="kb-answer" aria-live="polite">
        <p key={text}>
          <span className="sr-only">{text}</span>
          {text.split(' ').map((word, i) => (
            <motion.span key={i} aria-hidden="true" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.045, duration: 0.3 }}>
              {word}{' '}
            </motion.span>
          ))}
        </p>
        <p className="kb-cite">{known ? `Source: ${SOURCES[question.source].name}` : 'No matching source'}</p>
      </div>
      <p className="hint">Demo with sample data. Turn a source off and ask again.</p>
    </div>
  )
}
