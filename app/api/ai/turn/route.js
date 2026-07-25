import { generateNubiReply } from '../../../../ai-service.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const requestBuckets = new Map();
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_BYTES = 12_000;

const responseHeaders = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function json(status, payload) {
  return Response.json(payload, { status, headers: responseHeaders });
}

function requesterKey(request) {
  return request.headers.get('cf-connecting-ip')
    || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || 'anonymous';
}

function isRateLimited(request) {
  const key = requesterKey(request);
  const now = Date.now();
  const recent = (requestBuckets.get(key) || []).filter(time => now - time < RATE_WINDOW_MS);
  recent.push(now);
  requestBuckets.set(key, recent);
  return recent.length > RATE_LIMIT;
}

export async function POST(request) {
  if (request.headers.get('x-nunu-guardian-consent') !== 'confirmed') {
    return json(403, { error: 'Guardian confirmation is required' });
  }

  if (Number(request.headers.get('content-length') || 0) > MAX_BYTES) {
    return json(413, { error: 'Request is too large' });
  }

  if (isRateLimited(request)) {
    return json(429, { error: 'Please take a short conversation break and try again later.' });
  }

  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BYTES) {
      return json(413, { error: 'Request is too large' });
    }

    let payload;
    try {
      payload = raw ? JSON.parse(raw) : {};
    } catch {
      return json(400, { error: 'Invalid JSON', code: 'INVALID_JSON' });
    }

    return json(200, await generateNubiReply(payload));
  } catch (error) {
    const code = error?.code || 'AI_REQUEST_FAILED';
    const status = code === 'AI_NOT_CONFIGURED' ? 503
      : code === 'INVALID_MESSAGE' ? 400
      : 502;
    console.error(`NUNU AI error: ${code}`);
    return json(status, {
      error: status === 502 ? 'NUBI could not answer right now.' : error.message,
      code,
    });
  }
}
