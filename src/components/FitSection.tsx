import { cvs } from '@/content/profile';
import { fitCheckReady, showFitCheck } from '@/server/config';
import { FitCheck } from './FitCheck';
import styles from './FitSection.module.css';

export function FitSection() {
  if (!showFitCheck) return null;

  return (
    <section id="fit" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>Do I fit your role?</h2>
          <p>
            Paste your job description and see how my experience compares, requirement by requirement, with
            links to the proof. If something is missing, it says so.
          </p>
          <p className={styles.note}>
            Written by AI, using only the facts on this site. It can make mistakes, so please check with me.
            Your text goes to an AI provider and isn’t stored here, so leave out anything confidential.
          </p>
          {!fitCheckReady && (
            <p className={styles.setup}>
              Only you can see this: add OPENROUTER_API_KEY to .env.local and restart to switch this on.
            </p>
          )}
        </div>
        <FitCheck cvPath={cvs[0].path} />
      </div>
    </section>
  );
}
