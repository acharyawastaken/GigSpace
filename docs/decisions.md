# GigSpace — Architecture & Design Decisions

Every technical choice in this project was made with a specific rationale. This document explains **why**, not just **what**.

---

## 1. Why Next.js for the Web Landing Page (Not plain React/Vite)?

**Decision:** Use Next.js 16 with App Router for the web presence.

**Why it matters:**
- GigSpace's MVP is **mobile-only** (React Native + Expo). The PRD explicitly states "web client" is out of scope for MVP. So this web app is a **landing page / marketing site**, not the actual product.
- Next.js gives us **SSR and SEO for free** — a marketing site that Google can't index is useless.
- If the team later decides to build a web client (listed in PRD §5 as future scope), the Next.js scaffold is already there to extend.
- **shadcn components** only officially support Next.js and Vite. Since we need SSR → Next.js wins.

**Alternative considered:** Vite + React. Rejected because a pure SPA landing page would have poor SEO without extra SSR configuration.

---

## 2. Why shadcn + Tailwind CSS (Not React Native Paper's web export)?

**Decision:** Use shadcn/ui component library with Tailwind CSS v4.

**Why it matters:**
- The mobile app uses **React Native Paper** (material design). The web landing page needs to look **premium and modern**, not like a material design app screenshot.
- shadcn gives us **copy-paste ownership** of components — no black-box dependency. Every component lives in `/components/ui/` and can be modified.
- Tailwind CSS v4 (used by the latest shadcn) has **CSS-native** features (`@theme`, `@custom-variant`) that replace PostCSS plugins, making the build faster and the CSS smaller.
- The provided hero/header components were specifically designed for shadcn's component system.

**Alternative considered:** Building raw HTML/CSS. Rejected because the component system (button variants, theme provider, dark mode) would need to be rebuilt from scratch.

---

## 3. Why Replace the Default shadcn Button with the Radix Version?

**Decision:** Replaced the auto-generated `@base-ui/react` button with the `@radix-ui/react-slot` version.

**Why it matters:**
- shadcn's latest `init` command generates buttons using `@base-ui/react` (Base UI). But the provided hero-1, header-1, and other components were written for the **older Radix-based button API**.
- The Radix button uses `React.forwardRef` + `Slot` pattern. The Base UI button uses a different props interface (`ButtonPrimitive.Props`).
- Mixing the two would cause **type errors** everywhere the hero/header components reference `ButtonProps`, `variant`, `size`, and `asChild`.
- Keeping Radix ensures all provided component code works **as-is** without rewrites.

**Risk accepted:** We lose Base UI's newer features. This is fine since no component uses them.

---

## 4. Why the `components/sections/` Directory Structure?

**Decision:** Landing page sections go in `components/sections/`, reusable UI primitives go in `components/ui/`.

**Why it matters:**
- shadcn's convention puts **reusable, generic primitives** in `components/ui/` (button, input, slider, etc.).
- GigSpace's landing page sections (HowItWorks, Features, Screens, CTA, Footer) are **page-specific compositions**, not reusable primitives.
- Mixing them into `ui/` would pollute the primitive namespace. When the team later adds real app components (gig cards, bid forms), they'd be buried among marketing sections.
- This separation follows the pattern: `ui/` = atoms, `sections/` = organisms.

---

## 5. Why Replicate Wireframe Screens as Static Mockups (Not Screenshots)?

**Decision:** Recreated each wireframe phone screen using JSX + Tailwind inside `<PhoneMockup>` components.

