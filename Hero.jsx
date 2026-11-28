import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile, roles } from './content'
import { Tilt } from './ui'
import photo from './profile.jpg'

const item = { hidden: { opacity: 0, y: 30, rotateX: -60 }, show: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 800 } }

export default function Hero() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-24"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(420px_at_var(--x,70%)_var(--y,35%),rgba(37,99,235,.18),transparent)]" />
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        {Array.from({ length: 18 }, (_, n) => <span key={n} className="particle" style={{ left: `${(n * 37) % 100}%`, top: `${(n * 53) % 90}%`, background: n % 4 ? '#2563EB' : '#EF233C', animationDuration: `${4 + (n % 5)}s` }} />)}
      </div>

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.1, delayChildren: 0.5 }}>
          <motion.p variants={item} className="mb-4 font-mono text-xs tracking-[.2em] text-muted">HELLO, WELCOME TO MY PORTFOLIO</motion.p>
          <motion.h1 variants={item} className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">I'm <span className="text-brand">A. Ashik Ali</span></motion.h1>
          <motion.p variants={item} className="mt-3 text-xl font-semibold sm:text-2xl">Aspiring Software Engineer</motion.p>
          <motion.div variants={item} className="mt-2 h-7 font-mono text-blue-400">
            <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{roles[i]}</motion.p>
          </motion.div>
          <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed text-muted">Passionate about transforming ideas into functional digital experiences through modern technologies, clean code and creative problem-solving.</motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#projects" className="btn-primary">Explore My Projects <ArrowRight size={16} /></a>
            <a href={profile.resume} download className="btn-ghost"><Download size={16} /> Download My Resume</a>
            <a href="#contact" className="btn-ghost"><Send size={16} /> Contact Me</a>
          </motion.div>
          <motion.div variants={item} className="mt-7 flex gap-3">
            {[[profile.github, Github, 'GitHub'], [profile.linkedin, Linkedin, 'LinkedIn'], [`mailto:${profile.email}`, Mail, 'Email']].map(([href, Icon, label]) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="rounded-xl border border-white/10 p-3 text-muted transition hover:-translate-y-1 hover:border-electric hover:text-white"><Icon size={20} /></a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, duration: 0.6 }} className="mx-auto w-full max-w-[18rem] sm:max-w-sm">
          <Tilt max={14} sway>
            <div className="rounded-[2rem] bg-gradient-to-br from-brand via-white/10 to-electric p-[3px] shadow-[-18px_0_60px_-20px_rgba(239,35,60,.5),18px_0_60px_-20px_rgba(37,99,235,.6)] [transform-style:preserve-3d]">
              <img src={photo} alt="Portrait of A. Ashik Ali" fetchpriority="high" className="aspect-[4/5] w-full rounded-[calc(2rem-3px)] object-cover object-top" />
            </div>
            <span className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-xl border border-white/15 bg-ink/90 px-4 py-2 font-mono text-xs [transform:translateZ(50px)]">ASHIK<span className="text-brand">.DEV</span></span>
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}
