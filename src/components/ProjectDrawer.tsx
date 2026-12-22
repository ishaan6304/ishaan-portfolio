import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Terminal,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALL_DRAWER_PROJECTS, type GitHubProject } from '../data/portfolioData';
import { GitHubMark } from './Icons';
import { EASE_EDITORIAL } from '../constants/motion';

interface ProjectDrawerProps {
  project: GitHubProject | null;
  onClose: () => void;
  onSelectProject: (project: GitHubProject) => void;
}

export function ProjectDrawer({ project, onClose, onSelectProject }: ProjectDrawerProps) {
  const [copiedCloneId, setCopiedCloneId] = useState<string | null>(null);
  const copiedClone = Boolean(project && copiedCloneId === project.id);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? ALL_DRAWER_PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? ALL_DRAWER_PROJECTS[(currentIdx - 1 + ALL_DRAWER_PROJECTS.length) % ALL_DRAWER_PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? ALL_DRAWER_PROJECTS[(currentIdx + 1) % ALL_DRAWER_PROJECTS.length] : null;

  const copyClone = async (projectId: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCloneId(projectId);
      setTimeout(() => {
        setCopiedCloneId((cur) => (cur === projectId ? null : cur));
      }, 1800);
    } catch {
      // Fallback ignored cleanly
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
          />

          <motion.aside
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          >
            <div className="drawer-header">
              <span className="drawer-source-label">{project.sourceLabel}</span>
              <button
                type="button"
                id="btn-close-drawer"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close project overview"
              >
                <X size={16} />
              </button>
            </div>

            <div className="drawer-scroll">
              {project.image && (
                <img
                  src={project.image}
                  alt={`${project.title} monochrome visual`}
                  className="drawer-hero-img"
                />
              )}

              <div>
                <h2 id="drawer-project-title" className="drawer-title">
                  {project.title}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    color: 'var(--fg-muted)',
                    marginTop: '0.45rem',
                  }}
                >
                  {project.repoName ? `mhdishaan04/${project.repoName}` : 'Listed on Resume'}
                </p>
              </div>

              <div className="drawer-meta-grid">
                <div className="drawer-meta-cell">
                  <span className="drawer-meta-key">Category</span>
                  <span className="drawer-meta-val">{project.category}</span>
                </div>
                <div className="drawer-meta-cell">
                  <span className="drawer-meta-key">Stack Focus</span>
                  <span className="drawer-meta-val">{project.primaryLanguage}</span>
                </div>
                <div className="drawer-meta-cell">
                  <span className="drawer-meta-key">Timeline</span>
                  <span className="drawer-meta-val">{project.year}</span>
                </div>
              </div>

              <div>
                <h3 className="drawer-section-heading">Simple Intro</h3>
                <p className="drawer-prose" style={{ marginBottom: '0.75rem' }}>
                  {project.shortIntro}
                </p>
                <p className="drawer-prose">{project.readmeSummary}</p>
              </div>

              <div>
                <h3 className="drawer-section-heading">Key Highlights</h3>
                <ul className="drawer-list">
                  {project.highlights.map((item, idx) => (
                    <li key={item}>
                      <span className="opt-bullet">0{idx + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.architectureNote && (
                <div>
                  <h3 className="drawer-section-heading">Architecture Flow</h3>
                  <div className="code-block" style={{ whiteSpace: 'normal', lineHeight: 1.6 }}>
                    <span>{project.architectureNote}</span>
                  </div>
                </div>
              )}

              {project.limitations && project.limitations.length > 0 && (
                <div>
                  <h3 className="drawer-section-heading">Documented Trade-offs</h3>
                  <ul className="drawer-list">
                    {project.limitations.map((lim) => (
                      <li key={lim}>
                        <span className="opt-bullet">—</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="drawer-section-heading">Technologies</h3>
                <div className="tag-row">
                  {project.techStack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.cloneCommand && (
                <div>
                  <h3 className="drawer-section-heading">Clone Locally</h3>
                  <div className="code-block">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Terminal size={13} />
                      <code>{project.cloneCommand}</code>
                    </span>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 28, height: 28, flexShrink: 0 }}
                      onClick={() => copyClone(project.id, project.cloneCommand!)}
                      aria-label="Copy git clone command"
                    >
                      {copiedClone ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>
              )}

              {/* Traversal Footer inside scroll area */}
              {prevProject && nextProject && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSelectProject(prevProject)}
                  >
                    <ArrowLeft size={13} />
                    Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSelectProject(nextProject)}
                  >
                    Next Project
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}
            </div>

            <div className="drawer-footer">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GitHubMark size={15} />
                  View on GitHub
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open Live Demo
                  <ArrowUpRight size={14} />
                </a>
              )}
              {!project.githubUrl && !project.liveUrl && (
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Close Summary
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
