export default {
  name: 'etkinlik',
  title: 'Etkinlik',
  type: 'document',
  fields: [
    {
      name: 'baslik',
      title: 'Etkinlik Adı',
      type: 'string',
      validation: R => R.required(),
    },
    {
      name: 'tarih',
      title: 'Tarih & Saat',
      type: 'datetime',
      options: { dateFormat: 'DD.MM.YYYY', timeFormat: 'HH:mm', timeStep: 30 },
      validation: R => R.required(),
    },
    {
      name: 'tur',
      title: 'Müzik Türü',
      type: 'string',
      options: {
        list: [
          'Deep House', 'Techno', 'Melodic Techno', 'Afro House',
          'Nu Disco', 'Live Jazz', 'Live Performance', 'Özel Etkinlik',
        ],
      },
    },
    {
      name: 'afis',
      title: 'Afiş',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'aciklama',
      title: 'Açıklama',
      type: 'text',
      rows: 3,
    },
    {
      name: 'ucretsiz',
      title: 'Ücretsiz Giriş?',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'fiyat',
      title: 'Fiyat (₺)',
      type: 'number',
      hidden: ({ document }) => document?.ucretsiz === true,
    },
  ],
  preview: {
    select: { title: 'baslik', subtitle: 'tarih', media: 'afis' },
    prepare({ title, subtitle, media }) {
      const d = subtitle ? new Date(subtitle).toLocaleDateString('tr-TR') : ''
      return { title, subtitle: d, media }
    },
  },
}
