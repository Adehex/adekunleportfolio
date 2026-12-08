# ADEKUNLE.

The personal portfolio of Adekunle Akinyosoye, covering mechanical engineering, software engineering and graphic design. The site uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, Next Themes, React Hook Form and Zod. Resend delivers contact messages when configured.

## Run locally

Install Node.js 22 or newer, then run the following from the project folder.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The contact page works without setup by opening a prefilled draft in the visitor’s email app.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to a repository and import it as a new Vercel project with the Next.js preset. Select Node.js 22 or a supported newer release.
2. Set `SITE_URL` in the Production environment to the public HTTPS URL. With Vercel system variables exposed, the production project domain also works as a fallback. Canonical URLs, social previews and the sitemap use that origin. Preview deployments opt out of indexing.
3. For email delivery, verify a sending domain in Resend. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in Vercel. Messages go to the portfolio email in `src/data/profile.ts`.
4. For shared rate limits across Vercel instances, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The app allows five valid submissions per 15 minutes per client address. With no shared store, the limit uses server memory and applies per instance. Local or self-hosted instances use a shared local bucket unless a trusted client-address integration is added.
5. Deploy, then open the production contact page and send a test message from an address you control. Confirm that the message reaches the inbox and that Reply targets the sender.

For local configuration, copy `.env.example` to `.env.local`. Provider credentials are server-only. The form uses a honeypot, capped request bodies, server-side validation, rate limiting and a Resend idempotency key. The email fallback remains available during service errors.

## Content and assets

- Edit the profile, career history, education and competencies in `src/data/profile.ts`. The experience and January 2024 graduation date were checked against the supplied engineering CV; a downloadable copy is bundled.
- The profile portrait is a WebP derived from the full-size DSC_0725.NEF in the Induction picture folder, using the camera white balance. The original remains in place. The published WebP excludes camera metadata.
- Project metadata lives in `src/data/projects.ts`, `src/data/software-projects.ts`, `src/data/design-projects.ts` and `src/data/mechanical-concepts.ts`. Images live under `public/images`. Use unique slugs, include alt text and give each cover or gallery image its actual dimensions. Add a live URL only after verifying it.
- Both legacy Vercel portfolio URLs returned deployment-not-found responses. The graphic design site’s [public source repository](https://github.com/Adehex/adekunle-g) matched its published URL. This site imports 12 entries from its structured project catalog and the TOIS case-study images. The copy describes the work and deliverables. The original aspect ratios are preserved.
- The old software portfolio source and screenshots were unavailable. The software page uses curated [public GitHub repositories](https://github.com/Adehex) for FollowWatch, The Light Music Institute and Demic Structures. Repository details are stored locally so pages stay available if GitHub is rate-limited. Live demos are omitted where unavailable for verification.
- The original shaft, bracket and spacer drawings were unavailable. The site includes new scalable reference drawings, each labeled **Illustrative CAD Concept**. The hospital case study documents the supplied scope. The hospital name, methods, measurements and final recommendations are unavailable.

## Routes

`/`, `/about`, `/mechanical-engineering`, `/software-engineering`, `/graphic-design`, `/projects`, `/projects/[slug]`, `/experience`, `/contact` and `/privacy`. Unknown URLs use a custom 404 page.

## Verification

- The production build, linting and TypeScript checks passed.
- Chromium checked all 28 content pages at 320, 390, 768, 1280 and 1920 pixels. The checks covered internal links, images, route metadata, mobile and desktop navigation, theme persistence, CV download, project filters and search, gallery zoom and keyboard controls, contact validation and the custom 404.
- Automated accessibility checks found zero WCAG A/AA violations on ten representative pages. The local Lighthouse mobile homepage run scored 77 for performance and 100 each for accessibility, best practices and SEO.
- A local Resend simulation verified sending, reply addressing, error feedback and rate limiting. Live email delivery and production hosting require the settings above.
