import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

export default function TiltCard({
  as = 'article',
  children,
  className = '',
  max = 8,
  layout = false,
  ...rest
}) {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;
  const ref = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 22, mass: 0.5 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 22, mass: 0.5 });
  const springGlare = useSpring(glareOpacity, { stiffness: 180, damping: 24 });
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 56%)`;

  const handleMove = (event) => {
    if (!enabled || !ref.current) return;
    if (event.pointerType === 'touch') return;

    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

    rotateX.set(-py * max);
    rotateY.set(px * max);
    glareX.set(((px + 1) / 2) * 100);
    glareY.set(((py + 1) / 2) * 100);
    glareOpacity.set(1);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  const Component = motion[as] ?? motion.article;

  return (
    <Component
      ref={ref}
      layout={layout}
      className={`tilt-card ${className}`.trim()}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      {...rest}
    >
      {children}
      <motion.span
        className="tilt-glare"
        aria-hidden="true"
        style={{ background: glareBackground, opacity: enabled ? springGlare : 0 }}
      />
    </Component>
  );
}
