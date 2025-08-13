import Link from 'next/link'
import Container from '@/components/Container'

export default function HomePage() {
  return (
    <Container>
      <section className="py-12">
        <h1 className="text-2xl md:text-3xl font-bold">Bi İş Var</h1>
        <p className="mt-2 text-gray-700 max-w-2xl">
          Günlük ve kısa süreli iş ilanlarını keşfet. Şehir, kategori ve ücret aralığına göre filtrele.
        </p>
        <div className="mt-6">
          <Link href="/ilanlar" className="inline-block rounded-md px-4 py-2 bg-black text-white text-sm">İlanları Gör</Link>
        </div>
      </section>
    </Container>
  )
}
