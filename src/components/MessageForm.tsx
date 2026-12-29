'use client';

import { useState } from 'react';
import { messageAbout, topics, type Topic } from '@/contact';
import { profile } from '@/content/profile';
import { ContactLinks } from './ContactLinks';
import styles from './MessageForm.module.css';

const hasContact = Boolean(profile.whatsApp || profile.email);

/** A ready-made message. Nothing is sent from here: the buttons open the visitor's own app. */
export function MessageForm() {
  const [topic, setTopic] = useState<Topic>('role');
  /** Null until the visitor changes the text, so picking a topic never overwrites their words. */
  const [edited, setEdited] = useState<string | null>(null);

  const { subject, about } = topics[topic];
  const message = edited ?? messageAbout(about);

  return (
    <div className={styles.card}>
      <fieldset className={styles.topics}>
        <legend>What is it about?</legend>
        {(Object.keys(topics) as Topic[]).map((option) => (
          <label key={option}>
            <input type="radio" name="topic" checked={topic === option} onChange={() => setTopic(option)} />
            <span>{topics[option].label}</span>
          </label>
        ))}
      </fieldset>

      <label htmlFor="message" className={styles.label}>
        Your message
      </label>
      <textarea id="message" rows={6} value={message} onChange={(event) => setEdited(event.target.value)} />

      <p className={styles.actions}>
        {hasContact ? (
          <ContactLinks subject={subject} message={message} />
        ) : (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener"
            onClick={() => void navigator.clipboard?.writeText(message).catch(() => {})}
          >
            Copy and open LinkedIn
          </a>
        )}
      </p>
    </div>
  );
}
