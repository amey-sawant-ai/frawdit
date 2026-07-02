# Frawdit — Project Goal

This file defines what Frawdit is building toward, what's in scope for v1, and what's explicitly out. Read this at the start of every session before writing code.

---

## North Star

Someone gets a suspicious call, message, or "job offer" and their first instinct is to search Frawdit before responding — and if they've been scammed, their first instinct is to report it here so the next person doesn't fall for it.

---

## v1 Goal (MVP)

The minimum version that proves the concept works: a functional social platform where users can post scam reports, organize around communities, and search for known scam patterns — with a moderation layer that prevents unverified accusations from going live.

### What's IN for v1

- **User accounts** — sign up, log in, profile page (NextAuth)
- **Create and view posts** — text and photo posts describing a scam experience (video is deferred to v1.1)
- **Tag system** — tag posts by scam type (phishing, job scam, UPI fraud, loan scam, etc.)
- **Scammer info fields** — optionally attach a phone number, UPI ID, or website to a post
- **Follow users** — follow other users to see their posts
- **Like / Comment / Share** — standard social engagement on posts
- **Communities** — create and join communities, either scam-type focused (e.g. "Job Scams") or company/entity-specific (e.g. "XYZ Company Scam Victims")
- **Post to a community** — posts can optionally belong to a community
- **Search** — search scam reports by keyword, phone number, UPI ID, or scam type (MongoDB Atlas Search)
- **Basic moderation queue** — posts and communities default to `pending` status before going public, especially anything that names a specific person or company. An admin panel lets moderators approve, reject, or flag content.

### What's explicitly OUT of v1

Do not build, plan for, or scope-creep into any of the following in v1:

- ❌ Video posts (deferred to v1.1)
- ❌ Direct messages / DMs
- ❌ Notifications beyond the most basic (deferred to v1.1+)
- ❌ Algorithmic feed ranking (chronological feed only)
- ❌ Native mobile app (web-only, but must be mobile-responsive)
- ❌ Monetization features of any kind
- ❌ Real-time chat or WebSockets
- ❌ Email digests or newsletters
- ❌ Analytics dashboards for users
- ❌ Third-party API integrations

---

## Success Criteria for v1

v1 is done and working when the following end-to-end flow works:

1. A user signs up and creates an account.
2. They create a scam report post with a photo, text description, scam type tag, and an optional phone number.
3. The post enters the moderation queue with `pending` status.
4. An admin reviews and approves the post from the admin panel.
5. The approved post appears in the main feed and in its tagged community feed.
6. Another user can search by the phone number or keyword and find the post.
7. That second user can follow the first user, like the post, and leave a comment.
8. Both users can create or join a community, and posts within that community are visible on the community page.

If all of the above works on a mobile screen with a clean, trustworthy UI — v1 is shippable.

---

## Milestones (in order)

Build v1 in these phases. Each milestone should be functional and testable before moving to the next.

### M1: Auth + Basic Post Creation + Feed

- NextAuth setup (credentials or OAuth provider)
- User model in MongoDB
- Create post form (text + photo upload via Cloudinary)
- Post model in MongoDB (with `status: pending | approved | rejected`)
- Main feed page showing approved posts (chronological)
- Basic post detail page

### M2: Tags + Search

- Scam type tag system (predefined tag list + ability to add tags to posts)
- Scammer info fields on posts (phone, UPI ID, website)
- MongoDB Atlas Search index on posts
- Search page with keyword, phone number, and UPI ID search
- Filter/browse by scam type tag

### M3: Communities

- Community model (category: `scam-type` | `company` | `general`)
- Create community form
- Community detail page showing community posts
- Join/leave community
- Post-to-community flow (posts can optionally belong to a community)
- Community discovery page (browse/search communities)

### M4: Social Layer

- Follow/unfollow users
- Like posts
- Comment on posts (with reply support via `parentCommentId`)
- Share posts (copy link or in-app share)
- User profile page showing their posts, followers, following

### M5: Moderation Queue + Admin Panel

- Admin route (`/admin`) with moderation queue
- List of pending posts and pending communities
- Approve / reject actions with optional reason
- Auto-pending rule: any post or community naming a specific person or company defaults to `pending`
- Basic role system (regular user vs moderator/admin)

### M6: Polish + Mobile Responsiveness

- Full mobile-first responsive pass on all pages
- Loading states, error states, empty states
- Consistent design system and component library cleanup
- Performance review (image optimization, lazy loading)
- Accessibility basics (semantic HTML, keyboard navigation, contrast)
- Final QA walkthrough of the end-to-end success criteria flow

---

## Non-Negotiable Constraints

These rules apply to every milestone and every piece of code written for this project. They are not optional and cannot be deferred.

1. **Moderation gate is mandatory.** Every post and every community that names a specific person, company, or entity must default to `pending` status. Nothing naming a real-world entity is auto-published. This is a legal safety requirement, not a feature request.

2. **Mobile-first design.** Every page must be designed for mobile screens first, then scaled up. The primary use case is someone on their phone checking or reporting a scam. Poor connectivity should be expected.

3. **No binary media in MongoDB.** Images and videos are stored via Cloudinary (or Mux for video in v1.1). Only URLs are stored in the database. Never store raw file uploads in MongoDB.

4. **Calm, trustworthy design tone.** This is a safety-focused product. No clickbait aesthetics, no sensationalism, no aggressive colors. The UI should feel like a place where someone can report a bad experience without being re-traumatized.

5. **Typed data models.** All data models (`User`, `Post`, `Community`, `Comment`, `Follow`, `CommunityMembership`) must have explicit TypeScript interfaces. Schema changes must be intentional and documented.

---

## Explicitly Deferred Decisions

The following decisions have **not been made yet**. Do not assume an answer — if your work depends on one of these, flag it and ask.

- **Video storage provider** — Mux vs Cloudinary Video. Not decided. Video is deferred to v1.1 regardless.
- **Company-named community review timing** — should company-specific communities require moderator approval before creation, or can they be created freely and reviewed after? Not decided.
- **Monetization model** — no monetization is planned for v1 or v1.1. No decisions have been made about future monetization.
- **Notification system architecture** — basic notifications are out of v1. When added, the delivery mechanism (in-app only, push, email) is undecided.
- **OAuth providers** — which OAuth providers to support (Google, GitHub, email/password, phone OTP) is not finalized. NextAuth is the framework, but provider selection is open.
- **Scam type taxonomy** — the predefined list of scam type tags has not been finalized. Use a reasonable starter set but design for easy additions.
- **Content reporting** — user-to-user content reporting (flagging a post as inappropriate) is not scoped for v1 but may be added. Do not build it unless asked.
