import type { Lane } from '@/content/projects';
import styles from './Flow.module.css';

/** Shows how a request moves through a system, one row per path. */
export function Flow({ lanes }: { lanes: Lane[] }) {
  return (
    <div className={styles.flow}>
      {lanes.map((lane) => (
        <div key={lane.label} className={styles.lane}>
          <p className={styles.label}>{lane.label}</p>
          <ol>
            {lane.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
