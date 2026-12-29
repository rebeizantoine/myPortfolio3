import { profile } from '@/content/profile';

/** Turns "+961 1 234 567" into the digits WhatsApp links need. */
export function whatsAppDigits(number: string): string {
  const digits = number.replace(/\D/g, '').replace(/^00/, '');
  if (digits && !/^[1-9]\d{7,14}$/.test(digits)) {
    throw new Error('NEXT_PUBLIC_WHATSAPP_NUMBER must start with the country code, for example +961.');
  }
  return digits;
}

/** What visitors can write about. The first one is selected when the page opens. */
export const topics = {
  role: { label: 'A job', subject: 'A job opportunity', about: 'I’d like to talk to you about a job.' },
  project: { label: 'A project', subject: 'A project', about: 'I’d like your help with a project.' },
  question: { label: 'Something else', subject: 'A question', about: 'I have a question for you.' },
};

export type Topic = keyof typeof topics;

/** The message a visitor starts from. They can change it before sending. */
export function messageAbout(about: string): string {
  return `Hi Antoine,\n\nI saw your portfolio. ${about}`;
}

export function whatsAppLink(number: string, message: string): string {
  const digits = whatsAppDigits(number);
  return digits && `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function emailLink(address: string, subject: string, message: string): string {
  const body = message.replace(/\n/g, '\r\n');
  return address && `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Only the ways to get in touch that are set up in `.env.local`. */
export function contactLinks(subject: string, message: string) {
  return [
    { label: 'Send on WhatsApp', href: whatsAppLink(profile.whatsApp, message), newTab: true },
    { label: 'Send by email', href: emailLink(profile.email, subject, message), newTab: false },
  ].filter(({ href }) => href);
}
