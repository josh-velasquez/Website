import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

const HeaderContainer: React.FC = () => {
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      const scrollPosition = window.scrollY + 160;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            return;
          }
        }
      }

      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0A0A0B]/80 backdrop-blur-md">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gradient-to-r from-zinc-500 via-zinc-200 to-white"
      />

      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          className="font-display text-[0.95rem] font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          Josh Velasquez
        </a>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-md bg-white/[0.08]"
                  />
                )}
                {item.label}
              </a>
            );
          })}

          <span className="mx-2 h-4 w-px bg-white/10" aria-hidden="true" />

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            href="https://github.com/josh-velasquez"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-100"
          >
            <Github className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            href="https://linkedin.com/in/joshleevelasquez"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-100"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex cursor-pointer rounded-md p-2 text-zinc-300 transition-colors hover:bg-white/[0.06] sm:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.07] bg-[#0F0F11] px-5 sm:hidden"
          >
            <div className="py-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3">
                <a
                  href="https://github.com/josh-velasquez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/joshleevelasquez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default HeaderContainer;
