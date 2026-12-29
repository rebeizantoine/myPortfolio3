import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import { Flow } from './Flow';
import styles from './CaseStudy.module.css';

function Entries({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className={styles.entries}>
      {items.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const [cover, ...screens] = project.shots;
  const { live, code = [] } = project.links;
  const links = [...(live ? [{ label: 'Open the live site', href: live }] : []), ...code];

  return (
    <main className={styles.page}>
      <Link href="/#projects">All projects</Link>
      <h1>{project.name}</h1>
      <p className={styles.summary}>{project.summary}</p>
      <Image className={styles.cover} src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} preload />

      <div className={styles.columns}>
        <aside className={styles.facts}>
          <dl>
            <dt>Type</dt>
            <dd>{project.kind}</dd>
            <dt>Built with</dt>
            <dd>{project.stack.join(', ')}</dd>
          </dl>
          {links.length > 0 && (
            <ul className={styles.links}>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <div className={styles.body}>
          <div className={styles.overview}>
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {project.flow && (
            <section>
              <h2>How it works</h2>
              <Flow lanes={project.flow} />
            </section>
          )}

          <section>
            <h2>What I built</h2>
            <Entries items={project.features} />
          </section>

          {project.decisions && (
            <section>
              <h2>Decisions and trade-offs</h2>
              <Entries items={project.decisions} />
            </section>
          )}

          {project.limits && (
            <section>
              <h2>Known limits</h2>
              <ul className={styles.limits}>
                {project.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </section>
          )}

          {project.video && (
            <section>
              <h2>Demo</h2>
              <video src={project.video} poster={cover.src} controls preload="none" />
            </section>
          )}

          {screens.length > 0 && (
            <section>
              <h2>Screens</h2>
              {screens.map((shot) => (
                <figure key={shot.src} className={styles.screen}>
                  <Image src={shot.src} alt="" width={shot.width} height={shot.height} />
                  <figcaption>{shot.alt}</figcaption>
                </figure>
              ))}
            </section>
          )}
        </div>
      </div>

      <p className={styles.next}>
        Next project
        <Link href={`/work/${next.slug}/`}>{next.name}</Link>
      </p>
    </main>
  );
}
