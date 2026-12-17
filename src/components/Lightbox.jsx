import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE } from '../lib/motion';
import { ArrowUpRightIcon, CloseIcon } from './Icons';

export default function Lightbox({ cert, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll('button, a[href]')).filter(
        (element) => !element.hasAttribute('disabled'),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      ref={dialogRef}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: EASE }}
      onClick={handleBackdropClick}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox-close"
        aria-label="Close certificate"
        onClick={onClose}
      >
        <CloseIcon />
      </button>

      <div className="lightbox-inner">
        <motion.img
          className="lightbox-image"
          layoutId={`cert-image-${cert.id}`}
          src={cert.image}
          alt={cert.alt}
          width={1400}
          height={990}
          transition={{ duration: 0.35, ease: EASE }}
        />

        <div className="lightbox-caption">
          <div>
            <p className="lightbox-title" id="lightbox-title">
              {cert.title}
            </p>
            <p className="lightbox-meta">
              {cert.issuer}
              {cert.date ? ` · ${cert.date}` : ''}
            </p>
          </div>
          {cert.verify && (
            <a href={cert.verify} target="_blank" rel="noopener noreferrer">
              Verify certificate <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
