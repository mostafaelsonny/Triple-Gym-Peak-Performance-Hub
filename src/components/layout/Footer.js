import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Company: [
    { label: 'About Triple', path: '/about' },
    { label: 'Our Trainers', path: '/about#trainers' },
    { label: 'Careers', path: '/contact' },
    { label: 'Press', path: '/contact' },
    { label: 'Franchise', path: '/franchise' },
  ],
  Programs: [
    { label: 'Strength Training', path: '/programs' },
    { label: 'CrossFit', path: '/programs' },
    { label: 'Group Classes', path: '/programs' },
    { label: 'Personal Training', path: '/programs' },
    { label: 'Cardio & Conditioning', path: '/programs' },
  ],
  Memberships: [
    { label: 'Basic Plan', path: '/memberships' },
    { label: 'Premium Plan', path: '/memberships' },
    { label: 'VIP Plan', path: '/memberships' },
    { label: 'Corporate', path: '/memberships' },
    { label: 'Student Discount', path: '/memberships' },
  ],
};

const SOCIAL = [
  { name: 'Instagram', href: 'https://instagram.com', icon: 'IG' },
  { name: 'Facebook', href: 'https://facebook.com', icon: 'FB' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'YT' },
  { name: 'TikTok', href: 'https://tiktok.com', icon: 'TK' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Main footer content */}
      <div className={`container ${styles.main}`}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoTriple}>TRIPLE</span>
            <span className={styles.logoGym}>GYM</span>
          </Link>
          <p className={styles.tagline}>
            Where champions are built. Elevate your performance with Egypt's most premium fitness experience.
          </p>
          <div className={styles.social}>
            {SOCIAL.map(s => (
              <a
                key={s.name}
                href={s.href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <div className={styles.contact}>
            <a href="tel:+2021234567890" className={styles.contactItem}>
              📞 +20 2 1234 5678
            </a>
            <a href="mailto:info@triplegym.com" className={styles.contactItem}>
              ✉️ info@triplegym.com
            </a>
            <span className={styles.contactItem}>
              📍 Cairo, Egypt
            </span>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <div key={group} className={styles.linkCol}>
            <h3 className={styles.colTitle}>{group}</h3>
            <ul className={styles.linkList}>
              {links.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter column */}
        <div className={styles.newsletterCol}>
          <h3 className={styles.colTitle}>Stay in the Loop</h3>
          <p className={styles.newsletterText}>
            Get exclusive offers, training tips, and event news delivered to your inbox.
          </p>
          <form className={styles.newsletterForm} onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className={`form-input ${styles.emailInput}`}
              aria-label="Email for newsletter"
            />
            
            
              <a href='./Contact' className={`btn btn-primary ${styles.subscribeBtn}`}>Subscribe</a>
              
            
          </form>
          <div className={styles.appBadges}>
            <span className={styles.badge}>App Store</span>
            <span className={styles.badge}>Google Play</span>
          </div>
        </div>
      </div>

      {/* Gold line */}
      <div className="gold-divider" />

      {/* Bottom bar */}
      <div className={`container ${styles.bottom}`}>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Triple Gym. All rights reserved.
        </p>
        <div className={styles.legal}>
          <a href="#" className={styles.legalLink}>Privacy Policy</a>
          <a href="#" className={styles.legalLink}>Terms of Service</a>
          <a href="#" className={styles.legalLink}>Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
