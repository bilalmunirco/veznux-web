import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, Trash2, Mail, Building, DollarSign, MessageSquare, Clock, RefreshCw, Inbox } from 'lucide-react'
import { Link } from 'react-router-dom'
import supabase from '../lib/supabase'

interface Submission {
  id: number
  name: string
  email: string
  company: string
  message: string
  monthly_revenue: string
  created_at: string
}

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)

  const fetchSubmissions = async () => {
    setLoading(true)
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return
    try {
      const res = await fetch('/api/admin?resource=submissions', {
        headers: { Authorization: `Bearer ${session.access_token}` }
      })
      const data = await res.json()
      if (Array.isArray(data)) setSubmissions(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchSubmissions() }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this submission?')) return
    setDeleting(id)
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return
    try {
      await fetch(`/api/admin?resource=submissions&id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session.access_token}` }
      })
      fetchSubmissions()
    } catch (err) {
      console.error(err)
    } finally {
      setDeleting(null)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  const formatDate = (d: string) => {
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-obsidian">
      {/* Header */}
      <div className="border-b border-white/5 bg-obsidian-light">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-display font-black tracking-tighter logo-gradient">VEZNUX</Link>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim bg-surface px-3 py-1 rounded-full">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchSubmissions}
              className="w-9 h-9 rounded-lg bg-surface border border-white/5 flex items-center justify-center hover:border-amazon-orange/20 transition-colors"
            >
              <RefreshCw size={14} className={`text-ice-dim ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-white/5 text-ice-dim text-sm hover:border-red-500/30 hover:text-red-400 transition-colors"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Inbox, label: 'Total Submissions', value: submissions.length },
            { icon: Clock, label: 'Today', value: submissions.filter(s => new Date(s.created_at).toDateString() === new Date().toDateString()).length },
            { icon: Building, label: 'With Company', value: submissions.filter(s => s.company).length },
            { icon: DollarSign, label: '$100K+ Revenue', value: submissions.filter(s => s.monthly_revenue && !s.monthly_revenue.includes('<') && !s.monthly_revenue.includes('50K-')).length },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="p-4 rounded-xl bg-surface border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={14} className="text-amazon-orange" />
                  <span className="font-mono text-[10px] tracking-wider uppercase text-ice-dim">{stat.label}</span>
                </div>
                <span className="text-2xl font-display font-black text-ice">{stat.value}</span>
              </div>
            )
          })}
        </div>

        {/* Submissions list */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-display font-bold">Audit Requests</h2>
          <span className="font-mono text-[10px] tracking-wider uppercase text-ice-dim">{submissions.length} total</span>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 rounded-xl bg-surface animate-pulse" />
            ))}
          </div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-20">
            <Inbox size={48} className="text-ice-dim/20 mx-auto mb-4" />
            <p className="text-ice-dim">No submissions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {submissions.map((sub, i) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="rounded-xl bg-surface border border-white/5 hover:border-amazon-orange/15 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedSubmission(sub)}
              >
                <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-display font-bold text-ice">{sub.name}</span>
                      {sub.monthly_revenue && (
                        <span className="font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-amazon-orange/10 text-amazon-orange">
                          {sub.monthly_revenue}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ice-dim">
                      <span className="flex items-center gap-1"><Mail size={11} />{sub.email}</span>
                      {sub.company && <span className="flex items-center gap-1"><Building size={11} />{sub.company}</span>}
                    </div>
                    {sub.message && (
                      <p className="text-xs text-ice-dim/60 mt-2 line-clamp-1">{sub.message}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[9px] text-ice-dim/40 hidden sm:block">{formatDate(sub.created_at)}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(sub.id) }}
                      disabled={deleting === sub.id}
                      className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-500/10 hover:text-red-400 text-ice-dim/30 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedSubmission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl"
            onClick={() => setSelectedSubmission(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-2xl bg-surface border border-amazon-orange/20 p-6 sm:p-8"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-display font-bold">{selectedSubmission.name}</h3>
                  <p className="text-sm text-ice-dim mt-1">{formatDate(selectedSubmission.created_at)}</p>
                </div>
                {selectedSubmission.monthly_revenue && (
                  <span className="font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-amazon-orange/10 text-amazon-orange">
                    {selectedSubmission.monthly_revenue}
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-obsidian-light">
                  <Mail size={16} className="text-amazon-orange shrink-0" />
                  <div>
                    <p className="font-mono text-[9px] tracking-wider uppercase text-ice-dim">Email</p>
                    <a href={`mailto:${selectedSubmission.email}`} className="text-sm text-ice hover:text-amazon-orange transition-colors">{selectedSubmission.email}</a>
                  </div>
                </div>

                {selectedSubmission.company && (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-obsidian-light">
                    <Building size={16} className="text-amazon-orange shrink-0" />
                    <div>
                      <p className="font-mono text-[9px] tracking-wider uppercase text-ice-dim">Company</p>
                      <p className="text-sm text-ice">{selectedSubmission.company}</p>
                    </div>
                  </div>
                )}

                {selectedSubmission.message && (
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-obsidian-light">
                    <MessageSquare size={16} className="text-amazon-orange shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-[9px] tracking-wider uppercase text-ice-dim">Message</p>
                      <p className="text-sm text-ice leading-relaxed">{selectedSubmission.message}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <a
                  href={`mailto:${selectedSubmission.email}?subject=Re: Your Veznux Audit Request&body=Hi ${selectedSubmission.name},%0D%0A%0D%0AThank you for your interest in Veznux.%0D%0A%0D%0A`}
                  className="flex-1 py-3 bg-amazon-orange text-obsidian font-bold rounded-xl text-sm text-center hover:bg-amazon-orange-light transition-colors"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="px-6 py-3 bg-white/5 text-ice-dim rounded-xl text-sm hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
