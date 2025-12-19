import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');
  
  // Clear existing events
  await prisma.event.deleteMany();
  console.log('🗑️  Cleared existing events');

  // Create 1000 fake events using batch insert
  const batchSize = 100;
  const totalEvents = 1000;
  const today = new Date();
  
  for (let batch = 0; batch < totalEvents / batchSize; batch++) {
    const eventsData = Array(batchSize).fill(null).map(() => ({
      name: `${faker.company.name()} Event`,
      description: faker.lorem.paragraphs(2),
      date: faker.date.future({ years: 1, refDate: today }),
    }));
    
    await prisma.event.createMany({
      data: eventsData,
    });
    
    console.log(`✅ Seeded batch ${batch + 1} of ${totalEvents / batchSize}`);
  }

  console.log('🎉 Successfully seeded 1000 events!');
  
  // Verify the count
  const count = await prisma.event.count();
  console.log(`📊 Total events in database: ${count}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });