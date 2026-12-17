import { motion } from 'framer-motion';
import { EASE } from '../lib/motion';

export default function Reveal({
  as = 'div',
  children,
  className,
  delay = 0,
  y = 32,
  amount = 0.2,
  ...rest
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
