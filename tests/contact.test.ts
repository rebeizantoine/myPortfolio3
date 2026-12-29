import { describe, expect, it } from 'vitest';
import { emailLink, messageAbout, whatsAppDigits, whatsAppLink } from '@/contact';

describe('whatsAppDigits', () => {
  it('accepts the usual ways of writing an international number', () => {
    expect(whatsAppDigits('+961 1 234 567')).toBe('9611234567');
    expect(whatsAppDigits('00961-1-234567')).toBe('9611234567');
    expect(whatsAppDigits('')).toBe('');
  });

  it('rejects a number without its country code', () => {
    expect(() => whatsAppDigits('01 234 567')).toThrow('country code');
  });
});

describe('ready-made messages', () => {
  const message = messageAbout('I’d like to talk to you about the C# & .NET developer role.');

  it('keeps special characters and line breaks on WhatsApp', () => {
    const url = new URL(whatsAppLink('+961 1 234 567', message));
    expect(url.origin + url.pathname).toBe('https://wa.me/9611234567');
    expect(url.searchParams.get('text')).toBe(message);
  });

  it('writes the email subject and body', () => {
    const params = new URL(emailLink('hello@example.com', 'C# & .NET developer', message)).searchParams;
    expect(params.get('subject')).toBe('C# & .NET developer');
    expect(params.get('body')).toBe(message.replaceAll('\n', '\r\n'));
  });

  it('gives no link when the detail is missing', () => {
    expect(whatsAppLink('', message)).toBe('');
    expect(emailLink('', 'Subject', message)).toBe('');
  });
});
