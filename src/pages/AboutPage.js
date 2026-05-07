import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { TRAINERS, TIMELINE, GALLERY } from '../assets/data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CTABanner from '../components/sections/CTABanner';
import styles from './AboutPage.module.css';

function PageHero() {
  return (
    <div className={styles.hero}>
      <div
        className={styles.heroBg}
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1600&q=80)' }}
      />
      <div className={styles.heroOverlay} />
      <div className={`container ${styles.heroContent}`}>
        <div className="section-label">Who We Are</div>
        <h1 className={styles.heroTitle}>Our<br /><span>Story</span></h1>
      </div>
    </div>
  );
}

function BrandStory() {
  const { ref, inView } = useScrollAnimation();
  return (
    <section className={`section ${styles.story}`}>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.storyInner} ${inView ? styles.visible : ''}`}
        >
          <div>
            <div className="section-label">Brand Story</div>
            <h2 className="section-title">
              Born to <span>Break</span><br />Barriers
            </h2>
            <span className="gold-line" />
          </div>
          <div>
            <p className={styles.bodyText}>
              Triple was founded in 2012 by former national athlete Khaled Mansour. After years of training in
              substandard Egyptian gyms and experiencing the premium facilities of Europe and the US,
              Khaled returned to Cairo with a mission: build a world-class fitness brand on Egyptian soil.
            </p>
            <p className={styles.bodyText}>
              The first Triple branch opened in Zamalek with 800sqm, 6 staff, and zero compromises.
              Word spread fast. The quality of coaching, the atmosphere, the community — it was unlike
              anything Cairo had seen before.
            </p>
            <p className={styles.bodyText}>
              Today, Triple operates 8 branches, employs 200+ professionals, and has helped over
              50,000 members transform their bodies and lives. We are — and will always be — driven
              by the pursuit of excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  const { ref, inView } = useScrollAnimation();
  return (
    <section className={`section ${styles.mission}`}>
      <div className="container">
        <div
          ref={ref}
          className={`${styles.mvGrid} ${inView ? styles.visible : ''}`}
        >
          <div className={styles.mvCard}>
            <div className={styles.mvIcon}>🎯</div>
            <div className="section-label">Mission</div>
            <h3 className={styles.mvTitle}>Our Mission</h3>
            <p className={styles.mvText}>
              To make world-class fitness accessible to every Egyptian, empowering individuals to
              build stronger bodies, sharper minds, and more disciplined lives through science-backed
              training and elite coaching.
            </p>
          </div>
          <div className={styles.mvCard}>
            <div className={styles.mvIcon}>👁️</div>
            <div className="section-label">Vision</div>
            <h3 className={styles.mvTitle}>Our Vision</h3>
            <p className={styles.mvText}>
              To be the leading premium fitness brand in the Middle East — not just by size,
              but by the depth of impact we create in the lives of our members and in the culture
              of health and performance across the region.
            </p>
          </div>
          <div className={styles.mvCard}>
            <div className={styles.mvIcon}>💎</div>
            <div className="section-label">Values</div>
            <h3 className={styles.mvTitle}>Our Values</h3>
            <ul className={styles.mvValues}>
              {['Excellence in everything', 'Integrity above profit', 'Community over competition', 'Science-based approach', 'Relentless improvement'].map(v => (
                <li key={v}>
                  <span className={styles.valueDot} />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const { ref, inView } = useScrollAnimation();
  return (
    <section className={`section ${styles.timeline}`}>
      <div className="container">
        <div className={styles.tlHeader}>
          <div className="section-label">Our Journey</div>
          <h2 className="section-title">The Triple <span>Timeline</span></h2>
        </div>
        <div ref={ref} className={`${styles.tlList} ${inView ? styles.visible : ''}`}>
          {TIMELINE.map((item, i) => (
            <div
              key={item.year}
              className={styles.tlItem}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.tlYear}>{item.year}</div>
              <div className={styles.tlLine}>
                <div className={styles.tlDot} />
              </div>
              <div className={styles.tlContent}>
                <h4 className={styles.tlEvent}>{item.event}</h4>
                <p className={styles.tlDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [lightbox, setLightbox] = useState(null);
  const { ref, inView } = useScrollAnimation();
  return (
    <section className={`section ${styles.gallery}`}>
      <div className="container">
        <div className={styles.galHeader}>
          <div className="section-label">Gallery</div>
          <h2 className="section-title">Inside <span>Triple</span></h2>
        </div>
        <div ref={ref} className={`${styles.galGrid} ${inView ? styles.visible : ''}`}>
          {GALLERY.map((src, i) => (
            <div
              key={i}
              className={styles.galItem}
              style={{ transitionDelay: `${i * 0.07}s` }}
              onClick={() => setLightbox(src)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setLightbox(src)}
              aria-label={`Gallery image ${i + 1}`}
            >
              <img src={src} alt={`Triple Gym facility ${i + 1}`} loading="lazy" />
              <div className={styles.galOverlay}>
                <span className={styles.galIcon}>⊕</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className={styles.lightbox}
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button className={styles.lbClose} onClick={() => setLightbox(null)} aria-label="Close">✕</button>
          <img src={lightbox.replace('w=600', 'w=1200')} alt="Gallery full view" />
        </div>
      )}
    </section>
  );
}

function TrainersSection() {
  const { ref, inView } = useScrollAnimation();
  return (
    <section className={`section ${styles.trainers}`} id="trainers">
      <div className="container">
        <div className={styles.trainersHeader}>
          <div className="section-label">The Coaches</div>
          <h2 className="section-title">Meet Your <span>Champions</span></h2>
          <p className="section-subtitle">
            Every Triple trainer is hand-selected for expertise, passion, and the ability to
            transform your training experience.
          </p>
        </div>
        <div ref={ref} className={`${styles.trainersGrid} ${inView ? styles.visible : ''}`}>
          {TRAINERS.map((trainer, i) => (
            <div
              key={trainer.name}
              className={styles.trainerCard}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.trainerImg}>
                <img src={trainer.image} alt={trainer.name} loading="lazy" />
                <div className={styles.trainerImgOverlay} />
              </div>
              <div className={styles.trainerInfo}>
                <div className={styles.trainerCerts}>{trainer.certs}</div>
                <h3 className={styles.trainerName}>{trainer.name}</h3>
                <div className={styles.trainerTitle}>{trainer.title}</div>
                <div className={styles.trainerSpecialties}>
                  {trainer.specialties.map(s => (
                    <span key={s} className={styles.specialty}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Triple Gym | Our Story, Mission & Trainers</title>
        <meta name="description" content="Learn about Triple Gym's story, mission, and the elite coaches behind Egypt's premier fitness brand." />
      </Helmet>
      <div className="page-wrapper">
        <PageHero />
        <BrandStory />
        <MissionVision />
        <Timeline />
        <GallerySection />
        <TrainersSection />
        <CTABanner />
      </div>
    </>
  );
}
