import Link from 'next/link';
import { cvs, profile } from '@/content/profile';
import { DownloadIcon } from './DownloadIcon';
import styles from './SiteHeader.module.css';

const sections = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.name}>
          {profile.name}
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {sections.map(({ href, label }) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a href={cvs[0].path} className={styles.cv} download>
          <DownloadIcon />
          Download CV
        </a>
      </div>
    </header>
  );
}
