import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">Bi İş Var</Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/ilanlar">İlanlar</Link>
          <Link href="/hesap">Hesap</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
