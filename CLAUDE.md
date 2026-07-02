# Frawdit AI Assistant Guide for Claude

## Purpose

This file is for Claude-style agents working on Frawdit. It summarizes the repo context, how to approach tasks safely, and the high-priority moderation constraints that must be enforced.

## Project summary

Frawdit is a scam-reporting social platform built on Next.js 16 App Router, TypeScript, and Tailwind CSS. Users post scam reports with text, images, and video, tag reports by scam type, provide optional scammer details, follow users, like/comment/share, and join Communities focused on scam categories or specific companies/entities.

## What Claude should prioritize

1. Review `app/` route files first. Most user-facing behavior is implemented in the App Router.
2. Check shared utilities under `lib/`, `server/`, or equivalent for database/query logic.
3. Inspect schema and model definitions when data structure changes are involved.
4. Always validate that UI behavior matches the data model and moderation requirements.

## Core assumptions for Claude

- Data models include `User`, `Post`, `Community`, `Comment`, `Follow`, and `CommunityMembership`.
- `Post` must support `type` (text/photo/video), `scamType` tags, `media` URLs, `scammerInfo`, and optional `communityId`.
- `Community` categories include `scam-type`, `company`, and `general`.
- `Comment` replies use `parentCommentId`.
- Do not store media files in MongoDB as binary data.
- Use Cloudinary/Mux URLs for images/videos.
- Search should eventually use MongoDB Atlas Search, not client-side dataset filtering.

## Task-specific guidance

### When editing routes/UI

- Prioritize mobile-first responsive design.
- Keep tone calm and trustworthy.
- Ensure new UI does not sensationalize scam content.
- For post creation and community creation flows, default to pending/unverified state whenever the content names a company, entity, or person.

### When editing data models

- Keep all schema changes consistent across affected models.
- If you change `Post`, verify the same change does not break `Community`, `User`, or `Comment` expectations.
- Search-related fields like tags, phone, UPI, and keywords should be wired through MongoDB Atlas Search helpers.

### High-risk areas

- `app/community/[slug]/create` and community creation logic
- `app/post/new` and post publishing logic
- Moderation queue in `app/admin`
- Any route or service that touches company-specific communities or defamatory content
- Anything that mentions real world companies, scammer info, or community names with people/entities

Always treat these areas as requiring a moderation gate by default.

## Moderation/legal guardrails

These are non-negotiable constraints for all Claude task work:

- Company/entity-specific communities and posts must default to `pending` / `unverified` until reviewed.
- Never auto-publish accusatory content about people or companies without an explicit moderation step.
- Use `pending`, `unverified`, `review`, or similar review-state metadata on posts and communities.
- Never store binary images/videos in MongoDB.
- Use Cloudinary/Mux asset URLs instead.
- Search must be implemented using MongoDB Atlas Search at scale.
- Build for poor mobile connectivity and avoid heavy desktop-first assumptions.

## Recommended file check order

1. `app/post/new` and `app/post/[id]`
2. `app/community/[slug]/create` and `app/community/[slug]`
3. `app/admin`
4. `app/profile/[username]`
5. `app/explore`
6. Shared data utilities in `lib/`, `server/`, or database helper files

## Developer behavior expectations

- Prefer safe, incremental changes over large refactors, especially in moderation and publishing code.
- Document any new status fields or moderation flags clearly.
- Use TypeScript interfaces and explicit return types for new APIs and database calls.
- Treat `NextAuth`, Cloudinary, and MongoDB Atlas Search as core platform dependencies.

> If a task touches community creation or post publishing, assume the moderation-gate constraint applies unless the user explicitly says otherwise.
