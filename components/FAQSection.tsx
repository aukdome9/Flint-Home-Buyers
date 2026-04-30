'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'Will you buy my house if it needs major repairs?',
    a: 'Yes — and that\'s the point. Roof damage, foundation issues, water intrusion, fire damage, code violations, mold — we buy as-is. You spend nothing on repairs before closing. The condition of the property is factored into the offer, not into a list of demands.',
  },
  {
    q: 'How is your offer calculated?',
    a: 'We look at three things: what comparable homes in your neighborhood have sold for recently, the estimated cost of repairs and updates the property needs, and the resale value after those repairs. We share the breakdown with you so you understand exactly how we arrived at the number.',
  },
  {
    q: 'Are there any fees or commissions?',
    a: 'None. Zero. We cover standard closing costs. There is no agent commission, no processing fee, no service charge. The offer we make is the amount that goes into your pocket.',
  },
  {
    q: 'How fast can you actually close?',
    a: 'As fast as 7 days from signed contract to funded closing if title is clear. Most of our closings happen within 7 to 14 days. If you need more time to move, we can extend the closing date up to 60 days — no penalties.',
  },
  {
    q: 'What if I have a mortgage or liens on the property?',
    a: 'This is common and it is not a problem. We work with your lender and any lienholders directly through the title company. Outstanding mortgage balances and liens are paid off from proceeds at closing.',
  },
  {
    q: 'Do I have to accept the offer?',
    a: 'Never. Our offer is 100% no-obligation. If the number doesn\'t work for you, you walk away — no pressure, no follow-up calls, no hard feelings. We would rather you make the right decision than a fast one.',
  },
  {
    q: 'Is this legitimate? How do I know I can trust Flint House Buyers?',
    a: 'Flint House Buyers is a division of Flint Acquisitions LLC, a Texas-registered company. Treyvion Ojeda was born and raised in Austin — he has a permanent stake in this community. Every closing is handled by a licensed Texas title company with full documentation. You can verify everything.',
  },
  {
    q: 'What areas of Austin do you serve?',
    a: 'All of Austin and surrounding areas — Travis, Williamson, Hays, and Bastrop Counties. East Austin, South Austin, North Austin, Rundberg, Pflugerville, Round Rock, Manor, Cedar Park, Leander, Georgetown, Kyle, Buda, Del Valle, Bastrop, Hutto, Taylor, Lakeway, Bee Cave, Dripping Springs, and San Marcos.',
  },
  {
    q: 'Can you close if I live out of state?',
    a: 'Yes. We handle remote closings regularly. We can coordinate mobile notary service anywhere in Texas, or execute a fully online eClosing through our title partner. You never have to be physically present.',
  },
  {
    q: 'What happens after I submit the form?',
    a: 'Within 24 hours, Treyvion or a Flint team member calls you — not a call center, not an automated system. We ask a few questions about the property, schedule a brief walkthrough if needed, and present your cash offer. You decide what happens next.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function AccordionItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: '1px solid rgba(58,54,50,0.4)',
      }}
    >
      <button
        aria-expanded={open}
        aria-controls={`faq-answer-${idx}`}
        id={`faq-question-${idx}`}
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          textAlign: 'left',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '1.5rem 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            letterSpacing: '0.02em',
            color: 'var(--flint-black)',
            lineHeight: 1.3,
          }}
        >
          {q}
        </span>
        <span
          aria-hidden="true"
          style={{
            color: 'var(--ember-amber)',
            fontSize: '1.25rem',
            flexShrink: 0,
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform var(--transition-med)',
            display: 'inline-block',
          }}
        >
          ⌄
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-answer-${idx}`}
            role="region"
            aria-labelledby={`faq-question-${idx}`}
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: '1.05rem',
                color: 'var(--flint-stone)',
                lineHeight: 1.8,
                paddingBottom: '1.5rem',
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      style={{ background: 'var(--parchment)', padding: '6rem 0' }}
    >
      {/* FAQ schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container" style={{ maxWidth: '860px' }}>
        <p className="section-label">FAQ</p>
        <h2
          id="faq-heading"
          className="section-header dark"
          style={{ marginBottom: '3rem' }}
        >
          Questions We Hear Every Day
        </h2>

        <div>
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} q={item.q} a={item.a} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
