import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, resumeUrl } from '../data/content';
import { EASE } from '../lib/motion';
import Magnetic from './Magnetic';
import { CloseIcon, ExternalLinkIcon, MenuIcon } from './Icons';

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };

    const handleResize = () => {
      if (window.innerWidth > 900) close();
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="logo" href="#top" aria-label="Abdullah Alhar – home">
          abdullah<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-resume" href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <span className="nav-cta">
            <Magnetic>
              <a className="btn btn-accent btn-sm" href="#contact">
                Let's talk
              </a>
            </Magnetic>
          </span>
          <button
            type="button"
            className="menu-button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <motion.ul className="mobile-links" variants={listVariants} initial="hidden" animate="show">
              {navLinks.map((link) => (
                <motion.li key={link.href} variants={itemVariants}>
                  <a href={link.href} onClick={close}>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mobile-menu-foot">
              <a className="btn btn-ghost btn-lg" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                Resume <ExternalLinkIcon />
              </a>
              <a className="btn btn-accent btn-lg" href="#contact" onClick={close}>
                Let's talk
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
