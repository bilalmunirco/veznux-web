import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { ArrowRight } from 'lucide-react'

interface PageCTAProps {
  onContact: () => void
  headline?: string
  subtext?: string
}

export default function PageCTA({ onContact, headline = 'Ready to Dominate Amazon?', subtext = 'Book your free strategy call today. No fluff. Just results.' }: PageCTAProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-obsidian overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amazon-orange/8 blur-[150px]" />
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${i % 4 === 0 ? 'bg-accent-orange' : 'bg-amazon-orange'}`}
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

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-black mb-6">
            <span className="text-gradient-orange">{headline}</span>
          </h2>
          <p className="text-lg text-ice-dim max-w-xl mx-auto mb-10">{subtext}</p>
          <MagneticButton onClick={onContact}>
            <span className="group inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 bg-amazon-orange text-obsidian font-black text-sm sm:text-base rounded-full tracking-wide uppercase glow-orange hover:bg-amazon-orange-light transition-colors">
              Book Free Audit
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
