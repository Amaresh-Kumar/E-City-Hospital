import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { createPool } from './db.js';
import { readConfig } from './config.js';

const migrationPath = fileURLToPath(
  new URL('../migrations/001_auth.sql', import.meta.url),
);

const config = readConfig(process.env, { requireOtpProvider: false });
const pool = createPool(config);

try {
  const migration = await readFile(migrationPath, 'utf8');
  await pool.query(migration);
  console.log('Database migration applied.');
} finally {
  await pool.end();
}
