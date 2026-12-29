import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1>Page not found</h1>
      <p>
        The page may have moved. You can <Link href="/">go to the home page</Link> or{' '}
        <Link href="/#projects">see my projects</Link>.
      </p>
    </main>
  );
}
