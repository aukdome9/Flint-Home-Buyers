'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Defer video load until after first paint (desktop only)
    const video = videoRef.current;
    if (!video) return;
    const timer = setTimeout(() => {
      video.src = 'https://www.pexels.com/download/video/2792372/?fps=25.0&h=1080&w=1920';
      video.load();
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      aria-label="Hero — Sell My House Fast Austin"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--flint-black)',
      }}
    >
      {/* Desktop video */}
      <video
        ref={videoRef}
        className="hide-mobile"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.7,
        }}
      />

      {/* Mobile: static image fallback (Austin golden-hour aerial) */}
      <div
        className="hide-desktop"
        role="img"
        aria-label="Aerial view of Austin, Texas at golden hour"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.5,
        }}
      />

      {/* Dark overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(10,10,10,0.52)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 1.5rem',
          maxWidth: '800px',
        }}
      >
        {/* Logo — mask-image dissolve into sky */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2.2rem, 8vw, 5.5rem)',
            letterSpacing: '0.15em',
            color: 'var(--white)',
            lineHeight: 1,
            marginBottom: '1.5rem',
            WebkitMaskImage: 'linear-gradient(to top, white 55%, transparent 100%)',
            maskImage: 'linear-gradient(to top, white 55%, transparent 100%)',
            textShadow: '0 0 80px rgba(196,142,52,0.3), 0 2px 40px rgba(196,142,52,0.15)',
          }}
        >
          <span style={{ color: 'var(--ember-amber)' }}>FLINT</span> HOUSE BUYERS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            color: 'var(--parchment)',
            marginBottom: '2.5rem',
            lineHeight: 1.5,
          }}
        >
          Austin&apos;s fastest cash offer. No repairs. No agents. No waiting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <Link
            href="/get-my-offer/"
            id="hero-cta"
            className="btn-primary"
            style={{ fontSize: '0.9rem', letterSpacing: '0.15em', padding: '1.1rem 2.5rem' }}
            aria-label="Get my free cash offer from Flint House Buyers"
          >
            GET MY CASH OFFER →
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--ash)',
            marginTop: '1rem',
            letterSpacing: '0.08em',
          }}
        >
          Free. No obligation. Closes in 7 days.
        </motion.p>
      </div>

      {/* Scroll chevron */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
        }}
        aria-hidden="true"
      >
        <div className="scroll-chevron" style={{ fontSize: '1.75rem', color: 'var(--ember-amber)' }}>
          ⌄
        </div>
      </motion.div>
    </section>
  );
}
