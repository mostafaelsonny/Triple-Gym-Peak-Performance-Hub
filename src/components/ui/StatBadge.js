import React from 'react';
import styles from './StatBadge.module.css';

/**
 * Gold stat badge — number + label.
 * Props:
 *   number {string} – The stat number (e.g. "15K+")
 *   label  {string} – Description below number
 *   size   {string} – 'sm' | 'md' | 'lg' (default 'md')
 */
export default function StatBadge({ number, label, size = 'md' }) {
  return (
    <div className={`${styles.badge} ${styles[size]}`}>
      <span className={styles.number}>{number}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
