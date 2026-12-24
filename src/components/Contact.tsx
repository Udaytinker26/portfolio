import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { personal } from '../data/personal'
import Reveal from './Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
    } catch {
      window.location.href = personal.emailHref
    }
  }

  return (
    <footer id="contact" className="band contact">
      <Reveal>
        <h2>{personal.contactHeading}</h2>
        <p>{personal.contactSub}</p>
        <a className="mail" href={personal.emailHref}>{personal.email}</a>
        <div className="actions">
          <button className="btn" onClick={copy}>
            {copied ? <>Copied <Check size={18} /></> : <>Copy email <Copy size={18} /></>}
          </button>
          <a className="btn ghost" href={personal.resumeUrl} download="Uday-Tinker-Resume.pdf">Resume</a>
        </div>
      </Reveal>
      <Reveal><p className="foot-name">{personal.name}</p></Reveal>
      <div className="foot">
        <span>{personal.role}, {personal.locationShort}</span>
        <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
        <a href={personal.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        <a href={personal.phoneHref}>{personal.phone}</a>
      </div>
    </footer>
  )
}
