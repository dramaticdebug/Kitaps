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

    console.log('Enabling RLS and adding policies...');

    const queries = [
      'ALTER TABLE "Author" ENABLE ROW LEVEL SECURITY;',
      'DROP POLICY IF EXISTS "Enable read access for all users" ON "Author";',
      'CREATE POLICY "Enable read access for all users" ON "Author" FOR SELECT USING (true);',
      
      'ALTER TABLE "Book" ENABLE ROW LEVEL SECURITY;',
      'DROP POLICY IF EXISTS "Enable read access for all users" ON "Book";',
      'CREATE POLICY "Enable read access for all users" ON "Book" FOR SELECT USING (true);'
    ];

    for (const q of queries) {
      await client.query(q);
      console.log(`Executed: ${q}`);
    }

    console.log('RLS policies updated successfully!');
  } catch (err) {
    console.error('Error updating RLS:', err);
  } finally {
    await client.end();
  }
}

main();
