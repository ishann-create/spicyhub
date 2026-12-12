import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifyGoogleOwner } from '../server/google.js';

const audience = 'example.apps.googleusercontent.com';
const identity = { sub: '123', email: 'Owner@example.com', email_verified: true };
function verifier(claims) {
  return {
    async verifyIdToken(options) {
      assert.deepEqual(options, { idToken: 'credential', audience });
      return { getPayload: () => claims };
    }
  };
}

test('binds verification to the configured client and normalizes owner email', async () => {
  assert.deepEqual(await verifyGoogleOwner('credential', audience, verifier(identity)),
    { sub: '123', email: 'owner@example.com', name: '' });
});

test('refuses missing configuration and invalid credentials', async () => {
  await assert.rejects(verifyGoogleOwner('credential', '', verifier(identity)));
  await assert.rejects(verifyGoogleOwner('', audience, verifier(identity)));
  const unavailable = { verifyIdToken: async () => { throw new Error('Invalid signature'); } };
  await assert.rejects(verifyGoogleOwner('credential', audience, unavailable), /Invalid signature/);
});

test('requires a stable Google subject and verified email', async () => {
  for (const change of [{ sub: '' }, { email: '' }, { email_verified: false }, { email_verified: 'true' }]) {
    await assert.rejects(verifyGoogleOwner('credential', audience, verifier({ ...identity, ...change })),
      /verified email/);
  }
});
