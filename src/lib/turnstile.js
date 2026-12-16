// Cloudflare's documented test secret: pairs with the test site key used in
// local dev and Vercel previews (see components/forms/turnstile.jsx).
const TEST_SECRET_KEY = '1x0000000000000000000000000000000AA';
const isNonProduction =
  process.env.NODE_ENV === 'development' || process.env.VERCEL_ENV === 'preview';

// Server-side verification of a Cloudflare Turnstile token.
export async function verifyTurnstile(token, request) {
  if (!token) return false;

  const secret = process.env.TURNSTILE_SECRET_KEY || (isNonProduction ? TEST_SECRET_KEY : undefined);
  if (!secret) {
    console.error('Turnstile: TURNSTILE_SECRET_KEY is not set; rejecting submission.');
    return false;
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (ip) body.append('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const result = await res.json();
    if (!result.success) console.log('Turnstile verification failed:', result['error-codes']);
    return result.success === true;
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return false;
  }
}
