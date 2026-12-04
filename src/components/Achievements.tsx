import { motion } from 'framer-motion';
import { Trophy, ShieldCheck, Layers, Network, HardDrive, Lock, Activity, Zap } from 'lucide-react';
import { arcadeMilestone, skillBadges, googleSkillsLink } from '../data/achievements';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'Cloud Infrastructure': Layers,
  'Containers & Kubernetes': Layers,
  'Serverless Computing': Zap,
  'Data Engineering': HardDrive,
  'Cloud Security': ShieldCheck,
  'Identity and Access Management': Lock,
  'DevOps': Activity,
  'Artificial Intelligence': Network,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            My Cloud <span className="text-accent-primary">Journey</span>
          </h2>
          <p className="text-secondary-text mt-2">Learning cloud technologies through hands-on experience.</p>
        </div>

        {/* Highlighted Arcade Milestone */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 rounded-3xl p-8 relative overflow-hidden border border-accent-primary/30 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 shadow-glow-lg"
        >
          <div className="absolute inset-0 bg-accent-primary/5 opacity-30 blur-[100px]" />
          <div className="relative z-10 flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-accent-primary/30 bg-accent-primary/10 shadow-glow-sm">
              <Trophy className="w-7 h-7 text-accent-primary" />
            </div>
            <div>
              <p className="text-sm font-mono uppercase tracking-wider text-accent-primary mb-1">Google Cloud Arcade</p>
              <h3 className="text-2xl font-heading font-bold text-primary-text">{arcadeMilestone.subtitle}</h3>
              <p className="text-secondary-text mt-2 leading-relaxed">{arcadeMilestone.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Skill Badges Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillBadges.map((badge, i) => {
            const Icon = categoryIcons[badge.category] ?? Zap;
            return (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 hover:border-accent-primary/50 transition-all group"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/5 border border-accent-primary/20 text-accent-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-medium text-primary-text line-clamp-2">{badge.name}</h3>
                <p className="mt-2 text-[11px] font-mono text-secondary-text/70 uppercase tracking-wider">
                  {badge.category}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Disclaimer + Link */}
        <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="glass p-6 rounded-2xl border border-white/5">
            <p className="text-sm text-secondary-text leading-relaxed mb-3">
              These Google Cloud skill badges represent hands-on learning achievements earned through the
              Google Cloud Arcade program. They are skill badges and lab completions — they are not
              professional Google Cloud certifications.
            </p>
            <p className="text-xs text-secondary-text/70">
              <strong>Not a professional certification.</strong> These badges demonstrate completed hands-on
              labs and skill development, not Google Cloud professional certification status.
            </p>
          </div>
          <div className="flex items-center justify-end md:justify-start">
            <a
              href={googleSkillsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-border px-6 py-3 font-medium text-sm hover:border-accent-primary hover:text-accent-primary transition-all"
            >
              View All Google Cloud Achievements
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}