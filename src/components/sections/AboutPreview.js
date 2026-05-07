import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './AboutPreview.module.css';

export default function AboutPreview() {
  const { ref: imgRef, inView: imgIn } = useScrollAnimation();
  const { ref: textRef, inView: textIn } = useScrollAnimation();

  return (
    <section className={`section ${styles.about}`}>
      <div className={`container ${styles.inner}`}>
        {/* Image collage */}
        <div
          ref={imgRef}
          className={`${styles.imageBlock} ${imgIn ? styles.visible : ''}`}
        >
          <div className={styles.imgMain}>
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&q=80"
              alt="Triple Gym main floor"
              loading="lazy"
            />
          </div>
          <div className={styles.imgSecondary}>
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80"
              alt="Personal training at Triple"
              loading="lazy"
            />
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeNum}>12</span>
            <span className={styles.badgeText}>Years of<br />Excellence</span>
          </div>
        </div>

        {/* Text content */}
        <div
          ref={textRef}
          className={`${styles.textBlock} ${textIn ? styles.visible : ''}`}
        >
          <div className="section-label">About Triple</div>
          <h2 className="section-title">
            More Than a Gym.<br />
            <span>A Movement.</span>
          </h2>
          <span className="gold-line" />
          <p className="section-subtitle">
            Triple was born in 2012 with a single conviction: Egyptian fitness deserved better.
            Better equipment, better coaching, better community. Today, with 8 branches and 15,000 active
            members, we've proven that conviction right.
          </p>
          <p className={styles.bodyText}>
            We don't just offer gym memberships — we offer transformations. Every program, every coach,
            every square meter of our facilities is designed to pull you beyond your limits and into the
            best version of yourself.
          </p>
          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <span className={styles.pillarIcon}>⚡</span>
              <span className={styles.pillarLabel}>Elite Facilities</span>
            </div>
            <div className={styles.pillar}>
              <span className={styles.pillarIcon}>🏆</span>
              <span className={styles.pillarLabel}>Certified Coaches</span>
            </div>
            <div className={styles.pillar}>
              <span className={styles.pillarIcon}>💪</span>
              <span className={styles.pillarLabel}>Proven Results</span>
            </div>
          </div>
          <Link to="/about" className="btn btn-gold-outline">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
