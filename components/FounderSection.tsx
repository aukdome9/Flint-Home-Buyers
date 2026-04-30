'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function FounderSection() {
  return (
    <section
      aria-labelledby="founder-heading"
      style={{ background: 'var(--parchment)', padding: '6rem 0' }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Photo */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'stretch',
              }}
            >
              {/* Amber accent bar */}
              <div
                aria-hidden="true"
                style={{
                  width: '4px',
                  background: 'var(--ember-amber)',
                  flexShrink: 0,
                  borderRadius: '2px 0 0 2px',
                }}
              />
              {/* Photo frame */}
              <div
                style={{
                  flex: 1,
                  position: 'relative',
                  aspectRatio: '3/4',
                  maxWidth: '400px',
                  overflow: 'hidden',
                  background: 'var(--flint-stone)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Headshot Photo */}
                <Image
                  src="/treyvion.jpg"
                  alt="Treyvion Ojeda - Founder of Flint House Buyers"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ transitionDelay: '0.15s' }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--ember-amber)',
                marginBottom: '0.75rem',
              }}
            >
              Founder · Flint House Buyers · Austin, Texas
            </p>

            <h2
              id="founder-heading"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                letterSpacing: '0.04em',
                color: 'var(--flint-black)',
                lineHeight: 1,
                marginBottom: '1rem',
              }}
            >
              TREYVION OJEDA
            </h2>

            <span className="amber-rule" />

            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: '1.1rem',
                color: 'var(--flint-stone)',
                lineHeight: 1.75,
                marginBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <p>
                &ldquo;I was born and raised right here in Austin. I know these neighborhoods — not from a spreadsheet, but from growing up in them. I started Flint House Buyers because I watched too many Austin families get taken advantage of by out-of-state investors who didn&apos;t know the city, didn&apos;t care about the community, and disappeared after closing.
              </p>
              <p>
                When you call Flint, you&apos;re calling a real Austinite who has a stake in this community long after the deal is done. I&apos;ll give you a fair number, tell you exactly how I got there, and close on your timeline — not mine.&rdquo;
              </p>
            </div>

            {/* Stat line */}
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'var(--flint-stone)',
                marginBottom: '1.5rem',
              }}
            >
              <span style={{ color: 'var(--ember-amber)' }}>Austin Native</span>{' '}
              ·{' '}
              <span style={{ color: 'var(--ember-amber)' }}>100+</span> Homes Purchased{' '}
              ·{' '}
              <span style={{ color: 'var(--ember-amber)' }}>7</span>-Day Close Guarantee{' '}
              ·{' '}
              Serving ATX Since{' '}
              <span style={{ color: 'var(--ember-amber)' }}>MMXXV</span>
            </p>

            {/* Trust badges */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.06em',
                color: 'var(--flint-stone)',
              }}
            >
              {['🏠 Born in Austin', '🤝 Straight Talk Only', '⚡ Closes in 7 Days'].map((b) => (
                <span
                  key={b}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(196,142,52,0.08)',
                    border: '1px solid rgba(196,142,52,0.25)',
                    borderRadius: '2px',
                    padding: '0.4rem 0.8rem',
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
