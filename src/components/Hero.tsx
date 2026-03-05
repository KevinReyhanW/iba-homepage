'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function FloatingOrb({ size, x, y, delay, color }: { size: number; x: string; y: string; delay: number; color: string }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        filter: `blur(${size * 0.6}px)`,
        left: x,
        top: y,
        opacity: 0.4,
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -10, 5, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration: 12 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.15 + 0.05,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.03 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero__particles" />
      <FloatingOrb size={400} x="5%" y="10%" delay={0} color="rgba(37, 99, 235, 0.04)" />
      <FloatingOrb size={300} x="65%" y="5%" delay={2} color="rgba(99, 102, 241, 0.03)" />
      <FloatingOrb size={350} x="80%" y="55%" delay={4} color="rgba(37, 99, 235, 0.03)" />
      <FloatingOrb size={250} x="2%" y="65%" delay={1} color="rgba(99, 102, 241, 0.04)" />
      <div className="hero__gradient-top" />
      <div className="hero__gradient-bottom" />

      <div className="container hero__content">
        <motion.div className="hero__badge" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <span className="hero__badge-dot" />
          Powered by keycenter.ai
        </motion.div>

        <motion.h1 className="hero__title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          Intelligence{' '}
          <span className="gradient-text">Business Analyst</span>
          <br />
          for the Modern Enterprise
        </motion.h1>

        <motion.p className="hero__subtitle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
          A comprehensive AI-powered platform that streamlines analytics, document management,
          presales workflows, and claim processing — all in one unified experience.
        </motion.p>

        <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}>
          <a href="#contact" className="btn btn-primary btn--lg hero__cta-btn">
            Request a Demo
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#features" className="btn btn-secondary btn--lg">Explore Features</a>
        </motion.div>

        <motion.div className="hero__trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.0 }}>
          <div className="hero__trust-divider" />
          <p className="hero__trust-text">Trusted by <strong>500+</strong> enterprises worldwide</p>
          <div className="hero__trust-logos">
            <span className="hero__trust-logo">FinanceCore</span>
            <span className="hero__trust-logo">MedGroup</span>
            <span className="hero__trust-logo">Pacific Insurance</span>
            <span className="hero__trust-logo">DataBridge</span>
          </div>
        </motion.div>

        <motion.div className="hero__preview" initial={{ opacity: 0, y: 50, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero__preview-glow" />
          <div className="hero__preview-card">
            <div className="hero__preview-header">
              <div className="hero__preview-dots">
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#22c55e' }} />
              </div>
              <span className="hero__preview-title">IBA Analytics Dashboard</span>
            </div>
            <div className="hero__preview-body">
              <div className="hero__preview-sidebar">
                <div className="preview-nav-item preview-nav-item--active">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" /><rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>
                  Dashboard
                </div>
                <div className="preview-nav-item">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 3h12v2H2V3zm0 4h12v2H2V7zm0 4h8v2H2v-2z" /></svg>
                  Documents
                </div>
                <div className="preview-nav-item">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="5" r="3" /><path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" /></svg>
                  Presales
                </div>
                <div className="preview-nav-item">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l2.5 5 5.5.8-4 3.9.9 5.3L8 13.5 3.1 16l.9-5.3-4-3.9L5.5 6z" /></svg>
                  Claims
                </div>
              </div>
              <div className="hero__preview-main">
                <div className="preview-stats">
                  <div className="preview-stat">
                    <span className="preview-stat__label">Revenue</span>
                    <span className="preview-stat__value">$2.4M</span>
                    <span className="preview-stat__change preview-stat__change--up">↑ 12.5%</span>
                  </div>
                  <div className="preview-stat">
                    <span className="preview-stat__label">Documents</span>
                    <span className="preview-stat__value">18,429</span>
                    <span className="preview-stat__change preview-stat__change--up">↑ 8.2%</span>
                  </div>
                  <div className="preview-stat">
                    <span className="preview-stat__label">Claims</span>
                    <span className="preview-stat__value">3,847</span>
                    <span className="preview-stat__change preview-stat__change--up">↑ 5.1%</span>
                  </div>
                </div>
                <div className="preview-chart">
                  <svg viewBox="0 0 400 100" className="preview-chart__svg">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(37,99,235,0.15)" />
                        <stop offset="100%" stopColor="rgba(37,99,235,0)" />
                      </linearGradient>
                    </defs>
                    <path d="M0,80 Q50,70 100,50 T200,30 T300,45 T400,20" stroke="#2563eb" strokeWidth="2.5" fill="none" />
                    <path d="M0,80 Q50,70 100,50 T200,30 T300,45 T400,20 L400,100 L0,100 Z" fill="url(#chartGrad)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
