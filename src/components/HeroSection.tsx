import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { useRef } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GitHubMark, LinkedInMark } from './Icons';
import { EASE_EDITORIAL } from '../constants/motion';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.22]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="container hero-content">
        <motion.div
          className="hero-meta-bar"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        >
          <span>{PROFILE.role}</span>
          <span className="sep" aria-hidden="true" />
          <span>{PROFILE.location}</span>
          <span className="sep" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </motion.div>

        <motion.div className="hero-title-wrap" style={{ y: titleY, opacity: titleOpacity }}>
          <h1 className="hero-title">
            <span className="hero-line-mask">
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE_EDITORIAL }}
              >
                Mohammed
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                style={{ display: 'block', color: 'var(--fg-muted)' }}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.18, ease: EASE_EDITORIAL }}
              >
                Ishaan.
              </motion.span>
            </span>
          </h1>
        </motion.div>

        <motion.div
          className="hero-role-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EASE_EDITORIAL }}
        >
          <p className="hero-statement">
            I engineer <strong>ASP.NET Core</strong> Web APIs, optimize slow{' '}
            <strong>SQL Server</strong> paths, and ship full-stack software where clarity and
            reliability come first.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              id="hero-cta-work"
              className="btn btn-primary"
              onClick={scrollToProjects}
            >
              Explore Projects
              <ArrowDownRight size={15} />
            </button>
            <a
              id="hero-cta-resume"
              href={PROFILE.resumeUrl}
              download="Mohammed_Ishaan_Resume.pdf"
              className="btn btn-secondary"
            >
              <FileText size={14} />
              Resume PDF
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-footer-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.52 }}
        >
          <div className="hero-social-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              id="hero-link-github"
            >
              <GitHubMark size={14} />
              github.com/{PROFILE.githubHandle}
              <ArrowUpRight size={12} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              id="hero-link-linkedin"
            >
              <LinkedInMark size={14} />
              LinkedIn
              <ArrowUpRight size={12} />
            </a>
          </div>

          <a
            href="#story"
            className="scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="scroll-cue-line" aria-hidden="true">
              <motion.span
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  background: 'var(--fg)',
                }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  repeat: Infinity,
                  duration: 2.1,
                  ease: 'easeInOut',
                  repeatDelay: 0.4,
                }}
              />
            </span>
            Scroll story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
