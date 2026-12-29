import { cvs, profile } from '@/content/profile';
import { visitCounterId } from '@/visits';
import { CopyEmail } from './CopyEmail';
import { CurrentYear } from './CurrentYear';
import { MessageForm } from './MessageForm';
import styles from './SiteFooter.module.css';

const missingSettings = [
  !profile.whatsApp && 'NEXT_PUBLIC_WHATSAPP_NUMBER',
  !profile.email && 'NEXT_PUBLIC_CONTACT_EMAIL',
].filter(Boolean);

export function SiteFooter() {
  return (
    <footer>
      <section id="contact" className={styles.contact}>
        <div className={styles.inner}>
          <div className={styles.intro}>
            <h2>Have a role or a project in mind?</h2>
            <p className={styles.lead}>The message is already written. Change what you like, then send it.</p>
            {profile.email && (
              <p className={styles.address}>
                <span>{profile.email}</span>
                <CopyEmail email={profile.email} />
              </p>
            )}
            <p className={styles.profiles}>
              <a href={profile.linkedin} target="_blank" rel="me noopener">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="me noopener">
                GitHub
              </a>
            </p>
            {process.env.NODE_ENV === 'development' && missingSettings.length > 0 && (
              <p className={styles.setup}>
                Only you can see this: add {missingSettings.join(' and ')} to .env.local, save it and restart.
              </p>
            )}
          </div>
          <MessageForm />
        </div>
      </section>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>
            © <CurrentYear builtIn={new Date().getFullYear()} /> {profile.name}
          </p>
          <p className={styles.cvs}>
            {cvs.map(({ label, path, language }) => (
              <a key={path} href={path} lang={language} hrefLang={language} download>
                {label}
              </a>
            ))}
          </p>
          {visitCounterId && <p>Visits and clicks are counted with Umami, without cookies.</p>}
        </div>
      </div>
    </footer>
  );
}
