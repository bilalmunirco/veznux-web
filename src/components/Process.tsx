import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Map, Zap, TrendingUp, BarChart3 } from 'lucide-react'

const phases = [
  {
    icon: Search,
    title: 'Deep Audit & Discovery',
    description: 'We dissect your entire Amazon presence: listings, PPC, competitors, and market position. No stone unturned.',
    duration: 'Week 1-2'
  },
  {
    icon: Map,
    title: 'Custom Strategy Blueprint',
    description: 'A bespoke growth plan engineered to your brand\'s DNA, market dynamics, and revenue targets.',
    duration: 'Week 2-3'
  },
  {
    icon: Zap,
    title: 'Full Execution & Launch',
    description: 'Our operators deploy optimized listings, launch precision PPC campaigns, and activate DSP channels.',
    duration: 'Week 3-5'
  },
  {
    icon: TrendingUp,
    title: 'Optimization & Scaling',
    description: 'Continuous A/B testing, bid optimization, and market expansion. We engineer compound growth.',
    duration: 'Week 5-12'
  },
  {
    icon: BarChart3,
    title: 'Reporting & Long-Term Growth',
    description: 'Weekly performance reviews, custom dashboards, and strategic pivots to maintain market dominance.',
    duration: 'Ongoing'
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activePhase, setActivePhase] = useState(0)

  return (
    <section id="process" ref={ref} className="relative py-24 md:py-32 bg-obsidian-light noise-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            Our Process
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
            Precision-Engineered
            <br />
            <span className="text-gradient-orange">Growth Framework</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Progress line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-amazon-orange to-gold"
              initial={{ width: '0%' }}
              animate={inView ? { width: `${((activePhase + 1) / phases.length) * 100}%` } : {}}
              transition={{ duration: 0.6 }}
            />
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {phases.map((phase, i) => {
              const Icon = phase.icon
              const isActive = i === activePhase
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center cursor-pointer group"
                  onClick={() => setActivePhase(i)}
                >
                  {/* Node */}
                  <motion.div
                    className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${
                      isActive
                        ? 'bg-amazon-orange/20 border-2 border-amazon-orange glow-orange'
                        : 'bg-surface border border-white/10 group-hover:border-amazon-orange/30'
                    }`}
                    animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Icon size={32} className={isActive ? 'text-amazon-orange' : 'text-ice-dim'} />
                  </motion.div>

                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amazon-orange mb-2">
                    {phase.duration}
                  </span>
                  <h3 className={`text-sm font-display font-bold mb-2 transition-colors ${
                    isActive ? 'text-ice' : 'text-ice-dim'
                  }`}>
                    {phase.title}
                  </h3>
                  <p className={`text-xs leading-relaxed transition-colors ${
                    isActive ? 'text-ice-dim' : 'text-ice-dim/50'
                  }`}>
                    {phase.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
