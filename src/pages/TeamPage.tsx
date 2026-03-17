import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Linkedin, Users, Award, Globe, Zap } from 'lucide-react'
import PageHero from '../components/PageHero'
import PageCTA from '../components/PageCTA'

interface TeamMember {
  id: number
  name: string
  role: string
  specialty: string
  avatar_url: string
  linkedin_url: string
}

interface TeamPageProps {
  onContact: () => void
}

export default function TeamPage({ onContact }: TeamPageProps) {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [hoveredMember, setHoveredMember] = useState<number | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    fetch('/api/team')
      .then(r => r.json())
      .then(data => { setTeam(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <PageHero
        tag="The Operators"
        title="Elite Minds."
        titleAccent="Relentless Execution."
        description="A handpicked team of Amazon veterans, data scientists, and creative strategists. We don't hire generalists. Every operator is a specialist in their domain."
      />

      {/* Team grid */}
      <section ref={ref} className="relative py-20 md:py-28 bg-obsidian-light noise-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 rounded-2xl bg-surface animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, i) => {
                const hasAvatar = member.avatar_url && member.avatar_url.length > 5
                return (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`group relative rounded-2xl glass p-8 text-center transition-all duration-500 ${
                      hoveredMember === member.id ? 'border-amazon-orange/30 glow-orange' : ''
                    }`}
                    onMouseEnter={() => setHoveredMember(member.id)}
                    onMouseLeave={() => setHoveredMember(null)}
                  >
                    <motion.div
                      className="relative w-24 h-24 mx-auto mb-5"
                      animate={hoveredMember === member.id ? { scale: 1.05 } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {hasAvatar ? (
                        <img
                          src={member.avatar_url}
                          alt={member.name}
                          className="w-24 h-24 rounded-full object-cover border-2 border-amazon-orange/20"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amazon-orange/20 to-gold/10 flex items-center justify-center text-4xl font-display font-black text-amazon-orange">
                          {member.name.charAt(0)}
                        </div>
                      )}
                      <div className="absolute inset-0 rounded-full border-2 border-amazon-orange/0 group-hover:border-amazon-orange/30 transition-colors duration-500" />
                    </motion.div>
                    <h3 className="text-lg font-display font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-amazon-orange mb-2">{member.role}</p>
                    <span className="inline-block font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-amazon-orange/10 text-amazon-orange/80 mb-4">
                      {member.specialty}
                    </span>
                    {member.linkedin_url && (
                      <div>
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-ice-dim hover:text-amazon-orange transition-colors"
                        >
                          <Linkedin size={14} />
                          Connect on LinkedIn
                        </a>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Culture values */}
      <section className="relative py-20 md:py-28 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">Our DNA</span>
            <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
              What Drives
              <br />
              <span className="text-gradient-gold">The Team.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Relentless Execution', desc: 'We don\'t stop at strategy. Every plan is executed with precision and urgency.' },
              { icon: Award, title: 'Data Obsession', desc: 'Gut feelings don\'t scale. Every decision is backed by data and validated by results.' },
              { icon: Globe, title: 'Global Perspective', desc: 'Our team spans 4 continents, bringing diverse market insights to every brand.' },
              { icon: Users, title: 'Client Partnership', desc: 'We don\'t work for you, we work with you. Your growth is our growth.' },
            ].map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-surface border border-white/5 text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-amazon-orange/10 flex items-center justify-center mb-4">
                    <Icon size={24} className="text-amazon-orange" />
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2">{value.title}</h3>
                  <p className="text-sm text-ice-dim leading-relaxed">{value.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 bg-obsidian-light border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '40+', label: 'Team Members' },
              { value: '12+', label: 'Years Combined Experience' },
              { value: '4', label: 'Continents' },
              { value: '24/7', label: 'Account Monitoring' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-display font-black text-gradient-orange mb-2">{stat.value}</div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA onContact={onContact} headline="Work With The Best" subtext="Our elite team is ready to engineer your Amazon dominance." />
    </motion.div>
  )
}
