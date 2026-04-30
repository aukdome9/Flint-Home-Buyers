'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Tell Us About Your Home',
    body: 'Fill out our simple form or call us directly. We\'ll ask a few quick questions about your property — no judgment, no pressure, just information so we can build you a real offer.',
  },
  {
    num: '02',
    title: 'Get Your Cash Offer',
    body: 'Within 24 hours, you\'ll have a real, written cash offer in hand. No lowballs. No surprises. Just a straightforward number based on what your home is actually worth in today\'s Austin market.',
  },
  {
    num: '03',
    title: 'Pick How Fast You Close',
    body: 'You control when you close. We can close as fast as 7 days from start to finish. If you need more time to arrange a move, that\'s no problem — we can arrange how quickly we close. Closes are handled by a licensed Texas title company. Cash hits your account on closing date—not pending, not contingent. Done.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } }),
};

export default function ThreeSteps() {
  return (
    <section
      aria-labelledby="steps-heading"
      style={{ background: 'var(--parchment)', padding: '6rem 0' }}
    >
      <div className="container">
        <p className="section-label" style={{ color: 'var(--ember-amber)' }}>HOW IT WORKS</p>
        <h2
          id="steps-heading"
          className="section-header dark"
          style={{ marginBottom: '3.5rem' }}
        >
          Three Steps to Your Cash Offer
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {steps.map((step, i) => (
            <motion.article
              key={step.num}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="card-hover"
              style={{
                background: 'var(--white)',
                borderLeft: '3px solid var(--ember-amber)',
                padding: '2.5rem',
                borderRadius: '2px',
              }}
            >
              <p
                aria-hidden="true"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '4rem',
                  color: 'var(--ember-amber)',
                  lineHeight: 1,
                  marginBottom: '1rem',
                }}
              >
                {step.num}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.4rem',
                  color: 'var(--flint-black)',
                  marginBottom: '1rem',
                  letterSpacing: '0.02em',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: '1.05rem',
                  color: 'var(--flint-stone)',
                  lineHeight: 1.75,
                }}
              >
                {step.body}
              </p>
            </motion.article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link
            href="/how-it-works/"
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
            See the Full Process →
          </Link>
        </div>
      </div>
    </section>
  );
}
