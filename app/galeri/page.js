import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import Image from 'next/image'
import { getGaleri, urlFor } from '@/lib/sanity'

export const metadata = { title: 'galeri — komün' }

export default async function GaleriPage() {
  const items = await getGaleri()

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent/50 mb-3">atmosfer</p>
            <h1 className="text-4xl md:text-6xl font-light text-cream tracking-tight">
              galeri
            </h1>
          </div>
        </section>

        {/* Masonry grid */}
        <section className="pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-3 md:px-6">
            {items.length > 0 ? (
              <div className="columns-2 md:columns-3 lg:columns-4 gap-3">
                {items.map((item, i) => (
                  <div
                    key={item._id}
                    className="break-inside-avoid mb-3 group relative overflow-hidden rounded-lg cursor-pointer"
                  >
                    <Image
                      src={urlFor(item.foto).width(800).url()}
                      alt={item.baslik || 'komün'}
                      width={800}
                      height={600}
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      priority={i < 4}
                    />
                    <div className="absolute inset-0 bg-bg/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                      {item.kategori && (
                        <span className="font-mono text-[9px] tracking-wider text-cream/80 bg-bg/50 backdrop-blur-sm px-2.5 py-1 rounded-full border border-cream/10">
                          {item.kategori}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-28">
                <p className="text-xl font-light text-muted">fotoğraflar yükleniyor</p>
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
