import { createApp } from './app.js';
import { readConfig } from './config.js';
import { createPool } from './db.js';
import { Msg91Client } from './msg91.js';

const config = readConfig();
const pool = createPool(config);
const otpProvider = new Msg91Client(config.msg91);
const app = createApp({ pool, otpProvider, config });
const server = app.listen(config.port, () => {
  console.log(`E-City authentication API listening on port ${config.port}.`);
});

async function shutdown(signal) {
  console.log(`Received ${signal}; shutting down.`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
