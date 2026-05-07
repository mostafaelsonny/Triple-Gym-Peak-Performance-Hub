import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../../assets/data/siteData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './ProgramsOverview.module.css';

export default function ProgramsOverview() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useScrollAnimation();

  return (
    <section className={`section ${styles.programs}`}>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.header} ${inView ? styles.visible : ''}`}
        >
          <div className="section-label">What We Offer</div>
          <h2 className="section-title">
            <span>Elite</span> Programs<br />Built for Results
          </h2>
        </div>

        <div className={styles.layout}>
          {/* Tab list */}
          <div className={styles.tabList} role="tablist" aria-label="Programs">
            {PROGRAMS.map((prog, i) => (
              <button
                key={prog.id}
                role="tab"
                aria-selected={i === active}
                className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabNum}>0{i + 1}</span>
                <span className={styles.tabTitle}>{prog.title}</span>
                <span className={styles.tabArrow}>→</span>
              </button>
            ))}
          </div>

          {/* Active program display */}
          <div className={styles.display} key={active}>
            <div className={styles.displayImg}>
              <img
                src={PROGRAMS[active].image}
                alt={PROGRAMS[active].title}
              />
              <div className={styles.displayTag}>
                {PROGRAMS[active].tag}
              </div>
            </div>
            <div className={styles.displayContent}>
              <div className="section-label">{PROGRAMS[active].tag}</div>
              <h3 className={styles.displayTitle}>{PROGRAMS[active].title}</h3>
              <p className={styles.displayDesc}>{PROGRAMS[active].desc}</p>
              <Link to="/programs" className="btn btn-primary">
                View Program
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
