'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  {
    id: 'insurance', label: 'Insurance', icon: '🛡️',
    cases: [
      { title: 'Automated Claim Validation', desc: 'Process and validate claims automatically with AI-driven document analysis and rule-based checks.' },
      { title: 'Policy Document Management', desc: 'Organize, search, and retrieve policy documents instantly with intelligent categorization.' },
      { title: 'Risk Assessment Analytics', desc: 'Visualize risk metrics across portfolios with interactive dashboards and predictive insights.' },
    ],
  },
  {
    id: 'finance', label: 'Finance', icon: '💰',
    cases: [
      { title: 'Financial Report Analysis', desc: 'Extract key figures from financial reports and generate comparative analyses automatically.' },
      { title: 'Revenue Tracking Dashboard', desc: 'Monitor revenue streams, forecast trends, and drill into performance metrics in real-time.' },
      { title: 'Compliance Document Review', desc: 'Streamline regulatory compliance by automating document reviews and audit trails.' },
    ],
  },
  {
    id: 'healthcare', label: 'Healthcare', icon: '🏥',
    cases: [
      { title: 'Patient Record Processing', desc: 'Digitize and organize patient records with AI-powered OCR and medical coding.' },
      { title: 'Clinical Data Insights', desc: 'Analyze clinical data across departments to identify trends and optimize operations.' },
      { title: 'Medical Claim Automation', desc: 'Accelerate medical claim processing with automated validation and intelligent routing.' },
    ],
  },
  {
    id: 'enterprise', label: 'Enterprise', icon: '🏢',
    cases: [
      { title: 'Cross-Department Analytics', desc: 'Unify data from multiple departments into a single source of truth for strategic decisions.' },
      { title: 'Presales Pipeline Management', desc: 'Track opportunities, manage proposals, and forecast deal closures with precision.' },
      { title: 'Enterprise Document Hub', desc: 'Centralize and govern all organizational documents with role-based access and version control.' },
    ],
  },
];

export default function UseCases() {
  const [activeTab, setActiveTab] = useState('insurance');
  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <section className="use-cases section" id="use-cases">
      <div className="use-cases__divider" />
      <div className="container">
        <motion.div className="use-cases__header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <span className="section-label">◈ Use Cases</span>
          <h2 className="section-title">Built for <span className="gradient-text">every industry</span></h2>
          <p className="section-subtitle">IBA adapts to your industry with tailored workflows, intelligent automation, and domain-specific analytics.</p>
        </motion.div>

        <div className="use-cases__tabs">
          {categories.map((cat) => (
            <button key={cat.id} className={`use-cases__tab ${activeTab === cat.id ? 'use-cases__tab--active' : ''}`} onClick={() => setActiveTab(cat.id)}>
              <span className="use-cases__tab-icon">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} className="use-cases__grid" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            {activeCategory.cases.map((c, i) => (
              <div key={i} className="usecase-card glass-card">
                <div className="usecase-card__left-accent" />
                <div className="usecase-card__number">0{i + 1}</div>
                <h3 className="usecase-card__title">{c.title}</h3>
                <p className="usecase-card__desc">{c.desc}</p>
                <div className="usecase-card__arrow">
                  <span>Learn more</span>
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <path d="M5 15L15 5M15 5H5M15 5v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
