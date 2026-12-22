import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import profilePic from '../../assets/ProfilePic.png';

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const AboutContainer: React.FC = () => {
  return (
    <section
      id="top"
      className="border-b border-white/[0.07] pt-16 pb-16 sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_220px] md:gap-12">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={heroItem}
              className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-400 uppercase"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Calgary, AB · Full-Stack Software Engineer
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="font-display mb-5 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl"
            >
              Josh Velasquez
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mb-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]"
            >
              Software engineer focused on TypeScript, React, Node.js, Flutter,
              and cloud-backed services. Currently a Software Developer at
              Nureva. Over the past few years I've shipped production
              microservices, GraphQL APIs, GIS tooling, and reporting pipelines
              across energy, health tech, and industrial software.
            </motion.p>

            <motion.p variants={heroItem} className="mb-8 text-sm text-zinc-500">
              B.Sc. in Computer Science, University of Calgary.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://github.com/josh-velasquez"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="https://linkedin.com/in/joshleevelasquez"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.015 }}
            className="w-44 overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl transition-colors hover:border-white/25 sm:w-52 md:w-[220px] md:justify-self-end"
          >
            <img
              src={profilePic}
              alt="Josh Velasquez"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutContainer;
