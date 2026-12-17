import { motion } from 'framer-motion';
import { EASE } from '../lib/motion';

export default function HeroVisual({ reduced, outlineY, solidY }) {
  return (
    <motion.div
      className="hero-visual"
      data-testid="hero-fallback"
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
    >
      <div className="hero-stage">
        <motion.div
          className="hero-circle-wrap hero-circle-wrap--portrait"
          style={reduced ? undefined : { y: outlineY }}
        >
          <div className="hero-circle hero-portrait">
            <img
              src="/assets/profile.jpg"
              alt="Abdullah Alhar"
              width={941}
              height={1672}
              decoding="async"
            />
          </div>
        </motion.div>
        <motion.div
          className="hero-circle-wrap hero-circle-wrap--solid"
          style={reduced ? undefined : { y: solidY }}
          aria-hidden="true"
        >
          <div className="hero-circle hero-circle--solid" />
        </motion.div>
      </div>
    </motion.div>
  );
}
