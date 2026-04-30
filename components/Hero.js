'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const scrollToForm = () => {
    document.getElementById('offer-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.04, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  const title = 'FLINT HOUSE BUYERS';

  return (
    <section className={styles.hero} id="home">
      {/* Background */}
      {!isMobile ? (
        <video
          ref={videoRef}
          className={styles.videoBg}
          autoPlay
          muted
          loop
          playsInline
          poster="/austin-hero.png"
        >
          <source src="https://videos.pexels.com/video-files/3209828/3209828-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>
      ) : (
        <div className={styles.imageBg}>
          <Image
            src="/austin-hero.png"
            alt="Austin Texas aerial view"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
      )}

      {/* Dark overlay */}
      <div className={styles.overlay} />

      {/* Content */}
      <div className={styles.content}>
        {/* Logo — letters merged into sky */}
        <motion.h1
          className={styles.logo}
          initial="hidden"
          animate="visible"
          aria-label="Flint House Buyers"
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              className={char === ' ' ? styles.space : styles.letter}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <em>Austin&apos;s fastest cash offer. No repairs. No agents. No waiting.</em>
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className={styles.ctaWrap}
        >
          <button className={`btn-amber ${styles.cta}`} onClick={scrollToForm} id="hero-cta">
            GET MY CASH OFFER →
          </button>
          <p className={styles.microText}>Free. No obligation. Closes in 7 days.</p>
        </motion.div>
      </div>

      {/* Scroll chevron */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C48E34"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.chevron}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </section>
  );
}
