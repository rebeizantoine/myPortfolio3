import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }: { project: Project }) {
  const [cover] = project.shots;

  return (
    <article className={styles.card}>
      <Image src={cover.src} alt="" width={cover.width} height={cover.height} />
      <h3>
        <Link href={`/work/${project.slug}/`}>{project.name}</Link>
      </h3>
      <p>{project.summary}</p>
      <p className={styles.stack}>{project.stack.join(', ')}</p>
    </article>
  );
}
