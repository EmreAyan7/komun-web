'use client'
import { useEffect, useState } from 'react'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20 text-cream/60 text-xs flex items-center justify-center hover:bg-cream/20 hover:text-cream transition-all duration-300"
      aria-label="Başa dön"
    >
      ↑
    </button>
  )
}
