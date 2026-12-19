import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Database,
  FileDown,
  Github,
  GraduationCap,
  Laptop,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  Sparkles,
  User,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CORE_STRENGTHS,
  EDUCATION,
  EXPERIENCES,
  HERO_IMPACT,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_CATEGORIES,
  STATS,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroCanvas } from './components/HeroCanvas';
import { SkillsRadarChart } from './components/SkillsRadarChart';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal, ResumeModal } from './components/Modals';

type ThemeMode = 'dark' | 'light';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'Internship', 'Independent'];

function getSkillIcon(id: string) {
  switch (id) {
    case 'Frontend':
      return <Laptop className="h-[18px] w-[18px] text-[var(--accent-primary)]" />;
    case 'Backend':
      return <Server className="h-[18px] w-[18px] text-[var(--accent-primary)]" />;
    case 'Database':
      return <Database className="h-[18px] w-[18px] text-[var(--accent-primary)]" />;
    default:
      return <Wrench className="h-[18px] w-[18px] text-[var(--accent-primary)]" />;
  }
}

function getAchievementIcon(icon: 'certificate' | 'code' | 'award' | 'sparkles') {
  switch (icon) {
    case 'certificate':
      return <Award className="h-5 w-5" />;
    case 'code':
      return <Code2 className="h-5 w-5" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />;
    default:
      return <Award className="h-5 w-5" />;
  }
}

