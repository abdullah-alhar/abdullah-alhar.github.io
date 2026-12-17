import { useState } from 'react';
import { motion } from 'framer-motion';
import { projectFilters, projects } from '../data/projects';
import { EASE } from '../lib/motion';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="work-head">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="section-title">
              Things I&apos;ve built.
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          layout
          className="work-grid"
          transition={{ layout: { duration: 0.55, ease: EASE } }}
        >
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
