import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';

// Assembled only on user interaction to keep the address out of static HTML and simple scrapers.
const getContactEmail = (): string => {
  const codes = [
    106, 111, 115, 104, 118, 101, 108, 97, 115, 113, 117, 101, 122, 54,
    64, 103, 109, 97, 105, 108, 46, 99, 111, 109,
  ];
  return String.fromCharCode(...codes);
};

const ContactContainer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleOpenEmail = () => {
    window.location.href = `mailto:${getContactEmail()}`;
  };

  const handleCopyEmail = async () => {
    const address = getContactEmail();
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${address}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 transition-colors hover:border-white/[0.14] sm:p-10"
        >
          <p className="mb-2 font-mono text-xs tracking-widest text-zinc-500 uppercase">
            03 / Contact
          </p>
          <h2 className="font-display mb-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Let's talk
          </h2>
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-zinc-400">
            Best way to reach me is by email or LinkedIn. Happy to chat about
            software engineering roles, architecture, or interesting projects.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleOpenEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <Mail className="h-4 w-4" />
              Email me
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="h-4 w-4 text-emerald-400" />
                    Email copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="h-4 w-4 text-zinc-400" />
                    Copy email
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactContainer;
