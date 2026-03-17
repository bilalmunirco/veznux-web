import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Plus, Edit3, X, Check, Mail, Users, BarChart3, MessageSquare, Briefcase, RefreshCw } from 'lucide-react'

const ADMIN_PASS = 'veznux2025'

type Tab = 'submissions' | 'services' | 'case_studies' | 'testimonials' | 'team'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pass, setPass] = useState('')
  const [tab, setTab] = useState<Tab>('submissions')

  if (!authed) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div className="text-2xl font-display font-black tracking-tighter logo-gradient mb-2">VEZNUX</div>
            <p className="text-sm text-ice-dim">Admin Panel</p>
          </div>
          <form onSubmit={e => { e.preventDefault(); if (pass === ADMIN_PASS) setAuthed(true) }} className="space-y-4">
            <input
              type="password"
              placeholder="Enter admin password"
              value={pass}
              onChange={e => setPass(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-surface border border-white/10 text-ice text-sm placeholder:text-ice-dim/50 focus:border-amazon-orange/50 focus:outline-none"
            />
            <button type="submit" className="w-full py-3 bg-amazon-orange text-obsidian font-bold rounded-xl text-sm">
              Access Dashboard
            </button>
            {pass && pass !== ADMIN_PASS && pass.length > 3 && (
              <p className="text-red-400 text-xs text-center">Invalid password</p>
            )}
          </form>
        </motion.div>
      </div>
    )
  }

  const tabs: { key: Tab; label: string; icon: any }[] = [
    { key: 'submissions', label: 'Submissions', icon: Mail },
    { key: 'services', label: 'Services', icon: Briefcase },
    { key: 'case_studies', label: 'Case Studies', icon: BarChart3 },
    { key: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { key: 'team', label: 'Team', icon: Users },
  ]

  return (
    <div className="min-h-screen bg-obsidian pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-black">Admin Dashboard</h1>
            <p className="text-sm text-ice-dim mt-1">Manage all website content</p>
          </div>
          <button onClick={() => setAuthed(false)} className="text-xs text-ice-dim hover:text-red-400 transition-colors font-mono uppercase tracking-wider">
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/5 pb-4">
          {tabs.map(t => {
            const Icon = t.icon
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === t.key
                    ? 'bg-amazon-orange text-obsidian'
                    : 'bg-surface text-ice-dim hover:bg-surface-hover border border-white/5'
                }`}
              >
                <Icon size={16} />
                {t.label}
              </button>
            )
          })}
        </div>

        {tab === 'submissions' && <SubmissionsPanel />}
        {tab === 'services' && <ServicesPanel />}
        {tab === 'case_studies' && <CaseStudiesPanel />}
        {tab === 'testimonials' && <TestimonialsPanel />}
        {tab === 'team' && <TeamPanel />}
      </div>
    </div>
  )
}

// ─── SUBMISSIONS ────────────────────────────────────────
function SubmissionsPanel() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchData = () => {
    setLoading(true)
    fetch('/api/contact').then(r => r.json()).then(d => { setItems(d); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { fetchData() }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this submission?')) return
    await fetch('/api/contact', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-display font-bold">Contact Submissions ({items.length})</h2>
        <button onClick={fetchData} className="p-2 rounded-lg bg-surface border border-white/5 hover:border-amazon-orange/20 transition-colors">
          <RefreshCw size={16} className="text-ice-dim" />
        </button>
      </div>
      {loading ? <LoadingSkeleton /> : items.length === 0 ? <EmptyState text="No submissions yet" /> : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="rounded-xl bg-surface border border-white/5 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-bold text-ice">{item.name}</span>
                    <a href={`mailto:${item.email}`} className="text-amazon-orange text-sm hover:underline">{item.email}</a>
                    {item.monthly_revenue && <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold/10 text-gold">{item.monthly_revenue}</span>}
                  </div>
                  {item.company && <p className="text-sm text-ice-dim mb-1">Company: {item.company}</p>}
                  {item.message && <p className="text-sm text-ice-dim/80">{item.message}</p>}
                  <p className="text-[10px] font-mono text-ice-dim/40 mt-2">{new Date(item.created_at).toLocaleString()}</p>
                </div>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors shrink-0">
                  <Trash2 size={16} className="text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── SERVICES ───────────────────────────────────────────
function ServicesPanel() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)

  const fetchData = () => {
    setLoading(true)
    fetch('/api/services').then(r => r.json()).then(d => { setItems(d); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { fetchData() }, [])

  const handleSave = async (item: any, isNew: boolean) => {
    const method = isNew ? 'POST' : 'PUT'
    const features = typeof item.features === 'string' ? JSON.parse(item.features || '[]') : item.features
    await fetch('/api/services', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...item, features }) })
    setEditing(null); setAdding(false); fetchData()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this service?')) return
    await fetch('/api/services', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-display font-bold">Services ({items.length})</h2>
        <button onClick={() => { setAdding(true); setEditing({ title: '', description: '', icon_name: 'Target', features: '[]', sort_order: items.length + 1 }) }} className="flex items-center gap-2 px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg">
          <Plus size={16} /> Add Service
        </button>
      </div>
      {(adding || editing) && (
        <ServiceForm item={editing} onSave={(item: any) => handleSave(item, adding)} onCancel={() => { setEditing(null); setAdding(false) }} />
      )}
      {loading ? <LoadingSkeleton /> : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="rounded-xl bg-surface border border-white/5 p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-amazon-orange">#{item.sort_order}</span>
                  <span className="font-bold text-ice">{item.title}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-hover text-ice-dim">{item.icon_name}</span>
                </div>
                <p className="text-sm text-ice-dim line-clamp-2">{item.description}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { setAdding(false); setEditing(item) }} className="p-2 rounded-lg hover:bg-amazon-orange/10 transition-colors"><Edit3 size={16} className="text-amazon-orange" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors"><Trash2 size={16} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ServiceForm({ item, onSave, onCancel }: { item: any; onSave: (i: any) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ ...item, features: typeof item.features === 'string' ? item.features : JSON.stringify(item.features || []) })
  return (
    <div className="rounded-xl bg-surface border border-amazon-orange/20 p-5 mb-6 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="admin-input sm:col-span-2" />
        <input placeholder="Icon (Target, Search...)" value={form.icon_name} onChange={e => setForm({ ...form, icon_name: e.target.value })} className="admin-input" />
      </div>
      <textarea placeholder="Description" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="admin-input w-full" />
      <textarea placeholder='Features JSON array: ["feat1", "feat2"]' rows={3} value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} className="admin-input w-full font-mono text-xs" />
      <input type="number" placeholder="Sort Order" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} className="admin-input w-32" />
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg flex items-center gap-2"><Check size={14} /> Save</button>
        <button onClick={onCancel} className="px-4 py-2 bg-surface-hover text-ice-dim text-sm rounded-lg flex items-center gap-2"><X size={14} /> Cancel</button>
      </div>
    </div>
  )
}

// ─── CASE STUDIES ───────────────────────────────────────
function CaseStudiesPanel() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)

  const fetchData = () => {
    setLoading(true)
    fetch('/api/case-studies').then(r => r.json()).then(d => { setItems(d); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { fetchData() }, [])

  const handleSave = async (item: any, isNew: boolean) => {
    const method = isNew ? 'POST' : 'PUT'
    await fetch('/api/case-studies', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
    setEditing(null); setAdding(false); fetchData()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this case study?')) return
    await fetch('/api/case-studies', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  const empty = { brand_name: '', industry: 'Beauty', revenue_growth: 0, acos_reduction: 0, organic_rank_improvement: 0, conversion_lift: 0, quote: '', client_name: '', client_role: '' }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-display font-bold">Case Studies ({items.length})</h2>
        <button onClick={() => { setAdding(true); setEditing(empty) }} className="flex items-center gap-2 px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg"><Plus size={16} /> Add Case Study</button>
      </div>
      {(adding || editing) && (
        <CaseStudyForm item={editing} onSave={(item: any) => handleSave(item, adding)} onCancel={() => { setEditing(null); setAdding(false) }} />
      )}
      {loading ? <LoadingSkeleton /> : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="rounded-xl bg-surface border border-white/5 p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-bold text-ice">{item.brand_name}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amazon-orange/10 text-amazon-orange">{item.industry}</span>
                  <span className="text-sm text-green-400 font-bold">+{item.revenue_growth}%</span>
                </div>
                <p className="text-sm text-ice-dim line-clamp-1 italic">"{item.quote}"</p>
                <p className="text-[10px] font-mono text-ice-dim/50 mt-1">{item.client_name} | {item.client_role}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { setAdding(false); setEditing(item) }} className="p-2 rounded-lg hover:bg-amazon-orange/10 transition-colors"><Edit3 size={16} className="text-amazon-orange" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors"><Trash2 size={16} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CaseStudyForm({ item, onSave, onCancel }: { item: any; onSave: (i: any) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ ...item })
  return (
    <div className="rounded-xl bg-surface border border-amazon-orange/20 p-5 mb-6 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input placeholder="Brand Name" value={form.brand_name} onChange={e => setForm({ ...form, brand_name: e.target.value })} className="admin-input" />
        <select value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} className="admin-input">
          {['Beauty', 'Health', 'Electronics', 'Home', 'Apparel', 'Pet'].map(i => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <input type="number" placeholder="Revenue Growth %" value={form.revenue_growth} onChange={e => setForm({ ...form, revenue_growth: parseInt(e.target.value) || 0 })} className="admin-input" />
        <input type="number" placeholder="ACOS Reduction %" value={form.acos_reduction} onChange={e => setForm({ ...form, acos_reduction: parseInt(e.target.value) || 0 })} className="admin-input" />
        <input type="number" placeholder="Rank Improvement" value={form.organic_rank_improvement} onChange={e => setForm({ ...form, organic_rank_improvement: parseInt(e.target.value) || 0 })} className="admin-input" />
        <input type="number" placeholder="Conv. Lift %" value={form.conversion_lift} onChange={e => setForm({ ...form, conversion_lift: parseInt(e.target.value) || 0 })} className="admin-input" />
      </div>
      <textarea placeholder="Client Quote" rows={2} value={form.quote} onChange={e => setForm({ ...form, quote: e.target.value })} className="admin-input w-full" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input placeholder="Client Name" value={form.client_name} onChange={e => setForm({ ...form, client_name: e.target.value })} className="admin-input" />
        <input placeholder="Client Role" value={form.client_role} onChange={e => setForm({ ...form, client_role: e.target.value })} className="admin-input" />
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg flex items-center gap-2"><Check size={14} /> Save</button>
        <button onClick={onCancel} className="px-4 py-2 bg-surface-hover text-ice-dim text-sm rounded-lg flex items-center gap-2"><X size={14} /> Cancel</button>
      </div>
    </div>
  )
}

// ─── TESTIMONIALS ───────────────────────────────────────
function TestimonialsPanel() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)

  const fetchData = () => {
    setLoading(true)
    fetch('/api/testimonials').then(r => r.json()).then(d => { setItems(d); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { fetchData() }, [])

  const handleSave = async (item: any, isNew: boolean) => {
    const method = isNew ? 'POST' : 'PUT'
    await fetch('/api/testimonials', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
    setEditing(null); setAdding(false); fetchData()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this testimonial?')) return
    await fetch('/api/testimonials', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  const empty = { client_name: '', brand: '', country: '', country_flag: '', rating: 5, quote: '', verified: true }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-display font-bold">Testimonials ({items.length})</h2>
        <button onClick={() => { setAdding(true); setEditing(empty) }} className="flex items-center gap-2 px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg"><Plus size={16} /> Add Testimonial</button>
      </div>
      {(adding || editing) && (
        <TestimonialForm item={editing} onSave={(item: any) => handleSave(item, adding)} onCancel={() => { setEditing(null); setAdding(false) }} />
      )}
      {loading ? <LoadingSkeleton /> : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="rounded-xl bg-surface border border-white/5 p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-bold text-ice">{item.client_name}</span>
                  <span className="text-sm text-ice-dim">{item.brand}</span>
                  <span>{item.country_flag}</span>
                  <span className="text-gold text-sm">{'★'.repeat(item.rating)}</span>
                </div>
                <p className="text-sm text-ice-dim line-clamp-2 italic">"{item.quote}"</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { setAdding(false); setEditing(item) }} className="p-2 rounded-lg hover:bg-amazon-orange/10 transition-colors"><Edit3 size={16} className="text-amazon-orange" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors"><Trash2 size={16} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function TestimonialForm({ item, onSave, onCancel }: { item: any; onSave: (i: any) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ ...item })
  return (
    <div className="rounded-xl bg-surface border border-amazon-orange/20 p-5 mb-6 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input placeholder="Client Name" value={form.client_name} onChange={e => setForm({ ...form, client_name: e.target.value })} className="admin-input" />
        <input placeholder="Brand" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} className="admin-input" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input placeholder="Country" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} className="admin-input" />
        <input placeholder="Flag emoji" value={form.country_flag} onChange={e => setForm({ ...form, country_flag: e.target.value })} className="admin-input" />
        <select value={form.rating} onChange={e => setForm({ ...form, rating: parseInt(e.target.value) })} className="admin-input">
          {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
        </select>
      </div>
      <textarea placeholder="Quote" rows={3} value={form.quote} onChange={e => setForm({ ...form, quote: e.target.value })} className="admin-input w-full" />
      <label className="flex items-center gap-2 text-sm text-ice-dim cursor-pointer">
        <input type="checkbox" checked={form.verified} onChange={e => setForm({ ...form, verified: e.target.checked })} className="rounded" />
        Verified
      </label>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg flex items-center gap-2"><Check size={14} /> Save</button>
        <button onClick={onCancel} className="px-4 py-2 bg-surface-hover text-ice-dim text-sm rounded-lg flex items-center gap-2"><X size={14} /> Cancel</button>
      </div>
    </div>
  )
}

// ─── TEAM ───────────────────────────────────────────────
function TeamPanel() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any>(null)
  const [adding, setAdding] = useState(false)

  const fetchData = () => {
    setLoading(true)
    fetch('/api/team').then(r => r.json()).then(d => { setItems(d); setLoading(false) }).catch(() => setLoading(false))
  }
  useEffect(() => { fetchData() }, [])

  const handleSave = async (item: any, isNew: boolean) => {
    const method = isNew ? 'POST' : 'PUT'
    await fetch('/api/team', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
    setEditing(null); setAdding(false); fetchData()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this team member?')) return
    await fetch('/api/team', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    fetchData()
  }

  const empty = { name: '', role: '', specialty: '', avatar_url: '', linkedin_url: '', sort_order: items.length + 1 }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-display font-bold">Team Members ({items.length})</h2>
        <button onClick={() => { setAdding(true); setEditing(empty) }} className="flex items-center gap-2 px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg"><Plus size={16} /> Add Member</button>
      </div>
      {(adding || editing) && (
        <TeamForm item={editing} onSave={(item: any) => handleSave(item, adding)} onCancel={() => { setEditing(null); setAdding(false) }} />
      )}
      {loading ? <LoadingSkeleton /> : (
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="rounded-xl bg-surface border border-white/5 p-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-amazon-orange/10 flex items-center justify-center text-lg font-display font-black text-amazon-orange">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-ice">{item.name}</span>
                    <span className="font-mono text-xs text-amazon-orange">#{item.sort_order}</span>
                  </div>
                  <p className="text-sm text-ice-dim">{item.role} &middot; {item.specialty}</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { setAdding(false); setEditing(item) }} className="p-2 rounded-lg hover:bg-amazon-orange/10 transition-colors"><Edit3 size={16} className="text-amazon-orange" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-500/10 transition-colors"><Trash2 size={16} className="text-red-400" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function TeamForm({ item, onSave, onCancel }: { item: any; onSave: (i: any) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ ...item })
  return (
    <div className="rounded-xl bg-surface border border-amazon-orange/20 p-5 mb-6 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="admin-input" />
        <input placeholder="Role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="admin-input" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input placeholder="Specialty" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })} className="admin-input" />
        <input placeholder="LinkedIn URL" value={form.linkedin_url} onChange={e => setForm({ ...form, linkedin_url: e.target.value })} className="admin-input" />
        <input type="number" placeholder="Sort Order" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} className="admin-input" />
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="px-4 py-2 bg-amazon-orange text-obsidian font-bold text-sm rounded-lg flex items-center gap-2"><Check size={14} /> Save</button>
        <button onClick={onCancel} className="px-4 py-2 bg-surface-hover text-ice-dim text-sm rounded-lg flex items-center gap-2"><X size={14} /> Cancel</button>
      </div>
    </div>
  )
}

// ─── SHARED ─────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(3)].map((_, i) => <div key={i} className="h-20 rounded-xl bg-surface animate-pulse" />)}
    </div>
  )
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="text-center py-16">
      <p className="text-ice-dim text-sm">{text}</p>
    </div>
  )
}
