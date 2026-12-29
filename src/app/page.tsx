import { Credentials } from '@/components/Credentials';
import { Experience } from '@/components/Experience';
import { FeaturedProject } from '@/components/FeaturedProject';
import { FitSection } from '@/components/FitSection';
import { Hero } from '@/components/Hero';
import { ProjectCard } from '@/components/ProjectCard';
import { Skills } from '@/components/Skills';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import styles from './page.module.css';

/** Tells search engines who this site is about. */
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  sameAs: [profile.github, profile.linkedin],
};

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <Experience />
      <FitSection />
      <Credentials />

      <section id="projects" className={styles.projects}>
        <h2>Projects</h2>
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        <div className={styles.grid}>
          {projects
            .filter((project) => !project.featured)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </section>

      <Skills />
    </main>
  );
}
