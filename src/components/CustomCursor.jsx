import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .project-card, .cert-card, .tilt-card';

export default function CustomCursor() {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 900, damping: 52, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 900, damping: 52, mass: 0.3 });

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setHovering(false);
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
      setHovering(Boolean(target));
    };

    const handleLeave = () => {
      setVisible(false);
      setHovering(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`cursor-dot${visible ? ' is-visible' : ''}${hovering ? ' is-hovering' : ''}`}
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    />
  );
}
