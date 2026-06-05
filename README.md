# Web App Template (Static Frontend)
here is csx

Pure React + Tailwind template with shadcn/ui baked in. **Use this README as the checklist for shipping static experiences.**

> **Note:** This template includes a minimal `shared/` and `server/` directory with placeholder types to support imported templates. These are just compatibility placeholders - web-static remains a true static-only template without API functionality.

---

## 🧭 Personal Site — Content & Configuration Guide

Content is **data-driven**: edit the files below to change copy, not the components.

### Where things live

```
client/src/
  config/site.config.ts   ← feature flags & section order
  data/
    profile.ts            ← name, positioning, tagline, about copy, email, socials
    skills.ts             ← multi-domain skill groups
    projects.ts           ← project list (problem / approach / role)
    experience.ts         ← timeline entries + headline stats
    types.ts              ← shared types (Localized<T>, etc.)
  i18n/
    en.json / zh.json     ← UI-shell strings (nav, buttons, section titles)
    LanguageProvider.tsx  ← context, useLang() hook
```

### Editing content

- **Structured content** (`projects`, `skills`, `experience`, `profile`) is bilingual inline: each field is `{ en: "...", zh: "..." }`. Edit both languages in one place.
- **UI shell text** (nav, buttons, labels) lives in `i18n/en.json` + `zh.json` under matching keys, read via `t("contact.send")`.
- Placeholders awaiting real input are marked `【fill in】` / `【请填写】` and visually flagged (dashed amber borders, `placeholder` chips). Items with `placeholder: true` in `skills.ts` / `projects.ts` are **not** real claims — replace them.

### Feature flags (`config/site.config.ts`)

| Flag | Default | Effect |
|---|---|---|
| `defaultLanguage` | `'en'` | Language on first visit (then remembered in `localStorage`). |
| `showResumeDownload` | `false` | When `false`, **no** resume UI renders anywhere. Set `true` and confirm `resumeUrl`. |
| `resumeUrl` | `/CHENSIXIN_Resume.pdf` | Used only when the flag is on. |
| `sectionsOrder` | hero…contact | Render order of home sections — reorder or remove freely. |

### Languages (i18n)

- Default is English; a visitor's choice is stored in `localStorage` under `lang`.
- The **EN / 中** toggle lives in the floating bottom nav and switches the whole site (shell + structured content).
- To add a third language: extend the `Lang` union in `data/types.ts`, add a `xx.json`, register it in `LanguageProvider.tsx`, and provide that key in every `Localized` value.

### Run & deploy

```bash
pnpm install
pnpm dev      # local dev (Vite)
pnpm check    # typecheck (tsc --noEmit)
pnpm build    # production build
```

### Design direction

Direction **A · Editorial / Charcoal** (see `personal-site-refactor-prompt.md` §9). Fonts load in `client/index.html` (Cormorant Garamond / Inter / JetBrains Mono / Noto Sans SC) and map to `--font-serif|sans|mono` tokens in `client/src/index.css`. The current visual baseline is light; the full charcoal palette can be applied by editing the CSS tokens.

---

## 🤖 AI Development Guide

### Stack Overview
- Client-only routing powered by React + Wouter.
- Design tokens are provided through `client/src/index.css` and `tailwind.config.ts`—keep them intact.

### Component Patterns

```tsx
// Compose pages from shadcn/ui primitives
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="rounded-3xl bg-white p-10 shadow-xl">
      <h1 className="text-4xl font-bold text-slate-900">Launch Quickly</h1>
      <Button size="lg" className="mt-6">Get Started</Button>
    </section>
  );
}
```

### File Structure

```
client/
  public/         ← Static assets copied verbatim to '/'
  src/
    pages/        ← Page-level components
    components/   ← Reusable UI & shadcn/ui
    contexts/     ← React contexts
    hooks/        ← Custom React hooks
    lib/          ← Utility helpers
    App.tsx       ← Routes & top-level layout
    main.tsx      ← React entry point
    index.css     ← global style
server/         ← Placeholder for imported template compatibility
shared/         ← Placeholder for imported template compatibility
  const.ts      ← Shared constants
```

