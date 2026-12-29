import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import './globals.css';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { VisitCounter } from '@/components/VisitCounter';
import { profile } from '@/content/profile';

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: { title, description: profile.description, type: 'website', images: ['/og.jpg'] },
  twitter: { card: 'summary_large_image' },
};

/** Pages are rebuilt once a day, which keeps the copyright year right without a new deploy. */
export const revalidate = 86400;

export const viewport: Viewport = { themeColor: '#0d3b45' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <VisitCounter />
      </body>
    </html>
  );
}
