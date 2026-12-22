# fotisp.gr v2

**Personal portfolio of Fotis Pastrakis** — Lead Product Designer & Systems Architect (10+ years experience specializing in health-tech, clinical UX, enterprise design systems, and Object-Oriented UX).

Live architecture fusing **Astro 5 static generation**, **React 19 interactive islands**, **Framer Motion physics**, and a **bordeaux neomorphic design system**. Hosted on **Netlify Edge Network** backed by **Netlify Forms** and Git-integrated CI/CD.

---

## ⚡ Architectural Stack

- **Framework:** [Astro 5](https://astro.build/) (Static Site Generation with Content Layer & Zod Schema Validation)
- **Interactive Islands:** [React 19](https://react.dev/) via `@astrojs/react` for telemetry, motion physics, and interactive controls
- **Motion Engine:** [Framer Motion](https://www.framer.com/motion/) (Magnetic pull CTAs, clip-path text reveals, and interactive island transitions)
- **Styling Paradigm:** Custom CSS tokens (`tokens.css`, `atomic.css`, `global.css`) — **Zero Tailwind**, soft paired shadows, recessed controls, and editorial typography
- **Hosting & CDN:** [Netlify](https://www.netlify.com/) (`netlify.toml`) with global edge propagation
- **Form Ingestion:** [Netlify Forms](https://docs.netlify.com/forms/setup/) (Zero-backend build-time detection + spam honeypots)
- **Security & Caching:** Strict HTTP security headers + 1-year immutable caching for build assets

---

## 🚀 Quick Start & Scripts

```bash
# Install dependencies
npm install

# Run Astro development server (http://localhost:4321)
npm run dev

# Generate Astro content types and sync collections
npx astro sync

# Production build (outputs to dist/)
npm run build

# Serve local production build
npm run preview

# Scaffold new OOUX content interactively
npm run create:object
```

---

## 🧩 OOUX Content Collections Architecture

The content layer adheres strictly to the **Object-Oriented UX (ORCA)** methodology. All objects are declared in `src/content.config.ts` and validated via Zod schemas:

| Object | Collection Path | Key Attributes | Relationships |
|---|---|---|---|
| **`[O] CASE_STUDY`** | `src/content/caseStudies/` | `title`, `domain`, `role`, `timeline`, `summary`, `metrics`, `isDraft` | References `services`, `publications`, `testimonials` |
| **`[O] PUBLICATION`** | `src/content/publications/` | `title`, `venue`, `year`, `citations`, `doi`, `summary` | Referenced by `caseStudies`, `services` |
| **`[O] SERVICE`** | `src/content/services/` | `title`, `scope`, `deliverables`, `summary` | References `publications`, `testimonials`; referenced by `caseStudies` |
| **`[O] TESTIMONIAL`** | `src/content/testimonials/` | `author`, `role`, `company`, `quote` | Referenced by `caseStudies`, `services` |

### Content Scaffolding CLI

To create a new content object with guaranteed schema compliance and valid slug references:

```bash
npm run create:object
```

The CLI interactively:
1. Prompts for the target domain object (`Case Study`, `Publication`, `Service`, `Testimonial`).
2. Reads the active workspace to present available slugs for cross-references.
3. Automatically sets `isDraft: true` by default to prevent publishing unvetted content.
4. Generates standard frontmatter and initial markdown body.

---

## 🕹️ Interactive Controls & Telemetry

### Keyboard Shortcuts
- **`Shift + Alt + D`**: Toggle System Diagnostic HUD overlay.

### Motion & UI Paradigms
- **Editorial Cards (`DesktopWindow.astro`):** Static content surfaces use in-body editorial headings and soft raised shadows; form controls use recessed surfaces.
- **Magnetic Buttons (`MagneticTarget.tsx`):** Lightweight spring physics attract key primary CTAs toward the user cursor.
- **Split Button Island (`SplitButton.tsx`):** Primary action anchor coupled with an attached dropdown for LinkedIn profile navigation, email copying to clipboard, and deep links.
- **Telemetry Radar (`EdgeLottie.tsx`):** Orbital telemetry HUD locked to Fotis's coordinates in Thessaloniki (`40.64° N, 22.94° E`).

---

## 🎨 Design System & Palette

### Bordeaux Neomorphism
| Token | Hex | Role |
|---|---|---|
| `--color-bg` | `#100307` | Bordeaux canvas |
| `--color-surface` | `#1A080D` | Card surface |
| `--color-surface-sunken` | `#0D0307` | Recessed control surface |
| `--color-accent` | `#FF2450` | Crimson accent |
| `--color-text-main` | `#FFF1F3` | Primary text |
| `--color-text-muted` | `#C9A6AE` | Secondary text |

Raised and inset shadows are defined by `--shadow-raised`, `--shadow-raised-small`, and `--shadow-inset` in `src/styles/tokens.css`.

### Typography Stack
- **Display / Headings:** Instrument Serif
- **Body / Paragraphs:** Instrument Sans
- **System / Telemetry:** Source Code Pro

---

## ☁️ Deployment & Production

### Netlify Setup
Configured in `netlify.toml`:
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Node Version:** `20`
- **Security Headers:** Strict HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
- **Cache Rules:** 1-year immutable caching for `/_astro/*` and `/fonts/*`
- **Form Handling:** Build-time zero-backend ingestion via `public/__forms.html` (`name="contact"`, honeypots `_gotcha`, `company_fax`)

### Deployment Workflow
Production deploys are automated via Netlify Git integration on pushes to `main`. Deploy previews are automatically spun up on `dev` or feature branches.

To test or deploy locally via Netlify CLI:
```bash
# Build static site
npm run build

# Preview locally with Netlify routing and forms
npx netlify dev

# Deploy directly to Netlify
npx netlify deploy --dir=dist --prod
```
