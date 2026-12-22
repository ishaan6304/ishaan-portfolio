import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp, Check } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StorySection } from './components/StorySection';
import { NAV_ITEMS, PROFILE, type GitHubProject } from './data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('mi-portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<GitHubProject | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('mi-portfolio-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#09090B' : '#F6F5F2');
    }
  }, [theme]);

  // Track active narrative chapter as user scrolls
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleTopReset = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(PROFILE.email);
    }
  }, [showToast]);

  const handleSelectSkill = useCallback((skill: string) => {
    setSelectedSkill((prev) => {
      const next = prev === skill ? null : skill;
      if (next) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return next;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main>
        <HeroSection />
        <StorySection />
        <ImpactSection />
        <ExperienceSection />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
          onSelectProject={setSelectedProject}
        />
        <SkillsSection selectedSkill={selectedSkill} onSelectSkill={handleSelectSkill} />
        <ContactSection onNotify={showToast} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {CURRENT_YEAR} {PROFILE.name} · Built with React &amp; Framer Motion
          </span>
          <button
            type="button"
            className="hero-social-link"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={cmdOpen}
        theme={theme}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
          >
            <Check size={14} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
