import 'dotenv/config';

import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.string().min(1),
  DATABASE_SSL: z.enum(['true', 'false']).default('false'),
  API_ALLOWED_ORIGINS: z.string().default(''),
  MSG91_AUTH_KEY: z.string().default(''),
  MSG91_OTP_TEMPLATE_ID: z.string().default(''),
  MSG91_OTP_LENGTH: z.coerce.number().int().min(4).max(8).default(6),
  MSG91_OTP_EXPIRY_MINUTES: z.coerce.number().int().min(1).max(15).default(5),
  MSG91_SEND_OTP_URL: z
    .string()
    .url()
    .default('https://control.msg91.com/api/v5/otp'),
  MSG91_VERIFY_OTP_URL: z
    .string()
    .url()
    .default('https://control.msg91.com/api/v5/otp/verify'),
});

export function readConfig(
  environment = process.env,
  { requireOtpProvider = true } = {},
) {
  const parsed = schema.safeParse(environment);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join('.'));
    throw new Error(`Invalid backend configuration: ${fields.join(', ')}`);
  }

  if (
    requireOtpProvider &&
    (!parsed.data.MSG91_AUTH_KEY || !parsed.data.MSG91_OTP_TEMPLATE_ID)
  ) {
    throw new Error(
      'Invalid backend configuration: MSG91_AUTH_KEY, MSG91_OTP_TEMPLATE_ID',
    );
  }

  return {
    environment: parsed.data.NODE_ENV,
    port: parsed.data.PORT,
    databaseUrl: parsed.data.DATABASE_URL,
    databaseSsl: parsed.data.DATABASE_SSL === 'true',
    allowedOrigins: parsed.data.API_ALLOWED_ORIGINS.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    msg91: {
      authKey: parsed.data.MSG91_AUTH_KEY,
      templateId: parsed.data.MSG91_OTP_TEMPLATE_ID,
      otpLength: parsed.data.MSG91_OTP_LENGTH,
      expiryMinutes: parsed.data.MSG91_OTP_EXPIRY_MINUTES,
      sendUrl: parsed.data.MSG91_SEND_OTP_URL,
      verifyUrl: parsed.data.MSG91_VERIFY_OTP_URL,
    },
  };
}
