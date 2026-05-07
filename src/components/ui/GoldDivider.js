import React from 'react';
import styles from './GoldDivider.module.css';

/**
 * Decorative gold horizontal divider.
 * Props:
 *   full  {boolean} – Full-width fade line vs. short block (default false = short)
 */
export default function GoldDivider({ full = false }) {
  return (
    <div
      className={`${styles.divider} ${full ? styles.full : styles.short}`}
      role="separator"
      aria-hidden="true"
    />
  );
}
