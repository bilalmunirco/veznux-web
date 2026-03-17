import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Search, Palette, Rocket, Shield, BarChart3 } from 'lucide-react'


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

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [flipped, setFlipped] = useState<number | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(data => { setServices(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section id="services" ref={ref} className="relative py-14 md:py-20 bg-obsidian-light noise-bg">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            Our Arsenal
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
            Six Pillars of
            <br />
            <span className="text-gradient-orange">Amazon Dominance</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-surface animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon_name] || Target
              const isFlipped = flipped === service.id
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative h-80 sm:h-72 cursor-pointer group"
                  style={{ perspective: '1000px' }}
                  onClick={() => setFlipped(isFlipped ? null : service.id)}
                >
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-surface border border-white/5 p-8 flex flex-col justify-between group-hover:border-amazon-orange/20 transition-colors duration-500"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div>
                        <div className="w-14 h-14 rounded-xl bg-amazon-orange/10 flex items-center justify-center mb-6">
                          <Icon size={28} className="text-amazon-orange" />
                        </div>
                        <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
                        <p className="text-sm text-ice-dim leading-relaxed">{service.description}</p>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-amazon-orange/60">
                        Click to explore →
                      </span>
                    </div>

                    {/* Back */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amazon-orange/10 to-gold/5 border border-amazon-orange/20 p-8 flex flex-col justify-between"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div>
                        <h3 className="text-lg font-display font-bold mb-4 text-amazon-orange">{service.title}</h3>
                        <ul className="space-y-2">
                          {(service.features || []).map((feat: string, fi: number) => (
                            <li key={fi} className="text-sm text-ice flex items-start gap-2">
                              <span className="text-amazon-orange mt-1">▸</span>
                              {feat}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim">
                        Click to flip back
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
