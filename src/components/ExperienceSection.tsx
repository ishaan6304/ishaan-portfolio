import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { ENTERPRISE_CASE_STUDIES } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../constants/motion';
import { ChapterHeader, EditorialReveal } from './MotionPrimitives';

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string>(ENTERPRISE_CASE_STUDIES[0].id);

  return (
    <section id="experience" className="section">
      <div className="container">
        <ChapterHeader
          number="03"
          label="Enterprise Work"
          title="Three systems in production."
          subtitle="Proprietary client platforms engineered during my .NET Developer internship. Expand any chapter to review scope and outcomes."
        />

        <EditorialReveal>
          <div className="experience-banner">
            <span className="exp-company">PaceWisdom Solutions — .NET Developer Intern</span>
            <span className="exp-meta">Mangalore, Karnataka (Onsite) · Jan 2026 – Present</span>
          </div>
        </EditorialReveal>

        <div className="accordion-list">
          {ENTERPRISE_CASE_STUDIES.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`accordion-item${isOpen ? ' open' : ''}`}
              >
                <button
                  type="button"
                  id={`exp-trigger-${item.id}`}
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`exp-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span className="acc-num">{item.index}</span>
                  <span className="acc-title">{item.title}</span>
                  <span className="acc-status">{item.status}</span>
                  <span className="acc-icon" aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`exp-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`exp-trigger-${item.id}`}
                      className="accordion-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                    >
                      <div className="accordion-inner">
                        <div>
                          <p className="acc-summary">{item.summary}</p>
                          <ul className="acc-bullets">
                            {item.bullets.map((bullet, idx) => (
                              <li key={bullet}>
                                <span className="opt-bullet">0{idx + 1}</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="acc-side">
                          <div>
                            <div className="acc-side-label">Domain</div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--fg)' }}>{item.domain}</p>
                          </div>

                          <div>
                            <div className="acc-side-label">Stack</div>
                            <div className="tag-row">
                              {item.techStack.map((tech) => (
                                <span className="tag" key={tech}>
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <p className="acc-privacy-note">{item.privacyNote}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
