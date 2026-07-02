# Frawdit Project Overview

<!-- BEGIN:nextjs-agent-rules -->
This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

Frawdit is a mobile-first social platform for scam reporting and survivor communities. Users can post scam reports with text, photos, and videos, tag them by scam type, optionally attach scammer information (phone number, UPI ID, website), and organize around Communities. Communities may be scam-type focused (for example, "Job Scams" or "UPI Fraud") or company/entity-specific (for example, "XYZ Company Scam Victims").

## Product goals

- Scam reporting as structured social content, not clickbait.
- Calm, trustworthy, safety-first design and tone.
- Support user follow, likes, comments, shares, communities, and notifications.
- Strong moderation and legal safety around company/entity accusations.

## Tech stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- MongoDB Atlas with Atlas Search
- Cloudinary for image storage
- Video handling is TBD: Mux or Cloudinary video flagged for v1.1
- NextAuth for authentication
- Redis only when read-load requires caching, not upfront

## Core data models

- `User`
- `Post` (type: text/photo/video, scamType tags, media URLs, scammerInfo, optional `communityId`)
- `Community` (category: `scam-type` / `company` / `general`)
- `Comment` (with replies via `parentCommentId`)
- `Follow`
- `CommunityMembership`

## Key routes

- `/` — feed
- `/post/new` — create new scam report
- `/post/[id]` — post detail
- `/profile/[username]` — user profile
- `/communities` — community discovery
- `/community/[slug]` — community detail
- `/community/[slug]/create` — create community
- `/explore` — discovery/search
- `/notifications` — alerts and interactions
- `/admin` — moderation queue

## Folder structure conventions

- `app/` contains page routes and layout hierarchy.
- `app/layout.tsx` is the global layout.
- `app/page.tsx` is the main feed.
- Route folders should match pages: `app/post`, `app/profile`, `app/community`, `app/communities`, `app/explore`, `app/notifications`, `app/admin`.
- Use `app/post/[id]/page.tsx`, `app/profile/[username]/page.tsx`, `app/community/[slug]/page.tsx`, etc.
- Keep UI in reusable components, ideally under `components/` or `ui/` if added.
- Use `lib/` or `server/` for shared server utilities, database access, and search helpers.

## Coding standards

- Prefer TypeScript types and interfaces for data model contracts.
- Use Tailwind CSS utilities for responsive, mobile-first layouts.
- Favor server-side data fetching with Next.js App Router and `fetch` or server components where appropriate.
- Keep business logic and database access out of client-only UI components.
- Avoid storing binary media in MongoDB; always use Cloudinary/Mux URLs.
- Use MongoDB Atlas Search for keyword/tag/phone/UPI searches once the dataset grows; do not rely on client-side filtering for real search functionality.

## How to run / build / test

- Install dependencies: `npm install`
- Run development server: `npm run dev`
- Build production app: `npm run build`
- Start production server: `npm run start`
- Run lint: `npm run lint`

> If tests are added later, align them with existing script conventions and keep test coverage around routes, data models, and moderation flows.

## Hard moderation/legal constraints

These are mandatory rules for any code or feature work:

- Company-named and entity-specific communities carry real defamation/legal risk.
- Every post and every community that names a person/company/entity must default to `pending` or `unverified` status until reviewed.
- Never auto-publish accusations naming specific people or companies without a moderation gate.
- Never store images or videos as binary data in MongoDB.
- Use Cloudinary or Mux URLs for media storage, not raw uploads in the database.
- Search must use MongoDB Atlas Search for scalable results once data volume requires it.
- Design tone should remain calm, trustworthy, and non-sensational.
- Build mobile-first and optimize for poor connectivity.

## Important notes for contributors

- Any changes to data models must respect cross-model consistency: `Post`, `Community`, `User`, `Comment`, and membership schemas should remain aligned.
- Community and publish workflows are high-risk areas: apply moderation defaults and review gating by design.
- Let data model changes be explicit, typed, and documented.
