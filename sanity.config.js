import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import etkinlik   from './sanity/schemas/etkinlik'
import galeriItem from './sanity/schemas/galeriItem'

export default defineConfig({
  name: 'komun',
  title: 'Komün Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: [etkinlik, galeriItem] },
})