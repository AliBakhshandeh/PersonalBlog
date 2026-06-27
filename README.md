# Ali Personal CV Portfolio

A premium personal CV and portfolio built with Next.js for Ali Bakhshandeh Ardestani, focused on front-end engineering, performance, product polish, and interactive visual details.

## What This Branch Adds

- Added Tailwind CSS v4 through PostCSS.
- Added a shared `cn` helper with `clsx` and `tailwind-merge`.
- Started migrating safe class composition to `cn` and Tailwind utilities while keeping the bespoke canvas, slider, cursor, and particle styles in CSS where they are more maintainable.
- Added a Persian RTL blog system backed by Payload CMS with SQLite for local development.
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
- Payload CMS local API and REST routes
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
  studio/           Payload CMS admin route
components/
  auth/             Login and register forms
  blog/             Blog cards, grids, article content, sidebar
  Dynamic*.tsx      Dynamic wrappers for client-only visual effects
  *Slider.tsx       Case study and recommendation sliders
  DottedTitle.tsx   Interactive particle text headings
  ParticlePortrait.tsx
containers/
  home/             Landing page container
  blog/             Blog listing container
  blog/[slug]/      Blog article container
  blog/category/[slug]/
                    Blog category container
  login/            Login page container
  register/         Register page container
  providers/        App providers such as React Query
collections/        Payload CMS collections
lib/
  auth/             Hashing, signed sessions, local user store
  profile.ts        Portfolio data and CV content
  payload/          Payload local API client
  sanity/           Shared blog types, fallback content, image helpers
  fonts.ts          Local Ali Yekan Bakh font configuration
  utils.ts          Shared cn helper
services/
  service.ts        Shared get/post/put/patch/delete fetch client
  auth/             Auth API functions and React Query hooks
  blog/             Blog/Payload API functions and optional hooks
public/
  images/           Portraits and case study mockups
```

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

For Docker:

```bash
docker compose up --build
```

The app is exposed on `http://localhost:3000` and keeps local auth data, Payload SQLite data, and uploaded media in Docker volumes.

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

## Blog And Payload

Blog content is loaded from Payload CMS through the Local API. If the local Payload database is empty, the site falls back to built-in Persian sample posts so local builds and previews still work.

Required environment variables:

```bash
AUTH_SECRET=replace-with-a-long-random-secret
BLOG_ADMIN_EMAILS=ali@example.com
PAYLOAD_SECRET=replace-with-a-long-random-secret
PAYLOAD_DATABASE_URI=file:./.data/payload.db
```

`/studio` renders the Payload CMS admin panel. On a fresh local database, open `/studio` and create the first Payload admin user.

The Payload collections live in `collections/` and include:

- `users`
- `media`
- `categories`
- `posts`
- `comments`

Post cover images are required in the Payload `posts` collection.

Post pinning fields:

- `isPinnedInBlog`
- `isPinnedInLanding`

The landing page shows `isPinnedInLanding` posts above Contact and falls back to the latest four posts.

### Backup Payload data

The local Payload SQLite database file is stored at `.data/payload.db` by default. If you are running with Docker Compose, this file is persisted in the `blog_data` volume and uploaded media are in the `blog_media` volume.

For full backup instructions, see `docs/payload-backup.md` and use `scripts/backup-payload.sh` to create a timestamped backup.

## Authentication

The app includes dependency-light email/password auth:

- Register collects `name`, `email`, `password`, and `mobile`.
- Login uses `email` and `password`.
- Passwords are hashed with Node `scrypt`.
- Sessions use signed httpOnly cookies.
- Email and mobile are never returned by public auth responses.
- Emails listed in `BLOG_ADMIN_EMAILS` receive the `admin` role on register/login.
- Admin users can approve pending comments at `/admin/comments`.

## Comments

Blog comments are stored in the Payload `comments` collection. New comments are saved as `pending`, users see the message "دیدگاه شما ثبت شد و پس از تایید ادمین نمایش داده می‌شود.", and only `approved` comments render under posts.

For production with multiple server instances, replace the local `.data/users.json` auth store and SQLite Payload database with durable services. The current local data is intentionally ignored by git.

## Services Pattern

API access is centralized under `services/`:

- `services/service.ts` owns the shared request client and supports `get`, `post`, `put`, `patch`, and `delete`.
- Each API area gets a directory, for example `services/auth` and `services/blog`.
- `index.ts` exports fetch functions.
- `index.req.tsx` exports React Query hooks for client components when needed.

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
