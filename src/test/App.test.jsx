import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import emailjs from '@emailjs/browser';
import App from '../App';
import { mediaState } from './setup';

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn().mockResolvedValue({ status: 200, text: 'OK' }),
  },
}));

const getProjectCards = (container) =>
  Array.from(container.querySelectorAll('#work .work-grid .project-card'));

beforeEach(() => {
  vi.unstubAllEnvs();
});

describe('portfolio', () => {
  it('AI/ML filter shows only the Malaria project and All shows all 5', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const work = within(container.querySelector('#work'));

    expect(getProjectCards(container)).toHaveLength(5);

    await user.click(screen.getByRole('button', { name: 'AI/ML' }));

    const aiCards = getProjectCards(container);
    expect(aiCards).toHaveLength(1);
    expect(work.getByRole('heading', { level: 3, name: /malaria cell image classifier/i })).toBeInTheDocument();
    expect(work.queryByRole('heading', { level: 3, name: /smartnest/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(getProjectCards(container)).toHaveLength(5);
  });

  it('does not submit the contact form when a field is empty', async () => {
    render(<App />);
    const sendMock = vi.mocked(emailjs.send);
    sendMock.mockClear();

    fireEvent.submit(document.getElementById('contact-form'));

    expect(await screen.findByText(/please fill in all fields/i)).toBeInTheDocument();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('does not submit the contact form when the honeypot is filled', async () => {
    render(<App />);
    const sendMock = vi.mocked(emailjs.send);
    sendMock.mockClear();

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Test Person' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello there' } });
    fireEvent.change(document.getElementById('website'), { target: { value: 'http://spam.example' } });

    fireEvent.submit(document.getElementById('contact-form'));

    expect(await screen.findByText(/your message was sent/i)).toBeInTheDocument();
    expect(sendMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('sends a valid contact message through EmailJS', async () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service_test');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template_test');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'public_test');

    render(<App />);
    const sendMock = vi.mocked(emailjs.send);
    sendMock.mockClear();

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ayesha' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ayesha@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Can we talk about an internship?' } });
    fireEvent.submit(document.getElementById('contact-form'));

    await waitFor(() => expect(sendMock).toHaveBeenCalledTimes(1));
    expect(sendMock).toHaveBeenCalledWith(
      'service_test',
      'template_test',
      expect.objectContaining({
        name: 'Ayesha',
        email: 'ayesha@example.com',
        message: 'Can we talk about an internship?',
      }),
      { publicKey: 'public_test' },
    );
    expect(await screen.findByText(/thanks ayesha/i)).toBeInTheDocument();
  });

  it('opens the certificate lightbox on click and closes it with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /enlarge certificate: code night/i }));

    const dialog = await screen.findByRole('dialog', { name: /code night - n3:go excellence award/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: /close certificate/i })).toHaveFocus();

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    render(<App />);

    const openButton = screen.getByRole('button', { name: /open menu/i });
    expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(openButton);

    const mobileNav = await screen.findByRole('navigation', { name: /mobile/i });
    expect(mobileNav).toBeInTheDocument();

    const closeButton = screen.getByRole('button', { name: /close menu/i });
    expect(closeButton).toHaveAttribute('aria-expanded', 'true');

    await user.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: /mobile/i })).not.toBeInTheDocument();
    });
  });

  it('gives every project a title, a code link and an image with alt text', () => {
    const { container } = render(<App />);
    const cards = getProjectCards(container);

    expect(cards).toHaveLength(5);

    cards.forEach((card) => {
      const cardQuery = within(card);
      const heading = cardQuery.getByRole('heading', { level: 3 });
      expect(heading.textContent.trim().length).toBeGreaterThan(3);

      const codeLink = cardQuery.getByRole('link', { name: /view code/i });
      expect(codeLink).toHaveAttribute('href');
      expect(codeLink.getAttribute('href')).toMatch(/^https:\/\/github\.com\/abdullah-alhar\//);

      const image = cardQuery.getByRole('img');
      expect(image).toHaveAttribute('alt');
      expect(image.getAttribute('alt').trim().length).toBeGreaterThan(5);
    });
  });

  it('shows the profile photo inside the hero circle', () => {
    const { container } = render(<App />);
    const photo = container.querySelector('.hero-visual .hero-portrait img');

    expect(photo).toBeInTheDocument();
    expect(photo).toHaveAttribute('src', '/assets/profile.jpg');
    expect(photo).toHaveAttribute('alt', expect.stringMatching(/abdullah alhar/i));
    expect(container.querySelector('#about img')).not.toBeInTheDocument();
  });

  it('does not render the 3D hero object when reduced motion is on', () => {
    mediaState.reducedMotion = true;
    const { container } = render(<App />);

    expect(container.querySelector('[data-testid="hero-3d"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-testid="hero-fallback"]')).toBeInTheDocument();
  });
});
