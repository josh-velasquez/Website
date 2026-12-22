import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import twijjImage from '../../assets/twijj.png';
import typingDuckImage from '../../assets/typingduck.png';
import fibleImage from '../../assets/fiblepage.png';
import colourPickImage from '../../assets/colourpick.png';
import keyloggerImage from '../../assets/keylogger.png';
import strackerImage from '../../assets/stracker.png';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubLink?: string;
  liveLink?: string;
}

const projects: Project[] = [
  {
    title: 'Twijj',
    description:
      'Full-stack live streaming app with real-time chat, Google OAuth, and user channels.',
    technologies: ['React', 'Node.js', 'Firebase', 'Redux'],
    image: twijjImage,
    githubLink: 'https://github.com/josh-velasquez/Twijj',
  },
  {
    title: 'Typing Duck',
    description:
      'Browser-based typing speed and accuracy trainer with live WPM tracking.',
    technologies: ['TypeScript', 'React', 'Material UI'],
    image: typingDuckImage,
    githubLink: 'https://github.com/josh-velasquez/TypingDuck',
    liveLink: 'https://josh-velasquez.github.io/TypingDuck/',
  },
  {
    title: 'Fible',
    description:
      'Recipe-sharing web application backed by a .NET REST API and SQLite.',
    technologies: ['TypeScript', 'React', '.NET', 'SQLite'],
    image: fibleImage,
    githubLink: 'https://github.com/josh-velasquez/Fible',
  },
  {
    title: 'Stracker',
    description:
      'Stock watchlist tool using Yahoo Finance data with automated Gmail price alerts.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    image: strackerImage,
  },
  {
    title: 'Colour Pick',
    description:
      'Desktop utility that extracts the dominant colour palette from any image.',
    technologies: ['C#', 'WPF'],
    image: colourPickImage,
    githubLink: 'https://github.com/josh-velasquez/ColourPick',
  },
  {
    title: 'KeyLogger',
    description:
      'Configurable Windows desktop utility exploring low-level keyboard hooks.',
    technologies: ['C#', 'WPF'],
    image: keyloggerImage,
    githubLink: 'https://github.com/josh-velasquez/KeyLogger',
  },
];

const ProjectsContainer: React.FC = () => {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <p className="mb-2 font-mono text-xs tracking-widest text-zinc-500 uppercase">
          02 / Projects
        </p>
        <h2 className="font-display mb-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Selected Projects
        </h2>
        <p className="mb-10 max-w-lg text-sm text-zinc-400">
          Personal experiments and side projects built outside of day-to-day work.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113] transition-colors hover:border-white/[0.18]"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-white/[0.06] bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-xs font-medium text-zinc-100 transition-colors hover:text-zinc-300"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[0.72rem] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsContainer;
