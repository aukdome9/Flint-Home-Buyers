'use client';

const signals = [
  'Austin Native Owned',
  'Austin Homes Purchased',
  'Cash Offers in 24 Hours',
  'Close in 7 Days',
  'No Repairs Required',
  'Zero Agent Fees',
];

const SignalList = () => (
  <>
    {signals.map((s, i) => (
      <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', whiteSpace: 'nowrap' }}>
        {s}
        {i < signals.length - 1 && (
          <span style={{ color: 'var(--ember-amber)', fontSize: '0.5rem' }}>●</span>
        )}
      </span>
    ))}
  </>
);

export default function TrustBar() {
  return (
    <div
      role="complementary"
      aria-label="Trust signals"
      style={{
        background: 'var(--charcoal)',
        borderTop: '1px solid #252320',
        padding: '1rem 0',
        overflow: 'hidden',
      }}
    >
      {/* Desktop: static */}
      <div
        className="hide-mobile"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          letterSpacing: '0.08em',
          color: 'var(--ash)',
          flexWrap: 'wrap',
          padding: '0 2rem',
        }}
      >
        <SignalList />
      </div>

      {/* Mobile: scrolling marquee */}
      <div
        className="hide-desktop"
        style={{ overflow: 'hidden', position: 'relative' }}
        aria-hidden="true"
      >
        <style>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 18s linear infinite;
          }
        `}</style>
        <div className="marquee-track">
          <span
            style={{
              display: 'inline-flex',
              gap: '1.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.08em',
              color: 'var(--ash)',
              padding: '0 2rem',
            }}
          >
            <SignalList />&nbsp;&nbsp;
            <SignalList />
          </span>
        </div>
      </div>
    </div>
  );
}
