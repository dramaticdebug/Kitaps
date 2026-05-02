import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Authors
  const korkakSair = await prisma.author.upsert({
    where: { name: 'Korkak Şair' },
    update: {},
    create: {
      name: 'Korkak Şair',
    },
  });

  const muzeyyen = await prisma.author.upsert({
    where: { name: 'Müzeyyen' },
    update: {},
    create: {
      name: 'Müzeyyen',
    },
  });

  // Create Books
  const books = [
    {
      title: 'Sessizliğin Dili',
      description: 'İçimizdeki fırtınaların sessiz tanığı olmak... Her satır bir nefes, her sayfa bir itiraf.',
      coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
      authorId: korkakSair.id,
    },
    {
      title: 'Yıldızların Altında',
      description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi. Kaybolmuş anıların peşinde bir yolculuk.',
      coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
      authorId: muzeyyen.id,
    },
    {
      title: 'Gölgeler ve Işık',
      description: 'Karanlığın içinde parlamayı öğrenmek. Acının güzelliğe dönüştüğü an hakkında bir kitap.',
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
      authorId: korkakSair.id,
    },
  ];

  for (const book of books) {
    await prisma.book.create({
      data: book,
    });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
