# domonickmack.com

Interactive 3D personal portfolio for **Domonick Mack** — Datacenter Technician, System Admin, AI-Assisted Indie Software Developer, Cybersecurity Enthusiast, and Network Engineer.

## Highlights

- **Obsidian & Brass Studio Aesthetic**: Deep matte obsidian canvas, crisp alabaster typography, and warm brushed-brass accents.
- **2.5D Depth-Mapped Portrait in Three.js**: Custom GLSL parallax + brass rim-light shader driven by pointer movement.
- **Choreographed First Fold (GSAP)**: Portrait pop-up entrance, slow single-line `Domonick Mack` reveal above the head, and five 3D orbiting identity phrases with accessible pause/resume controls and `prefers-reduced-motion` support.
- **Full Portfolio**: About, filterable Featured Projects, Skills & Experience timeline, and Contact section powered by a single typed data file (`src/data/portfolio.ts`).

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- Three.js + React Three Fiber + `@react-three/drei`
- GSAP
- Tailwind CSS v4
- Vitest + React Testing Library
- Docker + Docker Compose + GitHub Actions CI

## Local Development

### Option 1: Docker Compose (Recommended)
```bash
docker compose up -d --build
docker compose logs -f web
```
Visit `http://localhost:3000`.

### Option 2: Local Node.js (Node 22+)
```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