Assets placed under `client/public` are served with aggressive caching, so add a content hash to filenames (for example, `logo.3fa9b2e4.svg`) whenever you replace a file and update its references to avoid stale assets.

Files in `client/public` are available at the root of your site—reference them with absolute paths (`/logo.3fa9b2e4.svg`, `/robots.txt`, etc.) from HTML templates, JSX, or meta tags.

---

## 🎯 Development Workflow

1. **Compose pages** in `client/src/pages/`. Keep sections modular so they can be reused across routes.
2. **Share primitives** via `client/src/components/`—extend shadcn/ui when needed instead of duplicating markup.
3. **Keep styling consistent** by relying on existing Tailwind tokens (spacing, colors, typography).
4. **Fetch external data** with `useEffect` if the site needs dynamic content from public APIs.

---

## 🧱 Tailwind Safeguards

- Preserve the `@layer base` block in `client/src/index.css`; removing it breaks utilities like `border-border`.
- Do not strip values from `theme.extend` in `tailwind.config.ts`—they power the design tokens used in the UI kit.
- Stick to utility classes for responsiveness (mobile-first by default).
## ✅ Launch Checklist
- [ ] UI layout and navigation structure correct, all image src valid.
- [ ] Success + error paths verified in the browser

---

## 🎨 Frontend Best Practices (shadcn-first)

- Prefer shadcn/ui components for interactions to keep a modern, consistent look; import from `@/components/ui/*` (e.g., `button`, `card`, `dialog`).
- Compose Tailwind utilities with component variants for layout and states; avoid excessive custom CSS. Use built-in `variant`, `size`, etc. where available.
- Preserve design tokens: keep the `@layer base` rules in `client/src/index.css`. Utilities like `border-border` and `font-sans` depend on them.
- Consistent design language: use spacing, radius, shadows, and typography via tokens. Extract shared UI into `components/` for reuse instead of copy‑paste.
- Accessibility and responsiveness: keep visible focus rings and ensure keyboard reachability; design mobile‑first with thoughtful breakpoints.
- Theming: Choose dark/light theme to start with for ThemeProvider according to your design style (dark or light bg), then manage colors pallette with CSS variables in `client/src/index.css` instead of hard‑coding to keep global consistency;
- Micro‑interactions and empty states: add motion, empty states, and icons tastefully to improve quality without distracting from content.
- Navigation: Design clear and intuitive navigation structure appropriate for the app type (e.g., top/side nav for multi-page apps, breadcrumbs or contextual navigation for SPAs)'. When building dashboard-like experience, use sidebar-nav to keep all page entry easy to access.

**React component rules:**
- Never call setState/navigation in render phase → wrap in `useEffect`

---

## Common Pitfalls

### Infinite loading loops from unstable references
**Anti-pattern:** Creating new objects/arrays in render that are used as query inputs
```tsx
// ❌ Bad: New Date() creates new reference every render → infinite queries
const { data } = trpc.items.getByDate.useQuery({
  date: new Date(), // ← New object every render!
});

// ❌ Bad: Array/object literals in query input
const { data } = trpc.items.getByIds.useQuery({
  ids: [1, 2, 3], // ← New array reference every render!
});
```

**Correct approach:** Stabilize references with useState/useMemo
```tsx
// ✅ Good: Initialize once with useState
const [date] = useState(() => new Date());
const { data } = trpc.items.getByDate.useQuery({ date });

// ✅ Good: Memoize complex inputs
const ids = useMemo(() => [1, 2, 3], []);
const { data } = trpc.items.getByIds.useQuery({ ids });
```

**Why this happens:** TRPC queries trigger when input references change. Objects/arrays created in render have new references each time, causing infinite re-fetches.

### Navigation dead-ends in subpages
**Problem:** Creating nested routes without escape routes—no header nav, no sidebar, no back button.

