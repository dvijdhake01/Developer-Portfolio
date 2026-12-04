import { motion } from 'framer-motion';
import { timelineMilestones } from '../data/timeline';

export function Timeline() {
  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            Learning <span className="text-accent-primary">Journey</span>
          </h2>
          <p className="text-secondary-text mt-2">A timeline of milestones — no exact dates, just progress.</p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-accent-primary/20" />

          {timelineMilestones.map((milestone, i) => {

            return (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative mb-14"
              >
                <div className="absolute left-1/2 top-3 -translate-x-1/2 z-10 w-6 h-6 rounded-full bg-dark-bg border border-accent-primary text-accent-primary flex items-center justify-center">
                  <span className="text-[10px]">{i + 1}</span>
                </div>
                <div className="relative pl-12 pr-4">
                  <h3 className="text-lg font-heading font-semibold text-primary-text">{milestone.title}</h3>
                  <p className="text-secondary-text mt-1 leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}