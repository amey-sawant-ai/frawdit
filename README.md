# Frawdit

A social platform for reporting and tracking scams — built to help people recognize patterns before they become victims.

## Overview

Frawdit is a mobile-first social platform where users post scam reports with text, photos, and videos, tag them by scam type, and optionally attach scammer information such as phone numbers, UPI IDs, or websites. Users organize around Communities — either scam-type focused (e.g. "Job Scams", "UPI Fraud") or company/entity-specific (e.g. "XYZ Company Scam Victims") — to share experiences, warn others, and surface patterns. The platform is designed for everyday people who want a structured, trustworthy place to report scams and look up potential bad actors before engaging with them.

## Key Features

- **Scam report posts** — create posts with text, photos, or videos describing a scam experience
- **Tagging system** — tag reports by scam type (phishing, job scam, UPI fraud, etc.)
- **Scammer info attachments** — optionally attach phone numbers, UPI IDs, or websites linked to a scam
- **Follow / Like / Comment / Share** — standard social interactions for engaging with reports
- **Communities** — join or create communities organized by scam type or by a specific company/entity
- **Search** — look up scam reports by phone number, UPI ID, keyword, or scam type using Atlas Search
- **Moderation queue** — all posts and communities naming specific people or companies go through review before publishing

## Tech Stack

| Layer           | Technology                          |
| --------------- | ----------------------------------- |
| Framework       | Next.js 16 (App Router)             |
| Language        | TypeScript                          |
| Styling         | Tailwind CSS                        |
| Database        | MongoDB Atlas + Atlas Search        |
| Image storage   | Cloudinary                          |
| Video (planned) | Mux or Cloudinary Video (v1.1)      |
| Authentication  | NextAuth                            |
| Caching         | Redis (introduced when read-load requires it) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- A MongoDB Atlas cluster
- A Cloudinary account

### Installation

```bash
git clone https://github.com/your-username/frawdit.git
cd frawdit
npm install
```

### Environment Variables

Create a `.env.local` file in the project root with the following:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/frawdit
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Other Commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
app/
├── layout.tsx                    # Global layout
├── page.tsx                      # Main feed (/)
├── post/
│   ├── new/page.tsx              # Create new scam report (/post/new)
│   └── [id]/page.tsx             # Post detail (/post/:id)
├── profile/
│   └── [username]/page.tsx       # User profile (/profile/:username)
├── communities/page.tsx          # Community discovery (/communities)
├── community/
│   ├── [slug]/page.tsx           # Community detail (/community/:slug)
│   └── [slug]/create/page.tsx    # Create community (/community/:slug/create)
├── explore/page.tsx              # Discovery and search (/explore)
├── notifications/page.tsx        # Alerts and interactions (/notifications)
└── admin/page.tsx                # Moderation queue (/admin)

components/                       # Reusable UI components
lib/                              # Shared server utilities, DB access, search helpers
```

> **Note:** This structure reflects the planned route conventions. Routes are added incrementally as features are built.

## Moderation & Legal Note

Frawdit allows users to submit scam reports that may name specific people, companies, or entities. All such content represents unverified user-submitted claims and does not constitute established fact. The platform enforces a moderation gate: any post or community that names a specific person or company defaults to a `pending` status and is not published until reviewed by a moderator. This is a core architectural constraint, not an optional feature. Company-named and entity-specific communities carry real defamation and legal risk, and the platform is designed to handle that responsibly.

## Roadmap

### v1.0

- Text and photo scam report posts
- Communities (scam-type and company-specific)
- Follow, like, comment, and share
- Search by phone number, UPI ID, keyword
- Moderation queue for flagged content

### v1.1

- Video post support (Mux or Cloudinary Video)
- Enhanced search with Atlas Search ranking

### Future

- Mobile app (React Native or Flutter)
- Scam pattern analytics and trend dashboards
- Verified reporter badges

## Contributing

Contributions are welcome. To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

Please ensure your code follows the project's TypeScript and linting conventions. If your changes touch data models, moderation workflows, or community publishing logic, review the constraints in `AGENTS.md` before submitting.

## License

This project is not yet licensed. A license will be added before any public release.
