import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section className={styles.cta} ref={ref}>
      <div className={styles.bg} />
      <div className={styles.overlay} />
      <div className={`container ${styles.content} ${inView ? styles.visible : ''}`}>
        <div className={styles.textBlock}>
          <div className="section-label">Limited Time Offer</div>
          <h2 className={styles.title}>
            Start Today.<br />
            <span className={styles.gold}>Zero Joining Fee.</span>
          </h2>
          <p className={styles.desc}>
            Join Triple this month and pay zero joining fees on any plan.
            Plus get your first nutrition consultation free.
          </p>
        </div>
        <div className={styles.actions}>
          <Link to="/memberships" className="btn btn-primary">
            Claim Your Offer
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Talk to Us
          </Link>
          <div className={styles.timer}>
            <span className={styles.timerLabel}>Offer ends in</span>
            <div className={styles.timerBlocks}>
              <div className={styles.timerBlock}><span>07</span><span>Days</span></div>
              <span className={styles.timerSep}>:</span>
              <div className={styles.timerBlock}><span>12</span><span>Hrs</span></div>
              <span className={styles.timerSep}>:</span>
              <div className={styles.timerBlock}><span>45</span><span>Min</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
