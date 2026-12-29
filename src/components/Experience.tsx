import Image from 'next/image';
import { jobs } from '@/content/experience';
import { Flow } from './Flow';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <h2>Experience</h2>
      {jobs.map((job) => (
        <article key={job.company} className={styles.job}>
          <div>
            <h3>
              {job.title}, {job.company}
            </h3>
            <p className={styles.quiet}>
              {job.dates}
              {job.place && ` (${job.place})`}
            </p>
            <ul className={styles.points}>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={styles.quiet}>{job.tools.join(', ')}</p>
          </div>
          <figure>
            <Image src={job.shot.src} alt={job.shot.alt} width={job.shot.width} height={job.shot.height} />
            <figcaption>
              <a href={job.shot.href} target="_blank" rel="noopener">
                {job.shot.caption}
              </a>
              , shown for context
            </figcaption>
          </figure>
          {job.flow && (
            <div className={styles.flow}>
              <Flow lanes={job.flow} />
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
