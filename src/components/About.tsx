import { motion } from 'framer-motion';
import { aboutBio, bentoItems, motto } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Heading */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-heading font-bold text-primary-text">
                Beyond the <span className="text-accent-primary">Code</span>
              </h2>
              <p className="text-lg text-secondary-text leading-relaxed">
                {aboutBio}
              </p>
            </motion.div>
          </div>

          {/* Bento Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bentoItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bento-card group ${item.span}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center text-accent-primary">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-primary-text">{item.title}</h3>
                  </div>
                  <p className="text-sm text-secondary-text leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Quote Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 glass rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-accent-primary text-white flex items-center justify-center text-xl opacity-20">
                "
              </div>
              <p className="text-sm text-secondary-text leading-relaxed font-light italic mb-4">
                "{motto}"
              </p>
              <p className="text-xs font-mono text-accent-primary/70 tracking-wide uppercase">
                Personal Motto
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}