'use client';

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="cta section" id="contact">
      <div className="container">
        <motion.div className="cta__card" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="cta__border-glow" />
          <div className="cta__content">
            <div className="cta__icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="14" fill="url(#cta-icon-grad)" />
                <path d="M16 24h16M24 16v16M18 18l12 12M30 18L18 30" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
                <defs><linearGradient id="cta-icon-grad" x1="0" y1="0" x2="48" y2="48"><stop stopColor="#3b82f6" /><stop offset="1" stopColor="#06b6d4" /></linearGradient></defs>
              </svg>
            </div>
            <h2 className="cta__title">Ready to empower your business<br />with <span className="gradient-text">IBA</span>?</h2>
            <p className="cta__subtitle">Join the future of business intelligence and document management. Start your journey with Intelligence Business Analyst today.</p>
            <div className="cta__actions">
              <a href="#" className="btn btn-primary btn--lg cta__primary-btn">
                Get Started Now
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <a href="#" className="btn btn-secondary btn--lg">Contact Sales</a>
            </div>
          </div>
          <div className="cta__bg">
            <div className="cta__orb cta__orb--1" />
            <div className="cta__orb cta__orb--2" />
            <div className="cta__orb cta__orb--3" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
