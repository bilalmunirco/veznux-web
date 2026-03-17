import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Building2, DollarSign, MessageSquare, Trash2, Clock, ExternalLink } from 'lucide-react'
import PageHero from '../components/PageHero'

interface Submission {
  id: number
  name: string
  email: string
  company: string
  message: string
  monthly_revenue: string
  created_at: string
}

interface SubmissionsPageProps {
  onContact: () => void
}

export default function SubmissionsPage(_props: SubmissionsPageProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Submission | null>(null)
  const [deleting, setDeleting] = useState<number | null>(null)

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/contact')
      const data = await res.json()
      setSubmissions(data)
    } catch (err) {
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchSubmissions() }, [])

  const handleDelete = async (id: number) => {
    setDeleting(id)
    try {
      const res = await fetch('/api/contact', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (res.ok) {
        fetchSubmissions()
        if (selected?.id === id) setSelected(null)
      }
    } catch (err) {
      console.error('Delete error:', err)
    } finally {
      setDeleting(null)
    }
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="Submissions"
        title="Audit Requests"
        titleAccent="& Inquiries."
        description="All contact form submissions from the website. Each inquiry represents a potential brand ready for Amazon dominance."
      />

      <section className="relative py-20 md:py-28 bg-obsidian-light noise-bg min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Stats bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl font-display font-bold">All Submissions</h2>
              <p className="font-mono text-[11px] text-ice-dim tracking-wider mt-1">
                {submissions.length} total {submissions.length === 1 ? 'inquiry' : 'inquiries'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amazon-orange/10 text-amazon-orange font-mono text-[10px] tracking-wider uppercase">
                <Mail size={12} />
                Also sent to contact@veznux.com
              </span>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-24 rounded-2xl bg-surface animate-pulse" />
              ))}
            </div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-20">
              <Mail size={48} className="text-ice-dim/20 mx-auto mb-4" />
              <p className="text-xl font-display font-bold text-ice-dim">No submissions yet</p>
              <p className="text-sm text-ice-dim/60 mt-2">Audit requests will appear here once submitted.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Submissions list */}
              <div className="lg:col-span-2 space-y-3">
                {submissions.map((sub, i) => (
                  <motion.div
                    key={sub.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    onClick={() => setSelected(sub)}
                    className={`rounded-xl p-5 cursor-pointer transition-all duration-300 border ${
                      selected?.id === sub.id
                        ? 'bg-amazon-orange/5 border-amazon-orange/25'
                        : 'bg-surface border-white/5 hover:border-amazon-orange/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display font-bold text-ice truncate">{sub.name}</h3>
                          {sub.monthly_revenue && (
                            <span className="shrink-0 font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-gold/10 text-gold">
                              {sub.monthly_revenue}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-amazon-orange truncate">{sub.email}</p>
                        <div className="flex items-center gap-4 mt-2">
                          {sub.company && (
                            <span className="flex items-center gap-1 text-xs text-ice-dim">
                              <Building2 size={11} />
                              {sub.company}
                            </span>
                          )}
                          <span className="flex items-center gap-1 text-xs text-ice-dim/50">
                            <Clock size={11} />
                            {formatDate(sub.created_at)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(sub.id); }}
                        disabled={deleting === sub.id}
                        className="shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-500/10 hover:text-red-400 text-ice-dim/30 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    {sub.message && (
                      <p className="text-xs text-ice-dim/60 mt-3 line-clamp-2 leading-relaxed">{sub.message}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Detail panel */}
              <div className="lg:col-span-1">
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl glass p-6 sticky top-28"
                  >
                    <h3 className="text-xl font-display font-bold mb-1">{selected.name}</h3>
                    <a href={`mailto:${selected.email}`} className="text-sm text-amazon-orange hover:underline flex items-center gap-1">
                      {selected.email}
                      <ExternalLink size={12} />
                    </a>

                    <div className="space-y-4 mt-6">
                      {selected.company && (
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ice-dim/50 mb-1">Company</p>
                          <p className="text-sm text-ice flex items-center gap-2">
                            <Building2 size={14} className="text-amazon-orange" />
                            {selected.company}
                          </p>
                        </div>
                      )}
                      {selected.monthly_revenue && (
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ice-dim/50 mb-1">Monthly Revenue</p>
                          <p className="text-sm text-ice flex items-center gap-2">
                            <DollarSign size={14} className="text-gold" />
                            {selected.monthly_revenue}
                          </p>
                        </div>
                      )}
                      {selected.message && (
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ice-dim/50 mb-1">Message</p>
                          <p className="text-sm text-ice leading-relaxed flex items-start gap-2">
                            <MessageSquare size={14} className="text-amazon-orange shrink-0 mt-0.5" />
                            {selected.message}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ice-dim/50 mb-1">Submitted</p>
                        <p className="text-sm text-ice flex items-center gap-2">
                          <Clock size={14} className="text-ice-dim" />
                          {formatDate(selected.created_at)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-white/5 space-y-3">
                      <a
                        href={`mailto:${selected.email}?subject=Re: Your Veznux Audit Request&body=Hi ${selected.name},%0A%0AThank you for reaching out to Veznux.`}
                        className="w-full py-3 bg-amazon-orange text-obsidian font-bold rounded-xl flex items-center justify-center gap-2 text-sm hover:bg-amazon-orange-light transition-colors"
                      >
                        <Mail size={16} />
                        Reply via Email
                      </a>
                      <button
                        onClick={() => handleDelete(selected.id)}
                        className="w-full py-3 bg-red-500/10 text-red-400 font-bold rounded-xl flex items-center justify-center gap-2 text-sm hover:bg-red-500/20 transition-colors"
                      >
                        <Trash2 size={16} />
                        Delete Submission
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="rounded-2xl glass p-6 text-center">
                    <Mail size={32} className="text-ice-dim/20 mx-auto mb-3" />
                    <p className="text-sm text-ice-dim">Select a submission to view details</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  )
}
