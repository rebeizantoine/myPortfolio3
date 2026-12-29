import Link from 'next/link';
import { messageAbout, topics } from '@/contact';
import { profile } from '@/content/profile';
import type { FitResult, MatchResult, RequirementStatus } from '@/fit';
import { ContactLinks } from './ContactLinks';
import { DownloadIcon } from './DownloadIcon';
import styles from './FitReport.module.css';

const statusLabels: Record<RequirementStatus, string> = {
  met: 'Met',
  partly: 'Partly met',
  not_shown: 'Not shown',
};

function Match({ result }: { result: MatchResult }) {
  const met = result.requirements.filter(({ status }) => status === 'met').length;

  return (
    <>
      <h3 className={styles.heading}>
        {met} of {result.requirements.length} requirements met
        {result.role && <span>{result.role}</span>}
      </h3>
      <p>{result.summary}</p>
      <ul className={styles.requirements}>
        {result.requirements.map(({ requirement, status, evidence, source }) => (
          <li key={requirement} data-status={status}>
            <p className={styles.status}>{statusLabels[status]}</p>
            <div>
              <h4>{requirement}</h4>
              <p>
                {evidence} {source && status !== 'not_shown' && <Link href={source.href}>{source.label}</Link>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function FitReport({ result, cvPath }: { result: FitResult; cvPath: string }) {
  const role = result.kind === 'match' ? result.role.trim() : '';
  const about = role ? `I’d like to talk to you about the ${role} role.` : topics.role.about;

  return (
    <>
      {result.kind === 'match' ? (
        <Match result={result} />
      ) : (
        <>
          <p className={styles.answer}>{result.answer}</p>
          {result.sources.length > 0 && (
            <p className={styles.sources}>
              Based on
              {result.sources.map(({ label, href }) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </p>
          )}
        </>
      )}
      <p className={styles.actions}>
        <a href={cvPath} className={styles.cv} download>
          <DownloadIcon />
          Download my CV
        </a>
        {profile.whatsApp || profile.email ? (
          <ContactLinks subject={role || topics.role.subject} message={messageAbout(about)} />
        ) : (
          <a href="#contact">Contact me</a>
        )}
      </p>
    </>
  );
}
