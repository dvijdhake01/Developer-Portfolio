import { motion } from 'framer-motion';
import { Terminal, X as XIcon } from 'lucide-react';
import type { Project } from '../data/projects';

export interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-3xl w-full max-h-[90vh] overflow-y-auto glass rounded-3xl border border-white/10 shadow-2xl"
      >
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono text-accent-primary uppercase tracking-wider">
                {project.category}
              </span>
              <h2 className="text-3xl font-heading font-bold text-primary-text mt-1">{project.name}</h2>
            </div>
            <button onClick={onClose} className="text-secondary-text hover:text-primary-text transition-colors">
              <XIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Description */}
          <p className="text-secondary-text leading-relaxed mb-6">{project.description}</p>

          {/* Type */}
          <div className="mb-6 flex items-center gap-2 text-sm text-secondary-text">
            <Terminal className="w-4 h-4" />
            <span>{project.type}</span>
          </div>

          {/* Key Features */}
          <div className="mb-6">
            <h3 className="text-lg font-heading font-semibold text-primary-text mb-3">Key Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((f: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-secondary-text leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-1 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <h3 className="text-lg font-heading font-semibold text-primary-text mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t: string) => (
                <span key={t} className="px-3 py-1.5 rounded-lg text-[11px] font-mono border border-dark-border bg-dark-card text-secondary-text hover:border-accent-primary/50 transition-colors">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hosting & Status */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl">
              <p className="text-xs text-secondary-text uppercase tracking-wider mb-1">Hosting Platform</p>
              <p className="text-sm text-primary-text">{project.hosting}</p>
            </div>
            <div className="glass p-4 rounded-xl">
              <p className="text-xs text-secondary-text uppercase tracking-wider mb-1">Deployment Status</p>
              <p className="text-sm text-primary-text">{project.status}</p>
            </div>
          </div>

          {/* Important Notes */}
          {project.notes && project.notes.length > 0 && (
            <div className="mb-6 glass p-4 rounded-xl border border-accent-primary/20">
              <h4 className="text-sm font-semibold text-primary-text mb-2">Important Notes</h4>
              <ul className="list-disc list-inside text-sm text-secondary-text space-y-1">
                {project.notes.map((n: string, i: number) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[150px] px-4 py-3 text-center bg-accent-primary text-white rounded-xl font-medium hover:bg-indigo-600 hover:shadow-glow-md transition-all">
              View Source Code
            </a>
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[150px] px-4 py-3 text-center border border-dark-border rounded-xl font-medium text-primary-text hover:bg-white/5 hover:border-white/30 transition-all">
                Live Demo
              </a>
            )}
            {project.backend && (
              <a href={project.backend} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[150px] px-4 py-3 text-center border border-dark-border rounded-xl font-medium text-primary-text hover:bg-white/5 hover:border-white/30 transition-all">
                Backend
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}