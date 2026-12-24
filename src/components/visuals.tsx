import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

/* Small animated illustrations of how each project works. */

const HITS = [9, 20, 26]

export function RagVisual() {
  return (
    <div className="v-rag" aria-hidden="true">
      <p className="ask">How many days of leave can I carry over?</p>
      <div className="chunks">
        {Array.from({ length: 32 }, (_, i) => (
          <span key={i} className={HITS.includes(i) ? 'hit' : undefined}><i /><i /><i /></span>
        ))}
      </div>
      <p className="answer">Answered from 3 matching passages</p>
    </div>
  )
}

export function ChatVisual() {
  const bubble = (delay: number) => ({
    initial: { opacity: 0, y: 18, scale: 0.94 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  })
  return (
    <div className="v-chat" aria-hidden="true">
      <motion.p className="me" {...bubble(0)}>Do you build Flutter apps?</motion.p>
      <motion.p {...bubble(0.35)}>Yes. Would you like to see related work?</motion.p>
      <motion.p className="me" {...bubble(0.7)}>Can I talk to a person?</motion.p>
      <motion.p className="event" {...bubble(1.1)}>A teammate joined. The AI is silent now.</motion.p>
      <motion.p className="human" {...bubble(1.5)}>Hi, I’m here. Tell me about your app.</motion.p>
    </div>
  )
}

export function EditorVisual() {
  return (
    <div className="v-editor" aria-hidden="true">
      <pre>{`class Cart extends StatelessWidget {
  Widget build(BuildContext c) {
    return ListView(
      children: items,
    );
  }
}`}</pre>
      <div>
        <p className="me">Why is my long list slow?</p>
        <p className="stream"><span>ListView builds every child.</span><span>Try ListView.builder so rows</span><span>are made as they scroll in.</span></p>
      </div>
    </div>
  )
}

const RECEIVED = [
  { key: '4a', minute: 4 }, { key: '2a', minute: 2 }, { key: '2b', minute: 2, extra: true }, { key: '6a', minute: 6 },
  { key: '1a', minute: 1 }, { key: '5a', minute: 5 }, { key: '5b', minute: 5, extra: true }, { key: '3a', minute: 3 },
]
const RECONCILED = RECEIVED.filter((item) => !item.extra).sort((a, b) => a.minute - b.minute)

export function StreamVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reducedMotion = useReducedMotion()
  const [clean, setClean] = useState(false)
  const done = clean || reducedMotion

  useEffect(() => {
    if (!inView || reducedMotion) return
    const timer = setInterval(() => setClean((value) => !value), 2600)
    return () => clearInterval(timer)
  }, [inView, reducedMotion])

  return (
    <div className="v-stream" ref={ref} aria-hidden="true">
      <p>{done ? 'After reconciliation: one record per minute' : 'As received: out of order, sent twice'}</p>
      <div>
        <AnimatePresence mode="popLayout">
          {(done ? RECONCILED : RECEIVED).map((item) => (
            <motion.span
              key={item.key}
              layout
              className={item.extra ? 'extra' : undefined}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            >
              9:0{item.minute}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
