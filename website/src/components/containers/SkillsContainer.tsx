import React from 'react';
import { motion } from 'framer-motion';

interface SkillGroup {
  label: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend & Mobile',
    items: ['React', 'TypeScript', 'Flutter', 'Dart', 'Tailwind CSS', 'Redux / Context', 'Ionic', 'Leaflet / GIS'],
  },
  {
    label: 'Backend & APIs',
    items: ['Node.js', 'Express', 'GraphQL', 'REST APIs', '.NET / C#', 'Spring Boot'],
  },
  {
    label: 'Data & Cloud',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'AWS', 'Docker', 'Kubernetes'],
  },
  {
    label: 'Engineering',
    items: ['Microservices', 'CI/CD', 'System Design', 'Unit & Integration Testing', 'Query Optimization'],
  },
];

const SkillsContainer: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-2 font-mono text-xs tracking-widest text-zinc-500 uppercase">
            02 / Stack
          </p>
          <h2 className="font-display mb-10 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Technical Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: groupIndex * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/[0.16]"
            >
              <h3 className="mb-3.5 font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -1, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsContainer;
