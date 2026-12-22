import { FEATURED_PROJECTS, RESUME_PERSONAL_PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import { ChapterHeader, EditorialReveal } from './MotionPrimitives';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

const ALL_SELECTABLE_PROJECTS = [...FEATURED_PROJECTS, ...RESUME_PERSONAL_PROJECTS];

function countMatches(skill: string): number {
  const needle = skill.toLowerCase();
  return ALL_SELECTABLE_PROJECTS.filter(
    (p) =>
      p.matchTags.some((t) => t.toLowerCase() === needle) ||
      p.techStack.some((t) => t.toLowerCase().includes(needle))
  ).length;
}

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <ChapterHeader
          number="05"
          label="Capabilities"
          title="Tools of the craft."
          subtitle="Structured across backend .NET engineering, database performance, web interfaces, cloud deployments, and AI-assisted development."
        />

        <EditorialReveal>
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-group" key={group.index}>
                <div className="skill-group-header">
                  <h3 className="skill-group-title">{group.title}</h3>
                  <span className="skill-group-index">{group.index}</span>
                </div>

                <div className="skill-chip-list">
                  {group.skills.map((skill) => {
                    const matches = countMatches(skill);
                    const isSelected = selectedSkill === skill;
                    const isInteractive = matches > 0;
                    return isInteractive ? (
                      <button
                        key={skill}
                        type="button"
                        className={`skill-chip interactive${isSelected ? ' selected' : ''}`}
                        onClick={() => onSelectSkill(skill)}
                        title={`Filter projects using ${skill} (${matches})`}
                      >
                        {skill}
                      </button>
                    ) : (
                      <span key={skill} className="skill-chip">
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="skills-hint">
            Tip: Click highlighted capabilities with linked repositories (e.g., C#, EF Core, React, Python) to jump straight to matching projects.
          </p>
        </EditorialReveal>
      </div>
    </section>
  );
}
