import { createHash, randomBytes, randomUUID } from 'node:crypto';

import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { z } from 'zod';

import { InvalidPhoneError, normalizeIndianPhone } from './phone.js';

const signupSchema = z.object({
  phone: z.string().min(10).max(16),
  fullName: z.string().trim().min(2).max(100),
});
const loginSchema = z.object({ phone: z.string().min(10).max(16) });
const verifySchema = z.object({
  challengeId: z.string().uuid(),
  otp: z.string().regex(/^\d{4,8}$/),
});

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function createApp({ pool, otpProvider, config }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new HttpError(403, 'origin_not_allowed', 'Origin not allowed.'));
      },
      methods: ['GET', 'POST'],
      allowedHeaders: ['Authorization', 'Content-Type'],
    }),
  );
  app.use(express.json({ limit: '16kb' }));

  const requestOtpLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: { code: 'rate_limited', message: 'Please wait before requesting another OTP.' },
    },
  });
  const verifyOtpLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: { code: 'rate_limited', message: 'Too many verification attempts. Try again later.' },
    },
  });

  app.get('/health/live', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.get('/health/ready', async (_request, response, next) => {
    try {
      await pool.query('SELECT 1');
      response.json({ status: 'ready' });
    } catch (error) {
      next(error);
    }
  });

  app.post(
    '/api/auth/patient/signup/request-otp',
    requestOtpLimiter,
    async (request, response, next) => {
      try {
        const input = signupSchema.parse(request.body);
        const phone = normalizeIndianPhone(input.phone);
        const existing = await pool.query(
          'SELECT 1 FROM users WHERE phone_e164 = $1',
          [phone],
        );
        const eligible = existing.rowCount === 0;
        const challengeId = await createChallenge({
          pool,
          otpProvider,
          phone,
          purpose: 'patient_signup',
          fullName: input.fullName,
          eligible,
          expiryMinutes: otpProvider.expiryMinutes,
        });

        response.status(202).json({
          challengeId,
          message: 'If this number can be registered, an OTP has been sent.',
        });
      } catch (error) {
        next(error);
      }
    },
  );

  app.post(
    '/api/auth/patient/login/request-otp',
    requestOtpLimiter,
    async (request, response, next) => {
      try {
        const input = loginSchema.parse(request.body);
        const phone = normalizeIndianPhone(input.phone);
        const existing = await pool.query(
          `SELECT 1 FROM users
           WHERE phone_e164 = $1 AND status = 'active'`,
          [phone],
        );
        const challengeId = await createChallenge({
          pool,
          otpProvider,
          phone,
          purpose: 'login',
          fullName: null,
          eligible: existing.rowCount > 0,
          expiryMinutes: otpProvider.expiryMinutes,
        });

        response.status(202).json({
          challengeId,
          message: 'If this number has an active account, an OTP has been sent.',
        });
      } catch (error) {
        next(error);
      }
    },
  );

  app.post(
    '/api/auth/otp/verify',
    verifyOtpLimiter,
    async (request, response, next) => {
      try {
        const input = verifySchema.parse(request.body);
        const challengeResult = await pool.query(
          `UPDATE otp_challenges
           SET attempts = attempts + 1
           WHERE id = $1
             AND consumed_at IS NULL
             AND expires_at > NOW()
             AND attempts < 5
           RETURNING id, phone_e164, purpose, full_name, eligible`,
          [input.challengeId],
        );
        const challenge = challengeResult.rows[0];
        if (!challenge || !challenge.eligible) {
          throw invalidOtp();
        }

        if (!(await otpProvider.verifyOtp(challenge.phone_e164, input.otp))) {
          throw invalidOtp();
        }

        const session = await finishChallenge({ pool, challenge });
        response.status(200).json({
          accessToken: session.accessToken,
          tokenType: 'Bearer',
          expiresIn: session.expiresIn,
          user: publicUser(session.user),
        });
      } catch (error) {
        next(error);
      }
    },
  );

  const authenticate = createAuthenticateMiddleware(pool);

  app.get('/api/auth/me', authenticate, (request, response) => {
    response.json({ user: publicUser(request.user) });
  });

  app.post('/api/auth/logout', authenticate, async (request, response, next) => {
    try {
      await pool.query(
        'UPDATE sessions SET revoked_at = NOW() WHERE id = $1 AND revoked_at IS NULL',
        [request.sessionId],
      );
      response.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/admin/me', authenticate, (request, response, next) => {
    if (request.user.role !== 'staff') {
      next(new HttpError(403, 'forbidden', 'Staff access is required.'));
      return;
    }
    response.json({ user: publicUser(request.user) });
  });

  app.use((error, _request, response, _next) => {
    if (error instanceof z.ZodError) {
      response.status(400).json({
        error: {
          code: 'invalid_request',
          message: 'Check the submitted details and try again.',
        },
      });
      return;
    }

    if (error instanceof InvalidPhoneError) {
      response.status(400).json({
        error: {
          code: 'invalid_phone',
          message: 'Enter a valid 10-digit Indian mobile number.',
        },
      });
      return;
    }

    if (error instanceof SyntaxError && 'body' in error) {
      response.status(400).json({
        error: {
          code: 'invalid_json',
          message: 'The request body must be valid JSON.',
        },
      });
      return;
    }

    if (error instanceof HttpError) {
      response.status(error.status).json({
        error: { code: error.code, message: error.message },
      });
      return;
    }

    if (error?.name === 'OtpProviderError') {
      console.error('OTP provider request failed.');
      response.status(502).json({
        error: {
          code: 'otp_provider_unavailable',
          message: 'OTP service is temporarily unavailable. Please try again.',
        },
      });
      return;
    }

    console.error('Unhandled authentication API error.', error);
    response.status(500).json({
      error: { code: 'internal_error', message: 'Something went wrong.' },
    });
  });

  return app;
}

async function createChallenge({
  pool,
  otpProvider,
  phone,
  purpose,
  fullName,
  eligible,
  expiryMinutes,
}) {
  const id = randomUUID();
  await pool.query(
    `INSERT INTO otp_challenges
       (id, phone_e164, purpose, full_name, eligible, expires_at)
     VALUES ($1, $2, $3, $4, $5, NOW() + ($6 * INTERVAL '1 minute'))`,
    [id, phone, purpose, fullName, eligible, expiryMinutes],
  );

  if (eligible) {
    try {
      const providerRequestId = await otpProvider.requestOtp(phone);
      await pool.query(
        'UPDATE otp_challenges SET provider_request_id = $2 WHERE id = $1',
        [id, providerRequestId],
      );
    } catch (error) {
      await pool.query('DELETE FROM otp_challenges WHERE id = $1', [id]);
      throw error;
    }
  }

  return id;
}

async function finishChallenge({ pool, challenge }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const locked = await client.query(
      `SELECT id, phone_e164, purpose, full_name, eligible
       FROM otp_challenges
       WHERE id = $1 AND consumed_at IS NULL AND expires_at > NOW()
       FOR UPDATE`,
      [challenge.id],
    );
    const current = locked.rows[0];
    if (!current || !current.eligible) {
      throw invalidOtp();
    }

    let user;
    if (current.purpose === 'patient_signup') {
      const created = await client.query(
        `INSERT INTO users (phone_e164, full_name, role)
         VALUES ($1, $2, 'patient')
         ON CONFLICT (phone_e164) DO NOTHING
         RETURNING id, phone_e164, full_name, role`,
        [current.phone_e164, current.full_name],
      );
      user = created.rows[0];
      if (!user) {
        throw new HttpError(
          409,
          'account_exists',
          'Sign-up could not be completed. Try signing in instead.',
        );
      }
    } else {
      const found = await client.query(
        `SELECT id, phone_e164, full_name, role
         FROM users
         WHERE phone_e164 = $1 AND status = 'active'
         FOR UPDATE`,
        [current.phone_e164],
      );
      user = found.rows[0];
      if (!user) {
        throw invalidOtp();
      }
    }

    const accessToken = randomBytes(32).toString('base64url');
    const sessionId = randomUUID();
    const expiresIn = 60 * 60 * 24 * 30;
    await client.query(
      `INSERT INTO sessions (id, user_id, token_hash, expires_at)
       VALUES (
         $1, $2, $3,
         NOW() + ($4 * INTERVAL '1 second')
       )`,
      [sessionId, user.id, hashToken(accessToken), expiresIn],
    );
    await client.query(
      'UPDATE otp_challenges SET consumed_at = NOW() WHERE id = $1',
      [current.id],
    );
    await client.query('COMMIT');

    return { accessToken, expiresIn, user };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

function createAuthenticateMiddleware(pool) {
  return async (request, _response, next) => {
    try {
      const authorization = request.get('authorization') ?? '';
      const match = /^Bearer ([A-Za-z0-9_-]{43})$/.exec(authorization);
      if (!match) {
        throw new HttpError(401, 'unauthorized', 'Sign in to continue.');
      }

      const result = await pool.query(
        `SELECT s.id AS session_id, u.id, u.phone_e164, u.full_name, u.role
         FROM sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = $1
           AND s.revoked_at IS NULL
           AND s.expires_at > NOW()
           AND u.status = 'active'`,
        [hashToken(match[1])],
      );
      const row = result.rows[0];
      if (!row) {
        throw new HttpError(401, 'unauthorized', 'Sign in to continue.');
      }

      request.sessionId = row.session_id;
      request.user = row;
      next();
    } catch (error) {
      next(error);
    }
  };
}

function publicUser(user) {
  return {
    id: user.id,
    phone: user.phone_e164,
    fullName: user.full_name,
    role: user.role,
  };
}

function hashToken(token) {
  return createHash('sha256').update(token).digest();
}

function invalidOtp() {
  return new HttpError(401, 'invalid_otp', 'The OTP is invalid or has expired.');
}
