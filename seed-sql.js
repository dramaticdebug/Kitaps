const { Client } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const connectionString = process.env.DATABASE_URL;

async function main() {
  const client = new Client({
    connectionString: connectionString,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    await client.connect();
    console.log('Connected to database');

    // Create Authors
    const authors = [
      { name: 'Korkak Şair' },
      { name: 'Müzeyyen' }
    ];

    const authorIds = {};

    for (const author of authors) {
      // Check if author exists
      const checkRes = await client.query('SELECT id FROM "Author" WHERE name = $1', [author.name]);
      
      if (checkRes.rows.length > 0) {
        authorIds[author.name] = checkRes.rows[0].id;
        console.log(`Author ${author.name} already exists (ID: ${authorIds[author.name]})`);
      } else {
        const res = await client.query(
          'INSERT INTO "Author" (id, name) VALUES (gen_random_uuid(), $1) RETURNING id',
          [author.name]
        );
        authorIds[author.name] = res.rows[0].id;
        console.log(`Author ${author.name} created (ID: ${authorIds[author.name]})`);
      }
    }

    // Create Books
    const books = [
      {
        title: 'Sessizliğin Dili',
        description: 'İçimizdeki fırtınaların sessiz tanığı olmak... Her satır bir nefes, her sayfa bir itiraf.',
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
        authorName: 'Korkak Şair'
      },
      {
        title: 'Yıldızların Altında',
        description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi. Kaybolmuş anıların peşinde bir yolculuk.',
        coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
        authorName: 'Müzeyyen'
      },
      {
        title: 'Gölgeler ve Işık',
        description: 'Karanlığın içinde parlamayı öğrenmek. Acının güzelliğe dönüştüğü an hakkında bir kitap.',
        coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
        authorName: 'Korkak Şair'
      }
    ];

    for (const book of books) {
      // Check if book exists
      const checkRes = await client.query('SELECT id FROM "Book" WHERE title = $1', [book.title]);
      
      if (checkRes.rows.length > 0) {
        console.log(`Book ${book.title} already exists.`);
      } else {
        await client.query(
          'INSERT INTO "Book" (id, title, description, "coverImage", "authorId", "createdAt", "purchaseUrl") VALUES (gen_random_uuid(), $1, $2, $3, $4, NOW(), \'\')',
          [book.title, book.description, book.coverImage, authorIds[book.authorName]]
        );
        console.log(`Added book: ${book.title}`);
      }
    }

    console.log('Seed completed successfully!');
  } catch (err) {
    console.error('Error during seeding:', err);
  } finally {
    await client.end();
  }
}

main();
