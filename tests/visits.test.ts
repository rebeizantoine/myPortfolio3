import { describe, expect, it } from 'vitest';
import { cvs, profile } from '@/content/profile';
import { emailLink, whatsAppLink } from '@/contact';
import { linkEvent } from '@/visits';

describe('linkEvent', () => {
  it('names every CV and contact link', () => {
    for (const { path } of cvs) expect(linkEvent(profile.siteUrl + path)).toBe('CV download');
    expect(linkEvent(whatsAppLink('+961 1 234 567', 'Hello'))).toBe('WhatsApp click');
    expect(linkEvent(emailLink('hello@example.com', 'Subject', 'Hello'))).toBe('Email click');
    expect(linkEvent(profile.linkedin)).toBe('LinkedIn click');
  });

  it('ignores ordinary links', () => {
    expect(linkEvent(`${profile.siteUrl}/#projects`)).toBeNull();
  });
});
