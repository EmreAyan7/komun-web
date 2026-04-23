export default {
  name: 'galeriItem',
  title: 'Galeri',
  type: 'document',
  fields: [
    {
      name: 'baslik',
      title: 'Başlık (opsiyonel)',
      type: 'string',
    },
    {
      name: 'foto',
      title: 'Fotoğraf',
      type: 'image',
      options: { hotspot: true },
      validation: R => R.required(),
    },
    {
      name: 'kategori',
      title: 'Kategori',
      type: 'string',
      options: {
        list: ['Atmosfer', 'Etkinlik', 'Boğaz Manzarası', 'Bar', 'Detay'],
      },
    },
    {
      name: 'tarih',
      title: 'Çekim Tarihi',
      type: 'date',
    },
  ],
  preview: {
    select: { title: 'baslik', subtitle: 'kategori', media: 'foto' },
    prepare({ title, subtitle, media }) {
      return { title: title || 'Fotoğraf', subtitle, media }
    },
  },
}
