import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

import { createApp } from '../src/app.js';

const config = { allowedOrigins: [] };
const bearer = Buffer.alloc(32, 7).toString('base64url');

async function startServer(t, pool, otpProvider = {}) {
  const app = createApp({ pool, otpProvider, config });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}

function basePool({ role = 'patient', challenge } = {}) {
  return {
    async query(sql) {
      if (sql.includes('FROM sessions s')) {
        return {
          rows: [{
            session_id: 'session-id',
            id: 'user-id',
            phone_e164: '+919876543210',
            full_name: 'Sample User',
            role,
          }],
        };
      }
      if (sql.includes('UPDATE otp_challenges')) {
        return { rows: challenge ? [challenge] : [], rowCount: challenge ? 1 : 0 };
      }
      return { rows: [], rowCount: 0 };
    },
    async connect() {
      throw new Error('Unexpected database transaction in this test.');
    },
  };
}

test('health endpoint reports liveness without disclosing configuration', async (t) => {
  const url = await startServer(t, basePool());
  const response = await fetch(`${url}/health/live`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('patient sign-up starts an OTP challenge without granting a role from the client', async (t) => {
  const statements = [];
  const pool = {
    async query(sql) {
      statements.push(sql);
      if (sql.includes('SELECT 1 FROM users')) {
        return { rows: [], rowCount: 0 };
      }
      return { rows: [], rowCount: 1 };
    },
  };
  let otpSent = false;
  const url = await startServer(t, pool, {
    expiryMinutes: 5,
    async requestOtp(phone) {
      otpSent = phone === '+919876543210';
      return 'provider-request-id';
    },
  });
  const response = await fetch(`${url}/api/auth/patient/signup/request-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone: '9876543210',
      fullName: 'Sample Patient',
      role: 'staff',
    }),
  });
  const payload = await response.json();

  assert.equal(response.status, 202);
  assert.match(payload.challengeId, /^[0-9a-f-]{36}$/);
  assert.equal(otpSent, true);
  assert.ok(statements.some((sql) => sql.includes('INSERT INTO otp_challenges')));
  assert.ok(!statements.some((sql) => sql.includes('INSERT INTO users')));
});

test('invalid mobile numbers are rejected before reaching the OTP provider', async (t) => {
  const url = await startServer(t, basePool(), {
    async requestOtp() {
      throw new Error('Invalid phones must not reach the provider.');
    },
  });
  const response = await fetch(`${url}/api/auth/patient/login/request-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone: '1234567890' }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, 'invalid_phone');
});

test('patient accounts cannot access staff-only routes', async (t) => {
  const url = await startServer(t, basePool({ role: 'patient' }));
  const response = await fetch(`${url}/api/admin/me`, {
    headers: { Authorization: `Bearer ${bearer}` },
  });

  assert.equal(response.status, 403);
  assert.equal((await response.json()).error.code, 'forbidden');
});

test('staff role must come from the server before staff routes are available', async (t) => {
  const url = await startServer(t, basePool({ role: 'staff' }));
  const response = await fetch(`${url}/api/admin/me`, {
    headers: { Authorization: `Bearer ${bearer}` },
  });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).user.role, 'staff');
});

test('OTP verification rejects invalid codes before creating a session', async (t) => {
  const challenge = {
    id: '7cdb5eb8-bb08-4f34-8898-9d6dd8ab281f',
    phone_e164: '+919876543210',
    purpose: 'login',
    full_name: null,
    eligible: true,
  };
  const pool = basePool({ challenge });
  let sessionCreated = false;
  pool.connect = async () => {
    sessionCreated = true;
    throw new Error('Invalid OTP must not create a session.');
  };
  const url = await startServer(t, pool, {
    async verifyOtp() {
      return false;
    },
  });
  const response = await fetch(`${url}/api/auth/otp/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ challengeId: challenge.id, otp: '123456' }),
  });

  assert.equal(response.status, 401);
  assert.equal(sessionCreated, false);
});
