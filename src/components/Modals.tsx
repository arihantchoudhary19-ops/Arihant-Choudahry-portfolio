import { useEffect } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[20px] p-6 sm:p-8"
        style={{ backgroundColor: 'var(--bg-surface-solid)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 grid h-9 w-9 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-2 text-[0.8rem] font-medium text-[var(--accent-primary)]">
          {project.context} · {project.category} Project
        </div>
        <h3
          id="project-modal-title"
          className="pr-10 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-[1.7rem]"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-[0.96rem] leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="font-mono text-[0.72rem] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Architecture Flow
          </div>
          <div className="mt-1.5 font-mono text-[0.84rem] text-[var(--accent-primary)]">
            {project.architecture}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="font-display text-[0.98rem] font-semibold text-[var(--text-primary)]">
            Key Highlights
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[0.92rem] text-[var(--text-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
          <div className="text-[0.82rem] text-[var(--text-muted)]">
            Stack: {project.tech.join(' · ')}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center gap-2 rounded-[10px] px-5 py-2.5 text-[0.88rem] font-semibold whitespace-nowrap"
            >
              <Github className="h-4 w-4" />
              <span>View Source on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-2.5 text-[0.88rem] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              Close
            </button>
          </div>
          {!project.demoReady && (
            <p className="mt-3 text-[0.8rem] text-[var(--text-muted)]">
              Live hosted deployment is in progress. You can inspect the complete repository on GitHub.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function ResumeModal({
  open,
  onClose,
  onCopyEmail,
  emailCopied,
}: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-[var(--border-strong)] shadow-2xl"
        style={{ backgroundColor: 'var(--bg-surface-solid)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-4">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              Resume Preview
            </h3>
            <p className="text-[0.8rem] text-[var(--text-muted)]">
              Print or save directly as a PDF
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCopyEmail}
              className="hidden items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-[0.82rem] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] sm:inline-flex cursor-pointer"
            >
              {emailCopied ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{emailCopied ? 'Copied' : 'Copy Email'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-accent inline-flex items-center gap-1.5 rounded-[8px] px-4 py-2 text-[0.82rem] font-semibold whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="grid h-9 w-9 place-items-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div
          id="printable-resume"
          className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-8"
        >
          <div className="border-b border-[var(--border-strong)] pb-5">
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-[0.98rem] font-semibold text-[var(--accent-primary)]">
              Full Stack Web Developer · B.Tech CSE (2027)
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.82rem] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {PROFILE.shortLocation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {PROFILE.phone}
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-6 text-[0.88rem]">
            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Summary
              </h4>
              <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.summary}
              </p>
            </section>

            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Experience
              </h4>
              <div className="mt-2.5 space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {exp.role}
                        </span>
                        <span className="text-[var(--text-muted)]"> · </span>
                        <span className="font-medium text-[var(--accent-primary)]">
                          {exp.company}
                        </span>
                      </div>
                      <span className="font-mono text-[0.76rem] text-[var(--text-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Selected Projects
              </h4>
              <div className="mt-2.5 space-y-3">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {proj.title}
                      </span>
                      <span className="font-mono text-[0.75rem] text-[var(--text-muted)]">
                        {proj.tech.join(', ')}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Technical Skills
              </h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {cat.label}:{' '}
                    </span>
                    {cat.items.map((i) => i.name).join(', ')}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Education
              </h4>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="mt-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </span>
                    <span className="font-mono text-[0.76rem] text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    {edu.institution} — {edu.details}
                  </div>
                </div>
              ))}
            </section>

            <section>
              <h4 className="font-display text-[0.82rem] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Certifications & Milestones
              </h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--text-secondary)]">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.id}>
                    <span className="font-medium text-[var(--text-primary)]">
                      {ach.title}
                    </span>{' '}
                    — {ach.issuer} ({ach.date})
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
