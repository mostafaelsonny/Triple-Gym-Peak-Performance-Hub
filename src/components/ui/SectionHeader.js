import React from 'react';
import styles from './SectionHeader.module.css';

/**
 * Reusable section header with label, title, optional subtitle.
 * Props:
 *   label      {string}  – Small uppercase label above title
 *   title      {string}  – Main heading (supports inline HTML for <span> gold)
 *   subtitle   {string}  – Optional body text below title
 *   align      {string}  – 'left' (default) | 'center'
 *   light      {boolean} – Use lighter subtitle color (default false)
 */
export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  return (
    <div
      className={`${styles.header} ${align === 'center' ? styles.center : ''}`}
    >
      {label && <div className="section-label">{label}</div>}
      <h2
        className="section-title"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <span className="gold-line" />
      {subtitle && (
        <p className={`section-subtitle ${light ? styles.light : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
