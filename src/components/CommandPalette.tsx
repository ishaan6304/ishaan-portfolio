import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EASE_EDITORIAL } from '../constants/motion';
import {
  ALL_DRAWER_PROJECTS,
  NAV_ITEMS,
  PROFILE,
  type GitHubProject,
} from '../data/portfolioData';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: GitHubProject) => void;
  onCopyEmail: () => void;
}

function CommandPaletteDialog({
  theme,
  onClose,
  onToggleTheme,
  onSelectProject,
  onCopyEmail,
}: Omit<CommandPaletteProps, 'open'>) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = NAV_ITEMS.map((nav) => ({
      id: `nav-${nav.id}`,
      group: 'Chapters',
      label: `Go to ${nav.label}`,
      meta: nav.index,
      icon: <ArrowRight size={14} />,
      action: () => {
        onClose();
        document.getElementById(nav.id)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectItems: CommandItem[] = ALL_DRAWER_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects & READMEs',
      label: proj.title,
      meta: proj.repoName ? `/${proj.repoName}` : 'Resume',
      icon: <FolderGit2 size={14} />,
      action: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light Archival' : 'Dark Obsidian'} theme`,
        meta: 'Theme',
        icon: theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy email (${PROFILE.email})`,
        meta: 'Clipboard',
        icon: <Copy size={14} />,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume PDF',
        meta: 'PDF',
        icon: <FileText size={14} />,
        action: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = 'Mohammed_Ishaan_Resume.pdf';
          link.click();
          onClose();
        },
      },
    ];

    const all = [...navItems, ...projectItems, ...actionItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, theme, onClose, onToggleTheme, onSelectProject, onCopyEmail]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items, activeIndex, onClose]);

  const groups = Array.from(new Set(items.map((i) => i.group)));

  return (
    <motion.div
      className="cmd-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      initial={{ opacity: 0, y: -16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
    >
      <div className="cmd-input-row">
        <Search size={16} style={{ color: 'var(--fg-muted)' }} />
        <input
          ref={inputRef}
          id="cmd-palette-input"
          type="text"
          className="cmd-input"
          placeholder="Jump to a chapter, GitHub repo, or action..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
        />
        <kbd className="kbd">ESC</kbd>
      </div>

      <div className="cmd-list">
        {items.length === 0 ? (
          <div
            style={{
              padding: '2rem 1rem',
              textAlign: 'center',
              fontSize: '0.86rem',
              color: 'var(--fg-muted)',
            }}
          >
            No matches for “{query}”
          </div>
        ) : (
          groups.map((groupName) => (
            <div key={groupName}>
              <div className="cmd-group-label">{groupName}</div>
              {items
                .filter((i) => i.group === groupName)
                .map((item) => {
                  const globalIdx = items.findIndex((x) => x.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`cmd-item${globalIdx === activeIndex ? ' selected' : ''}`}
                      onMouseEnter={() => setActiveIndex(globalIdx)}
                      onClick={item.action}
                    >
                      <span className="cmd-item-left">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      <span className="cmd-item-meta">{item.meta}</span>
                    </button>
                  );
                })}
            </div>
          ))
        )}
      </div>

      <div className="cmd-footer">
        <span>↑↓ Navigate · ↵ Open</span>
        <span>Mohammed Ishaan · Portfolio</span>
      </div>
    </motion.div>
  );
}

export function CommandPalette({ open, ...rest }: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={rest.onClose}
          />
          <CommandPaletteDialog {...rest} />
        </>
      )}
    </AnimatePresence>
  );
}
