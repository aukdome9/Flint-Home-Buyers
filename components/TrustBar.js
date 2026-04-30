'use client';
import styles from './TrustBar.module.css';

const signals = [
  '100+ Austin Homes Purchased',
  'Cash Offers in 24 Hours',
  'Close in 7 Days',
  'No Repairs Required',
  'Zero Agent Fees',
];

export default function TrustBar() {
  return (
    <div className={styles.trustBar} id="trust-bar">
      <div className={styles.inner}>
        {signals.map((signal, i) => (
          <span key={i} className={styles.item}>
            {i > 0 && <span className={styles.dot} aria-hidden>·</span>}
            <span className={styles.text}>{signal}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
