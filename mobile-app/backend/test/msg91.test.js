import test from 'node:test';
import assert from 'node:assert/strict';

import { Msg91Client, OtpProviderError } from '../src/msg91.js';

function createClient({ response, fetchImpl }) {
  return new Msg91Client({
    authKey: 'test-auth-key',
    templateId: 'test-template',
    sendUrl: 'https://msg91.example/otp',
    verifyUrl: 'https://msg91.example/verify',
    fetchImpl: fetchImpl ?? (async () => Response.json(response)),
  });
}

test('sends an OTP through MSG91 using server-side credentials', async () => {
  let request;
  const client = createClient({
    response: { type: 'success', request_id: 'request-123' },
    fetchImpl: async (url, options) => {
      request = { url: new URL(url), options };
      return Response.json({ type: 'success', request_id: 'request-123' });
    },
  });

  const requestId = await client.requestOtp('+919876543210');

  assert.equal(requestId, 'request-123');
  assert.equal(request.url.searchParams.get('mobile'), '919876543210');
  assert.equal(request.url.searchParams.get('template_id'), 'test-template');
  assert.equal(request.options.headers.authkey, 'test-auth-key');
});

test('treats a provider rejection as an invalid OTP', async () => {
  const client = createClient({ response: { type: 'error', message: 'invalid' } });
  assert.equal(await client.verifyOtp('+919876543210', '123456'), false);
});

test('surfaces provider transport failures without exposing provider details', async () => {
  const client = createClient({
    fetchImpl: async () => {
      throw new Error('private upstream detail');
    },
  });

  await assert.rejects(client.requestOtp('+919876543210'), (error) => {
    assert.ok(error instanceof OtpProviderError);
    assert.doesNotMatch(error.message, /private upstream detail/);
    return true;
  });
});
