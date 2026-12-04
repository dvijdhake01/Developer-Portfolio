# Dvij Dhake – Developer Portfolio

A premium, responsive developer portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Premium dark theme** (default) with functional light mode — preference saved to `localStorage`
- **Animated role-changing hero text** with "Open to Internship Opportunities" status badge
- **Developer-themed hero visual** with orbiting tech elements (React, TypeScript, Google Cloud, Node.js, GitHub, AI)
- **Animated statistic counters** (3 projects, 3rd Google Cloud Arcade milestone, 8 skill badges, 2nd year)
- **Bento-grid About section** with personal motto card
- **Interactive skills dashboard** categorized into 6 groups with project vs course/lab usage indicators
- **Featured project showcase** (CleanStreet, Music Playlist Manager, AI Language Tutor) with category filters, tech badges, live demo & source buttons, and expandable case-study modals
- **Google Cloud achievements section** highlighting Arcade Milestone 3 and 8 skill badges
- **"Building in Public" GitHub dashboard** — fetches public GitHub data via the unauthenticated public API, with loading skeletons, error handling, rate-limit caching, and graceful static fallback
- **Animated learning timeline** and **Currently Learning bento grid**
- **Contact section** focused on LinkedIn + GitHub + Google Skills profile (no fake email/phone)
- **Responsive navigation** with active-section highlighting, scroll progress indicator, mobile hamburger menu
- **Glassmorphism**, subtle gradients, hover micro-interactions, scroll-based entrance animations
- **SEO** (title, description, Open Graph), robots.txt, favicon, semantic HTML, keyboard navigation, focus states
- **Respects `prefers-reduced-motion`**
- Deployable on **Vercel free Hobby plan** — no backend, no database, no API keys required

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Space Grotesk, Inter, JetBrains Mono |

## Project Structure

```
Developer-Portfolio/
├── public/
│   ├── images/
│   │   ├── profile.webp        (optional profile photo — monogram shown if missing)
│   │   └── projects/
│   │       ├── cleanstreet.svg  (illustration — real screenshot not provided)
│   │       ├── music-playlist.svg
│   │       └── ai-language-tutor.svg
│   ├── resume/                  (resume PDF optional — hidden until added)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/              Navbar, Hero, Stats, About, Skills, Projects,
│   │   │                        ProjectModal, Achievements, GitHubStats, Timeline,
│   │   │                        CurrentlyLearning, Contact, Footer, ThemeToggle
│   ├── contexts/                ThemeContext (dark/light mode)
│   ├── data/                    portfolio.ts, projects.ts, skills.ts,
│   │   │                        achievements.ts, timeline.ts, learning.ts, github.ts
│   ├── hooks/                   useScroll, usePrefersReducedMotion
│   ├── utils/                   cn, image availability probe
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
└── TASKS.md
```

## Installation

```bash
# Clone or open the Developer-Portfolio directory
cd Developer-Portfolio

# Install dependencies
npm install

# Start the dev server (http://localhost:3000)
npm run dev

# Type-check
npm run typecheck

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Customization

Edit the centralized data files under `src/data/`:

- `portfolio.ts` — personal info, motto, tagline, stats, about bio, bento items
- `projects.ts` — project details (name, description, features, tech, links)
- `skills.ts` — categorized skills (project vs lab usage)
- `achievements.ts` — Google Cloud Arcade milestone + skill badges
- `timeline.ts` — learning journey milestones
- `learning.ts` — currently learning areas
- `github.ts` — GitHub static data fallback

To add your resume, place a PDF at `public/resume/Dvij-Dhake-Resume.pdf` — the Download Resume button will appear automatically once the file exists.

To add a profile photo, place it at `public/images/profile.webp` — otherwise the DD monogram is shown.

## Deployment (Vercel)

Recommended settings:

| Setting | Value |
|---|---|
| GitHub Repository | Developer-Portfolio |
| Project Name | developer-portfolio |
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Environment Variables | None |
| Plan | Hobby (free) |

Connect your GitHub repository, import the project into Vercel, and deploy. No environment variables or API keys are needed.

## Personal Information

- **Name:** Dvij Dhake
- **Title:** Computer Engineering Student | Full Stack & Cloud Enthusiast
- **College:** Trinity College of Engineering and Research, Pune
- **Department:** Computer Engineering, Second Year (SY)
- **Location:** Pune, Maharashtra, India
- **Interests:** Full Stack Development, Google Cloud, Artificial Intelligence, DevOps, Data Structures and Algorithms

### Social Profiles

- GitHub: https://github.com/dvijdhake01
- LinkedIn: https://www.linkedin.com/in/dvijdhake01/
- Google Skills: https://www.skills.google/public_profiles/d3f76464-624f-49cb-9af1-096fed7d2ba1

### Personal Motto

"I have no PRIME. I will forever evolve into a better version of myself!"

## Project Notes

- **CleanStreet**: Public deployment on Render is an educational demonstration using temporary storage — not intended for actual municipal complaint reporting.
- **Music Playlist Manager**: Music playback is simulated; it does not provide actual music streaming.
- **AI Language Tutor**: Paid cloud speech and generative AI features are currently disabled and require secure API configuration.

## License

MIT License.
