import { getAiStatus } from '../../../ai-service.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  const ai = getAiStatus();
  return Response.json({
    ok: true,
    service: 'nunu-talk',
    ai: ai.available ? 'ready' : 'story-mode',
  }, {
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
