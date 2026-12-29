import { profile } from '@/content/profile';

declare global {
  interface Window {
    /** Added by the Umami script. Missing when it's switched off or blocked by the visitor. */
    umami?: { track: (event: string, details?: Record<string, string>) => unknown };
  }
}

/** Only the published site counts visits, so working on it locally doesn't change the numbers. */
export const visitCounterId = process.env.NODE_ENV === 'production' ? profile.umamiWebsiteId : '';

export function trackEvent(event: string, details?: Record<string, string>) {
  window.umami?.track(event, details);
}

/** The name an important link gets in the statistics, or null for ordinary links. */
export function linkEvent(href: string): string | null {
  if (href.endsWith('.pdf')) return 'CV download';
  if (href.startsWith('https://wa.me/')) return 'WhatsApp click';
  if (href.startsWith('mailto:')) return 'Email click';
  if (href.startsWith('https://www.linkedin.com/')) return 'LinkedIn click';
  return null;
}
