import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './HeroSection.module.css';

const STATS = [
  { number: '15K+', label: 'Active Members' },
  { number: '8', label: 'Branches' },
  { number: '50+', label: 'Expert Trainers' },
  { number: '12', label: 'Years of Excellence' },
];

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Background */}
      <div className={styles.bg} />
      <div className={styles.bgOverlay} />

      {/* Decorative lines */}
      <div className={styles.decorLine1} />
      <div className={styles.decorLine2} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={`${styles.textBlock} ${loaded ? styles.loaded : ''}`}>
          <div className={`section-label ${styles.label}`}>
            Egypt's #1 Premium Gym
          </div>

          <h1 className={styles.headline}>
            <span className={styles.headlineTop}>FORGE</span>
            <span className={styles.headlineMid}>YOUR</span>
            <span className={styles.headlineBot}>LEGACY</span>
          </h1>

          <p className={styles.subheadline}>
            Elite coaching. World-class equipment. A community built on results.
            Triple is where your transformation begins.
          </p>

          <div className={styles.ctas}>
            <Link to="/memberships" className={`btn btn-primary ${styles.ctaPrimary}`}>
              Join Now
            </Link>
            <Link to="/programs" className={`btn btn-outline ${styles.ctaSecondary}`}>
              Explore Programs
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className={`container ${styles.statsInner}`}>
          {STATS.map((stat, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statNumber}>{stat.number}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
