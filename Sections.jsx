import { motion } from 'framer-motion'
import { Award, BriefcaseBusiness, Check, Clock, Code2, Compass, Database, Download, ExternalLink, FolderGit2, Github, GraduationCap, Layers, MessagesSquare, MonitorSmartphone, Music, Puzzle, School, Server, Trophy, Wrench, Zap } from 'lucide-react'
import { profile, projects, skills } from './content'
import { Reveal, Section, Tilt } from './ui'

const stats = [[GraduationCap, 'B.E. CSE', 'Student'], [FolderGit2, '2', 'Featured Projects'], [Code2, 'Multiple', 'Programming Languages'], [Layers, 'Full Stack', 'Development Learning']]
export const About = () => (
  <Section id="about" title="About Me">
    <div className="grid gap-10 lg:grid-cols-2">
      <Reveal>
        <p className="text-lg leading-relaxed">I'm a Computer Science and Engineering student at M.E.T College of Engineering. I enjoy programming, developing web applications and exploring modern technologies. My goal is to become a professional software engineer who creates useful and innovative digital solutions.</p>
        <p className="mt-5 border-l-2 border-electric pl-4 text-muted">To continuously develop my software engineering skills, build meaningful digital products and become a skilled full-stack software engineer.</p>
        <a href={profile.resume} download className="btn-primary mt-7"><Download size={16} /> Download Resume</a>
      </Reveal>
      <div className="grid grid-cols-2 gap-4">
        {stats.map(([Icon, big, small], i) => (
          <Reveal tilt key={small} delay={i * 0.08}><div className="card"><Icon className="mb-3 text-blue-400" /><p className="font-display text-xl font-bold sm:text-2xl">{big}</p><p className="text-sm text-muted">{small}</p></div></Reveal>
        ))}
      </div>
    </div>
  </Section>
)

const skillIcons = [Code2, MonitorSmartphone, Server, Database, Wrench]
export const Skills = () => (
  <Section id="skills" title="Technical Skills">
    <div className="grid gap-5 md:grid-cols-6">
      {skills.map(([title, items], i) => {
        const Icon = skillIcons[i]
        return (
          <Reveal tilt key={title} delay={(i % 3) * 0.08} className={i < 3 ? 'md:col-span-2' : 'md:col-span-3'}>
            <div className="card">
              <h3 className="mb-4 flex items-center gap-3 font-semibold"><span className="rounded-lg bg-electric/15 p-2 text-blue-400"><Icon size={20} /></span>{title}</h3>
              <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            </div>
          </Reveal>
        )
      })}
    </div>
  </Section>
)

const education = [
  [GraduationCap, '2026 – 2030', 'B.E. Computer Science and Engineering', 'M.E.T College of Engineering'],
  [School, 'Completed 2026', 'Higher Secondary Education', 'Percentage: 80%'],
]
export const Education = () => (
  <Section id="education" title="Education">
    <div className="relative max-w-3xl pl-12">
      <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="absolute bottom-2 left-[17px] top-2 w-0.5 origin-top bg-gradient-to-b from-brand to-electric" />
      {education.map(([Icon, when, title, sub], i) => (
        <Reveal tilt key={title} delay={i * 0.15} className="relative mb-6 last:mb-0">
          <span className="absolute -left-12 top-5 rounded-full border border-electric bg-ink p-2"><Icon size={18} /></span>
          <div className="card"><p className="font-mono text-xs text-blue-300">{when}</p><h3 className="mt-1 text-lg font-semibold">{title}</h3><p className="text-muted">{sub}</p></div>
        </Reveal>
      ))}
    </div>
  </Section>
)

// Optional screenshots: src/assets/findjobs.png and src/assets/correctway.png
const shots = import.meta.glob('./{findjobs,correctway}.{jpg,png,webp}', { eager: true, query: '?url', import: 'default' })
function Cover({ id, title }) {
  const src = Object.entries(shots).find(([path]) => path.includes(`/${id}.`))?.[1]
  if (src) return <img src={src} alt={`${title} screenshot`} loading="lazy" className="aspect-video w-full object-cover object-top" />
  const Icon = id === 'findjobs' ? BriefcaseBusiness : Compass
  return (
    <div aria-hidden className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-electric/25 via-black to-brand/20">
      <Icon size={44} strokeWidth={1.4} /><span className="font-display text-2xl font-bold">{title.split(' —')[0]}</span>
    </div>
  )
}
export const Projects = () => (
  <Section id="projects" title="Featured Projects">
    <div className="grid gap-7 lg:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.key} delay={i * 0.12}>
          <Tilt max={5} className="h-full"><article className="glass flex h-full flex-col overflow-hidden hover:border-electric/60">
            <Cover id={p.key} title={p.title} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              <ul className="mb-6 mt-5 grid gap-2 text-sm sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
              <div className="mt-auto flex flex-wrap gap-3">
                <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary flex-1"><ExternalLink size={16} /> Live Demo</a>
                <a href={p.repo || `${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn-ghost flex-1"><Github size={16} /> {p.repo ? 'GitHub Source' : 'GitHub Repositories'}</a>
              </div>
            </div>
          </article></Tilt>
        </Reveal>
      ))}
    </div>
  </Section>
)

const strengths = [[Zap, 'Quick Learning Ability'], [MessagesSquare, 'Communication Skills'], [Clock, 'Time Management'], [Puzzle, 'Problem Solving']]
export const Extras = () => (
  <>
    <Section id="certifications" title="Certifications">
      <div className="grid gap-5 md:grid-cols-2">
        {['Full Stack Development Course', 'DCA — Diploma in Computer Applications'].map((c, i) => (
          <Reveal tilt key={c} delay={i * 0.1}><div className="card flex items-center gap-4"><span className="rounded-xl bg-brand/15 p-3 text-brand"><Award /></span><h3 className="font-semibold">{c}</h3></div></Reveal>
        ))}
      </div>
    </Section>
    <Section id="strengths" title="Personal Strengths">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {strengths.map(([Icon, t], i) => <Reveal tilt key={t} delay={i * 0.08}><div className="card text-center"><Icon className="mx-auto mb-3 text-blue-400" /><h3 className="text-sm font-semibold">{t}</h3></div></Reveal>)}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Reveal tilt><div className="card"><h3 className="mb-4 font-semibold text-brand">Languages</h3><p>Tamil <span className="text-muted">— Native</span></p><p className="mt-2">English <span className="text-muted">— Professional Working Proficiency</span></p></div></Reveal>
        <Reveal tilt delay={0.1}><div className="card"><h3 className="mb-4 font-semibold text-brand">Interests</h3>
          <ul className="flex flex-wrap gap-3">{[[Code2, 'Programming'], [Trophy, 'Sports'], [Music, 'Music']].map(([Icon, t]) => <li key={t} className="chip flex items-center gap-2 py-2"><Icon size={14} />{t}</li>)}</ul></div></Reveal>
      </div>
    </Section>
  </>
)
