import Container from '@/components/Container'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import EmptyState from '@/components/EmptyState'

export const dynamic = 'force-dynamic'

export default async function ListingsPage() {
  const listings = await prisma.listing.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { createdAt: 'desc' },
    take: 20
  })

  return (
    <Container>
      <h1 className="text-xl font-semibold my-6">Yayınlanan İlanlar</h1>
      {listings.length === 0 ? <EmptyState /> : (
        <ul className="grid gap-4 md:grid-cols-2">
          {listings.map(l => (
            <li key={l.id} className="border rounded-lg p-4">
              <h3 className="font-medium">{l.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2 mt-1">{l.description}</p>
              <div className="mt-2 text-xs text-gray-500">{l.city} • {l.category}</div>
              <div className="mt-3">
                <Link href={`/ilan/${l.slug}`} className="text-sm underline">İlan Detayı</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Container>
  )
}
