'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

const situations = [
  {
    title: 'Facing Foreclosure',
    body: "Don't let the bank take it. We can close before the auction date and put cash in your hands instead.",
    href: '/sell-house-foreclosure-austin/',
  },
  {
    title: 'Going Through Divorce',
    body: 'A fast, clean sale removes the biggest shared asset from the equation. We make it simple for both parties.',
    href: '/sell-house-divorce-austin/',
  },
  {
    title: 'Inherited a Property',
    body: "Probate is complicated. Selling to us isn't. We buy inherited homes as-is, no estate clean-out required.",
    href: '/sell-inherited-house-austin/',
  },
  {
    title: 'Relocating for Work',
    body: "You don't have time for a 90-day listing. We close on your schedule so you can move on yours.",
    href: '/sell-house-relocating-austin/',
  },
  {
    title: 'Behind on Repairs',
    body: "Roof issues, foundation cracks, water damage — we buy as-is. You don't spend a dollar before closing.",
    href: '/sell-house-repairs-austin/',
  },
  {
    title: 'Tired Landlord',
    body: 'Done with tenants, repairs, and calls at midnight? Sell the property fast and get your life back.',
    href: '/sell-house-bad-tenants-austin/',
  },
];

function SituationTile({
  title, body, href, delay,
}: { title: string; body: string; href: string; delay: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <Link
        href={href}
        aria-label={title}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'block',
          background: 'var(--charcoal)',
          borderLeft: `3px solid ${hovered ? 'var(--ember-amber)' : 'var(--texas-rust)'}`,
          padding: '2rem',
          borderRadius: '2px',
          transition: 'border-color var(--transition-fast), background var(--transition-fast)',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.2rem',
            letterSpacing: '0.03em',
            color: 'var(--white)',
            marginBottom: '0.75rem',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: '0.975rem',
            color: 'var(--ash)',
            lineHeight: 1.7,
          }}
        >
          {body}
        </p>
      </Link>
    </motion.article>
  );
}

export default function WhoWeHelp() {
  return (
    <section
      aria-labelledby="who-heading"
      style={{ background: 'var(--flint-black)', padding: '6rem 0' }}
    >
      <div className="container">
        <p className="section-label">WHO WE HELP</p>
        <h2
          id="who-heading"
          className="section-header light"
          style={{ marginBottom: '3.5rem' }}
        >
          Whatever brought you here, we can help.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {situations.map((s, i) => (
            <SituationTile key={s.title} {...s} delay={i * 0.1} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link
            href="/who-we-help/"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ember-amber)',
              borderBottom: '1px solid rgba(196,142,52,0.4)',
              paddingBottom: '2px',
            }}
          >
            See All Situations We Help →
          </Link>
        </div>
      </div>
    </section>
  );
}
