import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from './content'
import { Reveal, Section } from './ui'

const empty = { name: '', email: '', subject: '', message: '' }
const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  async function submit(e) {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) return document.getElementById(Object.keys(found)[0]).focus()
    setStatus('sending')
    try {
      // FormSubmit emails the message to you. The first submission sends an activation email.
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, _subject: `Portfolio: ${v.subject}` }),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error()
      setStatus('sent'); setV(empty)
    } catch { setStatus('error') }
  }

  const field = (id, label, Tag = 'input') => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm">{label}</label>
      <Tag id={id} name={id} className="field" {...(Tag === 'textarea' ? { rows: 5 } : { type: id === 'email' ? 'email' : 'text' })} value={v[id]}
        aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined}
        onChange={(e) => { setV({ ...v, [id]: e.target.value }); setErrors({ ...errors, [id]: undefined }); setStatus('idle') }} />
      {errors[id] && <p id={`${id}-err`} className="mt-1 text-xs text-brand">{errors[id]}</p>}
    </div>
  )

  return (
    <Section id="contact" title="Let's Build Something Amazing Together.">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="text-muted">I'm always interested in learning, building creative projects and connecting with people in technology.</p>
          <ul className="my-7 space-y-4">
            <li className="flex gap-3"><Phone className="shrink-0 text-blue-400" />{profile.phone}</li>
            <li className="flex gap-3"><Mail className="shrink-0 text-blue-400" /><span className="break-all">{profile.email}</span></li>
            <li className="flex gap-3"><MapPin className="shrink-0 text-blue-400" />Tamil Nadu, India</li>
          </ul>
          <div className="grid grid-cols-2 gap-3">
            <a className="btn-primary" href={`mailto:${profile.email}`}><Mail size={16} /> Email Me</a>
            <a className="btn-primary" href={`tel:+91${profile.phone}`}><Phone size={16} /> Call Me</a>
            <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a className="btn-ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">{field('name', 'Name')}{field('email', 'Email')}</div>
            {field('subject', 'Subject')}
            {field('message', 'Message', 'textarea')}
            <button className="btn-primary w-full disabled:opacity-60" disabled={status === 'sending'}><Send size={16} /> {status === 'sending' ? 'Sending…' : 'Send Message'}</button>
            <p role="status" className="text-sm">
              {status === 'sent' && <span className="text-emerald-400">Your message was sent. Thank you.</span>}
              {status === 'error' && <span className="text-brand">The message could not be sent. <a className="underline" href={`mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message)}`}>Send it from your email app</a> instead.</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
