'use client'
import { useEffect, useRef, useState } from 'react'
import KomunLogo from './KomunLogo'

export default function Hero() {
  const videoRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    if (videoRef.current) videoRef.current.play().catch(() => {})
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">

      {/* Video bg */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero.mp4"
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/20" />
      <div className="absolute inset-0 bg-bg/30" />

      {/* Floating smiley — top right */}
      <div className="absolute top-32 right-6 md:right-12 z-10 animate-float">
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border border-cream/20 bg-bg/30 backdrop-blur-sm flex items-center justify-center">
          <KomunLogo size={48} color="#e8dfd0" className="md:w-16 md:h-16" />
        </div>
      </div>

      {/* Content */}
      <div className={`relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-12 md:pb-20 transition-all duration-1000 delay-200 ${
        loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}>

        {/* Tagline */}
        <p className="font-mono text-[10px] md:text-xs tracking-[0.15em] text-accent/70 mb-4">
          galataport · karaköy · istanbul
        </p>

        {/* Main title */}
        <h1 className="text-[clamp(3rem,12vw,8rem)] font-light tracking-tight text-cream leading-[0.9] mb-5">
          komün
        </h1>

        {/* Subtitle */}
        <p className="text-sm md:text-base text-cream/50 font-light max-w-md leading-relaxed mb-8">
          boğaz kenarında, gecenin ve gündüzün buluştuğu yer.
          her anı hikayeye dönüştüren rooftop.
        </p>

        {/* CTAs */}
        <div className="flex items-center gap-4">
          <a
            href="/etkinlikler"
            className="text-[11px] tracking-[0.08em] text-bg bg-cream px-6 py-2.5 rounded-full font-medium hover:bg-accent transition-colors duration-300"
          >
            bu hafta sonu
          </a>
          <a
            href="/galeri"
            className="text-[11px] tracking-[0.08em] text-cream/70 border border-cream/20 px-6 py-2.5 rounded-full hover:border-cream/50 hover:text-cream transition-all duration-300"
          >
            keşfet
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="w-[1px] h-8 bg-gradient-to-b from-cream/30 to-transparent" />
      </div>
    </section>
  )
}
