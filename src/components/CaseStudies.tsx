import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'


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

export default function CaseStudies() {
  const [studies, setStudies] = useState<CaseStudy[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    setLoading(true)
    fetch(`/api/case-studies?industry=${filter}`)
      .then(r => r.json())
      .then(data => { setStudies(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [filter])

  return (
    <section id="results" ref={ref} className="relative py-24 md:py-32 bg-obsidian noise-bg">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            Proven Results
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
            Data Doesn't Lie.
            <br />
            <span className="text-gradient-gold">Neither Do We.</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map(ind => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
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
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-surface animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studies.map((study, i) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group rounded-2xl bg-surface border border-white/5 p-6 hover:border-amazon-orange/20 transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedStudy(study)}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-display font-bold">{study.brand_name}</h3>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amazon-orange">
                      {study.industry}
                    </span>
                  </div>
                </div>

                {/* Animated bars */}
                <div className="space-y-4">
                  <MetricBar label="Revenue Growth" value={study.revenue_growth} suffix="%" color="bg-amazon-orange" inView={inView} />
                  <MetricBar label="ACOS Reduction" value={study.acos_reduction} suffix="%" color="bg-gold" inView={inView} />
                  <MetricBar label="Organic Rank" value={study.organic_rank_improvement} suffix="pos" color="bg-green-500" inView={inView} />
                  <MetricBar label="Conv. Rate Lift" value={study.conversion_lift} suffix="%" color="bg-blue-500" inView={inView} />
                </div>

                <p className="mt-6 text-xs text-ice-dim italic line-clamp-2">"{study.quote}"</p>
                <p className="mt-2 font-mono text-[10px] text-amazon-orange/60">{study.client_name} | {study.client_role}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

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
            className="max-w-lg w-full rounded-2xl bg-surface border border-amazon-orange/20 p-8"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-2xl font-display font-bold mb-2">{selectedStudy.brand_name}</h3>
            <span className="font-mono text-xs text-amazon-orange">{selectedStudy.industry}</span>
            <div className="grid grid-cols-2 gap-4 my-6">
              <StatBlock label="Revenue Growth" value={`${selectedStudy.revenue_growth}%`} />
              <StatBlock label="ACOS Reduction" value={`${selectedStudy.acos_reduction}%`} />
              <StatBlock label="Rank Improvement" value={`+${selectedStudy.organic_rank_improvement} pos`} />
              <StatBlock label="Conv. Rate Lift" value={`${selectedStudy.conversion_lift}%`} />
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
    </section>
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
