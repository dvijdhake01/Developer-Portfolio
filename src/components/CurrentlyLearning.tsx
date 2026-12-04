import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Zap, Code, Layers, Terminal, Brain, Shield, GraduationCap } from 'lucide-react';
import { currentlyLearning } from '../data/learning';

const icons: Record<string, ComponentType<{ className?: string }>> = {
  'Advanced Full Stack Development': Code,
  'Google Cloud Architecture': Layers,
  'Terraform and Infrastructure as Code': Layers,
  Kubernetes: Terminal,
  'DevOps and CI/CD': Zap,
  'Artificial Intelligence and Automation': Brain,
  'Data Structures and Algorithms': GraduationCap,
  'Application Security': Shield,
};

export function CurrentlyLearning() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-secondary/50 border-y border-dark-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            Currently <span className="text-accent-primary">Learning</span>
          </h2>
          <p className="text-secondary-text mt-2">Areas of active study and skill development.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentlyLearning.map((item, i) => {
            const Icon = icons[item.title] ?? Code;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bento-card relative overflow-hidden"
              >
                <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-transparent to-accent-primary/10" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center text-accent-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-primary-text">{item.title}</h3>
                </div>
                <p className="text-sm text-secondary-text leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Continuous Learning Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex items-center gap-3 rounded-full px-4 py-2 border border-accent-primary/30 bg-accent-primary/5 text-accent-primary text-xs font-mono font-medium uppercase tracking-wider"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary" />
          </span>
          Continuous Learning
        </motion.div>
      </div>
    </section>
  );
}