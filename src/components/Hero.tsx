import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { personal } from '../data/personal'
import { images } from '../data/images'
import HeroVisual from './HeroVisual'
import Magnetic from './Magnetic'
import { fadeUp, staggerContainer } from '../animations/variants'
import { easeOut } from '../animations/transitions'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { GradientText } from './GradientText'

function Portrait() {
  return (
    <div className="portrait-frame group relative mx-auto w-full max-w-[400px]">
      <div className="portrait-ring absolute -inset-[2px] rounded-[30px]" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-bg-raised">
        <img
          src={images.profile}
          alt={`Portrait of ${personal.name}`}
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-fg">{personal.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{personal.tagline}</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available
          </span>
        </div>
      </div>

      <motion.div
        className="float-chip absolute -left-6 top-10 hidden items-center gap-2 rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sparkles size={15} className="text-accent" />
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg">RAG · Agents</span>
      </motion.div>
      <motion.div
        className="absolute -right-5 top-1/2 hidden rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 shadow-2xl backdrop-blur-md sm:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        <p className="font-display text-2xl font-semibold leading-none text-fg">28</p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">RAG tests</p>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 150])
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -80])
  const portraitY = useTransform(scrollYProgress, [0, 0.3], [0, reducedMotion ? 0 : -60])

  return (
    <section id="hero" className="relative overflow-hidden bg-bg pt-28 sm:pt-32">
      <motion.div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-30" style={{ y: gridY }} aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute -right-40 top-0 h-[720px] w-[720px]" aria-hidden="true" />
      <div className="hero-glow-2 pointer-events-none absolute -left-60 bottom-0 h-[600px] w-[600px]" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <div className="mx-auto h-full max-w-[1600px] px-12">
          <motion.div className="relative ml-auto h-full w-[46%] opacity-25" style={{ y: visualY }}>
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-[1600px] items-center gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10 lg:px-12"
        variants={staggerContainer(0.09, 0.15)}
        initial="hidden"
        animate="visible"
      >
        <div>
          <motion.div
            variants={fadeUp}
            transition={easeOut}
            className="inline-flex items-center gap-3 rounded-full border border-line bg-bg-raised/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted backdrop-blur sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
            {personal.locationShort} · {personal.role}
          </motion.div>

          <h1
            aria-label={personal.heroLines.join(' ')}
            className="font-display mt-8 uppercase text-fg"
            style={{ lineHeight: 0.9 }}
          >
            {personal.heroLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  variants={fadeUp}
                  transition={{ ...easeOut, delay: index * 0.07 }}
                  className="block font-semibold tracking-tight"
                  style={{ fontSize: 'clamp(2.9rem, 7.4vw, 8.25rem)' }}
                >
                  {index === 1 ? <GradientText>{line}</GradientText> : index === 2 ? <span className="text-outline">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={fadeUp} transition={easeOut} className="mt-10 flex flex-wrap items-center gap-2">
            {personal.heroStack.map((item) => (
              <span key={item} className="rounded-full border border-line bg-bg-raised/50 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent sm:text-[11px]">
                {item}
              </span>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} transition={easeOut} className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {personal.heroIntro}
          </motion.p>

          <motion.div variants={fadeUp} transition={easeOut} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                data-cursor="cta"
                onClick={() => scrollTo('work')}
                className="btn-shine group flex items-center gap-2 rounded-full bg-fg px-7 py-4 font-mono text-xs uppercase tracking-[0.15em] text-bg transition-colors hover:bg-accent"
              >
                View My Work
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                data-cursor="link"
                onClick={() => scrollTo('contact')}
                className="group flex items-center gap-2 rounded-full border border-line px-7 py-4 font-mono text-xs uppercase tracking-[0.15em] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                Get In Touch
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                data-cursor="cv"
                href={personal.resumeUrl}
                download
                className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-fg"
              >
                Download Resume
                <Download size={14} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          transition={{ ...easeOut, delay: 0.25 }}
          style={{ y: portraitY }}
          className="px-4 sm:px-8 lg:px-0"
        >
          <Portrait />
        </motion.div>
      </motion.div>
    </section>
  )
}
