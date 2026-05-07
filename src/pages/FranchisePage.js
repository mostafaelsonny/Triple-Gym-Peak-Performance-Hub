import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FRANCHISE_BENEFITS } from '../assets/data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './FranchisePage.module.css';

const INVESTMENT = [
  { label: 'Initial Franchise Fee', value: 'EGP 1.2M' },
  { label: 'Estimated Setup Cost', value: 'EGP 3–8M' },
  { label: 'Minimum Space Required', value: '800 sqm' },
  { label: 'Royalty Fee', value: '5% of revenue' },
  { label: 'Average Break-Even', value: '18–24 months' },
  { label: 'Contract Duration', value: '7 years (renewable)' },
];

export default function FranchisePage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', city: '', capital: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useScrollAnimation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Franchise | Triple Gym</title>
        <meta name="description" content="Own a Triple Gym franchise. Join Egypt's premier fitness brand and build a high-ROI business." />
      </Helmet>
      <div className="page-wrapper">
        {/* Hero */}
        <div className={styles.hero}>
          <div
            className={styles.heroBg}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1600&q=80)' }}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroContent}`}>
            <div className="section-label">Business Opportunity</div>
            <h1 className={styles.heroTitle}>
              Own a<br /><span>Triple</span>
            </h1>
            <p className={styles.heroSub}>
              Join Egypt's fastest-growing premium fitness franchise network.
            </p>
          </div>
        </div>

        {/* Intro */}
        <section className={`section ${styles.intro}`}>
          <div className="container">
            <div ref={ref} className={`${styles.introInner} ${inView ? styles.visible : ''}`}>
              <div>
                <div className="section-label">The Opportunity</div>
                <h2 className="section-title">
                  Build Your <span>Empire</span>
                </h2>
                <span className="gold-line" />
                <p className={styles.introText}>
                  The Egyptian fitness market is booming. With rising health consciousness,
                  a growing middle class, and massive under-supply of premium facilities outside Cairo,
                  now is the perfect time to plant your flag.
                </p>
                <p className={styles.introText}>
                  Triple's franchise model gives you a turnkey business: brand recognition,
                  operational systems, supplier networks, training programs, and marketing support —
                  everything you need to succeed from day one.
                </p>
              </div>
              <div className={styles.introStats}>
                <div className={styles.introStat}>
                  <span className={styles.introStatNum}>+40%</span>
                  <span className={styles.introStatLabel}>Egyptian fitness market growth (2020–2024)</span>
                </div>
                <div className={styles.introStat}>
                  <span className={styles.introStatNum}>3M+</span>
                  <span className={styles.introStatLabel}>Potential gym members in Greater Cairo</span>
                </div>
                <div className={styles.introStat}>
                  <span className={styles.introStatNum}>24mo</span>
                  <span className={styles.introStatLabel}>Average franchise break-even period</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Investment breakdown */}
        <section className={`section ${styles.investment}`}>
          <div className="container">
            <div className={styles.investHeader}>
              <div className="section-label">Investment</div>
              <h2 className="section-title">The Numbers</h2>
            </div>
            <div className={styles.investGrid}>
              {INVESTMENT.map((item) => (
                <div key={item.label} className={styles.investItem}>
                  <span className={styles.investLabel}>{item.label}</span>
                  <span className={styles.investValue}>{item.value}</span>
                </div>
              ))}
            </div>
            <p className={styles.investNote}>
              * Estimates vary based on location, size, and market conditions. Contact us for a personalized feasibility study.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className={`section ${styles.benefits}`}>
          <div className="container">
            <div className={styles.benefitsHeader}>
              <div className="section-label">Why Triple?</div>
              <h2 className="section-title">
                What You <span>Get</span>
              </h2>
            </div>
            <div className={styles.benefitsGrid}>
              {FRANCHISE_BENEFITS.map((b, i) => (
                <div key={i} className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>{b.icon}</div>
                  <h3 className={styles.benefitTitle}>{b.title}</h3>
                  <p className={styles.benefitDesc}>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact form */}
        <section className={`section ${styles.formSection}`}>
          <div className="container">
            <div className={styles.formLayout}>
              <div>
                <div className="section-label">Get Started</div>
                <h2 className="section-title">
                  Express<br /><span>Interest</span>
                </h2>
                <p className={styles.formIntro}>
                  Fill in the form and our franchise development team will contact you within 48 hours.
                </p>
                <div className={styles.process}>
                  {['Submit inquiry', 'Discovery call', 'Feasibility review', 'Site selection', 'Agreement & Launch'].map((step, i) => (
                    <div key={i} className={styles.processStep}>
                      <span className={styles.processNum}>0{i + 1}</span>
                      <span className={styles.processLabel}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.formCard}>
                {submitted ? (
                  <div className={styles.successMsg}>
                    <div className={styles.successIcon}>✓</div>
                    <h3>Application Received!</h3>
                    <p>Our franchise team will be in touch within 48 hours. Welcome to the Triple family.</p>
                  </div>
                ) : (
                  <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.formRow}>
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input name="name" type="text" className="form-input" placeholder="Your full name" required onChange={handleChange} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input name="email" type="email" className="form-input" placeholder="your@email.com" required onChange={handleChange} />
                      </div>
                    </div>
                    <div className={styles.formRow}>
                      <div className="form-group">
                        <label className="form-label">Phone *</label>
                        <input name="phone" type="tel" className="form-input" placeholder="+20 10X XXX XXXX" required onChange={handleChange} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Target City</label>
                        <input name="city" type="text" className="form-input" placeholder="e.g. Alexandria" onChange={handleChange} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Available Capital (EGP)</label>
                      <select name="capital" className="form-select" onChange={handleChange}>
                        <option value="">Select range</option>
                        <option>1M – 3M</option>
                        <option>3M – 6M</option>
                        <option>6M – 10M</option>
                        <option>10M+</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Tell Us About Yourself</label>
                      <textarea name="message" className="form-textarea" placeholder="Background, experience, goals..." onChange={handleChange} />
                    </div>
                    <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                      Submit Application
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
