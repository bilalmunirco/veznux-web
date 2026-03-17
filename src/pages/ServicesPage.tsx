import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Search, Palette, Rocket, Shield, BarChart3, ArrowRight, CheckCircle } from 'lucide-react'
import PageHero from '../components/PageHero'
import PageCTA from '../components/PageCTA'
import MagneticButton from '../components/MagneticButton'

const iconMap: Record<string, any> = {
  'Target': Target,
  'Search': Search,
  'Palette': Palette,
  'Rocket': Rocket,
  'Shield': Shield,
  'BarChart3': BarChart3,
}

interface Service {
  id: number
  title: string
  description: string
  icon_name: string
  features: string[]
  sort_order: number
}

interface ServicesPageProps {
  onContact: () => void
}

export default function ServicesPage({ onContact }: ServicesPageProps) {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [activeService, setActiveService] = useState<number | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(data => { setServices(data); setLoading(false); if (data.length > 0) setActiveService(data[0].id) })
      .catch(() => setLoading(false))
  }, [])

  const active = services.find(s => s.id === activeService)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="Our Arsenal"
        title="Six Pillars of"
        titleAccent="Amazon Dominance."
        description="Every service is precision-engineered to maximize your Amazon revenue. No fluff. No guesswork. Just data-driven execution that delivers measurable results."
      />

      {/* Services Grid */}
      <section ref={ref} className="relative py-20 md:py-28 bg-obsidian-light noise-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-72 rounded-2xl bg-surface animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => {
                const Icon = iconMap[service.icon_name] || Target
                const isActive = activeService === service.id
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    onClick={() => setActiveService(service.id)}
                    className={`rounded-2xl p-8 cursor-pointer transition-all duration-500 border ${
                      isActive
                        ? 'bg-gradient-to-br from-amazon-orange/10 to-amazon-orange/5 border-amazon-orange/30 glow-orange'
                        : 'bg-surface border-white/5 hover:border-amazon-orange/15'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                      isActive ? 'bg-amazon-orange/20' : 'bg-amazon-orange/10'
                    }`}>
                      <Icon size={28} className="text-amazon-orange" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
                    <p className="text-sm text-ice-dim leading-relaxed mb-5">{service.description}</p>
                    <ul className="space-y-2">
                      {(service.features || []).map((feat: string, fi: number) => (
                        <li key={fi} className="text-sm text-ice/80 flex items-start gap-2">
                          <CheckCircle size={14} className="text-amazon-orange shrink-0 mt-0.5" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Expanded detail for active service */}
      {active && (
        <section className="relative py-20 md:py-28 bg-obsidian">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-amazon-orange/5 blur-[120px] pointer-events-none" />
          <div className="max-w-5xl mx-auto px-6 relative z-10">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">Deep Dive</span>
              <h2 className="text-3xl md:text-5xl font-display font-black mt-3 mb-6">{active.title}</h2>
              <p className="text-lg text-ice-dim leading-relaxed max-w-3xl mb-10">{active.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                {(active.features || []).map((feat: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    className="flex items-start gap-4 p-5 rounded-xl bg-surface border border-white/5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amazon-orange/10 flex items-center justify-center shrink-0">
                      <span className="text-amazon-orange font-mono text-sm font-bold">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <span className="text-ice text-sm leading-relaxed">{feat}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10">
                <MagneticButton onClick={onContact}>
                  <span className="group inline-flex items-center gap-3 px-8 py-4 bg-amazon-orange text-obsidian font-bold text-sm rounded-full tracking-wide uppercase glow-orange">
                    Get Started with {active.title.split(' ')[0]}
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Why Veznux */}
      <section className="relative py-20 md:py-28 bg-obsidian-light noise-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">Why Us</span>
            <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
              What Sets Veznux
              <br />
              <span className="text-gradient-gold">Apart.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Data-First Approach', desc: 'Every decision backed by real-time analytics, competitive intelligence, and market data. Zero guesswork.' },
              { num: '02', title: 'Dedicated Strategist', desc: 'A senior Amazon operator assigned to your brand, not a junior account manager reading from scripts.' },
              { num: '03', title: 'Full Transparency', desc: 'Weekly performance reviews, custom dashboards, and direct Slack access. You always know where you stand.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-surface border border-white/5"
              >
                <span className="font-mono text-3xl font-black text-gradient-orange">{item.num}</span>
                <h3 className="text-xl font-display font-bold mt-4 mb-3">{item.title}</h3>
                <p className="text-sm text-ice-dim leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA onContact={onContact} headline="Let's Engineer Your Growth" subtext="Tell us about your brand and we'll build a custom strategy to dominate your category." />
    </motion.div>
  )
}
