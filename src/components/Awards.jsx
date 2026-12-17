import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { awards } from '../data/content';
import { certs } from '../data/certs';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import {
  ArrowUpRightIcon,
  MedalIcon,
  StarIcon,
  TrophyIcon,
  ZoomIcon,
} from './Icons';

const awardIcons = {
  trophy: TrophyIcon,
  star: StarIcon,
  medal: MedalIcon,
};

export default function Awards() {
  const [activeCert, setActiveCert] = useState(null);
  const triggerRef = useRef(null);

  const openCert = (cert, trigger) => {
    triggerRef.current = trigger;
    setActiveCert(cert);
  };

  const closeCert = useCallback(() => {
    setActiveCert(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  return (
    <section className="section awards" id="awards" aria-labelledby="awards-title">
      <div className="container">
        <Reveal className="section-heading awards-head">
          <p className="eyebrow">Awards</p>
          <h2 id="awards-title" className="section-title">
            Awards &amp; certificates.
          </h2>
        </Reveal>

        <div className="awards-grid">
          {awards.map((award, index) => {
            const Icon = awardIcons[award.icon] ?? TrophyIcon;
            return (
              <Reveal key={award.id} className="award-reveal" delay={index * 0.08}>
                <article className="award-card">
                  <div className="award-top">
                    <span className="award-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="award-meta">
                      {award.badge && <span className="award-badge">{award.badge}</span>}
                      <span>{award.meta}</span>
                    </span>
                  </div>
                  <div className="award-copy">
                    <h3>{award.title}</h3>
                    <p>{award.detail}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="certs-head">
          <h3>Certificates</h3>
          <span>{certs.length} earned</span>
        </Reveal>

        <div className="certs-grid">
          {certs.map((cert, index) => (
            <Reveal key={cert.id} className="cert-reveal" delay={index * 0.06}>
              <article className="cert-card">
                <button
                  type="button"
                  className="cert-trigger"
                  aria-label={`Enlarge certificate: ${cert.title}`}
                  onClick={(event) => openCert(cert, event.currentTarget)}
                >
                  {cert.winner && (
                    <span className="cert-badge">
                      <TrophyIcon /> Winner
                    </span>
                  )}
                  <motion.img
                    layoutId={`cert-image-${cert.id}`}
                    src={cert.image}
                    alt={cert.alt}
                    width={1400}
                    height={990}
                    loading="lazy"
                    decoding="async"
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                  <span className="cert-zoom" aria-hidden="true">
                    <ZoomIcon />
                  </span>
                </button>

                <div className="cert-body">
                  <h4>{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <div className="cert-bottom">
                    <span className="cert-date">{cert.date ?? ''}</span>
                    {cert.verify && (
                      <a
                        className="cert-verify"
                        href={cert.verify}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeCert && <Lightbox key="cert-lightbox" cert={activeCert} onClose={closeCert} />}
    </section>
  );
}
