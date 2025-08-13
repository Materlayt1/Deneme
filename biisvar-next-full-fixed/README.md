# Bi İş Var — Next.js 14 + TypeScript + Prisma + PostgreSQL

Profesyonel, SEO/KVKK uyumlu iş ilanı platformu iskeleti.

## Hızlı Başlangıç

```bash
cp .env.example .env
docker-compose up -d
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed # opsiyonel demo veriler
pnpm dev
```

- Uygulama: http://localhost:3000
- DB: postgresql://biisvar:biisvar@localhost:5432/biisvar

## Dizin Yapısı

```
/ (repo)
  README.md
  .env.example
  docker-compose.yml
  /prisma
    schema.prisma
    seed.ts
  /src
    /app
      layout.tsx
      page.tsx
      robots.ts
      sitemap.ts
      /ilanlar/page.tsx
      /ilan/[slug]/page.tsx
      /hesap/page.tsx
      /admin/page.tsx
      /api/health/route.ts
    /components
      Button.tsx
      Container.tsx
      Header.tsx
      Footer.tsx
      EmptyState.tsx
    /lib
      db.ts
      mailer.ts
      sms.ts
      rateLimit.ts
      csp.ts
    /styles
      globals.css
  public/
    logo.svg
    og-image.png
```

## Güvenlik & KVKK

- KVKK sayfaları (gizlilik, çerez, aydınlatma) içerik olarak eklenecek (statik sayfalar).
- Güvenlik başlıkları Next.js `headers()` ile ekli.
- Form doğrulama ve API doğrulamaları Zod ile yapılacak (modüller eklenince).

## Kabul Kriterleri (kısmi)

- Docker ile DB ayağa kalkar
- Prisma migrate/seed çalışır
- Sayfalar SSR ile açılır (App Router)
- robots.txt & sitemap dinamik üretilir

> Not: Bu iskelet; kimlik doğrulama, başvuru akışı, admin panel fonksiyonlarını eklemek için hazırdır.
