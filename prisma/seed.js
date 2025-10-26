const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Seed movies
  await prisma.entry.create({
    data: {
      title: 'The Shawshank Redemption',
      type: 'Movie',
      director: 'Frank Darabont',
      budget: 25000000,
      location: 'USA',
      duration: '142 minutes',
      year: 1994,
    },
  });

  await prisma.entry.create({
    data: {
      title: 'Inception',
      type: 'Movie',
      director: 'Christopher Nolan',
      budget: 160000000,
      location: 'USA',
      duration: '148 minutes',
      year: 2010,
    },
  });

  // Seed TV shows
  await prisma.entry.create({
    data: {
      title: 'Breaking Bad',
      type: 'TVShow',
      director: 'Vince Gilligan',
      budget: 3000000, // per episode
      location: 'USA',
      duration: '47-53 minutes per episode',
      year: 2008,
    },
  });

  await prisma.entry.create({
    data: {
      title: 'The Office',
      type: 'TVShow',
      director: 'Greg Daniels',
      budget: 4500000, // per episode
      location: 'USA',
      duration: '22 minutes per episode',
      year: 2005,
    },
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
