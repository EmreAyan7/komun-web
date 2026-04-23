'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import KomunLogo from './KomunLogo'

const links = [
  { href: '/',            label: 'anasayfa' },
  { href: '/hakkimizda',  label: 'hakkımızda' },
  { href: '/etkinlikler', label: 'etkinlikler' },
  { href: '/galeri',      label: 'galeri' },
  { href: '/iletisim',    label: 'iletişim' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-bg/90 backdrop-blur-xl border-b border-border/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">

          {/* Logo — smiley + lowercase text */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <KomunLogo
              size={28}
              color="#d4c5a9"
              className="transition-transform duration-500 group-hover:rotate-12"
            />
            <span className="text-sm font-medium tracking-[0.08em] text-cream/90 group-hover:text-cream transition-colors">
              komün
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[11px] tracking-[0.06em] transition-colors duration-300 ${
                  pathname === l.href
                    ? 'text-cream'
                    : 'text-muted hover:text-cream'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/iletisim"
            className="hidden md:block text-[10px] tracking-[0.1em] text-bg bg-cream px-5 py-2 rounded-full font-medium hover:bg-accent transition-colors duration-300"
          >
            rezervasyon
          </Link>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-[5px] z-10"
            aria-label="Menü"
          >
            <span className={`block w-5 h-[1.5px] bg-cream transition-all duration-300 origin-center ${
              open ? 'rotate-45 translate-y-[3.25px]' : ''
            }`} />
            <span className={`block w-5 h-[1.5px] bg-cream transition-all duration-300 origin-center ${
              open ? '-rotate-45 -translate-y-[3.25px]' : ''
            }`} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-40 bg-bg flex flex-col items-center justify-center gap-5 transition-all duration-500 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <KomunLogo size={56} color="#d4c5a9" className="mb-6 animate-float" />
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={`text-xl font-light tracking-wide transition-colors duration-300 ${
              pathname === l.href ? 'text-cream' : 'text-muted hover:text-cream'
            }`}
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/iletisim"
          onClick={() => setOpen(false)}
          className="mt-6 text-[11px] tracking-[0.1em] text-bg bg-cream px-8 py-3 rounded-full font-medium hover:bg-accent transition-colors"
        >
          rezervasyon
        </Link>
      </div>
    </>
  )
}
