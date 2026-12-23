const test = require('node:test');
const assert = require('node:assert/strict');
const { secretsFrom } = require('../scripts/check-privacy.js');

test('secretsFrom: email and phone variants', () => {
  assert.deepEqual(secretsFrom({ email: 'a@example.com', phone: '+886 900 123 456' }), [
    'a@example.com',
    '+886 900 123 456',
    '886900123456',
    '0900123456',
  ]);
});

test('secretsFrom: non-Taiwan phone has no local variant', () => {
  assert.deepEqual(secretsFrom({ email: 'a@example.com', phone: '+1 555 0100' }), [
    'a@example.com',
    '+1 555 0100',
    '15550100',
  ]);
});

test('secretsFrom: missing fields are skipped', () => {
  assert.deepEqual(secretsFrom({}), []);
});
