import { awsCertifications, jobs, training } from '@/content/experience';
import { profile, summary } from '@/content/profile';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';

/**
 * Everything the AI is allowed to know. It is built from the same content files as the pages,
 * so the answers can't drift away from what the site says.
 */

/** Places on the site that an answer can point to as proof. */
export const sources: Record<string, { label: string; href: string }> = {
  profile: { label: 'Profile', href: '/' },
  ...Object.fromEntries(jobs.map((job) => [job.id, { label: job.company, href: '/#experience' }])),
  certifications: { label: 'Certifications', href: '/#certifications' },
  ...Object.fromEntries(
    projects.map((project) => [project.slug, { label: project.name, href: `/work/${project.slug}/` }]),
  ),
  skills: { label: 'Skills', href: '/#skills' },
};

/** Whole months from one YYYY-MM to another, counting both. */
export function monthsBetween(start: string, end: string): number {
  const [startYear, startMonth] = start.split('-').map(Number);
  const [endYear, endMonth] = end.split('-').map(Number);
  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
}

export function describeMonths(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [
    years > 0 && `${years} year${years === 1 ? '' : 's'}`,
    rest > 0 && `${rest} month${rest === 1 ? '' : 's'}`,
  ].filter(Boolean);
  return parts.join(' and ') || '0 months';
}

/** Paid experience, worked out here because language models are unreliable at date arithmetic. */
export function paidExperience() {
  const total = jobs.reduce((sum, job) => sum + monthsBetween(job.start, job.end), 0);
  const byTool = new Map<string, number>();
  for (const job of jobs) {
    for (const tool of job.tools) {
      byTool.set(tool, (byTool.get(tool) ?? 0) + monthsBetween(job.start, job.end));
    }
  }
  return { total, byTool };
}

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

export function buildFacts(today = new Date()): string {
  const { total, byTool } = paidExperience();

  return [
    `Today's date: ${today.toISOString().slice(0, 10)}`,
    `# Profile [profile]\n${profile.name}. ${profile.role}.\n${list(summary.map(({ label, value }) => `${label}: ${value}`))}`,
    `# Paid experience, already calculated\n${list([
      `Total: ${describeMonths(total)}`,
      ...[...byTool].map(([tool, months]) => `${tool}: ${describeMonths(months)}`),
    ])}\nProject work comes on top of this. Its dates aren't recorded, so it can't be counted in years.`,
    ...jobs.map(
      (job) =>
        `# Job [${job.id}]\n${job.title} at ${job.company}${job.place ? ` (${job.place})` : ''}, ${job.dates}, ${describeMonths(monthsBetween(job.start, job.end))}\nTools: ${job.tools.join(', ')}\n${list(job.points)}`,
    ),
    `# AWS certifications [certifications]\n${list(awsCertifications.map(({ title, date }) => `AWS Certified ${title}, ${date}`))}`,
    `# Training and education [certifications]\n${list(training.map(({ title, place, date }) => `${title}, ${place}, ${date}`))}`,
    ...projects.map(
      (project) =>
        `# Project [${project.slug}]\n${project.name}: ${project.summary}\nBuilt with: ${project.stack.join(', ')}\n${list(project.features.map(({ title, text }) => `${title}: ${text}`))}`,
    ),
    `# Skills he lists [skills]\n${list(skills.map(({ area, tools }) => `${area}: ${tools.join(', ')}`))}`,
  ].join('\n\n');
}
