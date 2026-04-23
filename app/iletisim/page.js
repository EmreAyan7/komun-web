import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import KomunLogo from '@/components/KomunLogo'

export const metadata = { title: 'iletişim — komün' }

export default function IletisimPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <KomunLogo size={48} color="#d4c5a9" className="mx-auto mb-6 opacity-30" />
            <h1 className="text-4xl md:text-6xl font-light text-cream tracking-tight">
              iletişim
            </h1>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">

              {/* Left — info */}
              <div className="space-y-10">

                {/* Reservation */}
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-4">
                    rezervasyon
                  </p>
                  <p className="text-sm text-muted leading-relaxed mb-5">
                    masa ayırtmak veya vip hizmet için bizi arayın ya da whatsapp&apos;tan yazın.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <a
                      href="tel:+90XXXXXXXXXX"
                      className="text-[11px] tracking-[0.08em] text-bg bg-cream px-6 py-2.5 rounded-full font-medium hover:bg-accent transition-colors duration-300 w-fit flex items-center gap-2"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                      </svg>
                      +90 (XXX) XXX XX XX
                    </a>
                    <a
                      href="https://wa.me/90XXXXXXXXXX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] tracking-[0.08em] text-cream/70 border border-cream/20 px-6 py-2.5 rounded-full hover:border-cream/50 hover:text-cream transition-all duration-300 w-fit"
                    >
                      whatsapp ile yaz
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-4">
                    adres
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    galataport istanbul<br />
                    karaköy, istanbul<br />
                    türkiye
                  </p>
                </div>

                {/* Hours */}
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-4">
                    çalışma saatleri
                  </p>
                  <div className="space-y-2">
                    {[
                      ['cuma', '22:00 — 04:00'],
                      ['cumartesi', '22:00 — 04:00'],
                      ['pazar', '22:00 — 04:00'],
                    ].map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-sm border-b border-border/30 pb-2">
                        <span className="text-muted">{day}</span>
                        <span className="text-cream/80 font-mono text-xs">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social */}
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-4">
                    sosyal
                  </p>
                  <div className="flex gap-5">
                    <a
                      href="https://www.instagram.com/komunonthebosphorus/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-cream transition-colors"
                    >
                      instagram ↗
                    </a>
                    <a
                      href="https://open.spotify.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-cream transition-colors"
                    >
                      spotify ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* Right — map */}
              <div>
                <div className="aspect-square md:aspect-auto md:h-full min-h-[400px] bg-surface border border-border/30 overflow-hidden rounded-xl relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.0!2d28.9833!3d41.0243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGalataport+Istanbul!5e0!3m2!1str!2str!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.6) contrast(1.2) saturate(0.15)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
