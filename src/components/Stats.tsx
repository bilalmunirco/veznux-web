import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'

const stats = [
  { value: 200, prefix: '$', suffix: 'M+', label: 'Revenue Generated' },
  { value: 97, suffix: '%', label: 'Client Retention Rate' },
  { value: 3.2, suffix: 'x', label: 'Average ROAS Improvement', decimals: 1 },
  { value: 500, suffix: '+', label: 'Brands Scaled' },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-10 md:py-14 bg-obsidian overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amazon-orange/5 blur-[120px]" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-accent-orange/3 blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-gradient-gold leading-none mb-2 sm:mb-3">
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-ice-dim">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
