import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import HeroScene from './HeroScene'

interface PageHeroProps {
  tag: string
  title: string
  titleAccent: string
  description: string
}

export default function PageHero({ tag, title, titleAccent, description }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-obsidian overflow-hidden">
      {/* 3D Scene behind everything */}
      <HeroScene />

      {/* Gradient overlays to blend scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian z-[1] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="relative">
          {/* Blur sits behind text */}
          <div
            className="absolute -inset-8 sm:-inset-12 z-0 rounded-3xl backdrop-blur-[6px] bg-obsidian/25 pointer-events-none"
            style={{ mask: 'radial-gradient(ellipse 85% 80% at 50% 50%, black 25%, transparent 70%)', WebkitMask: 'radial-gradient(ellipse 85% 80% at 50% 50%, black 25%, transparent 70%)' }}
          />

          {/* Text content above blur */}
          <div className="relative z-10">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-center gap-2 mb-8"
            >
              <Link to="/" className="font-mono text-[11px] tracking-wider uppercase text-ice-dim hover:text-amazon-orange transition-colors">
                Home
              </Link>
              <ChevronRight size={12} className="text-ice-dim/40" />
              <span className="font-mono text-[11px] tracking-wider uppercase text-amazon-orange">
                {tag}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4"
            >
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange border border-amazon-orange/30 px-4 py-1.5 rounded-full">
                {tag}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black leading-[0.95] tracking-tight mb-6"
            >
              {title}
              <br />
              <span className="text-gradient-orange">{titleAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-lg md:text-xl text-ice-dim max-w-2xl mx-auto leading-relaxed"
            >
              {description}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amazon-orange/20 to-transparent z-10" />
    </section>
  )
}
