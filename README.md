# John Floyd Macahibag — Personal Portfolio

A fast, responsive, single-page personal portfolio built with **React + Vite + TypeScript + Tailwind CSS**, using **Font Awesome** icons. The design uses a bold, solid-color neo-brutalist system — no gradients — with a light/dark theme.

**Live site:** https://biniaiah.github.io/Portfolio/

Sections: Home · About · Skills · Projects · Education · Achievements · Contact.

---

## Features

- **Home** — name, profile photo, bio, availability, stats, and a typewriter role animation.
- **Projects** — four curated projects in a 2x2 grid with descriptions, highlights, tech stacks, and preview images, plus a live GitHub section that pulls every public repository you own (including forks) from the GitHub API. Each project's **View on GitHub** link opens its repository.
- **Contact** — accessible contact form (name, email, message) with validation and a success alert. The form is a front-end demo: no data is sent or stored.
- **Responsive** — mobile-first layout using CSS Grid/Flexbox, tested from small phones to desktop.
- **Dark mode** — toggle in the navbar, saved to `localStorage`, with system-preference fallback and no flash on load.
- **Motion** — scroll reveal animations, hover effects, and a typing caret; all respect `prefers-reduced-motion`.
- **Accessible** — semantic landmarks, skip link, visible focus states, ARIA labels, and progressbar roles.

---

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 4, custom CSS variables |
| Icons | Font Awesome 6 |
| Fonts | Inter, Sora (Google Fonts) |
| Deployment | GitHub Pages (GitHub Actions), Vercel-ready |

---

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## Customizing content

Almost all text lives in one file:

```
src/data/portfolio.ts
```

Edit your name, summary, skills, projects, education, achievements, languages, and links there.

### Images

```
public/assets/images/
```

| File | Purpose |
| --- | --- |
| `github-Profile.png` | Hero photo |
| `profile-placeholder.svg` | Fallback if the photo is missing |
| `project-bangkago.png` | BangkaGo project preview |
| `project-senior.png` | Senior Citizen Assistance preview |
| `project-jkl.webp` | JKL Vince Furniture preview |
| `printing-services.jpg` | Printing Services preview |
| `logo.png` | Site logo and favicon |
| `Top4(PSC).jpg` | Achievements highlight card background |
| `PSC1.jpg`, `PSC2.jpg`, `PSC3.jpg`, `PSC4.jpg` | PSC event photos in the achievements gallery |
| `PSC-Certificate.jpg` | PSC certificate in the achievements gallery |
| `og-image.svg` | Social sharing preview |

To use your own screenshots, replace these files (keeping the names) or add new files and update the paths in `src/data/portfolio.ts`. The hero image automatically falls back to the placeholder if it fails to load.

The achievements highlight card uses the first `gallery` image as its background. Clicking the card (or **View photos**) opens a modal carousel with the full gallery; edit the `gallery` array on the achievement in `src/data/portfolio.ts` to swap photos.

### Resume

Replace the placeholder at:

```
public/assets/docs/resume.pdf
```

with your real resume PDF. The **Download Resume** button already points to it.

### Theme

The theme is stored under the `portfolio-theme` key in `localStorage`. The inline script in `index.html` applies the saved or system theme before React loads to prevent a flash of the wrong theme.

### Contact form

The form validates name, email, and message entirely in the browser and shows an accessible success alert on submit. No backend, email service, or data storage is connected.

### GitHub repositories

The **Fresh repositories** grid fetches every public repo you own (including forks) from the GitHub API using `profile.githubUsername`, sorted by most recently updated. Results are cached in `sessionStorage` for 30 minutes. If the API is rate-limited, the curated project cards still render normally. New public repositories appear automatically on the next visit.

Each curated project's **View on GitHub** link points to `project.github` when set, otherwise it falls back to the GitHub profile. Only the link is clickable; the rest of the card is not.

---

## Deployment

### GitHub Pages (current live site)

The site is deployed at **https://biniaiah.github.io/Portfolio/**.

A workflow is included at `.github/workflows/deploy.yml`. It builds with the correct base path automatically.

1. Push to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow publishes the site at `https://<username>.github.io/<repo>/`.

### Vercel

`vercel.json` is already configured.

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Vercel auto-detects Vite. Keep the defaults (`npm run build`, output `dist`).
4. Deploy. Every push to `main` redeploys automatically.

---

## Project structure

```
├─ public/assets/images/        # pictures + placeholders
├─ public/assets/docs/          # resume.pdf
├─ src/
│  ├─ components/               # Navbar, Hero, About, Skills, Projects, ...
│  ├─ data/portfolio.ts         # all content in one typed file
│  ├─ hooks/                    # scroll spy, reveal, typewriter, reduced motion, theme
│  ├─ lib/asset.ts              # base-aware asset URL helper
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css                 # Tailwind + solid design tokens + animations
├─ .github/workflows/deploy.yml # GitHub Pages deploy
├─ vercel.json                  # Vercel config
└─ index.html                   # SEO + Open Graph meta, fonts, theme init
```

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus states, ARIA labels, and progressbar roles.
- Scroll animations respect `prefers-reduced-motion`.
- Project and hero images load eagerly with fixed aspect ratios, so previews are always visible without layout shift.
- Content is data-driven and typed for safe edits.
- Solid color tokens switch automatically between light and dark themes.
