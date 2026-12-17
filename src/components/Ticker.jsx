import { tickerSkills } from '../data/content';

export default function Ticker() {
  return (
    <div className="ticker" role="region" aria-label="Skills">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul
            className="ticker-list"
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {tickerSkills.map((skill) => (
              <li key={skill}>
                {skill}
                <span className="ticker-dot" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
