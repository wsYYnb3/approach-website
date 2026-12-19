# Approach Website

Marketing website for **Approach**, a consent-first dating app ("Meet Someone Real"). This repo is the website at [approach.live](https://approach.live), not the Approach Mode app itself (which lives at https://myapproach.lovable.app).

- **Live site**: https://approach.live (also https://www.approach.live, https://youapproachme.lovable.app)
- **Lovable project**: https://lovable.dev/projects/79c66402-7dc1-41a2-acb6-73941421bf44

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Main single-page scroll site: Hero, Problem, How It Works (Signal, Allow, Approach), AI Matchmaker, Safety, Real Places gallery, testimonials, Pricing (free with paid Boosts), final CTA with Add to Home Screen steps, footer |
| `/investors` | Investor landing page: demo video (Vimeo), founder video, inline investor form, vision and exit strategy, founder bio carousel, Calendly booking popup, pitch deck download |
| `/admin` | Private investor lead dashboard with month filter and Excel export (admin role only) |
| `/showcase` | Case study page for the Approach project |
| `/unsubscribe` | Email unsubscribe page |
| `/legal/terms`, `/legal/privacy`, `/support`, `/child-safety`, `/delete-account` | The pages the app stores ask for (`src/pages/InfoPages.tsx`), the same text as the Approach server's pages, with company and contact filled in. Parts marked PLACEHOLDER are not final |

All "Get Approach" buttons link to https://myapproach.lovable.app.

## Footer

- **Privacy**, **Terms**, **Child safety**, **Delete account**: links to the pages above.
- **Support**: pop-up form (Name, Email, Reason) emailed to info@approach.live with the visitor's email as reply-to. Spam protected (hidden honeypot field, 3 requests per 15 minutes per email or network).
- **Contact**: `mailto:info@approach.live`.

## Backend (Lovable Cloud)

- **Tables**: `investor_leads` (investor form), `support_submissions` (support form), `user_roles` (admin access). Row level security restricts reads to admins.
- **Edge functions**: `support-request`, `send-transactional-email`, `process-email-queue`, `preview-transactional-email`, `handle-email-unsubscribe`, `handle-email-suppression`.
- **Email**: sent from `notify.approach.live`. Templates in `supabase/functions/_shared/transactional-email-templates/` (`new-investor-lead`, `website-support-request`), both with fixed recipient info@approach.live.
- **Sign-in**: admin only; public sign-up is disabled.

## Tech stack

React, Vite, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Zod, xlsx, Vitest.

## Development

```sh
npm i
npm run dev      # dev server
npm run build    # production build
npm test         # unit tests (Vitest)
npm run lint
```

## Design rules

Dark mode, Apple-meets-Aesop look with glassmorphism. Inter for text, Playfair Display for editorial accents only. Imagery shows mature adults in their mid-30s. Copy uses commas instead of em-dashes.

## Workflow

Built with [Lovable](https://lovable.dev); changes made in Lovable are committed to this repo, and pushes to `main` sync back. See `AGENTS.md` for project rules.
