import { EASE } from '../lib/motion';
import TiltCard from './TiltCard';
import { ArrowUpRightIcon } from './Icons';

export default function ProjectCard({ project }) {
  const { id, title, categoryLabel, summary, tags, code, image, alt, width, height } = project;

  return (
    <TiltCard
      as="article"
      layout
      className={`project-card project-card--${id}`}
      aria-labelledby={`project-title-${id}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, layout: { duration: 0.55, ease: EASE } }}
    >
      <div className="project-media">
        <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        <span className="project-category">{categoryLabel}</span>
      </div>

      <div className="project-body">
        <h3 id={`project-title-${id}`}>{title}</h3>
        <p className="project-summary">{summary}</p>

        <ul className="project-tags" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li className="project-tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        <a className="project-link" href={code} target="_blank" rel="noopener noreferrer">
          <span>
            View code<span className="sr-only"> for {title} on GitHub</span>
          </span>
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        </a>
      </div>
    </TiltCard>
  );
}
