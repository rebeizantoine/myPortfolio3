import { profile } from '@/content/profile';

const site = new URL(profile.siteUrl);

/** The published site calls this API from another address, so browsers ask for permission first. */
const allowedOrigins = new Set([site.origin, `${site.protocol}//www.${site.host}`]);

export function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('origin');
  if (!origin || !allowedOrigins.has(origin)) return { Vary: 'Origin' };
  return {
    Vary: 'Origin',
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}
