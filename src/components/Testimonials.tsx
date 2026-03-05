'use client';

import { motion } from 'framer-motion';

const testimonials = [
  { quote: 'IBA transformed how our team handles document processing. What used to take days now happens in minutes with the AI assistant.', name: 'Sarah Chen', role: 'VP of Operations', company: 'FinanceCore Inc.', avatar: 'SC' },
  { quote: 'The analytics dashboard gives us real-time visibility across all departments. It\'s become the single source of truth for our organization.', name: 'Michael Torres', role: 'Chief Data Officer', company: 'MedGroup Health', avatar: 'MT' },
  { quote: 'Claim processing time dropped by 60% after implementing IBA. The automated validation and routing is a game-changer.', name: 'Lisa Johansen', role: 'Claims Director', company: 'Pacific Insurance', avatar: 'LJ' },
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="testimonials__divider" />
      <div className="container">
        <motion.div className="testimonials__header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <span className="section-label">★ Testimonials</span>
          <h2 className="section-title">Trusted by <span className="gradient-text">industry leaders</span></h2>
          <p className="section-subtitle">See how organizations around the world are transforming their operations with IBA.</p>
        </motion.div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <motion.div key={i} className="testimonial-card glass-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <div className="testimonial-card__top">
                <div className="testimonial-card__quote-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
                    <path d="M11 7H7a4 4 0 0 0-4 4v1c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H5a2 2 0 0 1 2-2h4V7zm10 0h-4a4 4 0 0 0-4 4v1c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1h-3a2 2 0 0 1 2-2h4V7z" />
                  </svg>
                </div>
                <div className="testimonial-card__stars">{'★'.repeat(5)}</div>
              </div>
              <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.avatar}</div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}, {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
