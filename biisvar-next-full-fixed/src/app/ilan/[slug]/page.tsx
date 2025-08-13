import { prisma } from '@/lib/db'
import Container from '@/components/Container'
import Link from 'next/link'

interface Props { params: { slug: string } }

export default async function ListingDetail({ params }: Props) {
  const listing = await prisma.listing.findUnique({ where: { slug: params.slug } })
  if (!listing) return <Container><p>İlan bulunamadı.</p></Container>

  return (
    <Container>
      <div className="py-8">
        <Link href="/ilanlar" className="text-sm underline">← Geri</Link>
        <h1 className="text-2xl font-bold mt-2">{listing.title}</h1>
        <div className="mt-2 text-sm text-gray-600">{listing.city} • {listing.category}</div>
        <p className="mt-4 whitespace-pre-wrap">{listing.description}</p>
        <div className="mt-6 border-t pt-4 text-sm">
          <div>İlan Sahibi E-posta: <span className="font-medium">{listing.owner_contact_email}</span></div>
          <div>İlan Sahibi Telefon: <span className="font-medium">{listing.owner_contact_phone}</span></div>
        </div>
      </div>
    </Container>
  )
}
