# RateIt

### Discover. Review. Rate. Grow.

RateIt is a community-driven platform where people can discover projects, publish project listings, share experiences, write reviews, and rate projects.

Whether it's an AI model, software application, website, developer tool, research paper, dataset, or game, RateIt provides a central place to explore and evaluate projects.

---

## Table of Contents

- [About](#about)
- [Vision](#vision)
- [Core Features](#core-features)
- [Project Categories](#project-categories)
- [Featured Project](#featured-project)
- [Reviews and Ratings](#reviews-and-ratings)
- [Reviewer Identity](#reviewer-identity)
- [Project Management](#project-management)
- [RateIt Domain Connect](#rateit-domain-connect)
- [Project Verification](#project-verification)
- [Technology Stack](#technology-stack)
- [Database Architecture](#database-architecture)
- [Security](#security)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Development](#development)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## About

RateIt aims to make project discovery and evaluation easier.

Developers can publish information about their projects, while visitors can explore projects, read reviews, and share feedback.

RateIt is a discovery and review platform. It does not execute uploaded source code or automatically deploy user applications.

### Main Objectives

- Make projects easier to discover.
- Provide transparent community reviews.
- Help developers showcase their work.
- Support multiple project categories.
- Provide permanent project identities.
- Support custom domains for project pages.
- Encourage trustworthy and useful feedback.

---

## Vision

Build a universal project discovery and review ecosystem.

RateIt should support everything from independent developer projects to research publications and AI models.

---

## Core Features

### 1. Project Discovery

- Explore projects.
- Search by name and description.
- Browse categories.
- Filter by ratings.
- Discover trending projects.
- View recently added projects.
- View recently reviewed projects.
- Explore top-rated projects.

### 2. Project Listings

Developers can publish project information containing:

- Project name.
- Description.
- Logo.
- Banner.
- Screenshots.
- Category.
- Tags.
- Official website.
- Demo URL.
- GitHub repository.
- Documentation.
- Version.
- License.
- Contributors.
- External identifiers.
- Downloadable resources.

### 3. Reviews and Ratings

Each project receives its own review page.

Features:

- 1–5 star ratings.
- Written reviews.
- Review titles.
- Pros and cons.
- Helpful votes.
- Comments.
- Review reporting.
- Review editing and deletion.
- Project owner replies.
- Average rating.
- Total review count.

Legitimate negative reviews must not be removable simply because a project owner disagrees with them.

### 4. RateIt Platform Reviews

RateIt itself will have a separate review page:

`/reviews`

Users can review the RateIt platform independently of individual projects.

### 5. User Profiles

- Public profiles.
- Usernames.
- Profile pictures.
- Published projects.
- Review history.
- Helpful contributions.
- Account settings.

### 6. Project Owner Dashboard

Project owners can:

- Manage project listings.
- Update descriptions.
- Upload screenshots.
- Manage project resources.
- View ratings and reviews.
- Respond to reviews.
- Manage project team members.
- Configure custom domains.

---

## Project Categories

RateIt will support:

| Category | Description |
|---|---|
| AI Models | Machine learning and AI models |
| AI Applications | AI-powered applications |
| Software | Desktop and mobile software |
| Websites | Websites and online services |
| Developer Tools | Tools for developers |
| Libraries | Packages, frameworks and libraries |
| Databases | Database systems |
| Datasets | Public and research datasets |
| Games | Video games and game projects |
| Research | Research papers and publications |
| Books and Media | Digital publications and media |
| Other | Projects that don't fit existing categories |

---

## Featured Project

### Vex-Coder-7B

Vex-Coder-7B is the permanent flagship featured project of RateIt.

It will receive a prominent homepage hero/banner.

The featured project will also remain a normal project record with its own:

- Permanent project identity.
- Reviews.
- Ratings.
- Comments.
- Project information.
- Version history.

Its featured status will be managed independently of ordinary project listings.

---

## Reviews and Ratings

Every project has an independent review system.

### Rating System

Users can rate projects from 1 to 5 stars.

The platform will calculate:

- Average rating.
- Total review count.
- Rating distribution.
- Recent review activity.

### Reviewer Identity Modes

RateIt supports four reviewer display modes:

| Type | Public Identity |
|---|---|
| Registered public | @username |
| Registered anonymous | Anonymous |
| Guest nickname | Selected nickname |
| Guest anonymous | Anonymous |

Guest nicknames are unique within an individual project, not globally.

Guest reviewers may receive a private management token to edit or delete their reviews.

Anonymous reviews hide the reviewer's identity publicly. Authorized moderation and security systems may still retain limited information needed to prevent abuse.

### Review Moderation

- Spam detection.
- Rate limiting.
- User reports.
- Moderator review.
- Abuse prevention.
- Review history.

---

## Project Management

Every project receives a permanent internal UUID.

An optional public identifier may use this format:

`RIT-000001`

Project names, slugs, and domains may change without creating a new project.

Reviews, ratings, comments, and project history remain connected to the original project identity.

---

## RateIt Domain Connect

RateIt Domain Connect allows project owners to connect their own domains.

### Example

A project may have:

**RateIt-managed address:**

`vex-coder-7b.rateit.example`

**Custom domain:**

`vexcoder.ai`

Both addresses should remain functional simultaneously.

Connecting a custom domain must not automatically disable the RateIt-managed address.

### Features

- Add custom domains.
- Verify domain ownership.
- DNS verification.
- Domain connection status.
- SSL/TLS provisioning.
- Primary domain selection.
- Canonical URL configuration.
- Domain disconnection.
- Ownership re-verification.

### Domain Verification

Ownership will be verified using unique DNS TXT records.

Possible domain states:

- Pending verification.
- Verified.
- DNS configuration required.
- Connecting.
- SSL pending.
- Active.
- Connection error.
- Disconnected.
- Ownership lost.

### Primary Domain

Project owners can choose which address is the primary canonical URL.

The secondary address can remain accessible.

Optional redirects may be configured after the primary domain is working correctly.

---

## Project Verification

RateIt will support external project identifiers.

Examples:

| Identifier | Purpose |
|---|---|
| DOI | Research publications and datasets |
| ORCID | Researcher identity |
| ISBN | Books |
| ISSN | Publications |
| arXiv ID | Research papers |
| GitHub | Source repositories |
| Hugging Face | AI models and datasets |
| npm | JavaScript packages |
| PyPI | Python packages |
| Zenodo | Research resources |
| ROR | Research organizations |
| OpenAlex | Scholarly works |

Entering an identifier does not automatically make it verified.

Verification states:

- Unverified.
- Pending.
- Verified.
- Failed.
- Expired.

Where supported, official APIs will be used for validation.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack web application |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Clerk | Authentication |
| Neon PostgreSQL | Main relational database |
| Supabase Storage | File and image storage |
| MongoDB Atlas | Optional flexible metadata |
| Upstash Redis | Optional caching and rate limiting |
| Vercel | Application deployment |
| GitHub | Version control |

---

## Database Architecture

### Neon PostgreSQL

Neon will be the authoritative database.

It will store:

- Users.
- Projects.
- Reviews.
- Ratings.
- Comments.
- Votes.
- Categories.
- Project identifiers.
- Domains.
- Teams.
- Reports.
- Notifications.
- Platform reviews.

### Clerk

Clerk handles authentication.

Neon stores the corresponding Clerk user identifiers.

Passwords will not be stored in Neon.

### Supabase Storage

Used for:

- Project logos.
- Banners.
- Screenshots.
- User avatars.
- Downloadable project resources.

### MongoDB Atlas

Optional database for flexible supplementary metadata, such as detailed AI model cards and version-specific specifications.

Neon remains the authoritative source for project identity and ownership.

### Upstash Redis

Optional future service for:

- Caching.
- Rate limiting.
- Temporary state.
- Frequently accessed data.

---

## Security

Security is a core requirement.

Planned protections include:

- Secure authentication.
- Authorization checks.
- Server-side input validation.
- Rate limiting.
- File upload restrictions.
- Upload size limits.
- Malware scanning where appropriate.
- DNS verification.
- Domain ownership checks.
- Protection against domain takeover.
- Protection against open redirects.
- Secure environment variables.
- Audit logs.
- Abuse reporting.

Never expose private API keys or database credentials in client-side code.

---

## Project Structure

The planned structure:

```text
rateit/
├── public/
│   ├── images/
│   ├── icons/
│   └── logos/
│
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   ├── (auth)/
│   │   ├── dashboard/
│   │   ├── explore/
│   │   ├── projects/
│   │   ├── reviews/
│   │   └── api/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── projects/
│   │   └── reviews/
│   │
│   ├── lib/
│   ├── hooks/
│   ├── types/
│   └── config/
│
├── .env
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
├── package.json
└── tsconfig.json
```

The actual structure may evolve as development progresses.

---

## Environment Variables

RateIt uses environment variables for service configuration.

Sensitive credentials must remain in `.env` and must never be committed to GitHub.

The `.env.example` file will contain placeholder values for developers.

Services will be configured incrementally during development.

---

## Installation

### Requirements

- Node.js.
- npm.
- Git.
- A code editor such as Visual Studio Code.

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/RateIt.git
cd RateIt
```

### Install Dependencies

```bash
npm install
```

### Configure Environment

Create a local `.env` file using `.env.example` as a reference.

Configure the required services before enabling their respective features.

### Run Development Server

```bash
npm run dev
```

Open:

`http://localhost:3000`

---

## Development

RateIt is being developed incrementally.

Features will be implemented, tested, documented, and committed in stages.

### Development Principles

- TypeScript-first development.
- Reusable components.
- Server-side validation.
- Secure API design.
- Responsive interface.
- Accessible UI.
- Consistent architecture.
- Clear documentation.

---

## Roadmap

Development status is tracked below.

- [ ] Initial Next.js project setup.
- [ ] Project documentation.
- [ ] Environment configuration.
- [ ] AI agent instructions.
- [ ] Global UI foundation.
- [ ] Homepage.
- [ ] Navigation.
- [ ] Project discovery.
- [ ] Project listing pages.
- [ ] Review system.
- [ ] Clerk authentication.
- [ ] Neon database integration.
- [ ] Project submission.
- [ ] User profiles.
- [ ] Owner dashboard.
- [ ] Guest reviews.
- [ ] Anonymous reviews.
- [ ] Domain Connect.
- [ ] External identifier verification.
- [ ] Notifications.
- [ ] Moderation dashboard.
- [ ] Testing.
- [ ] Production deployment.

---

## Contributing

Contributions are welcome.

Before submitting changes:

1. Review the project documentation.
2. Follow existing coding conventions.
3. Test your changes.
4. Avoid committing environment secrets.
5. Document new functionality.

---

## License

License to be determined.

---

## Project Status

**Status:** Initial development

RateIt is under active development. Features described in this README represent the project plan unless explicitly marked as completed.

---

### RateIt

**Discover. Review. Rate. Grow.**
