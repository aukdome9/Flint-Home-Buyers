'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

type RepairLevel = 'light' | 'moderate' | 'extensive';

const repairLabels: Record<RepairLevel, string> = {
  light: 'Light Repairs (Paint, carpet)',
  moderate: 'Moderate Repairs (Flooring, kitchen/bath)',
  extensive: 'Extensive Repairs (Roof, foundation, full gut)',
};

function formatCurrency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

export default function Calculator() {
  const [homeValue, setHomeValue] = useState(300000);
  const [mortgage, setMortgage] = useState(150000);
  const [repairLevel, setRepairLevel] = useState<RepairLevel>('light');

  const avgDaysSaved = 75;

  let estimatedPayout = 0;
  let estimatedRepairs = 0;

  if (repairLevel === 'light') {
    estimatedPayout = homeValue * 0.85 - mortgage;
    estimatedRepairs = homeValue * 0.05; 
  } else if (repairLevel === 'moderate') {
    estimatedPayout = homeValue * 0.75 - mortgage;
    estimatedRepairs = homeValue * 0.12; 
  } else {
    estimatedPayout = homeValue * 0.60 - mortgage;
    estimatedRepairs = homeValue * 0.25; 
  }

  const payout = Math.max(0, estimatedPayout);

  return (
    <section
      aria-labelledby="calc-heading"
      style={{ background: 'var(--flint-black)', padding: '6rem 0' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            id="calc-heading"
            className="section-header light"
            style={{ marginBottom: '3rem' }}
          >
            Calculate Your Home's Cash Value
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              background: 'var(--charcoal)',
              border: '1px solid rgba(196,142,52,0.15)',
              borderRadius: '4px',
              padding: '3rem',
            }}
          >
            {/* Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div>
                <label
                  htmlFor="home-value"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ash)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Estimated Home Value
                </label>
                <input
                  id="home-value"
                  type="range"
                  min={50000}
                  max={800000}
                  step={5000}
                  value={homeValue}
                  onChange={(e) => setHomeValue(Number(e.target.value))}
                  aria-valuemin={50000}
                  aria-valuemax={800000}
                  aria-valuenow={homeValue}
                  aria-valuetext={formatCurrency(homeValue)}
                  style={{ width: '100%', accentColor: 'var(--ember-amber)', cursor: 'pointer' }}
                />
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.2rem',
                    color: 'var(--ember-amber)',
                    marginTop: '0.5rem',
                    letterSpacing: '0.04em',
                  }}
                >
                  {formatCurrency(homeValue)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="mortgage"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ash)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Remaining Mortgage Balance
                </label>
                <input
                  id="mortgage"
                  type="range"
                  min={0}
                  max={700000}
                  step={5000}
                  value={mortgage}
                  onChange={(e) => setMortgage(Number(e.target.value))}
                  aria-valuemin={0}
                  aria-valuemax={700000}
                  aria-valuenow={mortgage}
                  aria-valuetext={formatCurrency(mortgage)}
                  style={{ width: '100%', accentColor: 'var(--ember-amber)', cursor: 'pointer' }}
                />
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.2rem',
                    color: 'var(--ember-amber)',
                    marginTop: '0.5rem',
                    letterSpacing: '0.04em',
                  }}
                >
                  {formatCurrency(mortgage)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="repair-level"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ash)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Property Condition / Repairs
                </label>
                <select
                  id="repair-level"
                  value={repairLevel}
                  onChange={(e) => setRepairLevel(e.target.value as RepairLevel)}
                  style={{
                    width: '100%',
                    background: 'var(--flint-stone)',
                    color: 'var(--white)',
                    border: '1px solid rgba(196,142,52,0.3)',
                    borderRadius: '2px',
                    padding: '0.75rem 1rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                  }}
                >
                  {(Object.entries(repairLabels) as [RepairLevel, string][]).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results */}
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--ash)',
                  marginBottom: '1.5rem',
                }}
              >
                Estimated Results
              </p>

              {[
                { label: 'Cash in Pocket', value: formatCurrency(payout), highlight: true },
                { label: 'Service/Arrangement Fee', value: 'None ($0)', highlight: false },
                { label: 'Estimated Repair Cost', value: `-${formatCurrency(estimatedRepairs)}`, highlight: false },
                { label: 'Days Saved vs. Traditional', value: `${Math.max(0, avgDaysSaved)} days`, highlight: false },
              ].map((r) => (
                <div
                  key={r.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    padding: '1rem 0',
                    borderBottom: '1px solid rgba(58,54,50,0.4)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.06em',
                      color: 'var(--ash)',
                    }}
                  >
                    {r.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: r.highlight ? '1.5rem' : '1rem',
                      color: 'var(--ember-amber)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {r.value}
                  </span>
                </div>
              ))}

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: '0.85rem',
                  color: 'var(--ash)',
                  lineHeight: 1.7,
                  marginTop: '1.5rem',
                }}
              >
                Calculations are estimates based on Austin market averages. Your actual offer may vary based on property condition, location, and current market conditions. Contact Treyvion directly for your real number.
              </p>

              <div style={{ marginTop: '2rem' }}>
                <Link href="/get-my-offer/" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  GET MY REAL NUMBER →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
