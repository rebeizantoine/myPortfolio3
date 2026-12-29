'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { linkEvent, trackEvent, visitCounterId } from '@/visits';

/** Counts visits with Umami, plus clicks on the links that matter. Uses no cookies. */
export function VisitCounter() {
  useEffect(() => {
    if (!visitCounterId) return;

    function onClick({ target }: MouseEvent) {
      const link = target instanceof Element ? target.closest('a') : null;
      const event = link && linkEvent(link.href);
      if (event) trackEvent(event, { link: link.textContent.trim() });
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!visitCounterId) return null;
  return <Script src="https://cloud.umami.is/script.js" data-website-id={visitCounterId} data-exclude-hash="true" />;
}
