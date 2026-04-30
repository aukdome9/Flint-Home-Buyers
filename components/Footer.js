'use client';
import styles from './Footer.module.css';

const navLinks = ['Home', 'How It Works', 'Who We Help', 'FAQ', 'Get My Offer'];
const navHrefs = ['#home', '#how-it-works', '#who-we-help', '#faq', '#offer-form'];

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.amberLine} />
      <div className={styles.inner}>
        <div className="container">
          <div className={styles.columns}>
            {/* Logo */}
            <div className={styles.col}>
              <div className={styles.logoWrap}>
                <span className={styles.logoText}>FLINT HOUSE BUYERS</span>
              </div>
              <p className={styles.tagline}>Wholesale Real Estate · Austin, Texas</p>
            </div>

            {/* Nav */}
            <nav className={styles.col} aria-label="Footer navigation">
              <ul className={styles.navList}>
                {navLinks.map((link, i) => (
                  <li key={i}>
                    <a href={navHrefs[i]} className={styles.navLink}>{link}</a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className={styles.col}>
              <div className={styles.contactBlock}>
                <a href="tel:+15125550100" className={styles.contactLine}>(512) 555-0100</a>
                <a href="mailto:offers@flinthousebuyers.com" className={styles.contactLine}>offers@flinthousebuyers.com</a>
                <p className={styles.serviceArea}>
                  Serving all of Austin and surrounding Travis, Williamson, Hays, and Bastrop Counties
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className={styles.bottomBar}>
            <p className={styles.micro}>
              Flint House Buyers is a division of Flint Acquisitions LLC · Austin, TX · All rights reserved MMXXV
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
