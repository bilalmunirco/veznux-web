import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, BadgeCheck, Quote } from 'lucide-react'
import PageHero from '../components/PageHero'
import PageCTA from '../components/PageCTA'

interface Testimonial {
  id: number
  client_name: string
  brand: string
  country: string
  country_flag: string
  rating: number
  quote: string
  verified: boolean
}

interface TestimonialsPageProps {
  onContact: () => void
}

export default function TestimonialsPage({ onContact }: TestimonialsPageProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [featured, setFeatured] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    fetch('/api/testimonials')
      .then(r => r.json())
      .then(data => { setTestimonials(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(() => setFeatured(f => (f + 1) % testimonials.length), 6000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="Client Voices"
        title="Brands That Trust"
        titleAccent="Veznux."
        description="Don't take our word for it. Hear from the founders, CMOs, and brand managers who trusted us to engineer their Amazon growth."
      />

      {/* Featured testimonial */}
      {!loading && testimonials.length > 0 && (
        <section className="relative py-20 md:py-28 bg-obsidian-light noise-bg overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-amazon-orange/5 blur-[80px] animate-float" />
          <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-gold/5 blur-[60px] animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-accent-orange/4 blur-[60px] animate-float" style={{ animationDelay: '3s' }} />

          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">Featured Review</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={featured}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl p-6 sm:p-10 md:p-14 text-center relative"
              >
                <Quote size={40} className="text-amazon-orange/20 mx-auto mb-6" />
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[featured].rating)].map((_, i) => (
                    <Star key={i} size={22} className="text-gold fill-gold" />
                  ))}
                </div>
                <blockquote className="text-xl md:text-3xl font-display font-medium text-ice leading-relaxed mb-8 max-w-3xl mx-auto">
                  "{testimonials[featured].quote}"
                </blockquote>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-bold text-ice text-lg">{testimonials[featured].client_name}</span>
                  {testimonials[featured].verified && (
                    <BadgeCheck size={18} className="text-amazon-orange" />
                  )}
                </div>
                <p className="text-sm text-ice-dim mt-1">
                  {testimonials[featured].brand} · {testimonials[featured].country_flag} {testimonials[featured].country}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setFeatured(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === featured ? 'bg-amazon-orange w-8' : 'bg-white/20 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All testimonials grid */}
      <section ref={ref} className="relative py-20 md:py-28 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">All Reviews</span>
            <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
              Every Voice.
              <br />
              <span className="text-gradient-gold">Every Win.</span>
            </h2>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-surface animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl bg-surface border border-white/5 p-6 hover:border-amazon-orange/15 transition-all duration-500"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, si) => (
                      <Star key={si} size={16} className="text-gold fill-gold" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-ice leading-relaxed mb-6">
                    "{t.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-ice text-sm">{t.client_name}</span>
                        {t.verified && <BadgeCheck size={14} className="text-amazon-orange" />}
                      </div>
                      <p className="text-xs text-ice-dim">{t.brand} · {t.country_flag} {t.country}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trust metrics */}
      <section className="relative py-16 bg-obsidian-light border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            {[
              { value: '4.9/5', label: 'Average Client Rating' },
              { value: '97%', label: 'Client Retention Rate' },
              { value: '500+', label: 'Brands Served' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-display font-black text-gradient-gold mb-2">{stat.value}</div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA onContact={onContact} headline="Join 500+ Winning Brands" subtext="Your success story starts with a free audit. Let's write it together." />
    </motion.div>
  )
}
