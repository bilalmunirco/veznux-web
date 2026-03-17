import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { ArrowRight } from 'lucide-react'

interface CTAProps {
  onContact: () => void
}

export default function CTASection({ onContact }: CTAProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32 md:py-40 bg-obsidian overflow-hidden">
      {/* Particle explosion effect */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${i % 5 === 0 ? 'bg-accent-orange' : 'bg-amazon-orange'}`}
            style={{
              left: `${50 + (Math.random() - 0.5) * 60}%`,
              top: `${50 + (Math.random() - 0.5) * 60}%`,
            }}
            animate={inView ? {
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              x: [(Math.random() - 0.5) * 200],
              y: [(Math.random() - 0.5) * 200],
            } : {}}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amazon-orange/10 blur-[150px]" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            Your Move
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black mt-6 mb-6">
            Ready to
            <br />
            <span className="text-gradient-orange">Dominate Amazon?</span>
          </h2>
          <p className="text-lg md:text-xl text-ice-dim max-w-xl mx-auto mb-10">
            Book your free strategy call today. No fluff. Just results.
            <br />
            <span className="text-amazon-orange font-medium">Limited spots available this month.</span>
          </p>

          <MagneticButton onClick={onContact}>
            <span className="group inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 bg-amazon-orange text-obsidian font-black text-base sm:text-lg rounded-full tracking-wide uppercase glow-orange hover:bg-amazon-orange-light transition-colors">
              Book Free Audit
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
