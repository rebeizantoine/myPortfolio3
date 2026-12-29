import type { Lane, Shot } from './projects';

export interface Job {
  id: string;
  dates: string;
  /** First and last month worked, as YYYY-MM. Used to calculate years of experience. */
  start: string;
  end: string;
  title: string;
  company: string;
  place?: string;
  points: string[];
  tools: string[];
  /** How the system works, if a diagram helps. */
  flow?: Lane[];
  /** The company's public website, so readers recognise the product. */
  shot: Shot & { caption: string; href: string };
}

export const jobs: Job[] = [
  {
    id: 'jobright',
    dates: 'March 2025 to April 2026',
    start: '2025-03',
    end: '2026-04',
    title: 'AI engineer',
    company: 'Jobright.ai',
    points: [
      'Designed and built a platform that matches CVs to jobs by meaning, using retrieval, embeddings and language models.',
      'Built the pipelines that turn unstructured CVs into clean, searchable data and rank the candidates.',
      'Scored each match by combining vector similarity with keyword relevance.',
      'Developed more than 10 REST endpoints for matching, scoring and data management.',
    ],
    tools: ['Node.js', 'TypeScript', 'PostgreSQL with pgvector', 'LLM APIs'],
    flow: [
      { label: 'Prepare', steps: ['Unstructured CV', 'Extract and normalise', 'Create embeddings', 'Store in PostgreSQL'] },
      { label: 'Match', steps: ['Job and CV data', 'Vector similarity', 'Keyword relevance', 'Ranked matches'] },
    ],
    shot: {
      src: '/media/jobright.webp',
      alt: 'Jobright.ai home page, offering AI job matching',
      width: 1374,
      height: 600,
      caption: 'Jobright.ai’s public website',
      href: 'https://jobright.ai/',
    },
  },
  {
    id: 'nexus',
    dates: 'August 2024 to February 2025',
    start: '2024-08',
    end: '2025-02',
    title: 'Software developer',
    company: 'Nexus IT Solutions',
    place: 'UK, remote',
    points: [
      'Developed and maintained production features for Northern Energy, a business platform supporting more than 20,000 customers.',
      'Built APIs, database integrations and React components for operations and admin staff.',
      'Supported CI/CD pipelines, monitored deployments and resolved production issues.',
      'Worked in Agile sprints using GitHub workflows.',
    ],
    tools: ['React', 'Node.js', 'SQL', 'GitHub', 'CI/CD'],
    shot: {
      src: '/media/northern-energy.webp',
      alt: 'Northern Energy home page, a UK supplier of LPG',
      width: 1374,
      height: 597,
      caption: 'Northern Energy’s public website',
      href: 'https://northernenergy.co.uk/',
    },
  },
];

export const awsCertifications = [
  { title: 'Solutions Architect Associate', date: 'November 2026' },
  { title: 'AI Practitioner', date: 'July 2025' },
  { title: 'Cloud Practitioner', date: 'January 2025' },
];

export const training = [
  { title: 'Certified Full-Stack and AI Developer', place: 'micro1', date: 'April 2026' },
  { title: 'Elements of AI for Business', place: 'University of Helsinki and MinnaLearn', date: 'September 2025' },
  { title: 'Civil engineering, first year of master’s completed', place: 'CNAM', date: '2018 to 2025' },
];
