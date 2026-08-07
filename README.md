# Misho Todorov — Portfolio Website

Single-page portfolio for [Misho Todorov](https://misho-s-portfolio-website.vercel.app), a full-stack web developer specializing in web applications and AI-powered automation.

**Live site:** [https://misho-s-portfolio-website.vercel.app](https://misho-s-portfolio-website.vercel.app)

Built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**. The contact form sends email through **Resend**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in your values:

| Variable        | Required | Description                                                        |
| --------------- | -------- | ------------------------------------------------------------------ |
| `RESEND_API_KEY` | Yes      | Resend API key, used by the contact form. Create one at [resend.com/api-keys](https://resend.com/api-keys). |
| `CONTACT_EMAIL`  | No       | Override recipient. Leave empty — with the free/test sender, Resend only delivers to the account owner's verified email. |

> The contact form uses Resend's test sender (`onboarding@resend.dev`) by default. For production delivery to your inbox, verify a custom domain in Resend and update the sender in `src/app/api/contact/route.ts`.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript check

## Project structure

- `src/app/` — App Router pages, layout, metadata, and the `/api/contact` route
- `src/components/` — section components (`Hero`, `About`, `Projects`, `Services`, `Testimonials`, `Contact`, `Footer`) and shared UI
- `src/data/content.ts` — single source of truth for projects, testimonials, and contact links
- `public/` — static images (optimized WebP)

## Deployment

**Live:** https://misho-s-portfolio-website.vercel.app

Deploy to [Vercel](https://vercel.com/new) — import the repo, add your env vars, done. The site URL is used for SEO metadata in `src/app/layout.tsx` and `src/app/sitemap.ts`.
