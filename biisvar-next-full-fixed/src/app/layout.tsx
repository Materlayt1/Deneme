import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Bi İş Var — Günlük ve Kısa Süreli İşler',
    template: '%s | Bi İş Var'
  },
  description: 'Günlük ve kısa süreli iş ilanlarını keşfet. Hızlı başvur, hızlı çalış.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Bi İş Var',
    description: 'Günlük ve kısa süreli iş ilanlarını keşfet.',
    url: '/',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bi İş Var',
    description: 'Günlük ve kısa süreli iş ilanlarını keşfet.'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={require('@/lib/csp').csp} />
      </head>
      <body>
        <Header />
        <main className="mx-auto max-w-6xl px-4">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
