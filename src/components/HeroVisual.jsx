import { motion } from 'framer-motion';
import { EASE } from '../lib/motion';

export default function HeroVisual({ reduced, cardY }) {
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
          className="id-badge-wrap"
          style={reduced ? undefined : { y: cardY }}
        >
          <div className="id-lanyard" aria-hidden="true">
            <span className="id-lanyard-strap id-lanyard-strap--left" />
            <span className="id-lanyard-strap id-lanyard-strap--right" />
            <span className="id-lanyard-clip" />
          </div>

          <div className="id-badge">
            <span className="id-badge-slot" aria-hidden="true" />

            <div className="id-badge-photo">
              <img
                src="/assets/profile.jpg"
                alt="Abdullah Alhar"
                width={941}
                height={1672}
                decoding="async"
              />
            </div>

            <div className="id-badge-info">
              <div>
                <p className="id-badge-name">Abdullah Alhar</p>
                <p className="id-badge-role">BSc IT · Artificial Intelligence</p>
              </div>
              <span className="id-badge-school">SLIIT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
