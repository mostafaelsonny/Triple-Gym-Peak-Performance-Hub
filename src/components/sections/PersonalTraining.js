import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './PersonalTraining.module.css';

const FEATURES = [
  { num: '01', title: 'Personalized Assessment', desc: 'In-depth evaluation of your fitness level, goals, body composition, and movement patterns.' },
  { num: '02', title: 'Custom Program Design', desc: 'A fully tailored training plan that evolves with your progress — no generic templates.' },
  { num: '03', title: 'Nutrition Integration', desc: 'Combine your training with a personalized nutrition strategy for accelerated results.' },
  { num: '04', title: 'Progress Tracking', desc: 'Regular milestone check-ins, body composition scans, and performance benchmarks.' },
];

export default function PersonalTraining() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section className={`section ${styles.pt}`}>
      <div className="container">
        <div className={`${styles.inner} ${inView ? styles.visible : ''}`} ref={ref}>
          {/* Image */}
          <div className={styles.imageWrap}>
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
              alt="Personal Training at Triple Gym"
              loading="lazy"
            />
            <div className={styles.imageOverlay} />
            <div className={styles.imageCard}>
              <div className={styles.cardStat}>
                <span className={styles.cardStatNum}>95%</span>
                <span className={styles.cardStatLabel}>Goal Achievement Rate</span>
              </div>
              <div className={styles.cardDivider} />
              <div className={styles.cardStat}>
                <span className={styles.cardStatNum}>12K+</span>
                <span className={styles.cardStatLabel}>Sessions Completed</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={styles.content}>
            <div className="section-label">Personal Training</div>
            <h2 className="section-title">
              Your Coach.<br />
              Your Plan.<br />
              <span>Your Results.</span>
            </h2>
            <span className="gold-line" />
            <p className="section-subtitle">
              Stop guessing. Our certified personal trainers build a system specifically for you —
              then stand beside you every rep of the way.
            </p>

            <div className={styles.features}>
              {FEATURES.map((f) => (
                <div key={f.num} className={styles.feature}>
                  <span className={styles.featureNum}>{f.num}</span>
                  <div>
                    <h4 className={styles.featureTitle}>{f.title}</h4>
                    <p className={styles.featureDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <Link to="/memberships" className="btn btn-primary">
                Book a Session
              </Link>
              <Link to="/programs" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
