# Dumaguete Heritage Guide

A responsive, multi-page cultural tourism guide for Dumaguete City, Negros Oriental. The project presents heritage landmarks, annual festivals, visitor etiquette, practical travel information, and an accessible tourism inquiry form.

## Pages

- `/` — destination hero, overview, featured landmarks, festival previews, and navigation prompts
- `/landmarks` — catalog of six heritage and natural attractions
- `/festivals` — four annual celebrations and visitor etiquette guidance
- `/visit` — travel information and an accessible visitor inquiry form

## Technology

- Astro 7 with static file-based routing
- Tailwind CSS 4 with custom `@theme` and dark-mode tokens
- Paper cream, ink black, and academic maroon/gold 60–30–10 palette
- GSAP + ScrollTrigger with reduced-motion safeguards
- Persistent light/dark theme using `localStorage`
- Structured TypeScript data arrays for landmarks and festivals

## Project structure

```text
src/
├── components/     Reusable page and section components
├── data/           Typed landmark and festival catalogs
├── layouts/        Shared page layout, header, and footer
├── pages/          Four required routes
├── scripts/        Multi-page-safe GSAP animations
└── styles/         Tailwind entry point and design tokens
```

## Development

Requirements: Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

The development server uses Astro's background process workflow:

```sh
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
```

## Deployment

The project builds as a static Astro site and can be deployed directly to Vercel:

```sh
npx vercel
```

For a production deployment:

```sh
npx vercel --prod
```

The visitor inquiry form requires:

```text
RESEND_API_KEY=re_your_api_key_here
CONTACT_TO_EMAIL=tourism@example.com
```

Copy `.env.example` to `.env` for local development and configure the same variables in the Vercel project settings for production. Never commit real credentials.
