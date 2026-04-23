# KOMÜN — Web Sitesi

Next.js 15 + Sanity CMS ile yapılmış Komün Galataport rooftop web sitesi.

---

## Kurulum

### 1. Bağımlılıkları yükle

```bash
npm install
```

### 2. Sanity projesi oluştur

1. [sanity.io/manage](https://sanity.io/manage) adresine git
2. "New Project" → proje adı: `komun`
3. Dataset: `production`
4. **Project ID**'yi kopyala

### 3. .env.local dosyası oluştur

```bash
cp .env.local.example .env.local
```

`.env.local` dosyasını aç, `buraya_project_id_yaz` yerine kopyaladığın ID'yi yapıştır:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz
NEXT_PUBLIC_SANITY_DATASET=production
```

### 4. Geliştirme sunucusunu başlat

```bash
npm run dev
```

Tarayıcıda aç: [http://localhost:3000](http://localhost:3000)

---

## Sanity Studio (CMS)

Web sitesi build'inin hızlı kalması için Sanity Studio, Next.js `/studio` route'u olarak gömülü değildir. Arkadaşın etkinlik ve fotoğraf ekleyebilmesi için ayrı Studio sunucusunu başlat:

```
npm run sanity
```

Tarayıcıda aç:

```
http://localhost:3333
```

### Studio'da ne yapabilir?

**Etkinlik eklemek:**
1. Studio'ya gir → "Etkinlik" → "+"
2. Etkinlik adı, tarih, müzik türü, afiş, fiyat doldur
3. "Publish" — site otomatik güncellenir ✓

**Galeri fotoğrafı eklemek:**
1. Studio → "Galeri" → "+"
2. Fotoğrafı sürükle & bırak
3. Kategori seç → Publish ✓

---

## Video ekleme

`public/` klasörüne şu dosyaları koy:

| Dosya | Açıklama |
|-------|----------|
| `hero.mp4` | Ana hero videosu (tercihen 15-30sn, sesssiz, gece atmosferi) |
| `hero-poster.jpg` | Video yüklenene kadar görünen fotoğraf |

**Video boyutu önerisi:** 1920×1080, H.264, 5-10MB (web optimizasyonu için HandBrake kullan)

---

## Telefon numarasını güncelle

Şu dosyalarda `+90XXXXXXXXXX` yazan yerleri gerçek numarayla değiştir:

- `components/Navbar.js`
- `components/Hero.js`
- `components/Footer.js`
- `app/iletisim/page.js`

---

## Deploy (Vercel)

```bash
npm install -g vercel
vercel
```

Ya da [vercel.com](https://vercel.com) üzerinden GitHub repo'nu bağla, env variable'ları dashboard'dan ekle.

**Sanity CORS ayarı:** [sanity.io/manage](https://sanity.io/manage) → API → CORS Origins → `https://komunistanbul.com` ekle

---

## Proje yapısı

```
komun-web/
├── app/
│   ├── layout.js              # Font & metadata
│   ├── page.js                # Anasayfa
│   ├── etkinlikler/page.js    # Etkinlikler listesi
│   ├── galeri/page.js         # Fotoğraf galerisi
│   ├── iletisim/page.js       # İletişim & harita
├── components/
│   ├── Navbar.js              # Navigasyon
│   ├── Hero.js                # Video hero
│   ├── EtkinlikCard.js        # Etkinlik kartı
│   └── Footer.js              # Footer
├── lib/
│   └── sanity.js              # Sanity client & queries
├── sanity/schemas/
│   ├── etkinlik.js            # Etkinlik veri modeli
│   └── galeriItem.js          # Galeri fotoğraf modeli
├── styles/
│   └── globals.css            # Global stiller
└── public/
    ├── hero.mp4               # ← BURAYA VİDEONU KOY
    └── hero-poster.jpg        # ← BURAYA KAPAK FOTOĞRAFINI KOY
```

---

## Özelleştirmeler

### Renk / font değiştirmek
`tailwind.config.js` içinde `colors` ve `fontFamily` alanlarını düzenle.

### Instagram yayını
`components/` altına yeni bir `InstagramFeed.js` oluşturup Instagram Basic Display API ile son 9 postu çekebilirsin.

### Yeni sayfa eklemek
`app/yeni-sayfa/page.js` oluştur, Navbar'a linki ekle.
