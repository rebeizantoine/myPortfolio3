import { awsCertifications, training } from '@/content/experience';
import styles from './Credentials.module.css';

export function Credentials() {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.inner}>
        <h2>Three AWS certifications</h2>
        <ul className={styles.aws}>
          {awsCertifications.map(({ title, date }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{date}</p>
            </li>
          ))}
        </ul>

        <h2 className={styles.minor}>Other training and education</h2>
        <ul>
          {training.map(({ title, place, date }) => (
            <li key={title} className={styles.row}>
              <h3>{title}</h3>
              <p>{place}</p>
              <p>{date}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
