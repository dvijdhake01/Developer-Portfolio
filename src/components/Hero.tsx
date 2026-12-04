import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Github, ArrowRight, FileDown } from 'lucide-react';
import { heroRoles, socials } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useResumeAvailable } from '../hooks/useResumeAvailable';

/* ---------- Rotating role text ---------- */
function RoleRotator() {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'holding' | 'deleting'>('typing');

  useEffect(() => {
    if (reduceMotion) return;
    const current = heroRoles[index];

    if (phase === 'typing') {
      if (text.length < current.length) {
        const t = window.setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
        return () => window.clearTimeout(t);
      }
      const t = window.setTimeout(() => setPhase('holding'), 1600);
      return () => window.clearTimeout(t);
    }

    if (phase === 'holding') {
      const t = window.setTimeout(() => setPhase('deleting'), 200);
      return () => window.clearTimeout(t);
    }

    if (text.length === 0) {
      const t = window.setTimeout(() => {
        setIndex((i) => (i + 1) % heroRoles.length);
        setPhase('typing');
      }, 120);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => setText(current.slice(0, text.length - 1)), 28);
    return () => window.clearTimeout(t);
  }, [text, phase, index, reduceMotion]);

  return (
    <span className="inline-flex items-center">
      <span className="mr-2 select-none text-accent-primary/70">/</span>
      <span aria-live="polite" className="min-w-[1ch]">
        {reduceMotion ? heroRoles[0] : text}
        {!reduceMotion && (
          <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] animate-pulse bg-accent-cyan align-middle" />
        )}
      </span>
    </span>
  );
}

/* ---------- Decorative visual ---------- */
const techElements = [
  { name: 'TS', color: '#3178C6' },
  { name: 'React', color: '#61DAFB' },
  { name: 'Cloud', color: '#4285F4' },
  { name: 'Node', color: '#67AB17' },
  { name: 'AI', color: '#8B5CF6' },
  { name: 'Git', color: '#F8FAFC' },
];

function HeroVisual() {
  const [profileAvailable, setProfileAvailable] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setProfileAvailable(true);
    img.src = '/images/profile.webp';
  }, []);

  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-[400px] items-center justify-center sm:h-[400px]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/30 blur-[90px]" />
        <div className="absolute bottom-8 right-4 h-36 w-36 rounded-full bg-accent-cyan/25 blur-[70px]" />
      </div>

      {/* Orbit rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[1, 1.25, 1.5].map((scale, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/[0.08]"
            style={{ width: `${210 * scale}px`, height: `${210 * scale}px` }}
          />
        ))}
      </div>

      {/* Orbiting tech chips */}
      <div className="orbit pointer-events-none absolute inset-0">
        {techElements.map((tech, i) => {
          const angle = (i / techElements.length) * 360;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-[280px] w-[280px] sm:h-[360px] sm:w-[360px]"
              style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
            >
              <div
                className="absolute left-1/2 top-0 -translate-x-1/2 rounded-lg border border-white/20 bg-dark-card/90 px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur"
                style={{
                  transform: `rotate(-${angle}deg)`,
                  boxShadow: `0 0 20px -4px ${tech.color}66`,
                  color: '#f8fafc',
                  textShadow: `0 0 12px ${tech.color}aa`,
                }}
              >
                {tech.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Central monogram / profile — place your photo at public/images/profile.webp */}
      <div className="relative z-10 flex h-40 w-40 items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-br from-accent-primary via-accent-secondary to-accent-cyan p-[1px] shadow-glow-lg sm:h-48 sm:w-48">
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[1.7rem] bg-dark-bg">
          {profileAvailable ? (
            <img
              src="/images/profile.webp"
              alt="Portrait of Dvij Dhake"
              width={192}
              height={192}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="bg-gradient-to-br from-accent-primary to-accent-secondary bg-clip-text font-heading text-6xl font-bold tracking-tight text-transparent sm:text-7xl">
              DD
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export function Hero() {
  const resumeAvailable = useResumeAvailable();

  return (
    <section id="home" className="relative flex min-h-[84vh] items-center overflow-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      {/* Background grid + lighting */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-accent-primary/20 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-accent-secondary/20 blur-[130px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12">
        <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent-success/25 bg-accent-success/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-success"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-success" />
            </span>
            Open to Internship Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-primary-text sm:text-5xl lg:text-6xl"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan bg-clip-text text-transparent">
              Dvij Dhake.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono text-lg text-secondary-text sm:text-xl"
          >
            <RoleRotator />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl text-base leading-relaxed text-secondary-text sm:text-lg mt-2"
          >
            I'm a Computer Engineering student based in Pune, passionate about building practical web
            applications, exploring cloud infrastructure and developing AI-powered solutions. I enjoy
            transforming ideas into real-world digital experiences through code, creativity and continuous
            learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent-primary px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-glow-md"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-dark-border bg-dark-card/40 px-6 py-3 font-medium text-primary-text transition-all hover:-translate-y-0.5 hover:border-accent-primary/60 hover:bg-dark-card"
            >
              Let's Connect
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-secondary-text transition-colors hover:text-primary-text"
            >
              <Github className="h-4 w-4" />
              View GitHub
            </a>
            <span className="hidden h-4 w-px bg-white/10 sm:block" />
            {resumeAvailable && (
              <a
                href="/resume/Dvij-Dhake-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-secondary-text transition-colors hover:text-primary-text"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>
            )}
          </motion.div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}