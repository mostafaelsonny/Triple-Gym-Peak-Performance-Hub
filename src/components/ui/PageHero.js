import React from 'react';
import styles from './PageHero.module.css';

/**
 * Full-bleed page hero for inner pages.
 * Props:
 *   imageUrl   {string}  – Background image URL
 *   label      {string}  – Small gold label above title
 *   titleLine1 {string}  – First line of heading
 *   titleLine2 {string}  – Second line of heading (rendered in gold)
 *   subtitle   {string}  – Optional body text
 *   height     {string}  – CSS height value (default '480px')
 */
export default function PageHero({
  imageUrl,
  label,
  titleLine1,
  titleLine2,
  subtitle,
  height = '480px',
}) {
  return (
    <div className={styles.hero} style={{ height }}>
      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label={`${titleLine1} ${titleLine2 || ''} hero image`}
      />
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        {label && <div className="section-label">{label}</div>}
        <h1 className={styles.title}>
          {titleLine1}
          {titleLine2 && (
            <>
              <br />
              <span className={styles.gold}>{titleLine2}</span>
            </>
          )}
        </h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}
