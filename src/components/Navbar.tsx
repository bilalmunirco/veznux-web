import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import MagneticButton from './MagneticButton'

interface NavbarProps {
  onContact: () => void
}

export default function Navbar({ onContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const links = [
    { label: 'Services', href: '/services' },
    { label: 'Results', href: '/results' },
    { label: 'Process', href: '/process' },
    { label: 'Testimonials', href: '/testimonials' },
  ]

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-1">
            <span className="text-2xl font-display font-black tracking-tighter logo-gradient">VEZNUX</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-300 tracking-wide uppercase ${
                  location.pathname === link.href
                    ? 'text-amazon-orange'
                    : 'text-ice-dim hover:text-amazon-orange'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <MagneticButton onClick={onContact}>
              <span className="px-6 py-2.5 bg-amazon-orange text-obsidian font-bold text-sm rounded-full tracking-wide uppercase inline-block">
                Get Free Audit
              </span>
            </MagneticButton>
          </div>

          <button
            className="lg:hidden text-ice p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[99] bg-obsidian/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {links.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link
                  to={link.href}
                  className={`text-3xl font-display font-bold transition-colors ${
                    location.pathname === link.href ? 'text-amazon-orange' : 'text-ice hover:text-amazon-orange'
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.button
              onClick={() => { setMobileOpen(false); onContact(); }}
              className="mt-4 px-8 py-3 bg-amazon-orange text-obsidian font-bold rounded-full text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Get Free Audit
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
