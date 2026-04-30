'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/how-it-works/', label: 'How It Works' },
  { href: '/who-we-help/', label: 'Who We Help' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      role="banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(10,10,10,0.97)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(196,142,52,0.2)' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background 300ms ease, border-bottom 300ms ease',
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Flint House Buyers — Home"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '0.15em',
            color: 'var(--white)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span style={{ color: 'var(--ember-amber)' }}>FLINT</span>
          <span>&nbsp;HOUSE BUYERS</span>
        </Link>

        {/* Desktop nav */}
        <ul
          role="list"
          className="hide-mobile"
          style={{
            display: 'flex',
            gap: '2rem',
            listStyle: 'none',
            alignItems: 'center',
          }}
        >
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="nav-link"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/get-my-offer/" className="btn-primary" style={{ padding: '0.6rem 1.25rem' }}>
              Get My Offer
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="hide-desktop"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--white)',
            fontSize: '1.5rem',
            padding: '0.5rem',
          }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'var(--charcoal)',
            borderTop: '1px solid rgba(196,142,52,0.2)',
            padding: '1.5rem 2rem',
          }}
        >
          <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--ash)',
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/get-my-offer/"
                onClick={() => setMenuOpen(false)}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Get My Cash Offer →
              </Link>
            </li>
            <li>
              <Link
                href="/compramos-tu-casa/"
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--ash)',
                  letterSpacing: '0.05em',
                }}
              >
                Compramos Tu Casa
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
