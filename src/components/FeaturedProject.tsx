import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import { Flow } from './Flow';
import styles from './FeaturedProject.module.css';

export function FeaturedProject({ project }: { project: Project }) {
  const [cover] = project.shots;
  const page = `/work/${project.slug}/`;

  return (
    <article className={styles.project}>
      <div>
        <h3 className={styles.name}>
          <Link href={page}>{project.name}</Link>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
        <p className={styles.stack}>{project.stack.slice(0, 7).join(', ')}</p>
        <p className={styles.links}>
          <Link href={page}>Read the case study</Link>
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noopener">
              Visit the live site
            </a>
          )}
          {project.links.code?.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener">
              {label}
            </a>
          ))}
        </p>
      </div>
      {/* Hidden from screen readers because the heading already links to the same page. */}
      <Link href={page} className={styles.cover} tabIndex={-1} aria-hidden="true">
        <Image src={cover.src} alt="" width={cover.width} height={cover.height} />
      </Link>
      {project.flow && (
        <div className={styles.flow}>
          <Flow lanes={project.flow} />
        </div>
      )}
    </article>
  );
}
