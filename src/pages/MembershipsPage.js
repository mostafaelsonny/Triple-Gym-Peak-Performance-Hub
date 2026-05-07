import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MEMBERSHIP_PLANS, MEMBERSHIP_FAQ } from '../assets/data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CTABanner from '../components/sections/CTABanner';
import styles from './MembershipsPage.module.css';

function PricingCard({ plan, index }) {
  const { ref, inView } = useScrollAnimation(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.planCard} ${plan.popular ? styles.planPopular : ''} ${inView ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {plan.popular && <div className={styles.popularBadge}>Most Popular</div>}
      <div className={styles.planHeader}>
        <div className={styles.planName}>{plan.name}</div>
        <div className={styles.planTagline}>{plan.tagline}</div>
        <div className={styles.planPriceRow}>
          <span className={styles.planCurrency}>EGP</span>
          <span className={styles.planPrice}>{plan.price}</span>
          <span className={styles.planPeriod}>/{plan.period}</span>
        </div>
      </div>
      <ul className={styles.featureList}>
        {plan.features.map((f) => (
          <li
            key={f.label}
            className={`${styles.featureItem} ${!f.included ? styles.featureExcluded : ''}`}
          >
            <span className={styles.featureCheck}>
              {f.included ? '✓' : '✗'}
            </span>
            {f.label}
          </li>
        ))}
      </ul>
      <a
        href="./AboutPage.js"
        className={`btn ${plan.popular ? 'btn-primary' : 'btn-gold-outline'} ${styles.planCta}`}
      >
        Choose {plan.name}
      </a>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`}>
      <button
        className={styles.faqQuestion}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className={styles.faqIcon}>{open ? '−' : '+'}</span>
      </button>
      <div
        className={styles.faqAnswer}
        aria-hidden={!open}
        style={{ maxHeight: open ? '200px' : '0' }}
      >
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function MembershipsPage() {
  const { ref: headRef, inView: headIn } = useScrollAnimation();
  const { ref: faqRef, inView: faqIn } = useScrollAnimation();

  return (
    <>
      <Helmet>
        <title>Memberships | Triple Gym</title>
        <meta name="description" content="Choose your Triple Gym membership plan. Basic, Premium, and VIP options starting from EGP 499/month." />
      </Helmet>
      <div className="page-wrapper">
        {/* Page hero */}
        <div className={styles.hero}>
          <div
            className={styles.heroBg}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1549476464-37392f717541?w=1600&q=80)' }}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroContent}`}>
            <div className="section-label">Pricing</div>
            <h1 className={styles.heroTitle}>
              Choose Your<br /><span>Plan</span>
            </h1>
          </div>
        </div>

        {/* Plans */}
        <section className={`section ${styles.plansSection}`}>
          <div className="container">
            <div
              ref={headRef}
              className={`${styles.planHeader} ${headIn ? styles.headerVisible : ''}`}
            >
              <div className="section-label">Memberships</div>
              <h2 className="section-title">
                Invest in Your<br /><span>Transformation</span>
              </h2>
              <p className="section-subtitle">
                Every plan includes access to our world-class facilities, group fitness classes,
                and expert guidance. Choose the level of support that matches your ambition.
              </p>
            </div>

            <div className={styles.plansGrid}>
              {MEMBERSHIP_PLANS.map((plan, i) => (
                <PricingCard key={plan.id} plan={plan} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Comparison note */}
        <section className={`section ${styles.noteSection}`}>
          <div className="container">
            <div className={styles.note}>
              <span className={styles.noteIcon}>💡</span>
              <div>
                <strong className={styles.noteTitle}>Not sure which plan is right for you?</strong>
                <p className={styles.noteText}>
                  Book a free 30-minute gym tour and consultation. Our team will assess your goals and
                  recommend the perfect plan for your lifestyle and budget.
                </p>
              </div>
              <a href="/contact" className="btn btn-gold-outline">Book Free Consult</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`section ${styles.faqSection}`}>
          <div className="container">
            <div
              ref={faqRef}
              className={`${styles.faqInner} ${faqIn ? styles.faqVisible : ''}`}
            >
              <div className={styles.faqLeft}>
                <div className="section-label">FAQ</div>
                <h2 className="section-title">
                  Your Questions<br /><span>Answered</span>
                </h2>
                <p className="section-subtitle">
                  Can't find your answer? Contact our team — we're here to help.
                </p>
                <a href="/contact" className="btn btn-gold-outline" style={{ marginTop: 24 }}>
                  Contact Us
                </a>
              </div>
              <div className={styles.faqRight}>
                {MEMBERSHIP_FAQ.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </div>
    </>
  );
}
