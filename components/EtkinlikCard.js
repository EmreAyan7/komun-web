import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export default function EtkinlikCard({ etkinlik }) {
  const { baslik, tarih, tur, afis, aciklama, ucretsiz, fiyat } = etkinlik

  const d = new Date(tarih)
  const gun = d.toLocaleDateString('tr-TR', { weekday: 'long' })
  const gunNo = d.getDate()
  const ay = d.toLocaleDateString('tr-TR', { month: 'short' })

  return (
    <article className="group relative bg-surface border border-border/50 hover:border-accent/30 transition-all duration-500 rounded-xl overflow-hidden">

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {afis ? (
          <Image
            src={urlFor(afis).width(600).url()}
            alt={baslik}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-surface flex items-center justify-center">
            <span className="text-5xl text-border">✳</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="font-mono text-[9px] tracking-wider text-cream/90 bg-bg/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-border/50">
            {tur}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`font-mono text-[9px] tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm border ${
            ucretsiz
              ? 'text-green-400/90 bg-bg/60 border-green-400/20'
              : 'text-cream/70 bg-bg/60 border-border/50'
          }`}>
            {ucretsiz ? 'free' : fiyat ? `₺${fiyat}` : '—'}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex items-start gap-4">
        <div className="flex-shrink-0 text-center pr-4 border-r border-border/30">
          <div className="text-2xl font-light text-accent leading-none">{gunNo}</div>
          <div className="font-mono text-[9px] tracking-wider text-muted mt-1 uppercase">{ay}</div>
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[9px] tracking-wider text-muted/60 mb-1">{gun}</p>
          <h3 className="text-sm font-medium text-cream leading-snug truncate group-hover:text-accent transition-colors duration-300">
            {baslik}
          </h3>
          {aciklama && (
            <p className="text-[11px] text-muted/50 line-clamp-2 leading-relaxed mt-1">{aciklama}</p>
          )}
        </div>
      </div>
    </article>
  )
}
