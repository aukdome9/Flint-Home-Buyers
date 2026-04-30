'use client';
import { motion } from 'framer-motion';
import styles from './WhoWeHelp.module.css';

const situations = [
  {
    title: 'Facing Foreclosure',
    body: "Don't let the bank take it. We can close before the auction date and put cash in your hands instead.",
  },
  {
    title: 'Going Through Divorce',
    body: "A fast, clean sale removes the biggest shared asset from the equation. We make it simple for both parties.",
  },
  {
    title: 'Inherited a Property',
    body: "Probate is complicated. Selling to us isn't. We buy inherited homes as-is, no estate clean-out required.",
  },
  {
    title: 'Relocating for Work',
    body: "You don't have time for a 90-day listing. We close on your schedule so you can move on yours.",
  },
  {
    title: 'Behind on Repairs',
    body: "Roof issues, foundation cracks, water damage — we buy as-is. You don't spend a dollar before closing.",
  },
  {
    title: 'Tired Landlord',
    body: "Done with tenants, repairs, and calls at midnight? Sell the property fast and get your life back.",
  },
];

const tileVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.09, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function WhoWeHelp() {
  return (
    <section className={`section section--dark ${styles.section}`} id="who-we-help">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Who We Help</span>
          <h2 className={styles.title}>Whatever brought you here,<br />we can help.</h2>
        </div>
        <div className={styles.grid}>
          {situations.map((item, i) => (
            <motion.div
              key={i}
              className={styles.tile}
              custom={i}
              variants={tileVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(168,88,40,0.22)' }}
            >
              <h3 className={styles.tileTitle}>{item.title}</h3>
              <p className={styles.tileBody}>{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
