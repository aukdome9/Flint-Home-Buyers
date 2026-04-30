'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './OfferForm.module.css';

export default function OfferForm() {
  const [form, setForm] = useState({
    address: '', name: '', phone: '', email: '', timeline: '', notes: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const webhookUrl = process.env.NEXT_PUBLIC_FORM_WEBHOOK;
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className={styles.section} id="offer-form">
      <div className={styles.amberBorder} />
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Get Your Free Cash Offer Today</h2>
          <p className={styles.subhead}>
            <em>No repairs. No showings. No waiting. Just a real number, fast.</em>
          </p>
        </div>

        <div className={styles.twoCol}>
          {/* Form */}
          <motion.div
            className={styles.formWrap}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {status === 'success' ? (
              <div className={styles.successMsg}>
                <h3>✓ We received your info!</h3>
                <p>A real person will be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="address">Property Address</label>
                  <input
                    id="address"
                    name="address"
                    className={styles.input}
                    type="text"
                    placeholder="1234 Riverside Dr, Austin, TX"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      name="name"
                      className={styles.input}
                      type="text"
                      placeholder="First Last"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      className={styles.input}
                      type="tel"
                      placeholder="(512) 555-0100"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    className={styles.input}
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="timeline">How soon do you need to sell?</label>
                  <select
                    id="timeline"
                    name="timeline"
                    className={styles.input}
                    value={form.timeline}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select one…</option>
                    <option value="asap">ASAP</option>
                    <option value="1-3months">1–3 Months</option>
                    <option value="exploring">Just Exploring</option>
                  </select>
                </div>
                <div className={styles.fieldFull}>
                  <label className={styles.label} htmlFor="notes">Tell us anything about the property <span className={styles.optional}>(optional)</span></label>
                  <textarea
                    id="notes"
                    name="notes"
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="Repairs needed, situation, anything helpful…"
                    rows={4}
                    value={form.notes}
                    onChange={handleChange}
                  />
                </div>
                {status === 'error' && (
                  <p className={styles.errorMsg}>Something went wrong. Please call us directly.</p>
                )}
                <button
                  id="form-submit"
                  type="submit"
                  className={`btn-amber btn-amber--full ${styles.submitBtn}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'SENDING…' : 'SEND MY INFO →'}
                </button>
              </form>
            )}
          </motion.div>

          {/* Reassurance */}
          <motion.div
            className={styles.reassurance}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className={styles.reassuranceText}>
              <em>
                We review every submission personally. You&apos;ll hear from a real person — not an automated
                system — within 24 hours. Your information is never sold or shared. This is completely free
                and there is absolutely no obligation to accept any offer we make.
              </em>
            </p>
            <div className={styles.trustIcons}>
              <div className={styles.trustItem}>
                <span className={styles.icon}>🔒</span>
                <span className={styles.trustLabel}>No Spam</span>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.icon}>📞</span>
                <span className={styles.trustLabel}>Real Human Calls Back</span>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.icon}>💰</span>
                <span className={styles.trustLabel}>Zero Fees Ever</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
