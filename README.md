# Abdullah Alhar — Portfolio

Personal portfolio for Abdullah Alhar: 2nd year BSc Information Technology (Artificial Intelligence) student at SLIIT, Sri Lanka.

Built with Vite, React and Framer Motion, and deployed to GitHub Pages with GitHub Actions.

## Stack

- **Vite** + **React** + **JavaScript (JSX)**
- **Framer Motion** for section reveals, hero line masks, layout animations, shared-layout lightbox and the mobile menu
- **three**, **@react-three/fiber** and **@react-three/drei** for the lazy-loaded 3D hero object (falls back to CSS circles on small screens, before load, when WebGL is unavailable and under reduced motion)
- **@emailjs/browser** for the contact form
- Google Fonts: **Space Grotesk** (headings) and **Inter** (body)
- One global stylesheet: `src/styles/global.css`

## Local development

```bash
npm install
npm run dev       # start the dev server
npm test          # run the Vitest + React Testing Library suite
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

### Contact form environment variables

The form reads its EmailJS credentials from Vite environment variables. For local development, create `.env.local` in the project root:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

`.env.local` is git-ignored. If the variables are missing, the form shows its error message instead of sending.

## Project layout

```
index.html                  static head: meta tags, Open Graph/Twitter, JSON-LD, Google verification
public/
  404.html                  static not-found page (noindex)
  favicon.png, robots.txt, sitemap.xml, llms.txt, site.webmanifest, IndexNow key
  assets/                   project screenshots, certificates, profile photo, CV PDF
src/
  main.jsx                  React entry
  App.jsx                   page + section order
  data/
    projects.js             project cards + filter list
    certs.js                certificate cards + lightbox data
    content.js              socials, resume URL, nav links, ticker skills, education, awards
  hooks/useMediaQuery.js    reduced-motion and fine-pointer media queries
  lib/motion.js             shared easing
  components/               Navbar, Hero, HeroVisual, HeroScene (3D), Ticker, Work,
                            ProjectCard, TiltCard, About, Awards, Lightbox, Contact,
                            Footer, Magnetic, CustomCursor, Reveal, Icons
  styles/global.css         theme, layout, responsive and reduced-motion rules
  test/                     Vitest setup + App tests
.github/workflows/deploy.yml  tests, builds and deploys dist/ to GitHub Pages
```

### Editing content

- Projects (cards, filters, tags, links, images): `src/data/projects.js`
- Certificates (thumbnails, issuer, dates, verify links): `src/data/certs.js`
- Socials, resume path, nav, ticker skills, education timeline, awards: `src/data/content.js`

## Motion and accessibility

- Scroll reveals fade, rise and slightly scale sections once (`whileInView`, ease `cubic-bezier(0.2, 0.8, 0.2, 1)`).
- Hero lines slide up from a mask, staggered by 0.1s.
- Project cards tilt in 3D toward the pointer (max 8deg, perspective 1000px) with a soft glare, desktop fine pointers only.
- Hero circles and the 3D object move with scroll at different speeds (small parallax).
- Main buttons are magnetic on desktop only; a small lime cursor dot grows over links, buttons and cards.
- `prefers-reduced-motion` turns off the 3D object, tilt, parallax, magnetic buttons, custom cursor, ticker, floating circles and menu/lightbox motion. The 3D scene is also skipped on small phones and when WebGL is unavailable.
- Real links/buttons, visible focus styles, a skip link, focus trapping and Escape close on the lightbox, and an aria-live contact status.

## Deployment (GitHub Pages)

Pushing to `main` (or running the workflow manually from the Actions tab) triggers `.github/workflows/deploy.yml`:

1. `npm ci`
2. `npm test` — if tests fail, the site is **not** built or deployed
3. `npm run build` with the EmailJS variables
4. uploads `dist/` and deploys it to GitHub Pages

### One-time setup

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. **Settings → Secrets and variables → Actions → Variables:** add these three repository variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

   They are build-time Vite variables, so they belong under **Variables** (not Secrets).
