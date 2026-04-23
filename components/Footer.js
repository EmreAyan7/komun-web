import Link from 'next/link'
import KomunLogo from './KomunLogo'

export default function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Upper section */}
        <div className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <KomunLogo size={24} color="#d4c5a9" />
              <span className="text-sm font-medium tracking-[0.08em] text-cream/80">komün</span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              boğaz kenarında,<br />
              gecenin ve gündüzün<br />
              buluştuğu yer.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent/60 mb-4">keşfet</p>
            <nav className="flex flex-col gap-2.5">
              {[
                { href: '/hakkimizda', label: 'hakkımızda' },
                { href: '/etkinlikler', label: 'etkinlikler' },
                { href: '/galeri', label: 'galeri' },
              ].map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs text-muted hover:text-cream transition-colors w-fit"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent/60 mb-4">iletişim</p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:+90XXXXXXXXXX"
                className="text-xs text-muted hover:text-cream transition-colors"
              >
                +90 (XXX) XXX XX XX
              </a>
              <a
                href="https://wa.me/90XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-cream transition-colors"
              >
                whatsapp
              </a>
              <p className="text-xs text-muted/60">
                galataport, karaköy<br />istanbul
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent/60 mb-4">takip et</p>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://www.instagram.com/komunonthebosphorus/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-cream transition-colors w-fit"
              >
                instagram ↗
              </a>
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-cream transition-colors w-fit"
              >
                spotify ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] text-muted/40 tracking-wide">
            © {new Date().getFullYear()} komün. tüm hakları saklıdır.
          </p>
          <p className="font-mono text-[10px] text-muted/30 tracking-wide">
            cuma — pazar · 22:00 — 05:00
          </p>
        </div>
      </div>
    </footer>
  )
}
