import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PageHero from '../components/PageHero'
import PageCTA from '../components/PageCTA'
import AnimatedCounter from '../components/AnimatedCounter'

interface CaseStudy {
  id: number
  brand_name: string
  industry: string
  revenue_growth: number
  acos_reduction: number
  organic_rank_improvement: number
  conversion_lift: number
  quote: string
  client_name: string
  client_role: string
}

const industries = ['All', 'Beauty', 'Health', 'Electronics', 'Home', 'Apparel', 'Pet']

interface ResultsPageProps {
  onContact: () => void
}

export default function ResultsPage({ onContact }: ResultsPageProps) {
  const [studies, setStudies] = useState<CaseStudy[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    setLoading(true)
    fetch(`/api/case-studies?industry=${filter}`)
      .then(r => r.json())
      .then(data => { setStudies(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [filter])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="Proven Results"
        title="Data Doesn't Lie."
        titleAccent="Neither Do We."
        description="Real case studies. Real metrics. Real brands that trusted Veznux to engineer their Amazon growth and saw transformative results."
      />

      {/* Aggregate stats */}
      <section className="relative py-16 bg-obsidian-light border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 200, prefix: '$', suffix: 'M+', label: 'Revenue Generated' },
              { value: 97, suffix: '%', label: 'Client Retention' },
              { value: 3.2, suffix: 'x', label: 'Avg. ROAS Improvement', decimals: 1 },
              { value: 500, suffix: '+', label: 'Brands Scaled' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-black text-gradient-gold leading-none mb-2">
                  <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section ref={ref} className="relative py-20 md:py-28 bg-obsidian noise-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-14">
            {industries.map(ind => (
              <button
                key={ind}
                onClick={() => setFilter(ind)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === ind
                    ? 'bg-amazon-orange text-obsidian'
                    : 'bg-surface text-ice-dim hover:bg-surface-hover border border-white/5'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 rounded-2xl bg-surface animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studies.map((study, i) => (
                <motion.div
                  key={study.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group rounded-2xl bg-surface border border-white/5 hover:border-amazon-orange/20 transition-all duration-500 cursor-pointer overflow-hidden"
                  onClick={() => setSelectedStudy(study)}
                >
                  {/* Header band */}
                  <div className="h-2 bg-gradient-to-r from-amazon-orange via-amazon-orange-light to-accent-orange" />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-display font-bold truncate">{study.brand_name}</h3>
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amazon-orange">{study.industry}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xl sm:text-2xl font-display font-black text-gradient-orange">+{study.revenue_growth}%</span>
                        <p className="font-mono text-[9px] tracking-wider uppercase text-ice-dim">Revenue</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <MetricBar label="Revenue Growth" value={study.revenue_growth} suffix="%" color="bg-amazon-orange" inView={inView} />
                      <MetricBar label="ACOS Reduction" value={study.acos_reduction} suffix="%" color="bg-gold" inView={inView} />
                      <MetricBar label="Organic Rank" value={study.organic_rank_improvement} suffix="pos" color="bg-green-500" inView={inView} />
                      <MetricBar label="Conv. Rate Lift" value={study.conversion_lift} suffix="%" color="bg-blue-500" inView={inView} />
                    </div>

                    <blockquote className="text-xs text-ice-dim italic line-clamp-3 border-l-2 border-amazon-orange/30 pl-3">
                      "{study.quote}"
                    </blockquote>
                    <p className="mt-3 font-mono text-[10px] text-amazon-orange/60">{study.client_name} | {study.client_role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedStudy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-obsidian/80 backdrop-blur-xl"
          onClick={() => setSelectedStudy(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-lg w-full rounded-2xl bg-surface border border-amazon-orange/20 p-5 sm:p-8"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-2xl font-display font-bold mb-2">{selectedStudy.brand_name}</h3>
            <span className="font-mono text-xs text-amazon-orange">{selectedStudy.industry}</span>
            <div className="grid grid-cols-2 gap-4 my-6">
              <StatBlock label="Revenue Growth" value={`+${selectedStudy.revenue_growth}%`} />
              <StatBlock label="ACOS Reduction" value={`-${selectedStudy.acos_reduction}%`} />
              <StatBlock label="Rank Improvement" value={`+${selectedStudy.organic_rank_improvement} pos`} />
              <StatBlock label="Conv. Rate Lift" value={`+${selectedStudy.conversion_lift}%`} />
            </div>
            <blockquote className="text-ice-dim italic text-sm leading-relaxed border-l-2 border-amazon-orange pl-4">
              "{selectedStudy.quote}"
            </blockquote>
            <p className="mt-3 font-mono text-xs text-gold">{selectedStudy.client_name} | {selectedStudy.client_role}</p>
            <button
              onClick={() => setSelectedStudy(null)}
              className="mt-6 w-full py-3 bg-amazon-orange/10 text-amazon-orange rounded-xl font-bold text-sm hover:bg-amazon-orange/20 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      <PageCTA onContact={onContact} headline="Want Results Like These?" subtext="Let's analyze your brand and show you exactly what's possible." />
    </motion.div>
  )
}

function MetricBar({ label, value, suffix, color, inView }: { label: string; value: number; suffix: string; color: string; inView: boolean }) {
  const maxVal = suffix === 'pos' ? 50 : 300
  const pct = Math.min((value / maxVal) * 100, 100)
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="font-mono text-[10px] tracking-wider uppercase text-ice-dim">{label}</span>
        <span className="font-mono text-xs font-bold text-ice">{value}{suffix}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </div>
    </div>
  )
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-obsidian-light">
      <p className="font-mono text-[10px] tracking-wider uppercase text-ice-dim mb-1">{label}</p>
      <p className="text-xl font-display font-black text-gradient-orange">{value}</p>
    </div>
  )
}
