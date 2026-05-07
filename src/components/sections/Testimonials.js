import React, { useState } from 'react';
import { TESTIMONIALS } from '../../assets/data/siteData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './Testimonials.module.css';

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={styles.star} aria-hidden>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useScrollAnimation();

  const prev = () => setActive((a) => (a === 0 ? TESTIMONIALS.length - 1 : a - 1));
  const next = () => setActive((a) => (a === TESTIMONIALS.length - 1 ? 0 : a + 1));

  const t = TESTIMONIALS[active];

  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.bgImg}>
        <img
          src="https://images.unsplash.com/photo-1549476464-37392f717541?w=1600&q=60"
          alt=""
          aria-hidden="true"
        />
      </div>
      <div className={styles.overlay} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          ref={ref}
          className={`${styles.header} ${inView ? styles.headerVisible : ''}`}
        >
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">
            Real Members.<br />
            <span>Real Results.</span>
          </h2>
        </div>

        <div className={styles.carousel}>
          {/* Side thumbnails */}
          <div className={styles.thumbs}>
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                className={`${styles.thumb} ${i === active ? styles.thumbActive : ''}`}
                onClick={() => setActive(i)}
                aria-label={`View testimonial from ${t.name}`}
              >
                <img src={t.avatar} alt={t.name} />
              </button>
            ))}
          </div>

          {/* Main card */}
          <div className={styles.card} key={active}>
            <div className={styles.quoteIcon}>"</div>
            <Stars count={t.stars} />
            <blockquote className={styles.quote}>{t.text}</blockquote>
            <div className={styles.resultBadge}>🏆 {t.result}</div>
            <div className={styles.author}>
              <img src={t.avatar} alt={t.name} className={styles.avatar} />
              <div>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.role}>{t.role}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className={styles.nav}>
            <button
              className={styles.navBtn}
              onClick={prev}
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className={styles.dots}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              className={styles.navBtn}
              onClick={next}
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
