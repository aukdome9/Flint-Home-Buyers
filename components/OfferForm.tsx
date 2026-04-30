'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Step = 1 | 2 | 3;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function fireEvent(event: string) {
  if (typeof window !== 'undefined') {
    window.gtag?.('event', event);
    window.fbq?.('track', event === 'form_complete' ? 'Lead' : 'InitiateCheckout');
  }
}

export default function OfferForm() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    address: '',
    timeline: '',
    condition: '',
    firstName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleNext = (s: Step) => {
    if (s === 2) fireEvent('form_step1_start');
    if (s === 3) fireEvent('form_step2_start');
    setStep(s);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    fireEvent('form_complete');
    setSubmitted(true);
    // Webhook to Go High Level — replace URL
    try {
      await fetch('https://hooks.zapier.com/hooks/catch/XXXXXXX/XXXXXXX/', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
    } catch (_) {}
  };

  const progressPct = step === 1 ? '33%' : step === 2 ? '66%' : '100%';

  if (submitted) {
    return (
      <section style={{ background: 'var(--flint-black)', padding: '6rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              color: 'var(--ember-amber)',
              marginBottom: '1rem',
            }}
          >
            We Got Your Info
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontStyle: 'italic',
              color: 'var(--ash)',
              fontSize: '1.1rem',
            }}
          >
            Treyvion or a team member will call you within 24 hours — not a bot, not a call center.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="offer-form"
      aria-labelledby="form-heading"
      style={{
        background: 'var(--flint-black)',
        borderTop: '2px solid var(--ember-amber)',
        padding: '6rem 0',
      }}
    >
      <div className="container">
        <motion.h2
          id="form-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-header light"
          style={{ marginBottom: '0.75rem' }}
        >
          Get Your Free Cash Offer Today
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'var(--ash)',
            fontSize: '1.1rem',
            marginBottom: '3rem',
          }}
        >
          No repairs. No showings. No waiting. Just a real number from a real Austinite, fast.
        </motion.p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Form */}
          <div>
            {/* Progress bar */}
            <div
              style={{
                height: '3px',
                background: 'var(--flint-stone)',
                borderRadius: '2px',
                marginBottom: '2rem',
                position: 'relative',
              }}
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={3}
              aria-label="Form progress"
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: '100%',
                  width: progressPct,
                  background: 'var(--ember-amber)',
                  borderRadius: '2px',
                  transition: 'width var(--transition-med)',
                }}
              />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Step 1 */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <label
                    htmlFor="address"
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--ash)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Property Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="123 Main St, Austin, TX"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      background: 'var(--charcoal)',
                      border: '1px solid rgba(196,142,52,0.25)',
                      borderRadius: '2px',
                      padding: '1rem',
                      color: 'var(--white)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      marginBottom: '1.5rem',
                      outline: 'none',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => formData.address && handleNext(2)}
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    id="form-step1-next"
                  >
                    NEXT →
                  </button>
                </motion.div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                  <div>
                    <label
                      htmlFor="timeline"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ash)',
                        marginBottom: '0.75rem',
                      }}
                    >
                      How Quickly Do You Need to Sell?
                    </label>
                    <select
                      id="timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'var(--charcoal)',
                        border: '1px solid rgba(196,142,52,0.25)',
                        borderRadius: '2px',
                        padding: '1rem',
                        color: formData.timeline ? 'var(--white)' : 'var(--ash)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.875rem',
                      }}
                    >
                      <option value="">Select timeline...</option>
                      <option value="asap">I need to sell ASAP</option>
                      <option value="1-3-months">1–3 months</option>
                      <option value="exploring">Just exploring options</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="condition"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ash)',
                        marginBottom: '0.75rem',
                      }}
                    >
                      Property Condition
                    </label>
                    <select
                      id="condition"
                      value={formData.condition}
                      onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'var(--charcoal)',
                        border: '1px solid rgba(196,142,52,0.25)',
                        borderRadius: '2px',
                        padding: '1rem',
                        color: formData.condition ? 'var(--white)' : 'var(--ash)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.875rem',
                      }}
                    >
                      <option value="">Select condition...</option>
                      <option value="major-repairs">Needs major repairs (roof, foundation, etc.)</option>
                      <option value="minor-repairs">Needs minor repairs</option>
                      <option value="good">Good condition</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNext(3)}
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    id="form-step2-next"
                  >
                    NEXT →
                  </button>
                </motion.div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  {[
                    { id: 'firstName', label: 'First Name', type: 'text', placeholder: 'First name', key: 'firstName' },
                    { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(512) 555-0100', key: 'phone' },
                    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com', key: 'email' },
                  ].map((f) => (
                    <div key={f.id}>
                      <label
                        htmlFor={f.id}
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--ash)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        {f.label}
                      </label>
                      <input
                        id={f.id}
                        type={f.type}
                        placeholder={f.placeholder}
                        value={formData[f.key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                        required
                        style={{
                          width: '100%',
                          background: 'var(--charcoal)',
                          border: '1px solid rgba(196,142,52,0.25)',
                          borderRadius: '2px',
                          padding: '0.875rem 1rem',
                          color: 'var(--white)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.875rem',
                          outline: 'none',
                        }}
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="message"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ash)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      Anything Else? (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us anything that might be helpful..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'var(--charcoal)',
                        border: '1px solid rgba(196,142,52,0.25)',
                        borderRadius: '2px',
                        padding: '0.875rem 1rem',
                        color: 'var(--white)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.875rem',
                        resize: 'vertical',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    id="form-submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.875rem' }}
                  >
                    SEND MY INFO →
                  </button>
                </motion.div>
              )}
            </form>
          </div>

          {/* Reassurance copy */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: '1.05rem',
                color: 'var(--ash)',
                lineHeight: 1.8,
                marginBottom: '2rem',
              }}
            >
              "We review every submission personally. You'll hear from Treyvion or a member of the Flint team — not an automated system — within 24 hours. Your information is never sold or shared. This is completely free and there is absolutely no obligation to accept any offer we make."
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                '🔒 No Spam. Ever.',
                '📞 Treyvion Calls Back',
                '💰 Zero Fees. Zero Commissions.',
              ].map((b) => (
                <p
                  key={b}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    color: 'var(--ash)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  {b}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