**Why it matters:**
- The lofi wireframes use **CSS custom properties** (`--border`, `--text-primary`) that don't render correctly as static images — they depend on the host page's theme.
- JSX mockups **respond to dark mode** — when the user toggles dark mode, the phone screens also adapt, which looks far more impressive in a demo.
- The data is **hardcoded from the wireframes** (₹800–₹1,200, "Logo for my cafe", Sameera's profile) so it matches exactly what the docs describe.
- If the team wants to change a gig title or budget for a demo, they edit one string — not re-screenshot the wireframe.

**Alternative considered:** Embedding the wireframe HTML in an iframe. Rejected because iframes don't inherit the page's theme and are hard to style responsively.

---

## 6. Why the GigSpace Color Palette (Purple/Teal/Amber)?

**Decision:** Used the exact hex values from `gigspace_lofi_wireframes.html`.

| Role | Primary | Background | Border |
|------|---------|------------|--------|
| Sameera (auth, gigs, bids, payments) | `#3C3489` | `#EEEDFE` | `#7F77DD` |
| Pranav (chat, profiles, ratings) | `#085041` | `#E1F5EE` | `#1D9E75` |
| Status/category | `#633806` | `#FAEEDA` | `#EF9F27` |

**Why it matters:**
- These colors encode **ownership boundaries** — purple for Sameera's features, teal for Pranav's. This is directly from the wireframe's workflow legend.
- Using them consistently across the landing page (workflow steps, feature cards, phone mockups) creates visual coherence between the wireframes and the marketing site.
- The specific values are **accessibility-tested** — the contrast ratios between text colors and their backgrounds meet WCAG AA standards.

---

## 7. Why `framer-motion` for the Logo Slider (Not CSS Animations)?

**Decision:** Used `framer-motion`'s `animate()` API with `react-use-measure` for the infinite slider.

**Why it matters:**
- A CSS `@keyframes` marquee **can't dynamically measure content width**. If logos are different widths, the loop doesn't seamlessly repeat.
- `react-use-measure` measures the rendered DOM width, and `framer-motion` animates `translateX` by exactly half the measured width. This creates a **pixel-perfect infinite loop** regardless of content.
- Hover-to-slow uses `framer-motion`'s animation interruption — CSS animations can't transition between two different durations mid-animation.

**Trade-off:** Adds ~40KB to the bundle (framer-motion). Acceptable for a landing page that prioritizes visual polish.

---

## 8. Why `tsx: "react-jsx"` Was Kept Despite Trying `"preserve"`

**Decision:** Let Next.js 16 auto-manage the `jsx` tsconfig option.

**What happened:**
- We attempted to set `jsx: "preserve"` (standard for older Next.js versions where SWC handles JSX).
- Next.js 16 **auto-reverts it to `"react-jsx"`** on every server start, printing: *"jsx was set to react-jsx (next.js uses the React automatic runtime)"*.
- Fighting the framework's opinion here creates a build-restart cycle where the tsconfig is rewritten every time.

**Resolution:** Accept `react-jsx`. The IDE module resolution errors for `@/components/sections/*` are **not caused by the jsx setting** — they're caused by VS Code's TypeScript server needing a restart after new directories are created.

**Fix applied:** Restarting the TS server (Ctrl+Shift+P → "TypeScript: Restart TS Server") resolves all 4 module-not-found errors.

---

## 9. Why the CSS Warnings Are Not Actual Errors

**Problem:** VS Code shows warnings for `@custom-variant`, `@theme`, and `@apply` in `globals.css`.

**Root cause:** VS Code's **built-in CSS linter** doesn't understand Tailwind CSS v4's at-rules. These are:
- `@custom-variant dark (...)` — Tailwind v4's way to define custom variants (replaces v3's plugin API)
- `@theme inline { ... }` — Tailwind v4's CSS-native design token system (replaces `tailwind.config.ts`)
- `@apply` — Tailwind's utility composition directive (exists since v1)

**Fix applied:** Created `.vscode/settings.json` with `"css.lint.unknownAtRules": "ignore"` and `"files.associations": { "*.css": "tailwindcss" }`. This tells VS Code to stop linting CSS files with its built-in linter and instead use the Tailwind CSS IntelliSense extension.

**Not a runtime issue:** The app compiles and runs perfectly — Next.js/Tailwind processes these at-rules correctly at build time.

---

## 10. Why a Separate `web/gigspace-web/` Directory (Not Project Root)?

**Decision:** The web landing page lives in `web/gigspace-web/`, not at the repository root.

**Why it matters:**
- The repo root will eventually contain `backend/` (FastAPI) and `app/` (Expo/React Native) per the ARCHITECTURE.md plan.
- Putting the web project at root would mix Node.js configs (package.json, tsconfig) with Python configs (requirements.txt, alembic.ini).
- `web/gigspace-web/` keeps the web landing page **isolated** — its own `node_modules`, its own `tsconfig`, its own `.next` build cache.
- When `app/` (Expo) is scaffolded later, it gets its own directory without conflicting dependencies.

---

## 11. Future Decision Points (Not Yet Decided)

| Question | When to Decide | Options |
|----------|---------------|---------|
| Should the web landing page share components with the Expo app? | When Expo scaffold starts | Monorepo (turborepo) vs. separate repos |
| Should dark mode default to system preference? | Before demo | System vs. light default |
| Should the landing page have actual backend API integration? | After Phase 1 backend is done | Static demo vs. live API |
| Should we add analytics (Vercel Analytics, PostHog)? | Before any public deployment | Privacy vs. insight trade-off |
