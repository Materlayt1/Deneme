import { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const listings = await prisma.listing.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } })

  const pages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/ilanlar`, lastModified: new Date() }
  ]

  const listingPages: MetadataRoute.Sitemap = listings.map(l => ({
    url: `${baseUrl}/ilan/${l.slug}`,
    lastModified: l.updatedAt
  }))

  return [...pages, ...listingPages]
}
