'use client';

import { motion, Variants } from 'framer-motion';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    title: 'Analytics Dashboard',
    description: 'Visualize your data through interactive dashboards with real-time insights, custom reports, and powerful drill-down capabilities.',
    accent: 'var(--blue-500)',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: 'Document Management',
    description: 'A robust system for handling, organizing, and retrieving documents with version control, tagging, and advanced search.',
    accent: 'var(--cyan-500)',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10H5a2 2 0 0 0-2 2v1c0 2.8 4.5 5 9 5s9-2.2 9-5v-1a2 2 0 0 0-2-2z" />
        <path d="M12 18v4" />
      </svg>
    ),
    title: 'AI Document Assistant',
    description: 'Leverage AI to extract insights, summarize documents, auto-categorize files, and answer questions about your data.',
    accent: 'var(--purple-500)',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Presales & Opportunity',
    description: 'Manage presales workflows, track potential opportunities, and streamline your sales pipeline with intelligent automation.',
    accent: 'var(--emerald-500)',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Location Services',
    description: 'Integrated mapping and geolocation features for location-based analytics, territory management, and spatial data.',
    accent: 'var(--blue-400)',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
      </svg>
    ),
    title: 'Claim Processing',
    description: 'End-to-end claim management with automated validation, intelligent routing, real-time status tracking, and compliance.',
    accent: 'var(--cyan-400)',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Features() {
  return (
    <section className="features section" id="features">
      <div className="features__divider" />
      <div className="container">
        <motion.div className="features__header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <span className="section-label">✦ Features</span>
          <h2 className="section-title">Everything you need, <span className="gradient-text">all in one place</span></h2>
          <p className="section-subtitle">IBA brings together powerful tools for analytics, document management, and business operations into a single, unified platform.</p>
        </motion.div>

        <motion.div className="features__grid" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          {features.map((feature, i) => (
            <motion.div key={i} className="feature-card glass-card" variants={itemVariants}>
              <div className="feature-card__accent" style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }} />
              <div className="feature-card__icon">{feature.icon}</div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.description}</p>
              <div className="feature-card__glow" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
