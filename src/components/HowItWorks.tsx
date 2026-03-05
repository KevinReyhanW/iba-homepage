'use client';

import { motion } from 'framer-motion';

const steps = [
  { number: '01', title: 'Connect Your Data', description: 'Integrate with your existing data sources and document repositories. IBA connects to everything in minutes.', icon: '🔗' },
  { number: '02', title: 'Configure Workflows', description: 'Set up automated workflows for claim processing, document management, and analytics tailored to your processes.', icon: '⚙️' },
  { number: '03', title: 'Get Actionable Insights', description: 'Access real-time dashboards, AI-powered analysis, and automated reports. Make data-driven decisions with confidence.', icon: '📊' },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works section" id="how-it-works">
      <div className="how-it-works__divider" />
      <div className="container">
        <motion.div className="how-it-works__header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <span className="section-label">↯ How It Works</span>
          <h2 className="section-title">Up and running in <span className="gradient-text">three simple steps</span></h2>
          <p className="section-subtitle">Get started with IBA quickly. Our streamlined onboarding means you go from setup to insights in record time.</p>
        </motion.div>

        <div className="how-it-works__steps">
          {steps.map((step, i) => (
            <motion.div key={i} className="step" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: i * 0.15 }}>
              <div className="step__icon-wrap">
                <div className="step__icon">{step.icon}</div>
                {i < steps.length - 1 && <div className="step__connector" />}
              </div>
              <div className="step__content">
                <span className="step__number">{step.number}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__desc">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
