const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Required for Neon
  }
});

pool.on('connect', () => {
  console.log('Connected to the Neon PostgreSQL database.');
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};