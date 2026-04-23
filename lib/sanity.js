import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)
export const urlFor = (source) => builder.image(source)

// ── Queries ──────────────────────────────────────────────────────────────────

export async function getYaklasanEtkinlikler() {
  return client.fetch(`
    *[_type == "etkinlik" && tarih >= now()] | order(tarih asc) {
      _id, baslik, tarih, tur, afis, aciklama, ucretsiz, fiyat
    }
  `)
}

export async function getTumEtkinlikler() {
  return client.fetch(`
    *[_type == "etkinlik"] | order(tarih desc) {
      _id, baslik, tarih, tur, afis, aciklama, ucretsiz, fiyat
    }
  `)
}

export async function getGaleri() {
  return client.fetch(`
    *[_type == "galeriItem"] | order(_createdAt desc) {
      _id, baslik, foto, kategori, tarih
    }
  `)
}
