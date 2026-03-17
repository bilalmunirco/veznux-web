import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  const navLinks = [
    { label: 'Services', to: '/services' },
    { label: 'Results', to: '/results' },
    { label: 'Process', to: '/process' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Team', to: '/team' },
  ]

  return (
    <footer className="bg-obsidian border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-2">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-block">
              <div className="text-3xl font-display font-black tracking-tighter mb-4 logo-gradient">VEZNUX</div>
            </Link>
            <p className="text-ice-dim text-sm max-w-sm leading-relaxed">
              Amazon Dominance, Engineered. We transform brands into category leaders through data-driven strategy and relentless execution.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.3em] uppercase text-amazon-orange mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ice-dim hover:text-amazon-orange transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.3em] uppercase text-amazon-orange mb-4">Connect</h4>
            <ul className="space-y-3">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/veznux' },
                { label: 'Twitter / X', href: 'https://x.com/veznux?t=6ssF9HHxTcwz0t1FDY4etw&s=09' },
                { label: 'Instagram', href: 'https://www.instagram.com/theveznux' },
                { label: '+1 (307) 485-8112', href: 'tel:+13074858112' },
                { label: 'contact@veznux.com', href: 'mailto:contact@veznux.com' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ice-dim hover:text-amazon-orange transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ice-dim">
            © 2025 Veznux. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-mono text-[10px] tracking-wider uppercase text-ice-dim hover:text-amazon-orange transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-mono text-[10px] tracking-wider uppercase text-ice-dim hover:text-amazon-orange transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
