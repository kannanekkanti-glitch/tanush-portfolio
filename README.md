# NEKKANTI TANUSH SAI — Personal Developer Portfolio

> Premium, award-winning editorial developer portfolio for **Nekkanti Tanush Sai** (AI/ML Developer & Full-Stack Engineer). Built with React, TypeScript, Tailwind CSS, and Framer Motion.

---

## ✦ Aesthetic & Design Ethos

- **Aesthetic Direction:** Editorial, minimalist, and sophisticated Awwwards-inspired design.
- **Palette:**
  - Obsidian Charcoal Background: `#101010`
  - Elevated Card Surface: `#151515` / `#181818`
  - Crisp Paper White Text: `#F5F3EF`
  - Muted Neutral Gray: `#A3A3A3`
  - Champagne / Muted Brass Gold Accent: `#B8A27C`
- **Typography:** Newsreader / Playfair Display paired with Plus Jakarta Sans and JetBrains Mono for code details.
- **Authenticity:** 100% human-centric tone, strictly uninflated verified achievements, live Indian Standard Time clock (`IST UTC+05:30`), and real interactive system breakdowns.

---

## ✦ Project Structure

```
.
├── src/
│   ├── components/
│   │   ├── CustomCursor.tsx       # Subtle, non-intrusive desktop pointer
│   │   ├── Navbar.tsx             # Sticky frosted nav with live IST time & mobile drawer
│   │   ├── ProjectMockups.tsx     # Bespoke UI mockups for featured systems
│   │   ├── ProjectModal.tsx       # In-depth architectural case-study modal
│   │   ├── ResumeModal.tsx        # Printable & downloadable full CV viewer
│   │   ├── ScrollProgress.tsx     # Top 1.5px gold reading progress indicator
│   │   └── Toast.tsx              # Clean status toasts (email copied, etc.)
│   ├── data/
│   │   ├── achievements.ts        # Verified milestones, coursework & hackathons
│   │   ├── personal.ts            # Personal bio, education at St. Mary's, contacts
│   │   ├── projects.ts            # Featured AI & software systems data
│   │   ├── skills.ts              # Categorized technical competencies
│   │   └── timeline.ts            # Authentic engineering learning trajectory
│   ├── sections/
│   │   ├── Hero.tsx               # Section 01: High-impact editorial hero
│   │   ├── About.tsx              # Section 02: Natural human narrative & portrait
│   │   ├── Skills.tsx             # Section 03: Categorized skills with filters
│   │   ├── Projects.tsx           # Section 04: Featured projects & mockups
│   │   ├── Experience.tsx         # Section 05: Learning trajectory & education
│   │   ├── Achievements.tsx       # Section 06: Verified credentials & records
│   │   ├── Contact.tsx            # Section 07: Real contact form & mail launcher
│   │   └── Footer.tsx             # Section 08: Colophon & dynamic year
│   ├── styles/
│   │   └── index.css              # Custom styling, scrollbars & utilities
│   ├── types/
│   │   └── index.ts               # Strict TypeScript interfaces
│   ├── utils/
│   │   └── cn.ts                  # Class merger utility
│   ├── App.tsx                    # Main application orchestration
│   └── main.tsx                   # React root entry
├── index.html                     # SEO metadata, Google fonts, favicon
├── package.json                   # Dependencies & build scripts
├── tailwind.config.js             # Bespoke theme tokens & colors
└── tsconfig.json                  # Strict TypeScript configuration
```

---

## ✦ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm`

### 1. Installation
```bash
npm install
```

### 2. Run Locally in Development
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
Creates an optimized production bundle inside the `dist/` directory.

### 4. Local Production Preview
```bash
npm run preview
```

---

## ✦ Deployment

### Deploy to Vercel (Recommended)
1. Push this repository to your GitHub account: `https://github.com/kanna-tan/portfolio`
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Framework Preset: **Vite**
4. Click **Deploy**. Vercel will build and distribute your portfolio worldwide on its Edge Network.

---

## ✦ Customization Guide

- **Update Personal Bio & Links:** Edit [`src/data/personal.ts`](file:///c:/Users/sai95/Downloads/tanu%20nekkanti/src/data/personal.ts)
- **Add / Edit Projects:** Edit [`src/data/projects.ts`](file:///c:/Users/sai95/Downloads/tanu%20nekkanti/src/data/projects.ts)
- **Update Skills & Tooling:** Edit [`src/data/skills.ts`](file:///c:/Users/sai95/Downloads/tanu%20nekkanti/src/data/skills.ts)
- **Add Learning Milestones:** Edit [`src/data/timeline.ts`](file:///c:/Users/sai95/Downloads/tanu%20nekkanti/src/data/timeline.ts)
- **Add New Achievements / Hackathons:** Edit [`src/data/achievements.ts`](file:///c:/Users/sai95/Downloads/tanu%20nekkanti/src/data/achievements.ts)

---

&copy; Nekkanti Tanush Sai. All rights reserved.
