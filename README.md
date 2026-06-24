# Ali Personal CV Portfolio

A premium personal CV and portfolio built with Next.js for Ali Bakhshandeh Ardestani, focused on front-end engineering, performance, product polish, and interactive visual details.

## What This Branch Adds

- Added Tailwind CSS v4 through PostCSS.
- Added a shared `cn` helper with `clsx` and `tailwind-merge`.
- Started migrating safe class composition to `cn` and Tailwind utilities while keeping the bespoke canvas, slider, cursor, and particle styles in CSS where they are more maintainable.
- Added a Persian RTL blog system with Sanity-ready schemas and GROQ-over-HTTP query helpers.
- Added `/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/login`, `/register`, and `/studio`.
- Added pinned blog and landing article behavior with latest-post fallbacks.
- Added local email/password auth routes with hashed passwords and signed httpOnly cookies.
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
- Sanity HTTP API helpers
- Node crypto password hashing/session signing

## Project Structure

```text
app/
  layout.tsx        SEO metadata, fonts, global layout
  page.tsx          Main CV/portfolio page
  globals.css       Theme tokens, custom visual system, responsive styles
  manifest.ts       PWA metadata
  robots.ts         Search crawler rules
  sitemap.ts        Sitemap generation
  blog/             Persian RTL blog routes
  login/            Email login page
  register/         Register page with mobile number
  studio/           Sanity configuration route
components/
  auth/             Login and register forms
  blog/             Blog cards, grids, article content, sidebar
  Dynamic*.tsx      Dynamic wrappers for client-only visual effects
  *Slider.tsx       Case study and recommendation sliders
  DottedTitle.tsx   Interactive particle text headings
  ParticlePortrait.tsx
lib/
  auth/             Hashing, signed sessions, local user store
  profile.ts        Portfolio data and CV content
  sanity/           Sanity queries, types, fallback content, image helpers
  utils.ts          Shared cn helper
sanity/
  schemas/          Post, category, and author schemas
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

## Blog And Sanity

Blog content is loaded from Sanity through the Content Lake HTTP API. If Sanity environment variables are missing, the site falls back to built-in Persian sample posts so local builds and previews still work.

Required environment variables:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_API_READ_TOKEN=
AUTH_SECRET=replace-with-a-long-random-secret
```

The Sanity schemas live in `sanity/schemas` and include:

- `post`
- `category`
- `author`

Post pinning fields:

- `isPinnedInBlog`
- `isPinnedInLanding`

The landing page shows `isPinnedInLanding` posts above Contact and falls back to the latest four posts.

## Authentication

The app includes dependency-light email/password auth:

- Register collects `name`, `email`, `password`, and `mobile`.
- Login uses `email` and `password`.
- Passwords are hashed with Node `scrypt`.
- Sessions use signed httpOnly cookies.
- Email and mobile are never returned by public auth responses.

For production with multiple server instances, replace the local `.data/users.json` store with PostgreSQL/Prisma or another durable database. The current store is intentionally ignored by git.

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
