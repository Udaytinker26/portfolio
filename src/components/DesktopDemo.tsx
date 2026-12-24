import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, FileCode2, Folder, Globe, Mail, MousePointer2, Search, ShoppingCart, Terminal, User } from 'lucide-react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Scene = {
  say: string
  window: string
  steps: string[]
  /** Pointer position for each step, as a percentage of the desktop. */
  pointer: [number, number][]
  /** The same on phones, where the window fills the width. */
  touch: [number, number][]
}

const SCENES: Scene[] = [
  {
    say: 'What does auth.py do?',
    window: 'File Explorer',
    steps: ['Search the project folder', 'Open auth.py', 'Explain it in plain words'],
    pointer: [[24, 21], [20, 30], [48, 57]],
    touch: [[40, 15], [30, 24], [60, 51]],
  },
  {
    say: 'Email the report to Asha',
    window: 'Browser: Mail',
    steps: ['Open mail in the browser', 'Fill in the message', 'Send it'],
    pointer: [[51, 95], [36, 45], [11, 58]],
    touch: [[50, 95], [50, 33], [15, 45]],
  },
  {
    say: 'Find Priya on LinkedIn',
    window: 'Browser: LinkedIn',
    steps: ['Open LinkedIn', 'Search for the name', 'Open the right profile'],
    pointer: [[50, 95], [30, 21], [26, 30]],
    touch: [[50, 95], [45, 15], [40, 24]],
  },
  {
    say: 'Order a keyboard on Flipkart',
    window: 'Browser: Flipkart',
    steps: ['Open the store', 'Compare the results', 'Place the order'],
    pointer: [[50, 95], [35, 38], [12, 56]],
    touch: [[50, 95], [52, 27], [18, 41]],
  },
]

function Screen({ scene, step }: { scene: number; step: number }) {
  if (scene === 0) {
    return (
      <>
        <p className="field"><Search size={14} /> auth</p>
        {['auth.py', 'routes.py', 'models.py'].map((file, i) => (
          <p key={file} className={`row ${i === 0 && step > 0 ? 'on' : ''}`}><FileCode2 size={16} /> {file}</p>
        ))}
        <p className={`reply ${step > 1 ? 'show' : ''}`}>It checks passwords and creates login tokens. routes.py calls it on every sign-in.</p>
      </>
    )
  }
  if (scene === 1) {
    return (
      <>
        <p className="field">To <b className={step > 0 ? 'show' : ''}>Asha</b></p>
        <p className="field">Subject <b className={step > 0 ? 'show' : ''}>Weekly report</b></p>
        <p className="field tall"><b className={step > 0 ? 'show' : ''}>Hi Asha, the weekly report is attached.</b></p>
        <p className={`cta ${step > 1 ? 'done' : ''}`}>{step > 1 ? <><Check size={15} /> Sent</> : 'Send'}</p>
      </>
    )
  }
  if (scene === 2) {
    return (
      <>
        <p className="field"><Search size={14} /> <b className={step > 0 ? 'show' : ''}>Priya, data engineer</b></p>
        {['Data engineer', 'Product designer', 'Recruiter'].map((role, i) => (
          <p key={role} className={`row person ${step > 0 ? '' : 'dim'} ${i === 0 && step > 1 ? 'on' : ''}`}><User size={16} /> Priya <span>{role}</span></p>
        ))}
      </>
    )
  }
  return (
    <>
      <p className="field"><Search size={14} /> wireless keyboard</p>
      <div className="goods">
        {['₹1,499', '₹999', '₹2,199'].map((price, i) => (
          <p key={price} className={i === 1 && step > 0 ? 'on' : ''}><i />{price}</p>
        ))}
      </div>
      <p className={`cta ${step > 1 ? 'done' : ''}`}>{step > 1 ? <><Check size={15} /> Order placed</> : 'Buy now'}</p>
    </>
  )
}

export default function DesktopDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reducedMotion = useReducedMotion()
  const [scene, setScene] = useState(0)
  const [tick, setTick] = useState(0)
  const [chosen, setChosen] = useState(false)
  const { say, window: title, steps, ...at } = SCENES[scene]
  const pointer = useMediaQuery('(max-width: 760px)') ? at.touch : at.pointer
  const step = reducedMotion ? steps.length - 1 : Math.min(tick, steps.length - 1)

  // Plays each command, then moves to the next one until the visitor picks their own.
  useEffect(() => {
    if (!inView || reducedMotion) return
    if (tick < steps.length + 1) {
      const timer = setTimeout(() => setTick(tick + 1), 1300)
      return () => clearTimeout(timer)
    }
    if (chosen) return
    const timer = setTimeout(() => {
      setScene((scene + 1) % SCENES.length)
      setTick(0)
    }, 1000)
    return () => clearTimeout(timer)
  }, [tick, inView, reducedMotion, chosen, scene, steps.length])

  return (
    <div className="agent" ref={ref}>
      <div className="agent-ask" role="group" aria-label="Pick a command for the agent">
        {SCENES.map((item, i) => (
          <button
            key={item.say}
            aria-pressed={i === scene}
            onClick={() => {
              setScene(i)
              setTick(0)
              setChosen(true)
            }}
          >
            {item.say}
          </button>
        ))}
      </div>

      <div className="pc" role="img" aria-label={`Simulation. Command: ${say} Steps: ${steps.join(', ')}.`}>
        <motion.div
          key={scene}
          className="win"
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="win-bar">{scene === 0 ? <Folder size={14} /> : <Globe size={14} />} {title}<span>–</span><span>□</span><span>×</span></p>
          <div className="win-body"><Screen scene={scene} step={step} /></div>
        </motion.div>
        <div className="log">
          <p><Terminal size={14} /> {say}</p>
          {steps.map((item, i) => (
            <p key={item} className={i < step || tick > step ? 'done' : i === step ? 'now' : ''}>
              {i < step || tick > steps.length - 1 || reducedMotion ? <Check size={14} /> : <i />} {item}
            </p>
          ))}
        </div>
        <div className="bar">
          <i className="start" /><Folder size={18} /><Globe size={18} /><Mail size={18} /><ShoppingCart size={18} />
        </div>
        <motion.span
          className="hand"
          initial={false}
          animate={{ left: `${pointer[step][0]}%`, top: `${pointer[step][1]}%` }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          <MousePointer2 size={26} fill="#fff" stroke="#1a0b17" />
        </motion.span>
      </div>
      <p className="hint">Simulation with sample data. The real agent runs on Windows.</p>
    </div>
  )
}
