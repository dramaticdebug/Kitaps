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

    const queries = [
      'GRANT ALL ON "Author" TO postgres, anon, authenticated, service_role;',
      'GRANT ALL ON "Book" TO postgres, anon, authenticated, service_role;',
      'ALTER TABLE "Author" FORCE ROW LEVEL SECURITY;',
      'ALTER TABLE "Book" FORCE ROW LEVEL SECURITY;',
      'DROP POLICY IF EXISTS "Enable read access for all users" ON "Author";',
      'CREATE POLICY "Enable read access for all users" ON "Author" FOR SELECT USING (true);',
      'DROP POLICY IF EXISTS "Enable read access for all users" ON "Book";',
      'CREATE POLICY "Enable read access for all users" ON "Book" FOR SELECT USING (true);',
      // Also allow inserts for authenticated/anon for now if they are using the admin panel without proper auth headers
      'DROP POLICY IF EXISTS "Enable insert for all" ON "Book";',
      'CREATE POLICY "Enable insert for all" ON "Book" FOR INSERT WITH CHECK (true);',
      'DROP POLICY IF EXISTS "Enable update for all" ON "Book";',
      'CREATE POLICY "Enable update for all" ON "Book" FOR UPDATE USING (true);'
    ];

    for (const q of queries) {
      await client.query(q);
      console.log(`Executed: ${q}`);
    }

    console.log('Permissions and policies updated!');
  } catch (err) {
    console.error('Error updating permissions:', err);
  } finally {
    await client.end();
  }
}

main();
