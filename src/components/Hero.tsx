import Image from 'next/image';
import { cvs, profile, summary } from '@/content/profile';
import { showFitCheck } from '@/server/config';
import { DownloadIcon } from './DownloadIcon';
import styles from './Hero.module.css';

const [mainCv, ...otherCvs] = cvs;

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div>
          <h1>{profile.headline}</h1>
          <p className={styles.intro}>{profile.intro}</p>
          <p className={styles.actions}>
            <a href={mainCv.path} className={styles.primary} download>
              <DownloadIcon />
              Download my CV
            </a>
            {showFitCheck && (
              <a href="#fit" className={styles.secondary}>
                Check my fit for your role
              </a>
            )}
          </p>
          <p className={styles.links}>
            {otherCvs.map(({ label, path, language }) => (
              <a key={path} href={path} lang={language} hrefLang={language} download>
                {label}
              </a>
            ))}
            <a href={profile.linkedin} target="_blank" rel="me noopener">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="me noopener">
              GitHub
            </a>
          </p>
        </div>
        <Image
          className={styles.portrait}
          src="/media/antoine.jpg"
          alt={`Portrait of ${profile.name}`}
          width={400}
          height={400}
          preload
        />
        <dl className={styles.summary}>
          {summary.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
