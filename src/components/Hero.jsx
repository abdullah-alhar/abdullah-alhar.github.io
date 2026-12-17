import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { socials } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { EASE } from '../lib/motion';
import HeroVisual from './HeroVisual';
import Magnetic from './Magnetic';
import { ArrowDownIcon, GitHubIcon, LinkedInIcon } from './Icons';

const lineParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const lineChild = {
  hidden: { y: '112%' },
  show: {
    y: '0%',
    transition: { duration: 0.9, ease: EASE },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const outlineY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const solidY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  return (
    <section className="hero" id="home" ref={sectionRef} aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="hero-pill"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            Open to internships in 2026
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hero-title"
            aria-label="I build things that think."
            variants={lineParent}
            initial={reducedMotion ? false : 'hidden'}
            animate="show"
          >
            <span className="line-mask" aria-hidden="true">
              <motion.span className="line-inner" variants={lineChild}>
                I build things
              </motion.span>
            </span>
            <span className="line-mask" aria-hidden="true">
              <motion.span className="line-inner" variants={lineChild}>
                that <span className="text-lime">think.</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.42 }}
          >
            I&apos;m Abdullah Alhar, a 2nd year BSc IT student at SLIIT in Sri Lanka, specialising in
            Artificial Intelligence. Full-stack apps, machine learning and a bit of hardware.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.54 }}
          >
            <Magnetic>
              <a className="btn btn-lime btn-lg" href="#work">
                See my work <ArrowDownIcon />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn-ghost btn-lg"
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon /> GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn-ghost btn-lg"
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <HeroVisual reduced={reducedMotion} outlineY={outlineY} solidY={solidY} />
      </div>
    </section>
  );
}
