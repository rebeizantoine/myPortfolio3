export interface SkillGroup {
  area: string;
  tools: string[];
  /** Where the skill was used, from paid work or a project on this site. */
  seenIn: { label: string; href: string }[];
}

const jobright = { label: 'Jobright.ai', href: '/#experience' };
const nexus = { label: 'Nexus IT', href: '/#experience' };
const project = (label: string, slug: string) => ({ label, href: `/work/${slug}/` });

export const skills: SkillGroup[] = [
  {
    area: 'Frontend',
    tools: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Livewire', 'Alpine.js', 'HTML', 'CSS'],
    seenIn: [nexus, project('DocuMind', 'documind'), project('Mawjoudonline', 'mawjoudonline')],
  },
  {
    area: 'Backend',
    tools: ['Node.js', 'Express', 'Python', 'FastAPI', 'PHP', 'Laravel', 'C#', 'ASP.NET Core', 'REST API design'],
    seenIn: [jobright, nexus, project('Mawjoudonline', 'mawjoudonline')],
  },
  {
    area: 'AI integration',
    tools: ['RAG', 'embeddings and semantic search', 'OpenAI SDK', 'Google ADK', 'LLM APIs'],
    seenIn: [jobright, project('DocuMind', 'documind'), project('PromptSphere', 'promptsphere')],
  },
  {
    area: 'Data',
    tools: ['PostgreSQL with pgvector', 'SQL Server', 'MySQL', 'MongoDB'],
    seenIn: [jobright, nexus, project('DocuMind', 'documind')],
  },
  {
    area: 'Cloud and delivery',
    tools: ['AWS', 'Linux', 'Docker', 'CI/CD with GitHub Actions', 'automated testing'],
    seenIn: [nexus, project('DocuMind', 'documind')],
  },
  {
    area: 'E-commerce',
    tools: ['WooCommerce', 'WordPress', 'Shopify', 'Liquid'],
    seenIn: [project('Mawjoudonline', 'mawjoudonline'), project('CompuWorld', 'compuworld'), project('Outbox', 'outbox')],
  },
];