function useTypingRole(roles: string[]) {
  const [text, setText] = useState(roles[0] ?? '');

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || roles.length === 0) {
      setText(roles[0] ?? '');
      return;
    }

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timerId = 0;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx += 1;
        setText(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 1750);
          return;
        }
        timerId = window.setTimeout(tick, 62);
      } else {
        charIdx -= 1;
        setText(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timerId = window.setTimeout(tick, 360);
          return;
        }
        timerId = window.setTimeout(tick, 34);
      }
    };

    timerId = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timerId);
  }, [roles]);

  return text;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [photoError, setPhotoError] = useState(false);
  const [expandedExp, setExpandedExp] = useState<Record<string, boolean>>({
    esdar: true,
    avasa: false,
  });
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [statsValues, setStatsValues] = useState<number[]>(() =>
    STATS.map(() => 0)
  );
  const [toast, setToast] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: 'idle' | 'success' | 'info' | 'error';
    text: string;
    detail?: string;
    mailtoHref?: string;
    gmailHref?: string;
    showDirectPostFallback?: boolean;
    savedPayload?: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
  }>({ type: 'idle', text: '' });

  const toastTimerRef = useRef<number | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const skillsRef = useRef<HTMLElement | null>(null);
  const statsStartedRef = useRef(false);

  const typingRole = useTypingRole(PROFILE.roles);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Sync theme class & data-theme attribute
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Copy helpers
  const copyToClipboard = useCallback(
    async (value: string, label: string, kind: 'email' | 'phone') => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // fallback for restricted clipboard contexts
        const el = document.createElement('textarea');
        el.value = value;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      if (kind === 'email') {
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 2000);
      } else {
        setPhoneCopied(true);
        window.setTimeout(() => setPhoneCopied(false), 2000);
      }
      showToast(`${label} copied to clipboard.`);
    },
    [showToast]
  );

  // Trigger count-up stats
  const startStatsAnimation = useCallback(() => {
    if (statsStartedRef.current) return;
    statsStartedRef.current = true;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStatsValues(STATS.map((s) => s.value));
      return;
    }

    const duration = 680;
    const startTime = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStatsValues(STATS.map((s) => Math.round(s.value * eased)));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setStatsValues(STATS.map((s) => s.value));
      }
    };
    requestAnimationFrame(frame);
  }, []);

  // Scroll reveals + stats/skills triggers
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sections = document.querySelectorAll('.reveal-section');
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      sections.forEach((el) => el.classList.add('is-visible'));
      startStatsAnimation();
      setSkillsAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target === aboutRef.current) startStatsAnimation();
            if (entry.target === skillsRef.current) setSkillsAnimated(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((el) => observer.observe(el));

    // Safety fallback so stats & bars always populate cleanly
    const fallback = window.setTimeout(() => {
      startStatsAnimation();
      setSkillsAnimated(true);
    }, 950);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [startStatsAnimation]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const updateFormField = (
    field: 'name' | 'email' | 'subject' | 'message',
    value: string
  ) => {
    setFormState((s) => ({ ...s, [field]: value }));
    if (formStatus.type !== 'idle') {
      setFormStatus({ type: 'idle', text: '' });
    }
  };

  const buildEmailFallbacks = (
    name: string,
    email: string,
    subject: string,
    message: string
  ) => {
    const bodyText = `Hi Arihant,\n\n${message}\n\n— ${name}\n${email}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    return { mailtoHref, gmailHref };
  };

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!name || !email || !subject || !message) {
      setFormStatus({
        type: 'error',
        text: 'Please fill in all fields before sending your message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (message.length < 5) {
      setFormStatus({
        type: 'error',
        text: 'Please write a brief message (at least 5 characters).',
      });
      return;
    }

    const { mailtoHref, gmailHref } = buildEmailFallbacks(
      name,
      email,
      subject,
      message
    );
    const customEndpoint = (
      import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
    )?.trim();
    const web3FormsKey = (
      import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
    )?.trim();
    const usingWeb3Forms = !customEndpoint && !!web3FormsKey;
    const usingFormSubmit = !customEndpoint && !web3FormsKey;

    const endpoint = customEndpoint
      ? customEndpoint
      : usingWeb3Forms
      ? 'https://api.web3forms.com/submit'
      : `https://formsubmit.co/ajax/${PROFILE.email}`;

    const savedPayload = { name, email, subject, message };

    const payload = usingWeb3Forms
      ? {
          access_key: web3FormsKey,
          name,
          email,
          subject: `Portfolio Inquiry: ${subject}`,
          message,
          from_name: 'Portfolio Contact Form',
        }
      : {
          name,
          email,
          _replyto: email,
          _subject: `Portfolio Inquiry: ${subject}`,
          _url: window.location.origin,
          _captcha: 'false',
          _template: 'table',
          subject,
          message,
        };

    setIsSubmitting(true);
    setFormStatus({ type: 'idle', text: '' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text().catch(() => '');
      let data: Record<string, unknown> | null = null;
      try {
        data = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        data = null;
      }

      if (!data) {
        const titleMatch = rawText.match(/<title[^>]*>([^<]+)<\/title>/i);
        const htmlTitle = titleMatch ? titleMatch[1].trim() : '';
        const detail = htmlTitle
          ? `HTTP ${response.status} — ${htmlTitle}`
          : `HTTP ${response.status} (non-JSON response)`;

        setFormStatus({
          type: 'error',
          text: 'FormSubmit returned a web page instead of a JSON response (usually a CAPTCHA or origin check). Your message is preserved below — click "Submit via FormSubmit Page" once to finish the check, or click "Send via Gmail" to deliver immediately.',
          detail,
          mailtoHref,
          gmailHref,
          showDirectPostFallback: usingFormSubmit,
          savedPayload,
        });
        showToast('Use FormSubmit Page or Gmail to send.');
        return;
      }

      const rawSuccess = data?.success;
      const isExplicitSuccess =
        response.ok && (rawSuccess === true || rawSuccess === 'true');
      const serverMessage =
        typeof data?.message === 'string' ? data.message : '';

      if (isExplicitSuccess) {
        setFormStatus({
          type: 'success',
          text: `Message sent to ${PROFILE.email}! Check your Inbox (and Spam / Promotions on first delivery) for the email.`,
          detail: serverMessage || 'Confirmed by email server (HTTP 200)',
          gmailHref,
          mailtoHref,
        });
        showToast('Message sent successfully!');
        setFormState({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (
        serverMessage.toLowerCase().includes('activat') ||
        serverMessage.toLowerCase().includes('confirm')
      ) {
        setFormStatus({
          type: 'info',
          text: `One-time activation needed: FormSubmit has queued your message and emailed an "Activate Form" link to ${PROFILE.email}. Check Inbox, Spam, Promotions, and All Mail (from noreply@formsubmit.co). Once activated, queued and future emails arrive directly in your inbox.`,
          detail: serverMessage,
          mailtoHref,
          gmailHref,
          showDirectPostFallback: usingFormSubmit,
          savedPayload,
        });
        showToast('Activation required — check Inbox & Spam.');
        return;
      }

      setFormStatus({
        type: 'error',
        text:
          serverMessage ||
          'The email service could not deliver the message right now. Your details are preserved — retry or send directly via Gmail below.',
        detail: `Status HTTP ${response.status}`,
        mailtoHref,
        gmailHref,
        showDirectPostFallback: usingFormSubmit,
        savedPayload,
      });
      showToast('Delivery failed. Please use the fallback options.');
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : '';
      setFormStatus({
        type: 'error',
        text: 'Network request could not reach the email relay (check connection or disable ad-blockers). Your message is saved — send it directly via Gmail or the Email App below.',
        detail: errMsg || undefined,
        mailtoHref,
        gmailHref,
        showDirectPostFallback: usingFormSubmit,
        savedPayload,
      });
      showToast('Network error. Use Gmail or Email App below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center overflow-hidden pt-[72px]"
        >
          <HeroCanvas theme={theme} />
          <div
            aria-hidden="true"
            className="hero-vignette pointer-events-none absolute inset-0 z-[1]"
          />

          <div className="relative z-[2] mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-9 px-5 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-11">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[0.76rem] text-[var(--text-secondary)] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                <span>{PROFILE.location}</span>
              </div>

              <h1
                className="font-display font-bold leading-[1.06] tracking-[-0.03em]"
                style={{
                  fontSize: 'clamp(2.5rem, 5.2vw, 4.1rem)',
                  textWrap: 'balance',
                }}
              >
                <span className="accent-gradient-text">{PROFILE.name}</span>
              </h1>

              <div
                aria-live="polite"
                className="mt-3.5 flex min-h-[2rem] items-center gap-2 font-display text-[clamp(1.15rem,2.2vw,1.5rem)] font-semibold text-[var(--text-secondary)]"
              >
                <span>{typingRole}</span>
                <span
                  aria-hidden="true"
                  className="typing-cursor inline-block h-[1.1em] w-[2px] bg-[var(--accent-primary)]"
                />
              </div>

              <p className="mt-4 max-w-[580px] text-[1.02rem] leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.pitch}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="btn-accent inline-flex items-center justify-center gap-2.5 rounded-[14px] px-6 py-3 text-[0.95rem] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <FileDown className="h-[18px] w-[18px]" />
                  <span>Download Resume</span>
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[14px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 text-[0.95rem] font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)] whitespace-nowrap"
                >
                  <Send className="h-[17px] w-[17px]" />
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.84rem] text-[var(--text-muted)]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Recruiter Snapshot Bento Panel */}
            <aside
              aria-label="Key achievements and measurable impact"
              className="glass-card flex flex-col gap-4 rounded-[20px] border-[var(--border-strong)] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.76rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <Zap className="h-3.5 w-3.5" />
                  Recruiter Snapshot
                </span>
                <span className="font-mono text-[0.72rem] text-[var(--text-muted)]">
                  B.Tech CSE &apos;27
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {HERO_IMPACT.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                  >
                    <div className="font-display text-[1.5rem] font-bold leading-tight text-[var(--accent-primary)] tabular-nums sm:text-[1.6rem]">
                      {item.num}
                    </div>
                    <div className="mt-1 text-[0.82rem] font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[0.75rem] text-[var(--text-muted)]">
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section
          id="about"
          ref={aboutRef}
          className="reveal-section py-[88px]"
        >
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <User className="h-3.5 w-3.5" />
                <span>About Me</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Engineering clean interfaces &amp; reliable backends
              </h2>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
              <div className="glass-card flex flex-col items-center gap-3.5 rounded-[20px] p-5 text-center">
                <div className="relative flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  {!photoError ? (
                    <img
                      src={PROFILE.photoUrl}
                      alt={`${PROFILE.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="grid h-24 w-24 place-items-center rounded-full font-display text-3xl font-bold text-white"
                      style={{
                        background: 'var(--accent-gradient)',
                        boxShadow: 'var(--shadow-glow)',
                      }}
                    >
                      {PROFILE.initials}
                    </div>
                  )}
                </div>
                <p className="text-[0.84rem] text-[var(--text-secondary)]">
                  {PROFILE.caption}
                </p>
              </div>

              <div>
                <p className="mb-7 text-[1.04rem] leading-[1.72] text-[var(--text-secondary)]">
                  {PROFILE.summary}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {STATS.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className="glass-card rounded-[20px] px-5 py-5"
                    >
                      <div className="font-display text-[2.2rem] font-bold leading-none text-[var(--accent-primary)] tabular-nums">
                        {statsValues[idx]}
                        {stat.suffix}
                      </div>
                      <div className="mt-2 text-[0.86rem] font-medium text-[var(--text-secondary)]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS SECTION */}
        <section
          id="skills"
          ref={skillsRef}
          className="reveal-section py-[88px]"
        >
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>Technical Skills</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Full-stack toolkit &amp; domain balance
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--text-secondary)]">
                Technologies used across internships, full-stack web apps, and coursework.
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.25fr_0.95fr]">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((category) => (
                  <div
                    key={category.id}
                    className="glass-card rounded-[20px] p-5 sm:p-6"
                  >
                    <h3 className="mb-4 flex items-center gap-2.5 font-display text-[1.05rem] font-semibold text-[var(--text-primary)]">
                      {getSkillIcon(category.id)}
                      <span>{category.label}</span>
                    </h3>
                    <div className="space-y-3.5">
                      {category.items.map((item) => (
                        <div key={item.name}>
                          <div className="mb-1.5 flex items-center justify-between text-[0.87rem]">
                            <span className="font-medium text-[var(--text-primary)]">
                              {item.name}
                            </span>
                            <span className="font-mono text-[0.78rem] text-[var(--text-secondary)] tabular-nums">
                              {item.level}%
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={item.level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={item.name}
                            className="h-[7px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
                          >
                            <div
                              className="skill-bar-fill h-full rounded-full"
                              style={{
                                width: skillsAnimated ? `${item.level}%` : '0%',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card flex flex-col gap-4 rounded-[20px] p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-primary)]">
                    Domain Proficiency Radar
                  </h3>
                  <p className="mt-1 text-[0.85rem] text-[var(--text-secondary)]">
                    Visual breakdown across Frontend, Backend, Database, and Tools &amp; Languages.
                  </p>
                </div>
                <SkillsRadarChart theme={theme} />
              </div>
            </div>
          </div>
        </section>

        {/* 4. EXPERIENCE SECTION */}
        <section id="experience" className="reveal-section py-[88px]">
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Internship experience
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--text-secondary)]">
                Hands-on full-stack and frontend engineering in production-style workflows.
              </p>
            </div>

            <div className="relative flex flex-col gap-7 pl-7">
              <div
                aria-hidden="true"
                className="timeline-rail absolute top-2 bottom-2 left-[7px] w-[2px]"
              />

              {EXPERIENCES.map((exp) => {
                const isOpen = !!expandedExp[exp.id];
                return (
                  <article
                    key={exp.id}
                    className="glass-card relative rounded-[20px] p-6 sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-8 -left-[28px] h-4 w-4 rounded-full border-[3px] border-[var(--accent-primary)] bg-[var(--bg-primary)]"
                      style={{ boxShadow: '0 0 0 4px var(--accent-glow)' }}
                    />

                    <div className="mb-3 flex flex-wrap items-start justify-between gap-2.5">
                      <div>
                        <h3 className="font-display text-[1.22rem] font-bold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <div className="text-[0.96rem] font-semibold text-[var(--accent-primary)]">
                          {exp.company}
                        </div>
                      </div>
                      <span className="font-mono text-[0.8rem] font-medium text-[var(--text-secondary)]">
                        {exp.period} · {exp.durationBadge}
                      </span>
                    </div>

                    <div className="my-4 grid grid-cols-1 gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 sm:grid-cols-3">
                      {exp.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-[1.02rem] font-bold text-[var(--accent-primary)] tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[0.77rem] text-[var(--text-secondary)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="relative pl-4 text-[0.94rem] text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute top-[0.55rem] left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedExp((prev) => ({
                          ...prev,
                          [exp.id]: !prev[exp.id],
                        }))
                      }
                      aria-expanded={isOpen}
                      aria-controls={`company-details-${exp.id}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-[0.84rem] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                    >
                      <span>
                        {isOpen ? 'Hide Company Details' : 'View Company Details'}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`company-details-${exp.id}`}
                        className="mt-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                              Organization
                            </div>
                            <div className="mt-1 text-[0.9rem] font-medium text-[var(--text-primary)]">
                              {exp.companySummary}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                              Key Deliverable
                            </div>
                            <div className="mt-1 text-[0.9rem] font-medium text-[var(--text-primary)]">
                              {exp.deliverable}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3.5 border-t border-[var(--border-subtle)] pt-3">
                          <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                            Stack &amp; Focus
                          </div>
                          <div className="mt-1 font-mono text-[0.8rem] text-[var(--text-secondary)]">
                            {exp.tech.join(' · ')}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. PROJECTS SECTION */}
        <section id="projects" className="reveal-section py-[88px]">
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-[600px]">
                <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Projects</span>
                </div>
                <h2
                  className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                    textWrap: 'balance',
                  }}
                >
                  Selected work
                </h2>
                <p className="mt-3 text-[1rem] text-[var(--text-secondary)]">
                  Applications built during internships and independent development.
                </p>
              </div>

              {/* Functional filter segmented control */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="inline-flex w-fit items-center gap-1 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const active = projectFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(filter)}
                      className={`rounded-[7px] px-3.5 py-1.5 text-[0.82rem] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-surface-solid)] text-[var(--accent-primary)] shadow-sm'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. ACHIEVEMENTS & STRENGTHS SECTION */}
        <section id="achievements" className="reveal-section py-[88px]">
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <Award className="h-3.5 w-3.5" />
                <span>Achievements &amp; Strengths</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Milestones, certifications &amp; core strengths
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--text-secondary)]">
                Verified internship milestones, certifications, and core competencies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  className="glass-card flex items-start gap-4 rounded-[20px] p-5 sm:p-6"
                >
                  <div
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] text-[var(--accent-primary)]"
                    style={{ backgroundColor: 'var(--accent-glow)' }}
                  >
                    {getAchievementIcon(ach.icon)}
                  </div>
                  <div>
                    <h3 className="font-display text-[1.03rem] font-bold leading-snug text-[var(--text-primary)]">
                      {ach.title}
                    </h3>
                    <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[var(--text-secondary)]">
                      {ach.meta}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="glass-card mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[18px] px-6 py-5">
              <span className="font-mono text-[0.78rem] font-semibold tracking-[0.06em] text-[var(--accent-primary)] uppercase">
                Core Strengths:
              </span>
              <span className="text-[0.92rem] text-[var(--text-secondary)]">
                {CORE_STRENGTHS.join(' · ')}
              </span>
            </div>
          </div>
        </section>

        {/* 7. EDUCATION SECTION */}
        <section id="education" className="reveal-section py-[88px]">
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Academic background
              </h2>
            </div>

            <div className="relative flex flex-col gap-7 pl-7">
              <div
                aria-hidden="true"
                className="timeline-rail absolute top-2 bottom-2 left-[7px] w-[2px]"
              />

              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="glass-card relative rounded-[20px] p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[28px] h-4 w-4 rounded-full border-[3px] border-[var(--accent-primary)] bg-[var(--bg-primary)]"
                    style={{ boxShadow: '0 0 0 4px var(--accent-glow)' }}
                  />
                  <div className="mb-2.5 flex flex-wrap items-start justify-between gap-2.5">
                    <div>
                      <h3 className="font-display text-[1.22rem] font-bold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <div className="text-[0.96rem] font-semibold text-[var(--accent-primary)]">
                        {edu.institution}
                      </div>
                    </div>
                    <span className="font-mono text-[0.8rem] font-medium text-[var(--text-secondary)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[0.95rem] text-[var(--text-secondary)]">
                    {edu.details}
                  </p>
                  <p className="mt-3 font-mono text-[0.76rem] text-[var(--text-muted)]">
                    Key Focus: {edu.coursework.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT SECTION */}
        <section id="contact" className="reveal-section py-[88px]">
          <div className="mx-auto w-full max-w-[1160px] px-5">
            <div className="mb-12 max-w-[640px]">
              <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold tracking-[0.08em] text-[var(--accent-primary)] uppercase">
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </div>
              <h2
                className="font-display font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                  textWrap: 'balance',
                }}
              >
                Let&apos;s connect
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--text-secondary)]">
                Open to full-stack internships, developer roles, and collaborative projects.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.95fr_1.25fr]">
              <div className="flex flex-col gap-3.5">
                {/* Email */}
                <div className="glass-card flex items-center justify-between gap-3 rounded-[18px] px-4.5 py-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[var(--accent-primary)]"
                      style={{ backgroundColor: 'var(--accent-glow)' }}
                    >
                      <Mail className="h-[18px] w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                        Email
                      </div>
                      <div className="truncate text-[0.92rem] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]">
                        {PROFILE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(PROFILE.email, 'Email', 'email')
                    }
                    aria-label="Copy email address"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    {emailCopied ? (
                      <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="glass-card flex items-center justify-between gap-3 rounded-[18px] px-4.5 py-4">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[var(--accent-primary)]"
                      style={{ backgroundColor: 'var(--accent-glow)' }}
                    >
                      <Phone className="h-[18px] w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                        Phone
                      </div>
                      <div className="text-[0.92rem] font-semibold text-[var(--text-primary)] tabular-nums hover:text-[var(--accent-primary)]">
                        {PROFILE.phone}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(PROFILE.phone, 'Phone number', 'phone')
                    }
                    aria-label="Copy phone number"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    {phoneCopied ? (
                      <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="glass-card flex items-center gap-3.5 rounded-[18px] px-4.5 py-4">
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[var(--accent-primary)]"
                    style={{ backgroundColor: 'var(--accent-glow)' }}
                  >
                    <MapPin className="h-[18px] w-[18px]" />
                  </div>
                  <div>
                    <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                      Location
                    </div>
                    <div className="text-[0.92rem] font-semibold text-[var(--text-primary)]">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center gap-3.5 rounded-[18px] px-4.5 py-4 hover:-translate-y-0.5"
                >
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[var(--accent-primary)]"
                    style={{ backgroundColor: 'var(--accent-glow)' }}
                  >
                    <Linkedin className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                      LinkedIn
                    </div>
                    <div className="truncate text-[0.9rem] font-semibold text-[var(--text-primary)]">
                      linkedin.com/in/arihant-ch0udhary
                    </div>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center gap-3.5 rounded-[18px] px-4.5 py-4 hover:-translate-y-0.5"
                >
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[var(--accent-primary)]"
                    style={{ backgroundColor: 'var(--accent-glow)' }}
                  >
                    <Github className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[0.72rem] text-[var(--text-muted)] uppercase">
                      GitHub
                    </div>
                    <div className="truncate text-[0.9rem] font-semibold text-[var(--text-primary)]">
                      github.com/arihantchoudhary19-ops
                    </div>
                  </div>
                </a>
              </div>

              {/* Contact Form */}
              <div className="glass-card rounded-[20px] p-6 sm:p-7">
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-[0.84rem] font-semibold text-[var(--text-secondary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={isSubmitting}
                        value={formState.name}
                        onChange={(e) => updateFormField('name', e.target.value)}
                        placeholder="Recruiter or Hiring Manager"
                        className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-3 text-[0.94rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-[0.84rem] font-semibold text-[var(--text-secondary)]"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        disabled={isSubmitting}
                        value={formState.email}
                        onChange={(e) => updateFormField('email', e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-3 text-[0.94rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="text-[0.84rem] font-semibold text-[var(--text-secondary)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={formState.subject}
                      onChange={(e) => updateFormField('subject', e.target.value)}
                      placeholder="Internship / Full-Stack Opportunity"
                      className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-3 text-[0.94rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-[0.84rem] font-semibold text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      disabled={isSubmitting}
                      value={formState.message}
                      onChange={(e) => updateFormField('message', e.target.value)}
                      placeholder="Share role details or a quick hello..."
                      className="min-h-[126px] w-full resize-y rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-3 text-[0.94rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-accent flex w-full items-center justify-center gap-2 rounded-[12px] px-6 py-3 text-[0.95rem] font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>

                {formStatus.type !== 'idle' && (
                  <div
                    role={formStatus.type === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`mt-4 rounded-[10px] border px-4 py-3 text-[0.86rem] ${
                      formStatus.type === 'success'
                        ? 'border-[var(--accent-primary)]/45 bg-[var(--accent-glow)] text-[var(--text-primary)]'
                        : formStatus.type === 'info'
                        ? 'border-amber-500/40 bg-amber-500/10 text-[var(--text-primary)]'
                        : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {formStatus.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      ) : (
                        <AlertCircle
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            formStatus.type === 'info'
                              ? 'text-amber-500'
                              : 'text-red-500'
                          }`}
                        />
                      )}
                      <div className="min-w-0 space-y-2">
                        <p className="leading-relaxed">{formStatus.text}</p>
                        {formStatus.detail && (
                          <p className="font-mono text-[0.74rem] opacity-80">
                            Server response: {formStatus.detail}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          {formStatus.showDirectPostFallback &&
                            formStatus.savedPayload && (
                              <form
                                action={`https://formsubmit.co/${PROFILE.email}`}
                                method="POST"
                                target="_blank"
                                className="inline"
                              >
                                <input
                                  type="hidden"
                                  name="name"
                                  value={formStatus.savedPayload.name}
                                />
                                <input
                                  type="hidden"
                                  name="email"
                                  value={formStatus.savedPayload.email}
                                />
                                <input
                                  type="hidden"
                                  name="_replyto"
                                  value={formStatus.savedPayload.email}
                                />
                                <input
                                  type="hidden"
                                  name="_subject"
                                  value={`Portfolio Inquiry: ${formStatus.savedPayload.subject}`}
                                />
                                <input
                                  type="hidden"
                                  name="message"
                                  value={formStatus.savedPayload.message}
                                />
                                <input
                                  type="hidden"
                                  name="_template"
                                  value="table"
                                />
                                <input
                                  type="hidden"
                                  name="_captcha"
                                  value="false"
                                />
                                <button
                                  type="submit"
                                  className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--accent-primary)]/50 bg-[var(--accent-glow)] px-3 py-1.5 text-[0.8rem] font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-90 cursor-pointer"
                                >
                                  <Send className="h-3.5 w-3.5" />
                                  <span>Submit via FormSubmit Page</span>
                                </button>
                              </form>
                            )}
                          {formStatus.gmailHref && (
                            <a
                              href={formStatus.gmailHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] underline underline-offset-2"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Send via Gmail</span>
                            </a>
                          )}
                          {formStatus.mailtoHref && (
                            <a
                              href={formStatus.mailtoHref}
                              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] underline underline-offset-2 hover:text-[var(--accent-primary)]"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open Email App</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-8">
        <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4 px-5">
          <div className="text-[0.88rem] text-[var(--text-secondary)]">
            © 2026 {PROFILE.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Linkedin className="h-[17px] w-[17px]" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-[17px] w-[17px]" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-[17px] w-[17px]" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[0.84rem] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopyEmail={() => copyToClipboard(PROFILE.email, 'Email', 'email')}
        emailCopied={emailCopied}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-6 bottom-6 z-[110] max-w-[340px] rounded-[14px] border border-[var(--accent-primary)] bg-[var(--bg-surface-solid)] px-4.5 py-3 text-[0.86rem] font-medium text-[var(--text-primary)] shadow-xl transition-all duration-300 ${
          toast
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
