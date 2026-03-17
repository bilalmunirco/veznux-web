import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react'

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

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [current, setCurrent] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    fetch('/api/testimonials')
      .then(r => r.json())
      .then(data => { setTestimonials(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section id="testimonials" ref={ref} className="relative py-24 md:py-32 bg-obsidian-light noise-bg overflow-hidden">
      {/* Bokeh lights */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-amazon-orange/5 blur-[80px] animate-float" />
      <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-gold/5 blur-[60px] animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-accent-orange/4 blur-[60px] animate-float" style={{ animationDelay: '3s' }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            Client Voices
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
            Brands That
            <br />
            <span className="text-gradient-gold">Trust Veznux</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="h-64 rounded-2xl bg-surface animate-pulse" />
        ) : testimonials.length > 0 ? (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-6 sm:p-8 md:p-12 text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-gold fill-gold" />
                  ))}
                </div>
                <blockquote className="text-lg md:text-2xl font-display font-medium text-ice leading-relaxed mb-8 max-w-2xl mx-auto">
                  "{testimonials[current].quote}"
                </blockquote>
                <div className="flex items-center justify-center gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-ice">{testimonials[current].client_name}</span>
                      {testimonials[current].verified && (
                        <BadgeCheck size={16} className="text-amazon-orange" />
                      )}
                    </div>
                    <p className="text-sm text-ice-dim">
                      {testimonials[current].brand} · {testimonials[current].country_flag} {testimonials[current].country}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center hover:border-amazon-orange/30 transition-colors"
              >
                <ChevronLeft size={20} className="text-ice" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-amazon-orange w-6' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center hover:border-amazon-orange/30 transition-colors"
              >
                <ChevronRight size={20} className="text-ice" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
