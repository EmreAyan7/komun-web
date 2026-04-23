import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import EtkinlikCard from '@/components/EtkinlikCard'
import { getTumEtkinlikler } from '@/lib/sanity'

export const metadata = { title: 'etkinlikler — komün' }

export default async function EtkinliklerPage() {
  const etkinlikler = await getTumEtkinlikler()
  const yaklasan = etkinlikler.filter(e => new Date(e.tarih) >= new Date())
  const gecmis = etkinlikler.filter(e => new Date(e.tarih) < new Date())

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-3">program</p>
            <h1 className="text-4xl md:text-6xl font-light text-cream tracking-tight">
              etkinlikler
            </h1>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-5 md:px-8">

            {/* Upcoming */}
            {yaklasan.length > 0 && (
              <div className="mb-16 md:mb-24">
                <div className="flex items-center gap-4 mb-8">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-accent/50 flex-shrink-0">
                    yaklaşan
                  </p>
                  <div className="flex-1 h-px bg-border/30" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {yaklasan.map(e => (
                    <EtkinlikCard key={e._id} etkinlik={e} />
                  ))}
                </div>
              </div>
            )}

            {/* Past */}
            {gecmis.length > 0 && (
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted/30 flex-shrink-0">
                    geçmiş
                  </p>
                  <div className="flex-1 h-px bg-border/20" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 opacity-40">
                  {gecmis.map(e => (
                    <EtkinlikCard key={e._id} etkinlik={e} />
                  ))}
                </div>
              </div>
            )}

            {etkinlikler.length === 0 && (
              <div className="text-center py-28">
                <p className="text-xl font-light text-muted">yakında duyurulacak</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
