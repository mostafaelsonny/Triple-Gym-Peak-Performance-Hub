import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './ContactPage.module.css';

const CONTACT_INFO = [
  { icon: '📞', label: 'Phone', value: '+20 2 1234 5678', href: 'tel:+20212345678' },
  { icon: '✉️', label: 'Email', value: 'info@triplegym.com', href: 'mailto:info@triplegym.com' },
  { icon: '📍', label: 'HQ', value: '15 Hassan Sabri St., Zamalek, Cairo', href: '#' },
];

const HOURS = [
  { days: 'Monday – Friday', hours: '6:00 AM – 12:00 AM' },
  { days: 'Saturday', hours: '7:00 AM – 11:00 PM' },
  { days: 'Sunday', hours: '8:00 AM – 10:00 PM' },
  { days: 'Public Holidays', hours: '9:00 AM – 6:00 PM' },
];

const SOCIAL = [
  { name: 'Instagram', handle: '@triplegym.eg', href: '#', icon: 'IG' },
  { name: 'Facebook', handle: 'Triple Gym Egypt', href: '#', icon: 'FB' },
  { name: 'YouTube', handle: 'Triple Gym', href: '#', icon: 'YT' },
  { name: 'TikTok', handle: '@triplegym', href: '#', icon: 'TK' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useScrollAnimation();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact | Triple Gym</title>
        <meta name="description" content="Get in touch with Triple Gym. Visit us, call us, or drop us a message." />
      </Helmet>
      <div className="page-wrapper">
        {/* Hero */}
        <div className={styles.hero}>
          <div
            className={styles.heroBg}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&q=80)' }}
          />
          <div className={styles.heroOverlay} />
          <div className={`container ${styles.heroContent}`}>
            <div className="section-label">Get in Touch</div>
            <h1 className={styles.heroTitle}>
              Contact<br /><span>Us</span>
            </h1>
          </div>
        </div>

        {/* Main contact section */}
        <section className={`section ${styles.contactSection}`}>
          <div className="container">
            <div
              ref={ref}
              className={`${styles.layout} ${inView ? styles.visible : ''}`}
            >
              {/* Left panel */}
              <div className={styles.infoPanel}>
                <div className="section-label">Talk to Us</div>
                <h2 className={styles.infoTitle}>
                  We're Here<br /><span>For You</span>
                </h2>
                <p className={styles.infoDesc}>
                  Whether you want to inquire about membership, book a tour, get a program consultation,
                  or just ask a question — we'd love to hear from you.
                </p>

                <div className={styles.contactItems}>
                  {CONTACT_INFO.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={styles.contactItem}
                    >
                      <span className={styles.contactIcon}>{item.icon}</span>
                      <div>
                        <div className={styles.contactLabel}>{item.label}</div>
                        <div className={styles.contactValue}>{item.value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                <div className={styles.hours}>
                  <h3 className={styles.hoursTitle}>Working Hours</h3>
                  {HOURS.map((h) => (
                    <div key={h.days} className={styles.hoursRow}>
                      <span className={styles.hoursDays}>{h.days}</span>
                      <span className={styles.hoursTime}>{h.hours}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.social}>
                  <h3 className={styles.socialTitle}>Follow Us</h3>
                  <div className={styles.socialLinks}>
                    {SOCIAL.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        className={styles.socialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className={styles.socialIcon}>{s.icon}</span>
                        <div>
                          <div className={styles.socialName}>{s.name}</div>
                          <div className={styles.socialHandle}>{s.handle}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form panel */}
              <div className={styles.formPanel}>
                {submitted ? (
                  <div className={styles.successCard}>
                    <div className={styles.successIcon}>✓</div>
                    <h3>Message Sent!</h3>
                    <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                    <button
                      className="btn btn-gold-outline"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className={styles.formHeader}>
                      <h3 className={styles.formTitle}>Send a Message</h3>
                      <p className={styles.formSubtitle}>Fill in the form and we'll be in touch shortly.</p>
                    </div>
                    <form className={styles.form} onSubmit={handleSubmit}>
                      <div className={styles.formRow}>
                        <div className="form-group">
                          <label className="form-label">Name *</label>
                          <input name="name" type="text" className="form-input" placeholder="Your name" required onChange={handleChange} />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Email *</label>
                          <input name="email" type="email" className="form-input" placeholder="your@email.com" required onChange={handleChange} />
                        </div>
                      </div>
                      <div className={styles.formRow}>
                        <div className="form-group">
                          <label className="form-label">Phone</label>
                          <input name="phone" type="tel" className="form-input" placeholder="+20 1XX XXX XXXX" onChange={handleChange} />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Subject *</label>
                          <select name="subject" className="form-select" required onChange={handleChange}>
                            <option value="">Choose topic</option>
                            <option>Membership Inquiry</option>
                            <option>Personal Training</option>
                            <option>Franchise</option>
                            <option>Group Classes</option>
                            <option>Careers</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Message *</label>
                        <textarea name="message" className="form-textarea" placeholder="How can we help you?" required onChange={handleChange} />
                      </div>
                      <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                        Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <div className={styles.mapSection}>
          <iframe
            title="Triple Gym HQ Map"
            src="https://maps.google.com/maps?q=30.0644,31.2196&z=15&output=embed"
            width="100%"
            height="450"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </>
  );
}
