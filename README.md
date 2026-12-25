# AUV MIT Bengaluru — Team Website

The official website for the Autonomous Underwater Vehicle team at MIT Bengaluru. It serves as a public-facing presence for the team, covering the vehicle, team members, media articles, gallery, sponsors, and contact information.

---

## Pages

- **Home** — Landing page with an overview of the team and its work.
- **About** — Background on the team, its mission, and subsystems.
- **Vehicles** — Details on the AUV builds.
- **Team** — Member profiles organized by subsystem (Mechanical, Electrical, Software, Design, Management).
- **Gallery** — Photo gallery from competitions and build sessions.
- **Media** — Written articles and technical writeups authored by team members.
- **Sponsors** — Current and past sponsors.
- **Contact** — Contact form powered by EmailJS.

---

## Tech Stack

- **React 19** with **TypeScript**
- **Vite** (build tool, dev server runs on port 3000)
- **Tailwind CSS v4** (styling)
- **React Router v7** (client-side routing)
- **GSAP** (scroll and headline animation, `src/lib/motion.ts`) and **Lenis** (smooth scrolling)
- **Hairline** (interactive line figures)
- **EmailJS** (contact form)
- **Vercel Analytics** (deployed on Vercel)

---

## Project Structure

```
src/
  pages/        # One file per route
  components/   # Shared components. The subfolders hold the previous design and are unused
  data/         # Team, articles, vehicles, gallery, partners and contact details
  lib/          # Routes, page metadata, image helper
  assets/site/  # Photographs used in the layout, as sized .webp files
  index.css     # Design tokens and base styles
```

**Updating content:** edit the files in `src/data/`. A new article needs an entry in `posts.ts`; a new
member needs one in `team.ts` and a square portrait in `src/assets/portraits/`. The next competition is
set in `src/lib/mission.ts`, and recruitment status at the top of `src/pages/TeamPage.tsx`.

---

## Getting Started

**Prerequisites:** Node.js installed.

```bash
# Clone the repo
git clone <repo-url>
cd teamWebsite

# Install dependencies
npm install

# Start the dev server
npm run dev
# Opens at http://localhost:3000
```

**Production build:**
```bash
npm run build
```

**Type check:**
```bash
npm run lint
```
