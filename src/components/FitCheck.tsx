'use client';

import { useRef, useState, type SubmitEvent } from 'react';
import { LIMITS, type FitError, type FitKind, type FitResult } from '@/fit';
import { trackEvent } from '@/visits';
import styles from './FitCheck.module.css';
import { FitReport } from './FitReport';

const modes: Record<FitKind, { tab: string; label: string; button: string; working: string }> = {
  match: {
    tab: 'Match a job',
    label: 'Your job description',
    button: 'Check the match',
    working: 'Comparing each requirement',
  },
  question: {
    tab: 'Ask a question',
    label: 'Your question',
    button: 'Ask',
    working: 'Looking for the answer',
  },
};

const examples = [
  'How many years of hands-on experience does he have?',
  'Has he built AI features for a real company?',
  'What did he do for Northern Energy?',
];

const errors: Record<FitError, string> = {
  invalid: 'That text is too short or too long. Paste the main part of the job description.',
  not_a_job: 'That doesn’t look like a job description. Paste the requirements, or ask a question instead.',
  too_many: 'You’ve reached the limit for now. Try again in ten minutes, or contact me directly.',
  unavailable: 'The check isn’t working right now. Try again in a minute, or contact me directly.',
};

/** Empty when this site runs its own server. */
const apiUrl = process.env.NEXT_PUBLIC_FIT_API_URL ?? '';

async function requestFit(kind: FitKind, text: string): Promise<FitResult | FitError> {
  try {
    const response = await fetch(`${apiUrl}/api/fit/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, text }),
    });
    const body = await response.json();
    if (response.ok) return body as FitResult;
    return body.error in errors ? (body.error as FitError) : 'unavailable';
  } catch {
    return 'unavailable';
  }
}

export function FitCheck({ cvPath }: { cvPath: string }) {
  const [kind, setKind] = useState<FitKind>('match');
  const [texts, setTexts] = useState<Record<FitKind, string>>({ match: '', question: '' });
  const [working, setWorking] = useState(false);
  const [result, setResult] = useState<FitResult | null>(null);
  const [error, setError] = useState<FitError | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const mode = modes[kind];
  const text = texts[kind];
  const { min, max } = LIMITS[kind];

  async function run(question = text) {
    setWorking(true);
    setError(null);
    setResult(null);
    trackEvent(kind === 'match' ? 'Job match' : 'Question asked');
    const reply = await requestFit(kind, question.trim());
    setWorking(false);
    if (typeof reply === 'string') {
      setError(reply);
    } else {
      setResult(reply);
      requestAnimationFrame(() => reportRef.current?.focus({ preventScroll: true }));
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void run();
  }

  function askExample(question: string) {
    setTexts((current) => ({ ...current, question }));
    void run(question);
  }

  function switchTo(next: FitKind) {
    setKind(next);
    setResult(null);
    setError(null);
  }

  return (
    <div className={styles.panel}>
      <form onSubmit={submit}>
        <fieldset className={styles.modes} disabled={working}>
          <legend>What would you like to do?</legend>
          {(Object.keys(modes) as FitKind[]).map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="mode"
                value={option}
                checked={kind === option}
                onChange={() => switchTo(option)}
              />
              <span>{modes[option].tab}</span>
            </label>
          ))}
        </fieldset>

        <label htmlFor="fit-text" className={styles.label}>
          {mode.label}
        </label>
        <textarea
          id="fit-text"
          rows={kind === 'match' ? 8 : 3}
          value={text}
          maxLength={max}
          readOnly={working}
          onChange={(event) => setTexts((current) => ({ ...current, [kind]: event.target.value }))}
        />

        {kind === 'question' && (
          <ul className={styles.examples}>
            {examples.map((example) => (
              <li key={example}>
                <button type="button" disabled={working} onClick={() => askExample(example)}>
                  {example}
                </button>
              </li>
            ))}
          </ul>
        )}

        <button type="submit" className={styles.submit} disabled={working || text.trim().length < min}>
          {mode.button}
        </button>
      </form>

      <p role="status" className={styles.status} data-working={working}>
        {working && mode.working}
        {error && errors[error]}
      </p>

      {result && (
        <div ref={reportRef} tabIndex={-1} className={styles.report}>
          <FitReport result={result} cvPath={cvPath} />
        </div>
      )}
    </div>
  );
}
