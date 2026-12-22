import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { IMPACT_METRICS, OPTIMIZATION_STORY } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../constants/motion';
import { AnimatedCounter, ChapterHeader, EditorialReveal } from './MotionPrimitives';

export function ImpactSection() {
  const [mode, setMode] = useState<'before' | 'after'>('after');
  const current = OPTIMIZATION_STORY[mode];

  return (
    <section id="impact" className="section">
      <div className="container">
        <ChapterHeader
          number="02"
          label="Engineering Impact"
          title="Numbers earned in production."
          subtitle="Measured outcomes from optimizing enterprise .NET master-data workflows and building NLP-driven analytics tools."
        />

        <div className="metrics-grid">
          {IMPACT_METRICS.map((metric, idx) => (
            <EditorialReveal key={metric.label} delay={idx * 0.06} className="metric-cell">
              <div className="metric-value">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <div className="metric-label">{metric.label}</div>
              <p className="metric-context">{metric.context}</p>
            </EditorialReveal>
          ))}
        </div>

        <EditorialReveal delay={0.1}>
          <div className="opt-panel">
            <div className="opt-panel-top">
              <div className="opt-panel-heading">
                <h3 className="opt-panel-title">Case Note: SQL &amp; Authorization Tuning</h3>
                <span className="opt-panel-sub">
                  Toggle to compare architecture before vs. after optimization at PaceWisdom Solutions
                </span>
              </div>

              <div className="segmented" role="tablist" aria-label="Optimization comparison view">
                {(['before', 'after'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    id={`opt-toggle-${option}`}
                    role="tab"
                    aria-selected={mode === option}
                    className={`seg-btn${mode === option ? ' active' : ''}`}
                    onClick={() => setMode(option)}
                  >
                    {mode === option && (
                      <motion.span
                        layoutId="opt-seg-pill"
                        className="seg-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {option === 'before' ? 'Before Tuning' : 'After Tuning'}
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-panel-body">
              <div className="opt-visual">
                <div className="opt-bar-group">
                  <div className="opt-bar-meta">
                    <span>{current.loadLabel}</span>
                    <span>{current.loadNote}</span>
                  </div>
                  <div className="opt-bar-track">
                    <motion.div
                      className={`opt-bar-fill${mode === 'before' ? ' muted' : ''}`}
                      initial={false}
                      animate={{ width: `${current.loadBarPct}%` }}
                      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    />
                  </div>
                </div>

                <div className="opt-bar-group">
                  <div className="opt-bar-meta">
                    <span>{current.queryLabel}</span>
                    <span>{current.queryNote}</span>
                  </div>
                  <div className="opt-bar-track">
                    <motion.div
                      className={`opt-bar-fill${mode === 'before' ? ' muted' : ''}`}
                      initial={false}
                      animate={{ width: `${current.queryBarPct}%` }}
                      transition={{ duration: 0.55, delay: 0.05, ease: EASE_EDITORIAL }}
                    />
                  </div>
                </div>

                <div className="opt-bar-group">
                  <div className="opt-bar-meta">
                    <span>{current.authLabel}</span>
                    <span>{current.authNote}</span>
                  </div>
                  <div className="opt-bar-track">
                    <motion.div
                      className={`opt-bar-fill${mode === 'before' ? ' muted' : ''}`}
                      initial={false}
                      animate={{ width: `${current.authBarPct}%` }}
                      transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
                    />
                  </div>
                </div>
              </div>

              <div className="opt-notes">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  >
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        marginBottom: '0.85rem',
                      }}
                    >
                      {current.heading}
                    </h4>
                    <ul className="opt-note-list">
                      {current.bullets.map((bullet, i) => (
                        <li key={bullet}>
                          <span className="opt-bullet">0{i + 1}</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
