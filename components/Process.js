'use client';
import { motion } from 'framer-motion';
import styles from './Process.module.css';

const steps = [
  {
    num: '01',
    title: 'Tell Us About Your Home',
    body: "Fill out our simple form or call us directly. We'll ask a few quick questions about your property — no judgment, no pressure, just information so we can build you a real offer.",
  },
  {
    num: '02',
    title: 'Get Your Cash Offer',
    body: "Within 24 hours, you'll have a real, written cash offer in hand. No lowballs. No surprises. Just a straightforward number based on what your home is actually worth in today's Austin market.",
  },
  {
    num: '03',
    title: 'Pick Your Closing Date',
    body: "You choose when we close. We can fund in as little as 7 days, or give you 60 days if you need time to move. The timeline is yours. The cash is ready.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Process() {
  return (
    <section className={`section section--parchment ${styles.processSection}`} id="how-it-works">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">How It Works</span>
          <h2 className={styles.title}>Three Steps to Cash</h2>
        </div>
        <div className={styles.grid}>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className={styles.card}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -8, boxShadow: '0 20px 56px rgba(0,0,0,0.14)' }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <span className={styles.numeral}>{step.num}</span>
              <h3 className={styles.cardTitle}>Step {step.num} — {step.title}</h3>
              <p className={styles.cardBody}>{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
