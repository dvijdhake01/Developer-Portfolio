import { Github, Linkedin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Footer() {
  const [year] = useState(new Date().getFullYear());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <footer className="border-t border-white/5 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8">
          {/* Logo */}
          <div className="md:col-span-4">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-xl font-heading font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                DD
              </span>
            </div>
            <div className="text-sm text-secondary-text leading-relaxed max-w-xs">
              Dvij Dhake<br />
              Computer Engineering Student<br />
              Trinity College of Engineering and Research, Pune
            </div>
          </div>

          {/* Navigation shortcuts */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-secondary-text/60 mb-4">Navigate</h4>
            <div className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Journey', 'Contact'].map((label) => (
                <button
                  key={label}
                  onClick={() => {
                    document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs text-secondary-text hover:text-accent-primary transition-colors cursor-pointer text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-secondary-text/60 mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a href="https://github.com/dvijdhake01" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-dark-card text-secondary-text hover:text-accent-primary hover:bg-white/5 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/dvijdhake01/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-dark-card text-secondary-text hover:text-accent-primary hover:bg-white/5 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-secondary-text/60 flex items-center gap-1">
            <span>© {year} Dvij Dhake</span>
          </div>
          <div className="text-xs text-secondary-text/60">
            Designed with curiosity. Built with code.
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              scrolled ? 'bg-accent-primary text-white shadow-glow-sm' : 'bg-dark-card text-secondary-text border border-white/5 hover:bg-white/5'
            }`}
          >
            ↑ Top
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] font-mono text-secondary-text/60 tracking-widest uppercase">
            Always Learning. Always Building. Always Evolving.
          </p>
        </div>
      </div>
    </footer>
  );
}