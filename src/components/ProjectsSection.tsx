import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, LayoutGrid, List, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
  PROFILE,
  RESUME_PERSONAL_PROJECTS,
  type GitHubProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { GitHubMark } from './Icons';
import { EASE_EDITORIAL } from '../constants/motion';
import { ChapterHeader, EditorialReveal } from './MotionPrimitives';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & .NET', 'AI & Data', 'Frontend & Tools'];

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
  onSelectProject: (project: GitHubProject) => void;
}

export function ProjectsSection({
  selectedSkill,
  onClearSkill,
  onSelectProject,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'index'>('cards');
  const [showArchive, setShowArchive] = useState(false);

  const filteredFeatured = useMemo(() => {
    const base = [...FEATURED_PROJECTS, ...RESUME_PERSONAL_PROJECTS];
    return base.filter((project) => {
      const catMatch = category === 'All' || project.category === category;
      const skillMatch =
        !selectedSkill ||
        project.matchTags.some((t) => t.toLowerCase() === selectedSkill.toLowerCase()) ||
        project.techStack.some((t) => t.toLowerCase().includes(selectedSkill.toLowerCase()));
      return catMatch && skillMatch;
    });
  }, [category, selectedSkill]);

  const visibleFeatured = useMemo(() => {
    if (selectedSkill || category !== 'All') {
      return filteredFeatured;
    }
    return FEATURED_PROJECTS;
  }, [filteredFeatured, selectedSkill, category]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <ChapterHeader
          number="04"
          label="GitHub & Case Studies"
          title="Selected work & READMEs."
          subtitle="Direct links to public GitHub repositories and live deployments. Select any project to open its full README-synthesized overview, highlights, and architecture notes."
        />

        <EditorialReveal>
          <div className="projects-toolbar">
            <div className="filter-strip" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  id={`filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  role="tab"
                  aria-selected={category === cat}
                  className={`filter-btn${category === cat ? ' active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {category === cat && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {cat}
                </button>
              ))}
            </div>

            <div className="toolbar-right">
              {selectedSkill && (
                <button
                  type="button"
                  id="btn-clear-skill-filter"
                  className="active-skill-banner"
                  onClick={onClearSkill}
                >
                  <span>Skill: {selectedSkill}</span>
                  <X size={13} />
                </button>
              )}

              <div className="segmented" aria-label="Toggle project layout">
                <button
                  type="button"
                  id="btn-view-cards"
                  className={`seg-btn${viewMode === 'cards' ? ' active' : ''}`}
                  onClick={() => setViewMode('cards')}
                  aria-label="Card view"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  {viewMode === 'cards' && (
                    <motion.span
                      layoutId="view-mode-pill"
                      className="seg-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <LayoutGrid size={13} />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  id="btn-view-index"
                  className={`seg-btn${viewMode === 'index' ? ' active' : ''}`}
                  onClick={() => setViewMode('index')}
                  aria-label="Index list view"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  {viewMode === 'index' && (
                    <motion.span
                      layoutId="view-mode-pill"
                      className="seg-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <List size={13} />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {visibleFeatured.length === 0 ? (
          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              background: 'var(--bg-elevated)',
            }}
          >
            <p style={{ color: 'var(--fg-secondary)', marginBottom: '1rem' }}>
              No featured repositories matched both <strong>{category}</strong> and{' '}
              <strong>{selectedSkill}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setCategory('All');
                onClearSkill();
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === 'cards' ? (
              <motion.div
                key="cards-view"
                className="projects-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              >
                {visibleFeatured.map((project, idx) => {
                  const shouldSpanTwo =
                    project.spanTwo && category === 'All' && !selectedSkill && idx === 0;
                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                      className={`project-card${shouldSpanTwo ? ' span-2' : ''}`}
                    >
                      {project.image && (
                        <div
                          className="project-media"
                          onClick={() => onSelectProject(project)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectProject(project);
                            }
                          }}
                          aria-label={`Read overview for ${project.title}`}
                        >
                          <img src={project.image} alt={`${project.title} monochrome artwork`} />
                          {project.imageCaption && (
                            <span className="project-media-caption">{project.imageCaption}</span>
                          )}
                        </div>
                      )}

                      <div className="project-body">
                        <div className="project-top-row">
                          <span>
                            {project.year} · {project.primaryLanguage}
                          </span>
                          <span className="project-readme-flag">
                            {project.repoName ? `/${project.repoName}` : 'Resume Project'}
                          </span>
                        </div>

                        <h3
                          className="project-title"
                          onClick={() => onSelectProject(project)}
                        >
                          {project.title}
                        </h3>

                        <p className="project-intro">{project.shortIntro}</p>

                        <div className="tag-row">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span className="tag" key={tech}>
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 4 && (
                            <span className="tag">+{project.techStack.length - 4}</span>
                          )}
                        </div>

                        <div className="project-footer">
                          <button
                            type="button"
                            id={`btn-read-${project.id}`}
                            className="text-link"
                            onClick={() => onSelectProject(project)}
                          >
                            Read overview
                            <ArrowUpRight size={13} />
                          </button>

                          <div className="project-links">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-link muted"
                                id={`link-gh-${project.id}`}
                              >
                                <GitHubMark size={13} />
                                GitHub
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-link muted"
                                id={`link-live-${project.id}`}
                              >
                                Live
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="index-view"
                className="index-list"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              >
                {visibleFeatured.map((project, idx) => (
                  <div className="index-row" key={project.id}>
                    <span className="index-num">{String(idx + 1).padStart(2, '0')}</span>
                    <button
                      type="button"
                      className="index-title-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      {project.title}
                    </button>
                    <p className="index-intro">{project.shortIntro}</p>
                    <span className="index-lang">{project.primaryLanguage}</span>
                    <div className="index-actions">
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => onSelectProject(project)}
                      >
                        Details
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link muted"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <GitHubMark size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Resume Personal Projects (not yet public on GitHub) when viewing default All */}
        {category === 'All' && !selectedSkill && (
          <EditorialReveal delay={0.1}>
            <div style={{ marginTop: '2.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--fg-muted)',
                  marginBottom: '1rem',
                }}
              >
                Additional Personal Projects (from Resume)
              </div>
              <div className="credentials-row">
                {RESUME_PERSONAL_PROJECTS.map((proj) => (
                  <article className="archive-card" key={proj.id}>
                    <div className="archive-card-top">
                      <span>{proj.primaryLanguage}</span>
                      <span>Private / Local</span>
                    </div>
                    <h3 className="archive-card-title">{proj.title}</h3>
                    <p className="archive-card-desc">{proj.shortIntro}</p>
                    <div className="archive-card-links">
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => onSelectProject(proj)}
                      >
                        Read summary
                        <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </EditorialReveal>
        )}

        {/* Expandable GitHub Archive */}
        <EditorialReveal delay={0.12}>
          <div className="archive-block">
            <div className="archive-header">
              <div>
                <h3 className="archive-title">More on GitHub ({ARCHIVE_REPOS.length} repos)</h3>
                <p className="archive-sub">
                  Foundational web utilities, JS challenges, notebooks, and earlier portfolio iterations
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={`${PROFILE.githubUrl}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  View all 20 on GitHub
                  <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  id="btn-toggle-archive"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowArchive((prev) => !prev)}
                  aria-expanded={showArchive}
                >
                  {showArchive ? 'Hide archive' : 'Browse archive'}
                  {showArchive ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showArchive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="archive-grid">
                    {ARCHIVE_REPOS.map((repo) => (
                      <article className="archive-card" key={repo.id}>
                        <div className="archive-card-top">
                          <span>{repo.primaryLanguage}</span>
                          <span>{repo.year}</span>
                        </div>
                        <h4 className="archive-card-title">{repo.title}</h4>
                        <p className="archive-card-desc">{repo.shortIntro}</p>
                        <div className="archive-card-links">
                          <button
                            type="button"
                            className="text-link"
                            onClick={() => onSelectProject(repo)}
                          >
                            Summary
                          </button>
                          {repo.githubUrl && (
                            <a
                              href={repo.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link muted"
                            >
                              GitHub
                              <ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
