import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import KomunLogo from '@/components/KomunLogo'

export const metadata = { title: 'hakkımızda — komün' }

export default function HakkimizdaPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <KomunLogo size={48} color="#d4c5a9" className="mx-auto mb-6 opacity-30" />
            <h1 className="text-4xl md:text-6xl font-light text-cream tracking-tight">
              hakkımızda
            </h1>
          </div>
        </section>

        {/* Story */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-3xl mx-auto px-5 md:px-8">
            <div className="space-y-6 text-sm md:text-base text-cream/60 font-light leading-relaxed">
              <p>
                boğaz&apos;ın iki kıtayı birleştirdiği yerde, biz de insanları
                birleştirmek istedik. komün, sadece bir mekan değil — bir buluşma
                noktası, bir kültür alanı, bir his.
              </p>
              <p>
                galataport&apos;un kalbinde, istanbul silüetine karşı kurulmuş
                rooftop&apos;umuzda her gece farklı bir hikaye yazılıyor. seçilmiş
                DJ&apos;ler, canlı performanslar ve özenle hazırlanmış kokteyllerle
                geceyi kutluyoruz.
              </p>
              <p>
                gündüz güneşin altında boğaz&apos;ı seyrederken, gece yıldızların
                altında dans ederken — komün her anı özel kılıyor.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 border-y border-border/30 bg-surface/20">
          <div className="max-w-5xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
              {[
                {
                  symbol: '✳',
                  title: 'müzik',
                  desc: 'her hafta sonu özenle seçilmiş DJ\'ler ve canlı setler. underground\'dan mainstream\'e uzanan bir ses paleti.',
                },
                {
                  symbol: '◐',
                  title: 'manzara',
                  desc: 'istanbul boğazı\'nın panoramik manzarası. gün batımından gün doğumuna eşlik eden silüet.',
                },
                {
                  symbol: '◈',
                  title: 'kültür',
                  desc: 'moda, sanat ve müziğin kesiştiği bir platform. her gece yeni bir hikaye, her an yeni bir keşif.',
                },
              ].map((item, i) => (
                <div key={i} className="text-center md:text-left">
                  <span className="text-2xl text-accent/40 block mb-3">{item.symbol}</span>
                  <h3 className="text-sm font-medium text-cream mb-2 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
