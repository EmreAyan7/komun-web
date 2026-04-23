'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'

const slides = [
  {
    src: '/images/foto1.png',
    alt: 'komün gece — DJ seti',
    tag: 'gece',
    heading: 'komün',
    sub: 'galataport · karaköy · istanbul',
  },
  {
    src: '/images/foto2.png',
    alt: 'komün gece — atmosfer',
    tag: 'atmosfer',
    heading: 'boğazda\ngece',
    sub: 'müziğin ve kültürün buluştuğu nokta',
  },
  {
    src: '/images/foto3.png',
    alt: 'komün — eğlence',
    tag: 'eğlence',
    heading: 'her an\nbir hikaye',
    sub: 'rooftop · istanbul',
  },
]

const DURATION = 5000

export default function AtmosferSlider() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)
  const [fading, setFading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const goTo = useCallback((idx) => {
    if (fading || idx === current) return
    setPrev(current)
    setFading(true)
    setCurrent(idx)
    setTimeout(() => { setPrev(null); setFading(false) }, 1000)
  }, [fading, current])

  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % slides.length), DURATION)
    return () => clearInterval(t)
  }, [current, goTo])

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a]" style={{ height: '100svh', minHeight: 600 }}>

      {/* ── Slides ── */}
      {slides.map((slide, i) => {
        const isActive = i === current
        const isPrev = i === prev
        return (
          <div
            key={slide.src}
            className="absolute inset-0"
            style={{
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
              opacity: isActive ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              style={{
                transform: isActive ? 'scale(1.06)' : 'scale(1)',
                transition: `transform ${DURATION}ms ease-out`,
              }}
              priority={i === 0}
              sizes="100vw"
              quality={90}
            />
            {/* Gradient — alttan kuvvetli, üstten hafif */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]/50" />
            <div className="absolute inset-0 bg-[#0a0a0a]/20" />
          </div>
        )
      })}

      {/* ── İçerik ── */}
      <div
        className="absolute inset-0 z-10 flex flex-col justify-end"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12 pb-28 md:pb-32">

          {/* Tag */}
          <p
            key={`tag-${current}`}
            className="font-mono text-[10px] tracking-[0.25em] text-accent mb-5 uppercase slide-in"
          >
            {slides[current].tag}
          </p>

          {/* Başlık */}
          <h1
            key={`h-${current}`}
            className="text-[clamp(3.5rem,11vw,8rem)] font-light text-cream leading-[0.88] tracking-tight mb-6 whitespace-pre-line slide-in"
            style={{ animationDelay: '60ms' }}
          >
            {slides[current].heading}
          </h1>

          {/* Alt yazı */}
          <p
            key={`sub-${current}`}
            className="text-sm md:text-base text-cream/50 font-light mb-10 slide-in"
            style={{ animationDelay: '120ms' }}
          >
            {slides[current].sub}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <a
              href="/etkinlikler"
              className="text-[11px] tracking-[0.08em] text-[#0a0a0a] bg-[#d4c5a9] px-7 py-3 rounded-full font-medium hover:bg-white transition-colors duration-300"
            >
              bu hafta sonu
            </a>
            <a
              href="/galeri"
              className="text-[11px] tracking-[0.08em] text-cream/70 border border-cream/25 px-7 py-3 rounded-full hover:border-cream/60 hover:text-cream transition-all duration-300"
            >
              keşfet
            </a>
          </div>
        </div>
      </div>

      {/* ── Sağ üst: slide sayacı ── */}
      <div className="absolute top-8 right-8 z-10 font-mono text-[10px] tracking-[0.15em] text-cream/30">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      {/* ── Sol / Sağ oklar ── */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-cream/25 hover:text-cream/80 transition-colors duration-300"
        aria-label="Önceki"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M14 5L8 11L14 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-cream/25 hover:text-cream/80 transition-colors duration-300"
        aria-label="Sonraki"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M8 5L14 11L8 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* ── Alt: dots + progress ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className="h-px transition-all duration-500 rounded-full"
            style={{
              width: i === current ? 40 : 16,
              background: '#d4c5a9',
              opacity: i === current ? 1 : 0.25,
            }}
          />
        ))}
      </div>

      {/* ── Progress bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-[2px] bg-cream/5">
        <div
          key={current}
          className="h-full bg-cream/40 rounded-full"
          style={{ animation: `pgbar ${DURATION}ms linear forwards` }}
        />
      </div>

      {/* ── Scroll hint ── */}
      <div className="absolute bottom-10 right-8 z-10 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-10 bg-gradient-to-b from-cream to-transparent" />
      </div>

      <style jsx>{`
        @keyframes pgbar {
          from { width: 0% }
          to   { width: 100% }
        }
        @keyframes slidein {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .slide-in {
          animation: slidein 0.65s cubic-bezier(0.22,1,0.36,1) both;
        }
      `}</style>
    </section>
  )
}
