import { PrismaClient, Role, ListingStatus } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.test' },
    update: {},
    create: {
      email: 'admin@demo.test',
      name: 'Admin',
      role: Role.ADMIN
    }
  })

  const user = await prisma.user.upsert({
    where: { email: 'user@demo.test' },
    update: {},
    create: {
      email: 'user@demo.test',
      name: 'Demo User',
      role: Role.USER
    }
  })

  const listing1 = await prisma.listing.create({
    data: {
      title: 'Günlük Garson',
      slug: 'gunluk-garson',
      description: 'Yoğun cafemize günlük garson arıyoruz. Saatlik ödeme.',
      category: 'Hizmet',
      city: 'İstanbul',
      salaryMin: 800,
      salaryMax: 1200,
      ownerId: admin.id,
      owner_contact_email: 'sahip@ornek.com',
      owner_contact_phone: '+905551112233',
      status: ListingStatus.PUBLISHED
    }
  })

  await prisma.application.create({
    data: {
      listingId: listing1.id,
      applicantId: user.id,
      message: 'Merhaba, deneyimliyim. Uygunum.',
      cvUrl: null
    }
  })
}

main()
  .then(async () => {
    await prisma.$disconnect()
    console.log('Seed completed')
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
