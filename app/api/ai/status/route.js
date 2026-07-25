import { getAiStatus } from '../../../../ai-service.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

export function GET() {
  return Response.json(getAiStatus(), { headers });
}
