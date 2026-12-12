import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client();

export async function verifyGoogleOwner(credential, audience, verifier = client) {
  if (!audience || typeof credential !== 'string' || !credential || credential.length > 8192) {
    throw new Error('Missing Google sign-in configuration or credential');
  }
  // The official verifier checks Google's signing keys, issuer, audience and expiry.
  const ticket = await verifier.verifyIdToken({ idToken: credential, audience });
  const claims = ticket.getPayload();
  if (!claims?.sub || typeof claims.sub !== 'string' || claims.email_verified !== true ||
      typeof claims.email !== 'string' || !claims.email.trim()) {
    throw new Error('Google account requires a verified email');
  }
  return { sub: claims.sub, email: claims.email.trim().toLowerCase(), name: claims.name || '' };
}
