import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { personal } from '../data/personal'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of ['top', ...LINKS.map((link) => link.id)]) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header className="nav">
      <a className="nav-name" href="#top">{personal.name}</a>
      <nav aria-label="Primary">
        {LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
            {active === link.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span>{link.label}</span>
          </a>
        ))}
      </nav>
      <a className="nav-cv" href={personal.resumeUrl} download="Uday-Tinker-Resume.pdf">Resume</a>
      <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  )
}
