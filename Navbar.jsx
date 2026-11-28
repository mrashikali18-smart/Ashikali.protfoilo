import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from './content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      nav.forEach((n) => {
        const el = document.getElementById(n.toLowerCase())
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = el.id
      })
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setActive(atEnd ? 'contact' : current)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  const links = (group) => nav.map((n) => {
    const id = n.toLowerCase()
    return (
      <li key={id}>
        <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
          className={`relative inline-block py-2.5 text-sm font-medium hover:text-white ${active === id ? 'text-white' : 'text-muted'}`}>
          {n}
          {active === id && <motion.span layoutId={group} className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-brand to-electric" />}
        </a>
      </li>
    )
  })

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/75 backdrop-blur-lg">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="font-display text-lg font-extrabold">ASHIK<span className="text-brand">.DEV</span></a>
        <ul className="hidden gap-7 lg:flex">{links('desk')}</ul>
        <button className="-mr-2 p-3 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="wrap flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-white/10 bg-ink pb-3 lg:hidden">{links('mob')}</motion.ul>}
    </header>
  )
}
