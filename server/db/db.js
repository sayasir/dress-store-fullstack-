const { Pool } = require('pg');
require('dotenv').config();

// தனித்தனி வேரியபிள்களை வைத்து Pool உருவாக்குதல்
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  // Neon-க்கு மாறும்போது மட்டும் SSL தேவைப்படும்
  ssl: process.env.DB_HOST !== 'localhost' ? { rejectUnauthorized: false } : false
});

// Connection Success Test
pool.connect((err, client, release) => {
  if (err) {
    return console.error('❌ Database connection error:', err.stack);
  }
console.log('✅ Database Connected Successfully (Neon Cloud PostgreSQL)');
  release();
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};