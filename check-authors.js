const { Client } = require('pg');
const dotenv = require('dotenv');
dotenv.config();
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
client.connect().then(async () => {
    const res = await client.query('SELECT * FROM "Author"');
    console.log(JSON.stringify(res.rows, null, 2));
    await client.end();
});