**Solution:** Choose navigation based on app structure:
```tsx
// For dashboard/multi-section apps: Use persistent sidebar (from shadcn/ui)
import { SidebarProvider, Sidebar, SidebarContent, SidebarInset } from "@/components/ui/sidebar";

<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      {/* Navigation menu items - always visible */}
    </SidebarContent>
  </Sidebar>
  <SidebarInset>
    {children}  {/* Page content */}
  </SidebarInset>
</SidebarProvider>

// For linear flows (detail pages, wizards): Use back button
import { useRouter } from "wouter";

const router = useRouter();
<div>
  <Button variant="ghost" onClick={() => router.back()}>
    ← Back
  </Button>
  <ItemDetailPage />
</div>
```

### Dark mode styling without theme configuration
**Problem:** Using dark foreground colors without setting the theme, making text invisible on default light backgrounds.

**Solution:** Set `defaultTheme="dark"` in App.tsx, then update CSS variables in `index.css`:
```tsx
// App.tsx: Set the default theme first
<ThemeProvider defaultTheme="dark">  {/* Applies .dark class to root */}
  <div className="text-foreground bg-background">
    Content  {/* Now uses dark theme CSS variables */}
  </div>
</ThemeProvider>
```

```css
/* index.css: Adjust color palette for dark theme */
.dark {
  --background: oklch(0.145 0 0);  /* Dark background */
  --foreground: oklch(0.985 0 0);  /* Light text */
  /* ... other variables ... */
}
```

---

## Core File References

`client/src/App.tsx`
```tsx
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

```

`client/src/pages/Home.tsx`
```tsx
import FloatingNav from '@/components/layout/FloatingNav'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import TechStackSection from '@/components/sections/TechStackSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TechStackSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingNav />
    </div>
  )
}


```

`client/src/main.tsx`
```tsx
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

```

`client/src/index.css`
```css
@import "tailwindcss";

@layer base {
  :root {
    --radius: 0.625rem;
    --background: oklch(1 0 0);
    --foreground: oklch(0.2 0.02 250);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.2 0.02 250);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.2 0.02 250);
    --primary: oklch(0.58 0.2 250);
    --primary-foreground: oklch(1 0 0);
    --secondary: oklch(0.95 0.01 250);
    --secondary-foreground: oklch(0.2 0.02 250);
    --muted: oklch(0.97 0.005 250);
    --muted-foreground: oklch(0.45 0.02 250);
    --accent: oklch(0.92 0.03 250);
    --accent-foreground: oklch(0.2 0.02 250);
    --destructive: oklch(0.65 0.15 30);
    --border: oklch(0.9 0.01 250);
    --input: oklch(0.98 0.005 250);
    --ring: oklch(0.58 0.2 250);
    --chart-1: oklch(0.58 0.2 250);
    --chart-2: oklch(0.65 0.15 240);
    --chart-3: oklch(0.72 0.12 230);
    --chart-4: oklch(0.5 0.25 250);
    --chart-5: oklch(0.8 0.08 250);
  }

  .dark {
    --background: oklch(0.08 0.01 250);
    --foreground: oklch(0.95 0.005 250);
    --card: oklch(0.12 0.01 250);
    --card-foreground: oklch(0.95 0.005 250);
    --popover: oklch(0.12 0.01 250);
    --popover-foreground: oklch(0.95 0.005 250);
    --primary: oklch(0.65 0.18 250);
    --primary-foreground: oklch(0.08 0.01 250);
    --secondary: oklch(0.18 0.02 250);
    --secondary-foreground: oklch(0.95 0.005 250);
    --muted: oklch(0.15 0.015 250);
    --muted-foreground: oklch(0.65 0.02 250);
    --accent: oklch(0.2 0.03 250);
    --accent-foreground: oklch(0.95 0.005 250);
    --destructive: oklch(0.7 0.15 30);
    --border: oklch(0.25 0.02 250);
    --input: oklch(0.18 0.015 250);
    --ring: oklch(0.65 0.18 250);
    --chart-1: oklch(0.65 0.18 250);
    --chart-2: oklch(0.7 0.15 240);
    --chart-3: oklch(0.75 0.12 230);
    --chart-4: oklch(0.6 0.22 250);
    --chart-5: oklch(0.8 0.1 250);
  }

  body {
    background: var(--background);
    color: var(--foreground);
    overflow-x: hidden;
  }

  html {
    overflow-x: hidden;
  }
}


```

