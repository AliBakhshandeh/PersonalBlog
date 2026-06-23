# Ali Personal CV Portfolio

A premium personal CV and portfolio built with Next.js for Ali Bakhshandeh Ardestani, focused on front-end engineering, performance, product polish, and interactive visual details.

## What This Branch Adds

- Added Tailwind CSS v4 through PostCSS.
- Added a shared `cn` helper with `clsx` and `tailwind-merge`.
- Started migrating safe class composition to `cn` and Tailwind utilities while keeping the bespoke canvas, slider, cursor, and particle styles in CSS where they are more maintainable.
- Moved decorative client-only effects behind dynamic imports:
  - cursor follower
  - particle portrait
- Improved dotted title rendering by avoiding unnecessary particle rebuilds caused by height state changes.
- Kept core CV, case study, experience, project, and recommendation content server-rendered for SEO.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- clsx
- tailwind-merge
- lucide-react

## Project Structure

```text
app/
  layout.tsx        SEO metadata, fonts, global layout
  page.tsx          Main CV/portfolio page
  globals.css       Theme tokens, custom visual system, responsive styles
  manifest.ts       PWA metadata
  robots.ts         Search crawler rules
  sitemap.ts        Sitemap generation
components/
  Dynamic*.tsx      Dynamic wrappers for client-only visual effects
  *Slider.tsx       Case study and recommendation sliders
  DottedTitle.tsx   Interactive particle text headings
  ParticlePortrait.tsx
lib/
  profile.ts        Portfolio data and CV content
  utils.ts          Shared cn helper
public/
  images/           Portraits and case study mockups
```

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Build

```bash
pnpm build
```

If a development server is already running, stop it before building so `.next` is not written by two processes at once.

## SEO Notes

The app includes:

- structured JSON-LD profile data
- Open Graph metadata
- Twitter card metadata
- canonical URL support
- robots and sitemap routes
- favicon and app manifest

Set `NEXT_PUBLIC_SITE_URL` in production so canonical, sitemap, and social URLs point to the deployed domain.

## Styling Notes

Tailwind is available globally through `@import "tailwindcss";` in `app/globals.css`. The project still keeps the custom visual language in CSS because the particle portrait, dotted titles, cursor follower, responsive fullscreen navigation, and slider motion need precise selectors and animation rules.

Use `cn` for conditional classes and utility merging:

```ts
import { cn } from "@/lib/utils";

className={cn("base-class", isActive && "is-active", "grid place-items-center")}
```

## Resume And Contact

The downloadable resume lives at:

```text
public/AliBakhshandehArdestaniResume.pdf
```

Contact links are defined in `lib/profile.ts`.
