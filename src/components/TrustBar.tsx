import { useState, useEffect } from 'react'

export default function TrustBar() {
  const [brands, setBrands] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/brands')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) {
          setBrands(data.map((b: any) => b.name))
        }
      })
      .catch(() => {})
  }, [])

  if (brands.length === 0) return null

  return (
    <section className="relative py-4 border-y border-white/5 overflow-hidden bg-obsidian-light">
      <div className="max-w-7xl mx-auto px-6 mb-3">
        <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-ice-dim/60 text-center">
          Trusted by 500+ brands across 30+ categories
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-obsidian-light to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-obsidian-light to-transparent z-10" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="mx-6 md:mx-10 flex items-center"
            >
              <span className="text-sm md:text-base font-display font-medium text-ice/10 hover:text-ice/30 transition-colors duration-500 tracking-wider">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
