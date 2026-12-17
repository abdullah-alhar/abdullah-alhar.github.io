import { education } from '../data/content';
import Reveal from './Reveal';

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal className="about-intro">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="section-title about-title">
            I like knowing how things work behind the scenes.
          </h2>
        </Reveal>

        <div className="about-grid">
          <div className="about-copy">
            <Reveal>
              <p>
                I&apos;m Abdullah Alhar, a 2nd year BSc IT student at <strong>SLIIT</strong> in Sri
                Lanka, specialising in <strong>Artificial Intelligence</strong>. I started coding before
                university through Harvard&apos;s CS50 courses online, and that&apos;s what got me into
                programming.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p>
                I mostly build web apps with <strong>Spring Boot and React</strong> and mobile apps with{' '}
                <strong>Flutter</strong>, and lately I&apos;ve been getting into machine learning with
                Python. I&apos;ve also done a few hardware projects with Arduino and ESP32. I&apos;m an{' '}
                <strong>IEEE Student Member</strong> and I try to join coding events and workshops
                whenever I can.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p>
                Right now I&apos;m looking for an internship where I can work on real projects and learn
                from people who know more than me.
              </p>
            </Reveal>
          </div>

          <Reveal as="figure" className="about-photo" delay={0.1}>
            <img
              src="/assets/profile.jpg"
              alt="Abdullah Alhar, BSc IT student at SLIIT"
              width={941}
              height={1672}
              loading="lazy"
              decoding="async"
            />
          </Reveal>

          <Reveal as="aside" className="timeline-card" delay={0.16} aria-label="Education">
            <div className="timeline-head">
              <h3>Education</h3>
              <span>2024 – Present</span>
            </div>

            <ol className="timeline">
              {education.map((item) => (
                <li
                  className={`timeline-item${item.current ? ' timeline-item--current' : ''}`}
                  key={item.title}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.title}</h4>
                  {item.detail && <p className="timeline-detail">{item.detail}</p>}
                  <p className="timeline-place">{item.place}</p>
                  {item.note && <p className="timeline-note">{item.note}</p>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
