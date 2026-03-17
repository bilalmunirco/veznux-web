import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react'

const problems = [
  'Hemorrhaging ad spend with no clear ROAS',
  'Listings suppressed or buried on page 5',
  'Competitors outranking you with inferior products',
  'No data-driven strategy, just guesswork',
  'Agency hopping with zero accountability',
]

const solutions = [
  'Precision PPC architecture with 3.2x avg. ROAS',
  'SEO-optimized listings that rank and convert',
  'Competitive intelligence to outmaneuver rivals',
  'Real-time analytics dashboard with actionable insights',
  'Dedicated strategist with weekly performance reviews',
]

export default function ProblemSolution() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-obsidian noise-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="inline-block font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange mb-5">
            The Problem
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-0 leading-tight">
            Most Amazon Brands Are
            <br />
            <span className="text-gradient-orange">Bleeding Money.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Problems */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] uppercase text-red-400 mb-8">Without Veznux</h3>
            {problems.map((problem, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-red-500/5 border border-red-500/10"
              >
                <AlertTriangle size={20} className="text-red-400 shrink-0 mt-0.5" />
                <span className="text-ice-dim text-sm leading-relaxed">{problem}</span>
              </motion.div>
            ))}
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange mb-8">With Veznux</h3>
            {solutions.map((solution, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-amazon-orange/5 border border-amazon-orange/10"
              >
                <CheckCircle size={20} className="text-amazon-orange shrink-0 mt-0.5" />
                <span className="text-ice text-sm leading-relaxed">{solution}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connecting arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-8"
        >
          <div className="w-16 h-16 rounded-full bg-amazon-orange/10 border border-amazon-orange/30 flex items-center justify-center">
            <ArrowRight size={24} className="text-amazon-orange" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
