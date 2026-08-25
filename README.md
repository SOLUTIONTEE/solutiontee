# SolutionTee

Public landing page for **SolutionTee Edutech** — a hybrid education and
technology company in Ipaja, Alimosho, Lagos State, Nigeria, offering
JAMB/WAEC/NECO/Post-UTME exam preparation alongside web development, data
analytics, UI/UX and digital marketing training.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 (theme tokens defined in `src/app/globals.css`)
- Poppins (headings) and Inter (body) via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Structure

```
src/
  app/                  # App Router entry (layout, page, metadata)
  components/
    layout/              # Header, MegaMenu, MobileNav, Footer
    sections/             # Page sections (Hero, PathwaySection, ExamPreparation, ...)
    cards/                # PathwayCard, CourseCard, TestimonialCard, ...
    ui/                   # Logo, Button, Container, SectionHeading
  data/                  # Content data (nav, courses, cohorts, blog posts, testimonials)
  lib/                   # Site-wide config (site-config.ts)
```

`legacy-tappy-template/` holds an unrelated static template that predates
this project; it is kept for reference only and is not part of the build.

## Content that needs real data before launch

Search the codebase for `TODO` — every placeholder is marked at its source:

- Contact phone/WhatsApp/email (`src/lib/site-config.ts`)
- Student success profiles and testimonials (`src/data/testimonials.ts`)
- Blog posts (`src/data/blog-posts.ts`) — sample shape only, wire up to a real CMS/data source
- Featured resource links (`src/data/resources.ts`)
- Cohort start dates (`src/data/cohorts.ts`) — illustrative only
- Course pricing (`src/data/courses.ts`) — omitted where not confirmed
- The `<Logo />` component (`src/components/ui/Logo.tsx`) uses a placeholder
  mark; swap in the real ST monogram SVG when available
