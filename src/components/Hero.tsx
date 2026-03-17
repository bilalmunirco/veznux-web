import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import HeroScene from './HeroScene'
import AnimatedCounter from './AnimatedCounter'
import MagneticButton from './MagneticButton'
import { ArrowRight, Play } from 'lucide-react'

interface HeroProps {
  onContact: () => void
}

export default function Hero({ onContact }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian z-[1] pointer-events-none" />
      
      <HeroScene />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-32 lg:py-0">
        <div className="relative text-center">
          {/* Blur sits behind text */}
          <div
            className="absolute -inset-8 sm:-inset-12 z-0 rounded-3xl backdrop-blur-[6px] bg-obsidian/25 pointer-events-none"
            style={{ mask: 'radial-gradient(ellipse 80% 75% at 50% 48%, black 25%, transparent 70%)', WebkitMask: 'radial-gradient(ellipse 80% 75% at 50% 48%, black 25%, transparent 70%)' }}
          />
          <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange border border-amazon-orange/30 px-4 py-1.5 rounded-full">
              Amazon Growth Agency | Est. 2019
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black leading-[0.95] tracking-tight mb-6"
          >
            We Don't Just Grow
            <br />
            Brands on Amazon.
            <br />
            <span className="text-gradient-orange">We Dominate It.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl text-ice-dim max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Full-spectrum Amazon growth: PPC, SEO, Listings, DSP, Creatives, Analytics. 
            Precision-engineered to maximize every dollar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-12 sm:mb-16"
          >
            <MagneticButton onClick={onContact}>
              <span className="group flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-amazon-orange text-obsidian font-bold text-sm rounded-full tracking-wide uppercase glow-orange w-full sm:w-auto">
                Get a Free Audit
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </MagneticButton>
            <MagneticButton>
              <Link to="/results" className="group flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 border border-ice/20 text-ice font-bold text-sm rounded-full tracking-wide uppercase hover:border-amazon-orange/50 transition-colors w-full sm:w-auto">
                <Play size={16} className="text-amazon-orange" />
                See Our Results
              </Link>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12"
          >
            {[
              { target: 200, prefix: '$', suffix: 'M+', label: 'Revenue Generated' },
              { target: 500, suffix: '+', label: 'Brands Scaled' },
              { target: 97, suffix: '%', label: 'Client Retention' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-gradient-gold">
                  <AnimatedCounter target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-ice-dim">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-amazon-orange to-transparent" />
      </motion.div>
    </section>
  )
}
