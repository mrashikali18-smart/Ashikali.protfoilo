import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// 3D tilt that follows the mouse. `sway` adds a slow idle rotation.
export function Tilt({ children, max = 8, sway = false, className = '' }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(y, { stiffness: 150, damping: 18 })
  return (
    <div className={`[perspective:1000px] ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        y.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
        x.set((0.5 - (e.clientY - r.top) / r.height) * max * 2)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.div className="h-full" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        <div className={`h-full [transform-style:preserve-3d] ${sway ? 'sway' : ''}`}>{children}</div>
      </motion.div>
    </div>
  )
}

export const Reveal = ({ children, delay = 0, className = '', tilt = false }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40, rotateX: -18 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} style={{ transformPerspective: 900 }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay }}>{tilt ? <Tilt className="h-full">{children}</Tilt> : children}</motion.div>
)

export const Section = ({ id, title, children }) => (
  <section id={id} className="py-16 sm:py-24">
    <div className="wrap">
      <Reveal className="mb-10">
        <h2 className="font-display text-3xl font-bold text-brand sm:text-4xl">{title}</h2>
        <div className="mt-4 h-1 w-16 rounded bg-gradient-to-r from-brand to-electric" />
      </Reveal>
      {children}
    </div>
  </section>
)
