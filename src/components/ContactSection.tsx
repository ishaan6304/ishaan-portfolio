import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GitHubMark, LinkedInMark } from './Icons';
import { ChapterHeader, EditorialReveal } from './MotionPrimitives';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(PROFILE.email);
    }
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim() ? `Portfolio inquiry from ${name.trim()}` : 'Opportunity / Collaboration — Portfolio'
    );
    const bodyLines = [
      message.trim() || 'Hi Mohammed Ishaan,',
      '',
      name.trim() ? `From: ${name.trim()}` : '',
      email.trim() ? `Reply-to: ${email.trim()}` : '',
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with the draft');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <ChapterHeader
          number="06"
          label="Contact"
          title="Let’s build something reliable."
        />

        <div className="contact-grid">
          <EditorialReveal>
            <p className="contact-headline">
              Open to .NET &amp; Full Stack opportunities.
            </p>
            <p className="section-subtitle">
              Whether you’re hiring for backend ASP.NET Core engineering, full-stack web roles,
              or just want to talk about SQL optimization and clean API design—reach out anytime.
            </p>

            <div className="contact-email-box">
              <a
                href={`mailto:${PROFILE.email}`}
                id="btn-direct-email"
                className="btn btn-primary"
              >
                <Mail size={14} />
                {PROFILE.email}
              </a>
              <button
                type="button"
                id="btn-copy-email"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </div>

            <div className="contact-channels">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <span className="contact-channel-label">GitHub</span>
                <span className="contact-channel-val">
                  <GitHubMark size={15} />
                  github.com/{PROFILE.githubHandle}
                  <ArrowUpRight size={14} />
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-row"
              >
                <span className="contact-channel-label">LinkedIn</span>
                <span className="contact-channel-val">
                  <LinkedInMark size={15} />
                  linkedin.com/{PROFILE.linkedinHandle}
                  <ArrowUpRight size={14} />
                </span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="contact-channel-row"
              >
                <span className="contact-channel-label">Phone</span>
                <span className="contact-channel-val mono">{PROFILE.phone}</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Mohammed_Ishaan_Resume.pdf"
                className="contact-channel-row"
              >
                <span className="contact-channel-label">Resume</span>
                <span className="contact-channel-val">
                  <FileText size={15} />
                  Mohammed_Ishaan_Resume.pdf
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.1}>
            <form className="composer-card" onSubmit={handleCompose}>
              <h3 className="composer-title">Draft a quick note</h3>
              <p className="composer-sub">
                Composes a ready-to-send draft directly in your email client.
              </p>

              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name or team"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Role details, project idea, or a quick hello..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" id="btn-compose-submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={14} />
                Open Draft in Email App
              </button>
            </form>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
