# Project Instructions: Personal Portfolio

## 1. Project Overview
This repository (`portfolio`) is a personal portfolio website built to showcase profile information, skills, featured projects, work experience, and contact links in a fast, responsive, and visually polished web experience.

---

## 2. Tech Stack & Architecture
- **Framework & Build Tool:** React 18 with Vite (`vite.config.js`), ES Modules (`"type": "module"`).
- **Styling:** Tailwind CSS v3 (`tailwind.config.cjs`, `postcss.config.cjs`, `src/index.css`) and `react-icons` for iconography.
- **Entry Points:** `index.html` mounts `src/main.jsx` -> `src/App.jsx`.
- **Modular Structure (`src/`):**
  - `src/components/` — Reusable, single-responsibility UI and section components (e.g., `layout/`, `sections/` such as Hero/About, Projects, Skills, Experience, Contact, and shared `ui/` primitives). *(Migrate existing top-level components like `Sidebar.jsx`, `AboutMe.jsx`, and `FloatingIcons.jsx` here as the project grows.)*
  - `src/data/` — Structured portfolio content (profile details, projects, skills, experience, social links) separated from presentation JSX for easy updates.
  - `src/assets/` — Optimized local images, icons, and media assets.
  - `src/hooks/` & `src/utils/` — Custom React hooks (e.g., theme toggle, active section tracking) and pure helper utilities as needed.

---

## 3. Design, Accessibility & Code Quality Standards
- **Responsive & Mobile-First UI:** Ensure every section adapts cleanly across mobile, tablet, and desktop viewports with no horizontal overflow or clipped navigation.
- **Visual Polish & Consistency:** Maintain a cohesive color palette, typography scale, spacing rhythm, and subtle hover/focus transitions via Tailwind utilities and `tailwind.config.cjs` theme tokens.
- **Accessibility & SEO:**
  - Use semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and proper heading hierarchy (`h1` -> `h2` -> `h3`).
  - Provide descriptive `alt` text for images, `aria-label` attributes for icon-only buttons/links, visible focus rings, and sufficient color contrast.
  - Keep `index.html` metadata (`<title>`, `<meta name="description">`, favicon, and Open Graph tags) accurate and up to date.
- **Performance:** Optimize images, avoid unnecessary re-renders or heavy dependencies, and keep the production Vite bundle lean.
- **Component Modularity:** Keep components focused and reusable, avoid duplicating data across components, and use `rel="noopener noreferrer"` on all external `target="_blank"` links.

---

## 4. Security & Secrets Policy
- **Strict `.env` Exclusion:** NEVER read, view, edit, print, or run shell commands (`Get-Content`, `cat`, `type`, `grep`, etc.) on `.env` or `.env.local` files.
- Never commit `.env*`, API keys, or credentials (e.g., contact form service keys) to Git.
- If a contact form or third-party integration is added, validate user inputs safely and never expose private secrets in client-side `VITE_` variables.

---

## 5. Git & Deployment Workflow
- **Feature Branch First:** Never commit or push changes directly to `main`. Always create a dedicated feature branch (e.g., `feat/<short-name>`, `fix/<short-name>`, `refactor/<short-name>`) for new work.
- **Review Before Commit/Push:** After completing and verifying changes (e.g., `npm run build` and checking the preview/UI), present a clear summary of the modified files and wait for the user to review and approve **before** running `git commit` or `git push`.
- **Push to Feature Branch for Testing:** On user approval, stage only the verified project files (never `.env` or secret files), commit with a concise message, and push to the feature branch (`git push -u origin <feature-branch>`) so changes can be tested first.
- **Merge to `main` After Testing:** Only after testing succeeds and the user explicitly approves merging, merge the feature branch into `main` and push `origin main` for production deployment.
