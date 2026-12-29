export const profile = {
  name: 'Antoine Rebeiz',
  role: 'Full-stack developer and AI engineer',
  siteUrl: 'https://antoinerebeiz.site',
  headline: 'I build full-stack web apps and practical AI tools',
  intro:
    'Most recently I was an AI engineer at Jobright.ai, building the search that matches CVs to jobs. Before that I worked on a UK energy supplier’s platform supporting more than 20,000 customers. I’m open to remote roles.',
  description:
    'Antoine Rebeiz is a full-stack developer and AI engineer working with React, Node.js, Python and retrieval-based AI. Three AWS certifications. Open to remote roles.',
  /** Set in `.env.local`. Without it, the site asks visitors to write on LinkedIn instead. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  /** Set in `.env.local`, with the country code. Without it, the WhatsApp links are hidden. */
  whatsApp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
  /** Where visits are counted, from cloud.umami.is. It isn't secret. Empty it to stop counting. */
  umamiWebsiteId: '7afd74f6-ed9b-4b41-8719-e5dd25ae938c',
  github: 'https://github.com/rebeizantoine',
  linkedin: 'https://www.linkedin.com/in/antoine-rebeiz/',
};

/** The first one is what the "Download CV" button gives. */
export const cvs = [
  { label: 'Full-stack CV', path: '/Antoine-Rebeiz-CV-Full-Stack.pdf' },
  { label: 'AI engineer CV', path: '/Antoine-Rebeiz-CV-AI-Engineer.pdf' },
  { label: 'CV backend en français', path: '/Antoine-Rebeiz-CV-Backend-FR.pdf', language: 'fr' },
];

/** The quick answers a recruiter looks for first. */
export const summary = [
  { label: 'Main stack', value: 'React, Next.js, TypeScript, Node.js, Laravel, Python' },
  { label: 'Certified', value: 'Three AWS certifications, including Solutions Architect Associate' },
  { label: 'Languages', value: 'Fluent Arabic, English and French, intermediate Portuguese' },
  { label: 'Based in', value: 'Lebanon, open to remote' },
];
