import { contactLinks } from '@/contact';

/** Opens WhatsApp or email with the message already written. */
export function ContactLinks({ subject, message }: { subject: string; message: string }) {
  return contactLinks(subject, message).map(({ label, href, newTab }) => (
    <a key={label} href={href} {...(newTab && { target: '_blank', rel: 'noopener' })}>
      {label}
    </a>
  ));
}
