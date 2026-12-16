# Dev.Musteey Portfolio

A light, minimal, responsive personal portfolio for Mustapha Ismail (Dev.Musteey), built with Next.js App Router, TypeScript and custom CSS.

## Features

- Responsive single-page portfolio
- About, skills, projects, experience, services and contact sections
- Individual project case-study pages
- Public GitHub source links on project cards and case-study pages
- Project status labels: Built, In development, Concept and Status to confirm
- GitHub, LinkedIn and email links
- SEO metadata and Open Graph basics
- Contact form that prepares an email using the visitor's email application
- Accessible mobile navigation and reduced-motion support

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Personalize before publishing

1. Add your professional photo to `public/images/profile.jpg`.
2. Replace `public/profile.jpg` if you use a different professional photo.
3. Replace `public/Mustapha-Ismail-Resume.pdf` with the latest verified CV when needed.
4. Update the curated project list and confirm project statuses in `src/data/projects.ts`.
5. Add verified live demo and repository URLs there; repository links appear on cards and case-study pages.
6. Update `src/components/Experience.tsx` with confirmed experience and education.
7. Update `NEXT_PUBLIC_SITE_URL` to the actual Vercel URL in Vercel project settings.
8. Review all wording and links before publishing.

## Contact form note

The contact form uses a `mailto:` link. It does not send messages to a server or save visitor data. For reliable server-side delivery, connect a provider such as Resend and implement a protected Next.js Route Handler with server-side validation and rate limiting.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Sign in to Vercel with GitHub.
3. Import the repository.
4. Keep the detected Next.js build settings.
5. Deploy.

The default Vercel URL is assigned during deployment.

## Project status accuracy

The initial project labels are editorial placeholders based on the information provided for this portfolio. Confirm them against each project's actual implementation before publishing. Do not add invented metrics, testimonials, clients or credentials.
