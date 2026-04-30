'use client';

import { motion } from 'framer-motion';

const rows = [
  { label: 'Days to Close',      flint: '7 Days',              agent: '60–90 Days',        ibuyer: '14–30 Days' },
  { label: 'Repairs Required',   flint: 'None',                agent: 'Usually Yes',       ibuyer: 'Sometimes' },
  { label: 'Agent Commission',   flint: 'Zero',                agent: '5–6%',              ibuyer: 'Varies' },
  { label: 'Offer Certainty',    flint: 'Guaranteed',          agent: 'Not Guaranteed',    ibuyer: 'Conditional' },
  { label: 'Local Knowledge',    flint: 'Born in Austin',      agent: 'Varies',            ibuyer: 'No' },
  { label: 'Human Contact',      flint: 'Direct — Treyvion',   agent: 'Agent Layer',       ibuyer: 'Call Center' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function ComparisonTable() {
  return (
    <section
      aria-labelledby="comparison-heading"
      style={{ background: 'var(--flint-black)', padding: '6rem 0' }}
    >
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="section-label">WHY FLINT</p>
          <h2
            id="comparison-heading"
            className="section-header light"
            style={{ marginBottom: '3rem' }}
          >
            Why Austin Sellers Choose Flint
          </h2>

          <div style={{ overflowX: 'auto' }}>
            <table
              role="table"
              style={{
                width: '100%',
                borderCollapse: 'separate',
                borderSpacing: 0,
                minWidth: '580px',
              }}
              aria-label="Comparison: Flint House Buyers vs Traditional Agent vs National iBuyer"
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--ash)',
                      padding: '1rem 1.25rem',
                      textAlign: 'left',
                      borderBottom: '1px solid rgba(58,54,50,0.5)',
                    }}
                  />
                  {['Flint House Buyers', 'Traditional Agent', 'National iBuyer'].map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: i === 0 ? 'var(--ember-amber)' : 'var(--ash)',
                        padding: '1rem 1.25rem',
                        textAlign: 'center',
                        borderBottom: '1px solid rgba(58,54,50,0.5)',
                        background: i === 0 ? 'rgba(196,142,52,0.06)' : 'transparent',
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, ri) => (
                  <tr
                    key={row.label}
                    style={{ background: ri % 2 === 0 ? 'transparent' : 'rgba(22,22,20,0.4)' }}
                  >
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--ash)',
                        padding: '1rem 1.25rem',
                        letterSpacing: '0.06em',
                        borderBottom: '1px solid rgba(58,54,50,0.3)',
                      }}
                    >
                      {row.label}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: 'var(--ember-amber)',
                        fontWeight: 400,
                        padding: '1rem 1.25rem',
                        textAlign: 'center',
                        borderBottom: '1px solid rgba(58,54,50,0.3)',
                        background: 'rgba(196,142,52,0.06)',
                      }}
                    >
                      ✓ {row.flint}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#6b6460',
                        padding: '1rem 1.25rem',
                        textAlign: 'center',
                        borderBottom: '1px solid rgba(58,54,50,0.3)',
                      }}
                    >
                      ✕ {row.agent}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#6b6460',
                        padding: '1rem 1.25rem',
                        textAlign: 'center',
                        borderBottom: '1px solid rgba(58,54,50,0.3)',
                      }}
                    >
                      ✕ {row.ibuyer}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
