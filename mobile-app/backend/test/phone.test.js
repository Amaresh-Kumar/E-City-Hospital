import test from 'node:test';
import assert from 'node:assert/strict';

import {
  InvalidPhoneError,
  normalizeIndianPhone,
  toMsg91Mobile,
} from '../src/phone.js';

test('normalizes supported Indian mobile formats to E.164', () => {
  assert.equal(normalizeIndianPhone('9876543210'), '+919876543210');
  assert.equal(normalizeIndianPhone('+91 98765-43210'), '+919876543210');
  assert.equal(normalizeIndianPhone('91 98765 43210'), '+919876543210');
  assert.equal(toMsg91Mobile('+919876543210'), '919876543210');
});

test('rejects invalid Indian mobile numbers', () => {
  for (const phone of ['1234567890', '+1 4155550123', '987654321', '']) {
    assert.throws(() => normalizeIndianPhone(phone), InvalidPhoneError);
  }
});
