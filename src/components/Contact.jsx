import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { socials } from '../data/content';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import { GitHubIcon, InstagramIcon, LinkedInIcon, SendIcon } from './Icons';

const initialForm = { name: '', email: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    // Hidden field: only bots fill it. Pretend everything worked and send nothing.
    if (form.website.trim() !== '') {
      setStatus({
        type: 'success',
        text: "Thanks! Your message was sent, I'll get back to you soon.",
      });
      setForm(initialForm);
      return;
    }

    if (!name || !email || !message) {
      setStatus({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }

    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS environment variables are missing.');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          message,
          time: new Date().toLocaleString('en-GB', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
        },
        { publicKey },
      );

      setStatus({
        type: 'success',
        text: `Thanks ${name}! Your message was sent, I'll get back to you soon.`,
      });
      setForm(initialForm);
    } catch (error) {
      console.error('Contact form failed:', error);
      setStatus({
        type: 'error',
        text: "Your message didn't send. Please try again, or reach me on LinkedIn.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-panel" y={40}>
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let&apos;s build something.</h2>
            <p>
              Got an internship, a project idea, or just want to talk? Send a message and I&apos;ll get
              back to you.
            </p>

            <div className="contact-socials">
              <a
                className="contact-social"
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                className="contact-social"
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                className="contact-social"
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon /> Instagram
              </a>
            </div>

            <p className="contact-note">Sri Lanka · Open to internships in 2026</p>
          </div>

          <form className="contact-form" id="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me a bit about it..."
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <div className="hp" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <Magnetic className="contact-submit-wrap" strength={0.12} max={6}>
              <button type="submit" className="btn btn-accent btn-lg contact-submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
                {!sending && <SendIcon />}
              </button>
            </Magnetic>

            <p
              id="form-status"
              className={`form-status ${status.type}`.trim()}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
