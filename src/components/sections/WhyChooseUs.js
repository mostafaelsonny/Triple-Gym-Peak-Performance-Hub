import React from 'react';
import { WHY_CHOOSE_US } from '../../assets/data/siteData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './WhyChooseUs.module.css';

function FeatureCard({ icon, title, desc, index }) {
  const { ref, inView } = useScrollAnimation(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.card} ${inView ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.iconWrap}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  const { ref: headRef, inView: headIn } = useScrollAnimation();

  return (
    <section className={`section ${styles.why}`}>
      {/* Background pattern */}
      <div className={styles.bgPattern} aria-hidden="true" />

      <div className="container">
        <div
          ref={headRef}
          className={`${styles.header} ${headIn ? styles.headerVisible : ''}`}
        >
          <div className="section-label">Why Triple</div>
          <h2 className="section-title">
            The Triple<br />
            <span>Difference</span>
          </h2>
          <p className="section-subtitle">
            We've built every detail of the Triple experience around one goal: getting you the best possible results.
          </p>
        </div>

        <div className={styles.grid}>
          {WHY_CHOOSE_US.map((item, i) => (
            <FeatureCard key={i} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
