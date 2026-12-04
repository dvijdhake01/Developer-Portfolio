import { motion } from 'framer-motion';
import { useState } from 'react';
import { skillCategories } from '../data/skills';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const categoryIds = ['all', ...skillCategories.map((c) => c.id)];


  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-heading font-bold text-primary-text">
              Technical <span className="text-accent-primary">Skills</span>
            </h2>
            <p className="text-secondary-text">
              An interactive dashboard of technologies used in projects and explored through coursework and labs.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categoryIds.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeCategory === cat
                    ? 'bg-accent-primary text-white border-accent-primary shadow-glow-sm'
                    : 'bg-dark-card text-secondary-text border-dark-border hover:bg-white/5 hover:text-primary-text'
                }`}
              >
                {cat === 'all' ? 'All Skills' : skillCategories.find((c) => c.id === cat)?.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 hover:border-accent-primary/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-heading font-semibold text-primary-text">{category.title}</h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                  >
                    <span
                      className={`text-sm font-medium ${
                        skill.usage === 'project' ? 'text-primary-text' : 'text-secondary-text'
                      }`}
                    >
                      {skill.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        skill.usage === 'project'
                          ? 'bg-accent-primary/10 text-accent-primary border-accent-primary/30'
                          : 'bg-secondary-text/10 text-secondary-text border-secondary-text/30'
                      }`}
                    >
                      {skill.usage === 'project' ? 'Project' : 'Lab'}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 flex items-center gap-6 text-xs text-secondary-text">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-primary" />
            <span>Used in Projects</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary-text/20" />
            <span>Explored in Coursework / Labs</span>
          </div>
        </div>
      </div>
    </section>
  );
}