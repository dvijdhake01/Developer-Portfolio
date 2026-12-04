import { useEffect, useState } from 'react';
import { Github, ExternalLink, Code, ArrowUpRight } from 'lucide-react';
import { ProjectModal } from './ProjectModal';
import { projects, projectFilters } from '../data/projects';

export interface ProjectCardProps {
  project: (typeof projects)[number];
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    // Prefer a real screenshot (webp named after the project id) if provided.
    const screenshot = `/images/projects/${project.id}.webp`;
    const fallback = project.image || null;

    const probe = (src: string | null) => {
      if (src === null) {
        if (active) setImgSrc(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        if (active) setImgSrc(src);
      };
      img.onerror = () => {
        if (active) setImgSrc(null);
      };
      img.src = src;
    };

    probe(screenshot);
    // If no screenshot was found, fall back to the configured image.
    // (setImgSrc(null) after screenshot probe will allow the fallback path)
    if (fallback) probe(fallback);
    else probe(null);

    return () => {
      active = false;
    };
  }, [project.image, project.id]);

  return (
    <button
      onClick={onClick}
      className={`group relative glass rounded-2xl overflow-hidden border border-dark-border hover:border-accent-primary/50 transition-all`}
    >
      {/* Image / Illustration */}
      <div className="relative h-64 overflow-hidden bg-dark-card">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${project.name} ${project.isIllustration ? 'illustration' : 'screenshot'}`}
            className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src =
                'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="100%" height="100%" fill="%23111827"/><text x="50%" y="50%" font-family="monospace" font-size="16" fill="%2394A3B8" text-anchor="middle" dy=".3em">Project Preview</text></svg>';
            }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-secondary-text">
            <Code className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Project Preview</p>
            <p className="text-[10px] mt-1 opacity-50">Illustration — real screenshot not provided</p>
          </div>
        )}
        {project.isIllustration && imgSrc && (
          <div className="absolute bottom-4 left-4 bg-dark-card/90 backdrop-blur text-[10px] px-2 py-1 rounded text-accent-primary/80 border border-white/10 uppercase tracking-wider">
            Illustration
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all" />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-mono font-medium px-2 py-1 rounded ${
            project.category === 'Full Stack'
              ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/30'
              : project.category === 'Artificial Intelligence'
              ? 'bg-accent-secondary/10 text-accent-secondary border border-accent-secondary/30'
              : 'bg-accent-success/10 text-accent-success border border-accent-success/30'
          }`}>
            {project.category}
          </span>
          <span className="text-xs font-mono text-secondary-text">
            {project.status.split(' –')[0]}
          </span>
        </div>

        <h3 className="text-xl font-heading font-bold text-primary-text mb-2">{project.name}</h3>
        <p className="text-sm text-secondary-text mb-4 line-clamp-2">{project.description}</p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.slice(0, 6).map((t) => (
            <span key={t} className="px-2 py-1 rounded text-[10px] font-mono border border-dark-border bg-dark-card text-secondary-text">
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2.5 text-center border border-dark-border rounded-xl text-sm font-medium text-secondary-text hover:text-accent-primary hover:border-accent-primary transition-all flex items-center justify-center gap-2">
            <Github className="w-4 h-4" /> GitHub
          </a>
          {project.liveDemo ? (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2.5 text-center bg-accent-primary text-white rounded-xl text-sm font-medium hover:bg-indigo-600 hover:shadow-glow-md transition-all flex items-center justify-center gap-2">
              Live Demo <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button disabled className="flex-1 px-4 py-2.5 text-center border border-dark-border rounded-xl text-sm font-medium text-secondary-text/50 cursor-not-allowed">
              Live Demo
            </button>
          )}
        </div>
      </div>
    </button>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>(projectFilters[0]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            Featured <span className="text-accent-primary">Projects</span>
          </h2>
          <p className="text-secondary-text mt-2">A showcase of full-stack applications, AI tools and data structure visualizations.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all border ${
                activeFilter === filter
                  ? 'bg-accent-primary text-white border-accent-primary shadow-glow-sm'
                  : 'bg-dark-card text-secondary-text border-dark-border hover:bg-white/5 hover:text-primary-text'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProjectId(project.id)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-secondary-text">No projects match this filter.</div>
        )}

        {/* View All GitHub Repositories */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/dvijdhake01?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-dark-border rounded-xl text-sm font-medium text-secondary-text hover:text-accent-primary hover:border-accent-primary transition-all"
          >
            <ArrowUpRight className="w-4 h-4" />
            View All GitHub Repositories
          </a>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen
          onClose={() => setSelectedProjectId(null)}
        />
      )}
    </section>
  );
}
