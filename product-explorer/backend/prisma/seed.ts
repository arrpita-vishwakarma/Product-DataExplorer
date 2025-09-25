import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  await prisma.product.createMany({
    data: [
      { sourceId: 'wob-1', title: 'Sample Book 1', price: 9.99, currency: 'USD', imageUrl: 'https://...', sourceUrl: 'https://...' },
      { sourceId: 'wob-2', title: 'Sample Book 2', price: 12.5, currency: 'USD', imageUrl: 'https://...', sourceUrl: 'https://...' },
    ],
    skipDuplicates: true,
  });
}
main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
