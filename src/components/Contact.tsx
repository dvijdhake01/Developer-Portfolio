import { motion } from 'framer-motion';
import { Linkedin, Github } from 'lucide-react';
import { socials } from '../data/portfolio';

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-heading font-bold text-primary-text">
            Let's Build Something <span className="text-accent-primary">Together</span>
          </h2>
          <p className="text-secondary-text mt-2 leading-relaxed">
            I'm open to internship opportunities, hackathons, collaborative projects, developer communities and
            opportunities to learn from experienced professionals.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* LinkedIn - Primary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 text-center border border-accent-primary/40 bg-accent-primary/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-primary text-white mx-auto mb-6">
              <Linkedin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-primary-text mb-3">LinkedIn</h3>
            <p className="text-secondary-text text-sm mb-6 leading-relaxed">
              Connect with me professionally. LinkedIn is my primary contact method.
            </p>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-border px-6 py-3 font-medium text-sm hover:border-accent-primary hover:text-accent-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </a>
          </motion.div>

          {/* GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-secondary text-white mx-auto mb-6">
              <Github className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-primary-text mb-3">GitHub</h3>
            <p className="text-secondary-text text-sm mb-6 leading-relaxed">
              Explore my projects and source code.
            </p>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-border px-6 py-3 font-medium text-sm hover:border-accent-primary hover:text-accent-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              View GitHub
            </a>
          </motion.div>

          {/* Google Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-cyan text-white mx-auto mb-6">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 2c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6zm0 6c2.206 0 4 1.794 4 4s-1.794 4-4 4-4-1.794-4-4 1.794-4 4-4zm0-2c-1.103 0-2 .897-2 2s.897 2 2 2 2-.897 2-2-.897-2-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-semibold text-primary-text mb-3">Google Skills</h3>
            <p className="text-secondary-text text-sm mb-6 leading-relaxed">
              Explore my cloud computing achievements and skill badges.
            </p>
            <a
              href={socials.googleSkills}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-dark-border px-6 py-3 font-medium text-sm hover:border-accent-primary hover:text-accent-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 2c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6zm0 6c2.206 0 4 1.794 4 4s-1.794 4-4 4-4-1.794-4-4 1.794-4 4-4zm0-2c-1.103 0-2 .897-2 2s.897 2 2 2 2-.897 2-2-.897-2-2-2z" />
              </svg>
              View Google Skills Profile
            </a>
          </motion.div>
        </div>

        <p className="mt-12 text-center text-xs text-secondary-text/60">
          Public email and phone are not yet configured. Use LinkedIn as the primary contact method until a
          public email address is added.
        </p>
      </div>
    </section>
  );
}