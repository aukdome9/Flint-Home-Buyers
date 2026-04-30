'use client';

import Link from 'next/link';
import ServiceAreaMap from './ServiceAreaMap';

export default function Footer() {
  const currentYear = 'MMXXVI';

  const mainLinks = [
    { href: '/', label: 'Home' },
    { href: '/how-it-works/', label: 'How It Works' },
    { href: '/who-we-help/', label: 'Who We Help' },
    { href: '/about/', label: 'About' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/get-my-offer/', label: 'Get My Offer' },
    { href: '/compramos-tu-casa/', label: 'Compramos Tu Casa' },
  ];

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--flint-black)',
        borderTop: '2px solid var(--ember-amber)',
        paddingTop: '4rem',
        paddingBottom: '2rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem',
          }}
        >
          {/* Left col — Brand */}
          <div>
            <Link href="/" aria-label="Flint House Buyers — Home">
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.4rem',
                  letterSpacing: '0.12em',
                  marginBottom: '0.5rem',
                }}
              >
                <span style={{ color: 'var(--ember-amber)' }}>FLINT</span>
                <span style={{ color: 'var(--white)' }}> HOUSE BUYERS</span>
              </div>
            </Link>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--flint-stone)',
                letterSpacing: '0.08em',
                marginBottom: '1.5rem',
              }}
            >
              Wholesale Real Estate · Austin, Texas
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '1rem',
                color: 'var(--ash)',
                lineHeight: '1.6',
                maxWidth: '280px',
              }}
            >
              &ldquo;Austin born. Austin bought.&rdquo;
            </p>
          </div>

          {/* Center col — Nav links */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--ember-amber)',
                marginBottom: '1.25rem',
              }}
            >
              Navigation
            </p>
            <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {mainLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="footer-nav-link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right col — Contact */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--ember-amber)',
                marginBottom: '1.25rem',
              }}
            >
              Contact
            </p>
            <a
              href="tel:512-894-6038"
              id="footer-phone"
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.1rem',
                color: 'var(--ember-amber)',
                letterSpacing: '0.06em',
                marginBottom: '0.75rem',
              }}
            >
              512-894-6038
            </a>
            <a
              href="mailto:treyvion@flinthomebuyer.com"
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--flint-stone)',
                marginBottom: '1.5rem',
              }}
            >
              treyvion@flinthomebuyer.com
            </a>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontSize: '0.875rem',
                color: 'var(--ash)',
                lineHeight: '1.6',
              }}
            >
              Serving Travis, Williamson, Hays, and Bastrop Counties
            </p>

            <ServiceAreaMap />
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(58,54,50,0.5)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--ash)',
              letterSpacing: '0.04em',
            }}
          >
            Flint House Buyers is a division of Flint Acquisitions LLC · Austin, TX · Founded by Treyvion Ojeda · All rights reserved {currentYear}
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link
              href="/faq/"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--ash)',
              }}
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
