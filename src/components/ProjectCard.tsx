import { useRef } from 'react';
import {
  ArrowUpRight,
  Clock,
  Github,
  HeartHandshake,
  LineChart,
  Users,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

function getProjectIcon(id: string) {
  switch (id) {
    case 'ems':
      return <Users className="h-5 w-5" />;
    case 'avasa-web':
      return <HeartHandshake className="h-5 w-5" />;
    default:
      return <LineChart className="h-5 w-5" />;
  }
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateX(${(
      -y * 6
    ).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="glass-card flex h-full flex-col justify-between gap-5 rounded-[20px] p-6 will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] text-[var(--accent-primary)]"
            style={{ backgroundColor: 'var(--accent-glow)' }}
          >
            {getProjectIcon(project.id)}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-amber-600 dark:text-amber-400">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap">{project.demoStatus}</span>
          </span>
        </div>

        <div className="mb-1 text-[0.78rem] font-medium text-[var(--text-muted)]">
          {project.context}
        </div>
        <h3 className="font-display text-[1.22rem] font-bold leading-snug text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5">
          <div className="font-mono text-[0.78rem] font-semibold text-[var(--accent-primary)]">
            {project.metricVal}
          </div>
          <div className="mt-0.5 text-[0.8rem] text-[var(--text-secondary)]">
            {project.metricLbl}
          </div>
        </div>

        <p className="mt-4 font-mono text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
          {project.tech.join(' · ')}
        </p>
      </div>

      <div className="flex items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="btn-accent flex flex-1 items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-2.5 text-[0.84rem] font-semibold whitespace-nowrap cursor-pointer"
        >
          <span>Project Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </button>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[0.84rem] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] whitespace-nowrap"
        >
          <Github className="h-3.5 w-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}
