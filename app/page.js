import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import EtkinlikCard from '@/components/EtkinlikCard'
import KomunLogo from '@/components/KomunLogo'
import AtmosferSlider from '@/components/AtmosferSlider'
import { getYaklasanEtkinlikler } from '@/lib/sanity'

export default async function Home() {
  const etkinlikler = await getYaklasanEtkinlikler()

  return (
    <>
      <Navbar />
      <main>
        <AtmosferSlider />

        {/* ── About teaser ── */}
        <section className="py-20 md:py-28 border-b border-border/30">
          <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
            <KomunLogo size={40} color="#d4c5a9" className="mx-auto mb-8 opacity-40" />
            <p className="text-lg md:text-xl font-light text-cream/70 leading-relaxed">
              boğaz&apos;ın iki yakasının buluştuğu noktada,
              müziğin ve kültürün harmanlandığı bir alan yarattık.
              gündüz güneşle, gece yıldızlarla aydınlanan rooftop.
            </p>
            <a
              href="/hakkimizda"
              className="inline-block mt-8 font-mono text-[10px] tracking-[0.12em] text-accent/60 hover:text-cream transition-colors"
            >
              daha fazlası →
            </a>
          </div>
        </section>

        {/* ── Marquee ── */}
        <section className="py-6 border-b border-border/30 overflow-hidden">
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-4 mx-8">
                <span className="text-2xl md:text-3xl font-light text-cream/10 tracking-wide whitespace-nowrap">
                  komün on the bosphorus
                </span>
                <span className="text-accent/20">✳</span>
              </span>
            ))}
          </div>
        </section>

        {/* ── Upcoming events ── */}
        {etkinlikler.length > 0 && (
          <section className="py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-5 md:px-8">
              <div className="flex items-end justify-between mb-10 md:mb-14">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-2">
                    program
                  </p>
                  <h2 className="text-3xl md:text-4xl font-light text-cream tracking-tight">
                    yaklaşan etkinlikler
                  </h2>
                </div>
                <a
                  href="/etkinlikler"
                  className="hidden md:block font-mono text-[10px] tracking-[0.1em] text-muted hover:text-cream transition-colors"
                >
                  tümü →
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {etkinlikler.slice(0, 3).map(e => (
                  <EtkinlikCard key={e._id} etkinlik={e} />
                ))}
              </div>

              <a
                href="/etkinlikler"
                className="mt-8 font-mono text-[10px] tracking-[0.1em] text-muted hover:text-cream transition-colors md:hidden block"
              >
                tümü →
              </a>
            </div>
          </section>
        )}

        {/* ── CTA band ── */}
        <section className="py-14 md:py-20 border-y border-border/30 bg-surface/30">
          <div className="max-w-4xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-light text-cream tracking-tight mb-2">
                masanı ayırt
              </h2>
              <p className="text-sm text-muted">geceni garantile.</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="tel:+90XXXXXXXXXX"
                className="text-[11px] tracking-[0.08em] text-bg bg-cream px-6 py-2.5 rounded-full font-medium hover:bg-accent transition-colors duration-300"
              >
                ara
              </a>
              <a
                href="https://wa.me/90XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.08em] text-cream/70 border border-cream/20 px-6 py-2.5 rounded-full hover:border-cream/50 hover:text-cream transition-all duration-300"
              >
                whatsapp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
