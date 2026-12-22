import { CREDENTIALS, PROFILE, TIMELINE } from '../data/portfolioData';
import { ChapterHeader, EditorialReveal } from './MotionPrimitives';

export function StorySection() {
  return (
    <section id="story" className="section">
      <div className="container">
        <div className="story-grid">
          <div className="story-sticky">
            <ChapterHeader
              number="01"
              label="The Story"
              title="Built from the database up."
            />

            <EditorialReveal delay={0.1}>
              <div className="story-fact-list">
                {PROFILE.quickFacts.map((fact) => (
                  <div className="story-fact" key={fact.key}>
                    <span className="story-fact-key">{fact.key}</span>
                    <span className="story-fact-val">{fact.value}</span>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>

          <div className="story-body">
            <EditorialReveal>
              <p className="story-lead">
                I enjoy tracing slow screens back to the single query causing them—and turning
                complex enterprise requirements into calm, maintainable code.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <p className="story-prose">
                {PROFILE.summary} Across clinical trial platforms, corporate master-data suites,
                and open-source GitHub builds, my focus stays consistent: clean service boundaries,
                predictable authorization, and fast data access.
              </p>
            </EditorialReveal>

            <div className="timeline">
              {TIMELINE.map((entry, idx) => (
                <EditorialReveal key={entry.year + entry.title} delay={idx * 0.08}>
                  <article className="timeline-item">
                    <span className="timeline-year">{entry.year}</span>
                    <div>
                      <h3 className="timeline-title">{entry.title}</h3>
                      <p className="timeline-org">{entry.org}</p>
                      <p className="timeline-desc">{entry.description}</p>
                    </div>
                  </article>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal delay={0.12}>
              <div className="credentials-row">
                {CREDENTIALS.map((cred) => (
                  <div className="credential-card" key={cred.title}>
                    <span className="credential-kind">{cred.kind}</span>
                    <h3 className="credential-title">{cred.title}</h3>
                    <p className="credential-detail">{cred.detail}</p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
