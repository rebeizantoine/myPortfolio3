import { fitRequestSchema, type FitError } from '@/fit';
import { checkFit } from '@/server/checkFit';
import { corsHeaders } from '@/server/cors';
import { ModelError } from '@/server/openRouter';
import { isRateLimited } from '@/server/rateLimit';

export const maxDuration = 60;

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function POST(request: Request) {
  const headers = corsHeaders(request);
  const fail = (error: FitError, status: number) => Response.json({ error }, { status, headers });

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return fail('unavailable', 503);

  const parsed = fitRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail('invalid', 400);

  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(visitor)) return fail('too_many', 429);

  try {
    const result = await checkFit(parsed.data, apiKey);
    return result ? Response.json(result, { headers }) : fail('not_a_job', 422);
  } catch (error) {
    if (!(error instanceof ModelError)) throw error;
    // The visitor's text is never logged.
    console.error(error.message);
    return fail('unavailable', 502);
  }
}
