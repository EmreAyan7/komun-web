import { Inter, Space_Mono } from 'next/font/google'
import '../styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
})

const space = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space',
})

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'komün — on the bosphorus',
  description: 'İstanbul Boğazı kenarında rooftop kulüp. Galataport, Karaköy.',
  openGraph: {
    title: 'komün',
    description: 'on the bosphorus · Galataport, İstanbul',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${inter.variable} ${space.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
