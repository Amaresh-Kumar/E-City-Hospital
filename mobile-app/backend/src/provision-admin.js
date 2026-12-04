import { createPool } from './db.js';
import { readConfig } from './config.js';
import { normalizeIndianPhone } from './phone.js';

const args = process.argv.slice(2);
const promoteExisting = args.includes('--promote-existing');
const [rawPhone, ...nameParts] = args.filter(
  (argument) => argument !== '--promote-existing',
);
const fullName = nameParts.join(' ').trim();

if (!rawPhone || !fullName) {
  console.error(
    'Usage: npm run admin:provision -- <Indian mobile number> <staff full name> [--promote-existing]',
  );
  process.exitCode = 2;
} else {
  const phone = normalizeIndianPhone(rawPhone);
  const pool = createPool(
    readConfig(process.env, { requireOtpProvider: false }),
  );

  try {
    const result = await pool.query(
      `INSERT INTO users (phone_e164, full_name, role)
       VALUES ($1, $2, 'staff')
       ON CONFLICT (phone_e164) DO NOTHING
       RETURNING id, phone_e164, full_name, role`,
      [phone, fullName],
    );

    let staff = result.rows[0];
    if (!staff) {
      const existing = await pool.query(
        'SELECT id, phone_e164, full_name, role FROM users WHERE phone_e164 = $1',
        [phone],
      );
      const user = existing.rows[0];

      if (user.role === 'staff') {
        staff = user;
      } else if (promoteExisting) {
        const promoted = await pool.query(
          `UPDATE users
           SET role = 'staff', full_name = $2, updated_at = NOW()
           WHERE id = $1
           RETURNING id, phone_e164, full_name, role`,
          [user.id, fullName],
        );
        staff = promoted.rows[0];
      } else {
        throw new Error(
          'This phone is already a patient account. Re-run with --promote-existing only if E-City has explicitly authorized this staff role.',
        );
      }
    }

    console.log(`Provisioned staff account: ${staff.phone_e164} (${staff.full_name}).`);
    console.log('The staff member signs in using the same OTP flow as patients.');
  } finally {
    await pool.end();
  }
}
