import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Bolt, ShieldCheck, Network, Layers } from 'lucide-react';
import { stats } from '../data/portfolio';

function useCountUp(target: number, duration = 1500, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame: number;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target, duration]);

  return value;
}

function StatCard({
  label,
  value,
  icon: Icon,
  started,
}: {
  label: string;
  value: number;
  icon: ComponentType<{ className?: string }>;
  started: boolean;
}) {
  const count = useCountUp(value, 1500, started);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="glass rounded-2xl p-6 text-center flex flex-col items-center justify-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary">
        <Icon className="h-6 w-6" />
      </div>
      <span className="font-heading text-3xl font-bold text-primary-text sm:text-5xl">{count}</span>
      <p className="mt-2 text-sm text-secondary-text">{label}</p>
    </motion.div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const statIcons = [Bolt, ShieldCheck, Network, Layers];

  return (
    <section className="border-y border-dark-border bg-dark-secondary/50 py-16 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} icon={statIcons[i]} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}