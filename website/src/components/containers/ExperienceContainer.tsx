import React from 'react';
import { motion } from 'framer-motion';

interface Experience {
  title: string;
  company: string;
  period: string;
  type: 'work' | 'education';
  description: string[];
  technologies?: string[];
}

const experiences: Experience[] = [
  {
    title: 'Software Developer',
    company: 'Nureva',
    period: 'Sep 2025 — Present',
    type: 'work',
    description: [
      'Designed and implemented device and network telemetry connectivity across embedded software and cross-platform client applications.',
      'Modernized a multi-machine trade-show demo setup into a single-machine containerized Docker environment.',
      'Led decommissioning of a legacy onboarding service, coordinating migration to a streamlined web workflow across Engineering, Marketing, and IS.',
      'Redesigned an internal simulation and testing tool with a Flutter UI and Node.js backend, and contributed to team tech talks on TypeScript, web security, and AI-assisted development.',
    ],
    technologies: ['Flutter', 'Dart', 'Node.js', 'TypeScript', 'Docker', 'Azure DevOps'],
  },
  {
    title: 'Software Developer',
    company: 'Energy Toolbase',
    period: 'Nov 2024 — Jun 2025',
    type: 'work',
    description: [
      'Built a time-series telemetry ingestion microservice with AWS Lambda and TimescaleDB handling ESS, PV, GHG, and weather data across 50+ North American sites.',
      'Built GraphQL queries and mutations processing ~1M requests/day across microservices.',
      'Developed SGIP reporting and real-time site performance visualizations with amCharts, plus internal DB seeding scripts that sped up local dev workflows by 40%+.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'GraphQL',
      'TimescaleDB',
      'PostgreSQL',
      'Kubernetes',
      'AWS',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'headversity',
    period: 'Jun 2023 — Dec 2023',
    type: 'work',
    description: [
      'Spearheaded EARN, an application reward system—designing the database schema, 10+ REST endpoints, and UI—driving a 50% lift in user management.',
      'Led an AppFlow dynamic update pipeline for targeted feature rollouts (25% faster deployments) and managed scheduled jobs with BullMQ (35% improvement in task management).',
      'Optimized an AdminJS operations panel, improving administrative workflow efficiency by 40%.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Spring Boot',
      'Redux',
      'MySQL',
      'BullMQ',
      'Ionic',
      'AppFlow',
      'Docker',
    ],
  },
  {
    title: 'Software Developer',
    company: 'Pandell Technologies',
    period: 'May 2021 — Jun 2023',
    type: 'work',
    description: [
      'Built a RESTful API for pipeline integrity reporting in LandWorks, used by 500+ energy companies processing thousands of data points daily.',
      'Partnered with the GIS team to integrate Leaflet mapping symbologies across North America.',
      'Launched a developer mentorship program and authored internal engineering documentation.',
    ],
    technologies: ['React', 'TypeScript', 'C#', '.NET', 'Spring Boot', 'MySQL', 'Leaflet'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Zephyr Sleep Technologies',
    period: 'May 2018 — Sep 2019',
    type: 'work',
    description: [
      'Led the migration of legacy desktop services from WPF (.NET Framework) to Android, lowering hardware and manufacturing costs.',
      'Built a WPF debugging tool to streamline Android development and helped establish an onboarding mentorship program.',
    ],
    technologies: ['React', 'TypeScript', 'Java', 'Kotlin', 'C#', '.NET', 'MySQL'],
  },
  {
    title: 'B.Sc. in Computer Science',
    company: 'University of Calgary',
    period: 'Education',
    type: 'education',
    description: ['Bachelor of Science in Computer Science (Internship Program).'],
  },
];

const ExperienceContainer: React.FC = () => {
  return (
    <section
      id="experience"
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
            01 / Experience
          </p>
          <h2 className="font-display mb-10 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Experience & Education
          </h2>
        </motion.div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative -mx-3 grid grid-cols-1 gap-2 rounded-xl px-3 py-7 transition-colors duration-200 hover:bg-white/[0.025] sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <div className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-zinc-300 sm:pt-1">
                {exp.period}
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-baseline gap-x-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100 transition-transform duration-200 group-hover:translate-x-0.5">
                    {exp.title}
                  </h3>
                  <span className="text-zinc-600">·</span>
                  <span className="text-[0.95rem] font-medium text-zinc-300">
                    {exp.company}
                  </span>
                </div>

                <ul className="mb-4 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[0.72rem] text-zinc-300 transition-colors group-hover:border-white/[0.14]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceContainer;
