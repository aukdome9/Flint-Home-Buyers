'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FAQ.module.css';

const items = [
  {
    q: 'Will you buy my house if it needs major repairs?',
    a: 'Yes — absolutely. We buy homes in any condition. Roof damage, foundation issues, water damage, fire damage, mold — none of it will stop us from making you an offer. You never spend a dollar on repairs before closing.',
  },
  {
    q: 'How is your offer calculated?',
    a: "We look at the current Austin market, your property's location, its condition, and comparable recent sales nearby. We build an honest, data-backed number — and we'll walk you through every piece of it so there are no surprises.",
  },
  {
    q: 'Are there any fees or commissions?',
    a: "Zero. We are not real estate agents. There are no agent commissions, no closing cost fees passed to you, no hidden charges. The offer we make is the cash you receive at closing.",
  },
  {
    q: 'How fast can you actually close?',
    a: "We can fund in as little as 7 business days if the title is clear. Most closing windows are 10–21 days depending on your situation. If you need more time, we can close in 30, 45, or 60+ days. You set the date.",
  },
  {
    q: 'What if I have a mortgage or liens on the property?',
    a: "This is common and it's not a problem. We work with title companies who handle payoffs, lien releases, and outstanding balances at closing. You receive the net proceeds after any obligations are satisfied.",
  },
  {
    q: 'Do I have to accept the offer?',
    a: "Never. Our offer is always 100% free with zero obligation. If it works for you, great. If not, no hard feelings. We'd rather earn your trust than pressure you into anything.",
  },
  {
    q: 'Is this legitimate? How do I know I can trust Flint House Buyers?',
    a: "We are a licensed real estate business operating under Flint Acquisitions LLC in Travis County, Texas. We have verifiable reviews from Austin homeowners, close through a licensed Texas title company, and will never ask for money or personal financial accounts before closing. If you have any doubts, we encourage you to verify us with the Texas Real Estate Commission.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className={`section section--parchment ${styles.section}`} id="faq">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">FAQ</span>
          <h2 className={styles.title}>Common Questions</h2>
        </div>
        <div className={styles.list}>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={styles.item}>
                <button
                  className={styles.question}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  id={`faq-q-${i}`}
                >
                  <span>{item.q}</span>
                  <motion.span
                    className={styles.arrow}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke="#C48E34" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className={styles.answerWrap}
                    >
                      <p className={styles.answer}>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
