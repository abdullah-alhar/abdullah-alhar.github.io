import { socials } from '../data/content';
import { ArrowUpIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="logo" href="#top" aria-label="Abdullah Alhar – back to top">
          abdullah<span>.</span>
        </a>

        <p className="footer-copy">© 2026 Abdullah Alhar.</p>

        <div className="footer-actions">
          <a
            className="footer-icon"
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            className="footer-icon"
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            className="footer-icon"
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a className="footer-top" href="#top">
            Top <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
