import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './Navbar'
import Hero from './Hero'
import { About, Skills, Education, Projects, Extras } from './Sections'
import Contact from './Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [top, setTop] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setTop(y > 600))
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t) }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-ink">
            <motion.p animate={{ rotateY: [-45, 45, -45] }} transition={{ repeat: Infinity, duration: 1.4 }} style={{ transformPerspective: 600 }} className="font-display text-2xl font-extrabold">ASHIK<span className="text-brand">.DEV</span></motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <Navbar />
      <main><Hero /><About /><Skills /><Education /><Projects /><Extras /><Contact /></main>
      <footer className="border-t border-white/10 px-5 py-10 text-center">
        <p className="font-display text-lg font-extrabold">ASHIK<span className="text-brand">.DEV</span></p>
        <p className="mt-2 text-sm text-muted">Building Ideas. Creating Solutions. Engineering the Future.</p>
        <p className="mt-3 text-xs text-slate-500">© {new Date().getFullYear()} A. Ashik Ali</p>
      </footer>
      {top && <button onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="fixed bottom-5 right-5 z-30 rounded-full bg-electric p-3 shadow-lg"><ArrowUp size={20} /></button>}
    </MotionConfig>
  )
}
