import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Linkedin } from 'lucide-react'

interface TeamMember {
  id: number
  name: string
  role: string
  specialty: string
  avatar_url: string
  linkedin_url: string
}

export default function Team() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    fetch('/api/team')
      .then(r => r.json())
      .then(data => { setTeam(data); setLoading(false); })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section id="team" ref={ref} className="relative py-24 md:py-32 bg-obsidian noise-bg">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-amazon-orange">
            The Operators
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black mt-4">
            Elite Minds.
            <br />
            <span className="text-gradient-orange">Relentless Execution.</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-surface animate-pulse" />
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
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative rounded-2xl glass p-6 text-center hover:border-amazon-orange/30 transition-all duration-500"
                >
                  {hasAvatar ? (
                    <img
                      src={member.avatar_url}
                      alt={member.name}
                      className="w-20 h-20 mx-auto mb-4 rounded-full object-cover border-2 border-amazon-orange/20"
                    />
                  ) : (
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-amazon-orange/20 to-gold/10 flex items-center justify-center text-3xl font-display font-black text-amazon-orange">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-lg font-display font-bold">{member.name}</h3>
                  <p className="text-sm text-amazon-orange mb-1">{member.role}</p>
                  <span className="inline-block font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-amazon-orange/10 text-amazon-orange/80">
                    {member.specialty}
                  </span>
                  {member.linkedin_url && (
                    <a
                      href={member.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-xs text-ice-dim hover:text-amazon-orange transition-colors"
                    >
                      <Linkedin size={14} />
                      Connect
                    </a>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
