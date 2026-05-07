import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { LOCATIONS } from '../assets/data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './LocationsPage.module.css';

export default function LocationsPage() {
  const [activeLocation, setActiveLocation] = useState(LOCATIONS[0]);
  const { ref, inView } = useScrollAnimation();

  return (
    <>
      <Helmet>
        <title>Locations | Triple Gym</title>
        <meta name="description" content="Find your nearest Triple Gym branch. Premium fitness facilities across Cairo." />
      </Helmet>
      <div className="page-wrapper">
        {/* Hero */}
        <div className={styles.hero}>
          <div
            className={styles.heroBg}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80)' }}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroContent}`}>
            <div className="section-label">Find Us</div>
            <h1 className={styles.heroTitle}>Our<br /><span>Branches</span></h1>
          </div>
        </div>

        {/* Locations Section */}
        <section className={`section ${styles.locSection}`}>
          <div className="container">
            <div ref={ref} className={`${styles.layout} ${inView ? styles.visible : ''}`}>
              {/* Sidebar */}
              <div className={styles.sidebar}>
                <div className="section-label">All Locations</div>
                <h2 className={styles.sidebarTitle}>
                  8 Branches<br /><span>Across Cairo</span>
                </h2>
                <div className={styles.locList}>
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      className={`${styles.locBtn} ${activeLocation.id === loc.id ? styles.locBtnActive : ''}`}
                      onClick={() => setActiveLocation(loc)}
                    >
                      <span className={styles.locBtnName}>{loc.name}</span>
                      <span className={styles.locBtnAddress}>{loc.address}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Detail Panel */}
              <div className={styles.detail} key={activeLocation.id}>
                <div className={styles.detailImg}>
                  <img src={activeLocation.image} alt={activeLocation.name} />
                </div>
                <div className={styles.detailInfo}>
                  <h3 className={styles.detailName}>{activeLocation.name}</h3>
                  <div className={styles.infoGrid}>
                    <div className={styles.infoItem}>
                      <span className={styles.infoIcon}>📍</span>
                      <div>
                        <div className={styles.infoLabel}>Address</div>
                        <div className={styles.infoVal}>{activeLocation.address}</div>
                      </div>
                    </div>
                    <div className={styles.infoItem}>
                      <span className={styles.infoIcon}>📞</span>
                      <div>
                        <div className={styles.infoLabel}>Phone</div>
                        <a href={`tel:${activeLocation.phone}`} className={styles.infoVal}>
                          {activeLocation.phone}
                        </a>
                      </div>
                    </div>
                    <div className={styles.infoItem}>
                      <span className={styles.infoIcon}>✉️</span>
                      <div>
                        <div className={styles.infoLabel}>Email</div>
                        <a href={`mailto:${activeLocation.email}`} className={styles.infoVal}>
                          {activeLocation.email}
                        </a>
                      </div>
                    </div>
                    <div className={styles.infoItem}>
                      <span className={styles.infoIcon}>🕐</span>
                      <div>
                        <div className={styles.infoLabel}>Hours</div>
                        <div className={styles.infoVal}>{activeLocation.hours}</div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.features}>
                    <div className={styles.featuresLabel}>Branch Features</div>
                    <div className={styles.featuresGrid}>
                      {activeLocation.features.map((f) => (
                        <span key={f} className={styles.featureTag}>✓ {f}</span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.detailActions}>
                    <a
                      href={`https://maps.google.com/?q=${activeLocation.lat},${activeLocation.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Get Directions
                    </a>
                    <a href="/contact" className="btn btn-outline">
                      Contact Branch
                    </a>
                  </div>
                </div>

                {/* Map embed placeholder */}
                <div className={styles.mapEmbed}>
                  <iframe
                    title={`Map for ${activeLocation.name}`}
                    src={`https://maps.google.com/maps?q=${activeLocation.lat},${activeLocation.lng}&z=15&output=embed`}
                    width="100%"
                    height="300"
                    style={{ border: 0, borderRadius: 8 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
