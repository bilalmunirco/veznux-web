import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Send, CheckCircle } from 'lucide-react'

interface ContactModalProps {
  onClose: () => void
}

export default function ContactModal({ onClose }: ContactModalProps) {
  const [form, setForm] = useState({ name: '', email: '', company: '', monthly_revenue: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSuccess(true)
      } else {
        const data = await res.json()
        setError(data.error || 'Something went wrong')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="w-full max-w-lg rounded-2xl bg-surface border border-amazon-orange/20 p-8 relative"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X size={18} className="text-ice" />
        </button>

        {success ? (
          <div className="text-center py-8">
            <CheckCircle size={48} className="text-amazon-orange mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold mb-2">Audit Request Received</h3>
            <p className="text-ice-dim">Our team will reach out within 24 hours. Get ready to dominate.</p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-display font-bold mb-1">Get Your Free Audit</h3>
            <p className="text-sm text-ice-dim mb-6">Tell us about your brand. We'll show you the growth potential.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-light border border-white/10 text-ice text-sm placeholder:text-ice-dim/50 focus:border-amazon-orange/50 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email *"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-light border border-white/10 text-ice text-sm placeholder:text-ice-dim/50 focus:border-amazon-orange/50 focus:outline-none transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Company Name"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-light border border-white/10 text-ice text-sm placeholder:text-ice-dim/50 focus:border-amazon-orange/50 focus:outline-none transition-colors"
                />
                <select
                  value={form.monthly_revenue}
                  onChange={e => setForm({ ...form, monthly_revenue: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-light border border-white/10 text-ice text-sm focus:border-amazon-orange/50 focus:outline-none transition-colors"
                >
                  <option value="" className="text-ice-dim">Monthly Revenue</option>
                  <option value="<$50K">{'<'}$50K</option>
                  <option value="$50K-$100K">$50K-$100K</option>
                  <option value="$100K-$500K">$100K-$500K</option>
                  <option value="$500K-$1M">$500K-$1M</option>
                  <option value="$1M+">$1M+</option>
                </select>
              </div>
              <textarea
                placeholder="Tell us about your Amazon challenges..."
                rows={3}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-obsidian-light border border-white/10 text-ice text-sm placeholder:text-ice-dim/50 focus:border-amazon-orange/50 focus:outline-none transition-colors resize-none"
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-amazon-orange text-obsidian font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-amazon-orange-light transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : (
                  <>
                    <Send size={18} />
                    Request Free Audit
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}
