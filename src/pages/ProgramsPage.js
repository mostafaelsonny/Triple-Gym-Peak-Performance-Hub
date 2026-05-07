import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PROGRAMS } from '../assets/data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CTABanner from '../components/sections/CTABanner';
import styles from './ProgramsPage.module.css';

const PROGRAM_DETAILS = {
  strength: {
    highlights: [
      'Periodized 12-week strength programs',
      'Olympic lifting technique coaching',
      'Powerlifting meet preparation',
      'Custom hypertrophy splits',
      '1RM testing every 4 weeks',
    ],
    schedule: 'Mon, Wed, Fri — 7AM / 12PM / 6PM',
    level: 'All Levels',
    duration: '60–90 min sessions',
  },
  cardio: {
    highlights: [
      'HIIT protocols for maximum fat burn',
      'Metabolic conditioning circuits',
      'Treadmill, bike, and rower programs',
      'Heart-rate zone training',
      'Weekly body composition tracking',
    ],
    schedule: 'Daily — 6AM / 11AM / 5PM',
    level: 'Beginner to Advanced',
    duration: '45–60 min sessions',
  },
  crossfit: {
    highlights: [
      'Daily WODs scaled to your level',
      'Olympic lifting & gymnastics skill work',
      'Community-driven class atmosphere',
      'Competition prep program',
      'Open gym hours for extra practice',
    ],
    schedule: 'Mon–Sat — 6AM / 9AM / 6PM',
    level: 'Beginner to Elite',
    duration: '60 min sessions',
  },
  classes: {
    highlights: [
      '30+ weekly classes across formats',
      'Yoga, Pilates, Boxing, Spin, Zumba',
      'Small class sizes (max 15 students)',
      'Certified specialist instructors',
      'Beginner and advanced streams',
    ],
    schedule: 'Mon–Sun — Multiple times daily',
    level: 'All Levels',
    duration: '45–60 min sessions',
  },
  pt: {
    highlights: [
      '1-on-1 customized training sessions',
      'Full movement screening & assessment',
      'Periodized program updated monthly',
      'Nutrition plan integration',
      'Weekly check-in and progress photos',
    ],
    schedule: 'Flexible — By appointment',
    level: 'All Levels',
    duration: '60–90 min sessions',
  },
};

function ProgramCard({ prog, index }) {
  const { ref, inView } = useScrollAnimation(0.1);
  const details = PROGRAM_DETAILS[prog.id];

  return (
    <div
      ref={ref}
      id={prog.id}
      className={`${styles.programCard} ${inView ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.cardImg}>
        <img src={prog.image} alt={prog.title} loading="lazy" />
        <div className={styles.cardTag}>{prog.tag}</div>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{prog.title}</h3>
        <p className={styles.cardDesc}>{prog.desc}</p>

        <ul className={styles.highlights}>
          {details.highlights.map((h) => (
            <li key={h}>
              <span className={styles.checkIcon}>✓</span>
              {h}
            </li>
          ))}
        </ul>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Schedule</span>
            <span className={styles.metaVal}>{details.schedule}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Level</span>
            <span className={styles.metaVal}>{details.level}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Duration</span>
            <span className={styles.metaVal}>{details.duration}</span>
          </div>
        </div>

        <a href="/memberships" className="btn btn-primary">
          Join This Program
        </a>
      </div>
    </div>
  );
}

export default function ProgramsPage() {
  const { ref: headRef, inView: headIn } = useScrollAnimation();

  return (
    <>
      <Helmet>
        <title>Programs | Triple Gym</title>
        <meta name="description" content="Explore Triple Gym's elite training programs: Strength, Cardio, CrossFit, Group Classes, and Personal Training." />
      </Helmet>
      <div className="page-wrapper">
        {/* Hero */}
        <div className={styles.hero}>
          <div
            className={styles.heroBg}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1600&q=80)' }}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroContent}`}>
            <div className="section-label">Training</div>
            <h1 className={styles.heroTitle}>
              Our<br /><span>Programs</span>
            </h1>
          </div>
        </div>

        {/* Programs grid */}
        <section className={`section ${styles.programsSection}`}>
          <div className="container">
            <div
              ref={headRef}
              className={`${styles.header} ${headIn ? styles.headerVisible : ''}`}
            >
              <div className="section-label">Elite Training</div>
              <h2 className="section-title">
                Built to <span>Perform</span>
              </h2>
              <p className="section-subtitle">
                Whether you're a complete beginner or a seasoned athlete, Triple has a program
                engineered to elevate your performance to the next level.
              </p>
            </div>

            <div className={styles.programsGrid}>
              {PROGRAMS.map((prog, i) => (
                <ProgramCard key={prog.id} prog={prog} index={i} />
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </div>
    </>
  );
}
