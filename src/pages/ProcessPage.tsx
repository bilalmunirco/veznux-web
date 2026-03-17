import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Map, Zap, TrendingUp, BarChart3, ArrowRight, Clock, CheckCircle } from 'lucide-react'
import PageHero from '../components/PageHero'
import PageCTA from '../components/PageCTA'
import MagneticButton from '../components/MagneticButton'

const phases = [
  {
    icon: Search,
    title: 'Deep Audit & Discovery',
    duration: 'Week 1-2',
    description: 'We dissect your entire Amazon presence: listings, PPC, competitors, and market position. No stone unturned.',
    details: [
      'Full account health assessment',
      'Competitor landscape mapping (top 20 ASINs)',
      'PPC campaign structure audit',
      'Listing quality score analysis',
      'Keyword gap & opportunity identification',
      'Market share estimation',
    ]
  },
  {
    icon: Map,
    title: 'Custom Strategy Blueprint',
    duration: 'Week 2-3',
    description: 'A bespoke growth plan engineered to your brand\'s DNA, market dynamics, and revenue targets.',
    details: [
      '90-day growth roadmap',
      'PPC budget allocation model',
      'Keyword targeting strategy',
      'Content & creative brief',
      'Pricing & promotion calendar',
      'KPI benchmarks & targets',
    ]
  },
  {
    icon: Zap,
    title: 'Full Execution & Launch',
    duration: 'Week 3-5',
    description: 'Our operators deploy optimized listings, launch precision PPC campaigns, and activate DSP channels.',
    details: [
      'Listing rewrite & optimization',
      'PPC campaign architecture build',
      'A+ Content design & upload',
      'Brand Store creation or revamp',
      'Backend search term optimization',
      'Initial bid & budget calibration',
    ]
  },
  {
    icon: TrendingUp,
    title: 'Optimization & Scaling',
    duration: 'Week 5-12',
    description: 'Continuous A/B testing, bid optimization, and market expansion. We engineer compound growth.',
    details: [
      'Daily bid optimization',
      'Search term harvesting & negation',
      'A/B testing (titles, images, A+)',
      'New keyword expansion',
      'DSP audience refinement',
      'Category expansion strategy',
    ]
  },
  {
    icon: BarChart3,
    title: 'Reporting & Long-Term Growth',
    duration: 'Ongoing',
    description: 'Weekly performance reviews, custom dashboards, and strategic pivots to maintain market dominance.',
    details: [
      'Weekly performance reports',
      'Monthly strategy review calls',
      'Custom analytics dashboard access',
      'Quarterly business reviews',
      'Market trend alerts',
      'Continuous competitive monitoring',
    ]
  },
]

interface ProcessPageProps {
  onContact: () => void
}

export default function ProcessPage({ onContact }: ProcessPageProps) {
  const [activePhase, setActivePhase] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="Our Process"
        title="Precision-Engineered"
        titleAccent="Growth Framework."
        description="A battle-tested 5-phase methodology that transforms underperforming Amazon brands into category leaders. Every step is measured, optimized, and accountable."
      />

      {/* Timeline navigation */}
      <section ref={ref} className="relative py-20 md:py-28 bg-obsidian-light noise-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Phase selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {phases.map((phase, i) => {
              const Icon = phase.icon
              const isActive = i === activePhase
              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  onClick={() => setActivePhase(i)}
                  className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-500 border ${
                    isActive
                      ? 'bg-amazon-orange/10 border-amazon-orange/30 glow-orange'
                      : 'bg-surface border-white/5 hover:border-amazon-orange/15'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-amazon-orange' : 'text-ice-dim'} />
                  <span className={`text-sm font-medium hidden sm:inline ${
                    isActive ? 'text-ice' : 'text-ice-dim'
                  }`}>
                    Phase {i + 1}
                  </span>
                </motion.button>
              )
            })}
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-white/5 rounded-full mb-16 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amazon-orange to-gold rounded-full"
              animate={{ width: `${((activePhase + 1) / phases.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Active phase detail */}
          <motion.div
            key={activePhase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-start sm:items-center gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amazon-orange/15 flex items-center justify-center shrink-0">
                    {(() => { const Icon = phases[activePhase].icon; return <Icon size={22} className="text-amazon-orange" /> })()}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amazon-orange flex items-center gap-2">
                      <Clock size={10} />
                      {phases[activePhase].duration}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-display font-black">
                      {phases[activePhase].title}
                    </h2>
                  </div>
                </div>
                <p className="text-lg text-ice-dim leading-relaxed mt-6 mb-8">
                  {phases[activePhase].description}
                </p>
                <MagneticButton onClick={onContact}>
                  <span className="group inline-flex items-center gap-3 px-8 py-3.5 bg-amazon-orange text-obsidian font-bold text-sm rounded-full tracking-wide uppercase">
                    Start Phase {activePhase + 1}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </MagneticButton>
              </div>

              <div className="space-y-3">
                {phases[activePhase].details.map((detail, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-white/5"
                  >
                    <CheckCircle size={18} className="text-amazon-orange shrink-0 mt-0.5" />
                    <span className="text-sm text-ice leading-relaxed">{detail}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* All phases overview */}
      <section className="relative py-20 md:py-28 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">Full Timeline</span>
            <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
              Your Journey to
              <br />
              <span className="text-gradient-gold">Market Dominance</span>
            </h2>
          </div>

          <div className="space-y-6">
            {phases.map((phase, i) => {
              const Icon = phase.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-surface border border-white/5 hover:border-amazon-orange/15 transition-colors cursor-pointer"
                  onClick={() => { setActivePhase(i); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                >
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-amazon-orange/10 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-amazon-orange" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                      <span className="font-mono text-xs font-bold text-amazon-orange">Phase {i + 1}</span>
                      <span className="font-mono text-[10px] text-ice-dim">{phase.duration}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold mb-2">{phase.title}</h3>
                    <p className="text-sm text-ice-dim leading-relaxed">{phase.description}</p>
                  </div>
                  <ArrowRight size={20} className="text-ice-dim shrink-0 mt-2 hidden sm:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <PageCTA onContact={onContact} headline="Ready to Start Phase 1?" subtext="Your free audit is the first step toward Amazon dominance." />
    </motion.div>
  )
}
