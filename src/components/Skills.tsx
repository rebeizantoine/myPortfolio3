import Link from 'next/link';
import { skills } from '@/content/skills';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <h2>Skills, and where I’ve used them</h2>
      <dl>
        {skills.map((group) => (
          <div key={group.area} className={styles.row}>
            <dt>{group.area}</dt>
            <dd>{group.tools.join(', ')}</dd>
            <dd className={styles.projects}>
              {group.seenIn.map(({ label, href }) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
