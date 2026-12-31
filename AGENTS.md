# RateIt — AI Agent Development Instructions

## 1. Project Overview

RateIt is a community-driven project discovery, listing, reviewing, and rating platform.

Users can discover projects, publish listings, submit reviews, rate projects, and interact with developers.

RateIt supports projects such as:

- AI models.
- AI applications.
- Websites.
- Software.
- Developer tools.
- Libraries and frameworks.
- Games.
- Research papers.
- Datasets.
- Books and digital resources.

### Core Philosophy

Discover. Review. Rate. Grow.

RateIt is a project discovery and review platform, not an application hosting or code execution platform.

Never implement functionality that executes arbitrary uploaded project code.

---

## 2. Permanent Project Requirements

The following requirements must not be removed or changed without explicit approval.

### Featured Project

Vex-Coder-7B is the permanent flagship featured project.

- Display it prominently on the homepage.
- Use a large featured hero/banner.
- Keep it as a normal project record.
- Preserve its reviews, ratings, comments, and history.
- Manage its featured status independently.

### Permanent Project Identity

Every project must have a permanent internal UUID.

An optional public identifier format:

`RIT-000001`

Changing a project's name, slug, or domain must never create a new project or reset its reviews.

### Domain Management

Every project should support:

1. A RateIt-managed address.
2. An optional custom domain.

Both must remain functional simultaneously by default.

Connecting a custom domain must not automatically disable the RateIt-managed address.

### Separate Review Systems

RateIt must have:

- Its own platform review page at `/reviews`.
- Independent review pages for every listed project.

Never mix platform reviews with project reviews.

---

## 3. Technology Stack

Use the following stack unless explicitly approved otherwise.

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| React | UI components |
| TypeScript | Application language |
| Tailwind CSS | Styling |
| Clerk | Authentication |
| Neon PostgreSQL | Primary database |
| Supabase Storage | File storage |
| MongoDB Atlas | Optional flexible metadata |
| Upstash Redis | Optional caching and rate limiting |
| Vercel | Deployment |
| GitHub | Version control |

### Database Rules

Neon PostgreSQL is the authoritative database.

Do not duplicate authoritative project, user, review, or domain records in MongoDB.

Clerk manages authentication. Neon stores Clerk user references.

Passwords must never be stored directly in the application database.

MongoDB and Upstash are optional integrations and should not be introduced until needed.

---

## 4. Development Rules

### General

- Use TypeScript.
- Prefer functional React components.
- Use reusable components.
- Keep components small and maintainable.
- Avoid unnecessary dependencies.
- Avoid duplicated code.
- Follow Next.js App Router conventions.
- Use server components by default.
- Add `"use client"` only when client-side interactivity is required.
- Keep business logic outside presentation components.
- Use strict TypeScript types.
- Never use `any` without a justified reason.

### File Naming

- Components: PascalCase.
- Hooks: camelCase beginning with `use`.
- Utility files: camelCase.
- Route directories: lowercase.
- Types and interfaces: PascalCase.

Examples:

`ProjectCard.tsx`

`useProjects.ts`

`database.ts`

`project.ts`

---

## 5. Architecture

Keep the application organized.

Suggested structure:

```text
src/
├── app/
│   ├── (marketing)/
│   ├── (auth)/
│   ├── dashboard/
│   ├── explore/
│   ├── projects/
│   ├── reviews/
│   └── api/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── projects/
│   └── reviews/
│
├── lib/
│   ├── auth/
│   ├── db/
│   ├── storage/
│   └── utils/
│
├── hooks/
├── types/
└── config/
```

This structure can evolve as the project grows.

Do not create unnecessary folders or files without a reason.

---

## 6. UI and Design Guidelines

RateIt should have a modern, premium, futuristic interface.

### Visual Direction

- Dark-first design.
- Purple and cyan accent colors.
- Subtle gradients.
- Clean typography.
- Rounded cards.
- Consistent spacing.
- Subtle animations.
- Professional dashboard layouts.
- Responsive design.

### Important Requirements

- Mobile-first responsiveness.
- Accessible controls.
- Proper loading states.
- Empty states.
- Error states.
- Consistent button styles.
- Consistent form styles.
- Proper keyboard navigation.

Avoid excessive animations, visual clutter, and unnecessary gradients.

Never sacrifice usability for appearance.

---

## 7. Authentication — Clerk

Clerk is responsible for:

- Registration.
- Login.
- Logout.
- Session management.
- User identity.
- Authentication-related account management.

Rules:

- Verify authentication on protected server routes.
- Never trust user IDs supplied by clients.
- Verify ownership before modifying resources.
- Use authorization checks for sensitive operations.
- Never expose secret keys to the browser.
- Store the Clerk user ID in Neon.

---

## 8. Database — Neon PostgreSQL

Use PostgreSQL for structured application data.

Expected entities include:

- Users.
- Projects.
- Project categories.
- Project tags.
- Reviews.
- Ratings.
- Comments.
- Helpful votes.
- Project identifiers.
- Domains.
- Project teams.
- Reports.
- Notifications.
- Platform reviews.
- Audit logs.

### Database Rules

- Use UUIDs for permanent internal identities.
- Add appropriate foreign keys.
- Add indexes for frequently queried fields.
- Use database constraints where appropriate.
- Use transactions for multi-step operations.
- Validate input before database operations.
- Never expose database credentials.
- Use migrations for schema changes.
- Never delete production data without explicit approval.

---

## 9. Project Listings

Each project should support:

- Name.
- Slug.
- Description.
- Category.
- Tags.
- Logo.
- Banner.
- Screenshots.
- Official website.
- Demo URL.
- GitHub repository.
- Documentation.
- Version.
- License.
- Contributors.
- External identifiers.
- Downloadable resources.

Project updates must preserve existing reviews and project history.

---

## 10. Reviews and Ratings

Support:

- 1–5 star ratings.
- Written reviews.
- Review titles.
- Optional pros and cons.
- Comments.
- Helpful votes.
- Reporting.
- Editing and deletion.
- Project owner replies.

### Reviewer Identity Modes

1. Registered public: `@username`.
2. Registered anonymous: `Anonymous`.
3. Guest nickname: selected nickname.
4. Guest anonymous: `Anonymous`.

Guest nicknames must be unique per project, not globally.

Never expose private reviewer information publicly.

Anonymous does not mean completely untraceable to authorized security and moderation systems.

### Moderation

- Prevent spam.
- Apply rate limits.
- Validate review content.
- Support reporting.
- Preserve legitimate negative feedback.
- Log moderation actions.

---

## 11. RateIt Domain Connect

Domain Connect must support:

- Adding custom domains.
- DNS TXT ownership verification.
- DNS configuration checks.
- Domain activation.
- TLS/SSL status.
- Primary domain selection.
- Canonical URL configuration.
- Disconnection.
- Ownership re-verification.

### Domain Security

- Prevent domain takeover.
- Prevent duplicate hostname claims.
- Validate hostnames.
- Verify ownership before activation.
- Protect against open redirects.
- Protect against DNS rebinding.
- Do not trust arbitrary forwarded host headers.
- Never expose verification tokens.

Domain verification proves control of a domain, not that the associated project is trustworthy.

### Multiple Domain Support

A project may have:

`vex-coder-7b.rateit.example`

and:

`vexcoder.ai`

Both should remain available by default.

Do not disable the RateIt address when connecting a custom domain.

---

## 12. Project Identifier Verification

Support identifiers such as:

- DOI.
- ORCID.
- ISBN.
- ISSN.
- arXiv ID.
- GitHub.
- Hugging Face.
- npm.
- PyPI.
- Zenodo.
- ROR.
- OpenAlex.
- Wikidata.

Validate identifiers before marking them verified.

Never treat user-submitted identifiers as verified automatically.

Use official APIs where possible.

---

## 13. File Uploads and Storage

Use Supabase Storage for supported user uploads.

Requirements:

- Validate file types.
- Enforce file size limits.
- Generate safe filenames.
- Restrict upload permissions.
- Prevent executable uploads.
- Avoid trusting file extensions alone.
- Keep private files private.
- Use appropriate access policies.

RateIt must not execute uploaded files.

---

## 14. API Development

API routes must:

- Validate request bodies.
- Authenticate protected requests.
- Authorize sensitive operations.
- Return consistent responses.
- Handle errors safely.
- Apply rate limits where appropriate.
- Avoid exposing internal errors.
- Avoid leaking private information.

Use appropriate HTTP status codes.

Never expose secrets in API responses.

---

## 15. Environment Variables

Use `.env` for local secrets.

Use `.env.example` for placeholder configuration.

Rules:

- Never commit `.env`.
- Never put real credentials in `.env.example`.
- Never hardcode secrets.
- Never expose server secrets through `NEXT_PUBLIC_` variables.
- Validate required variables.
- Document newly introduced variables.

Do not ask users to paste private API keys into chat.

---

## 16. Testing

Every meaningful feature should be tested.

Test:

- Successful operations.
- Invalid input.
- Unauthorized access.
- Missing data.
- Duplicate submissions.
- Error handling.
- Responsive layouts.
- Loading states.
- Security-sensitive operations.

Do not claim a feature works unless it has been tested.

Run the relevant checks before committing:

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

Use the scripts actually available in `package.json`.

---

## 17. Git and Commit Rules

Git commits are mandatory checkpoints throughout development.

After every meaningful completed and tested stage:

1. Inspect changes.
2. Check for accidental secrets.
3. Stage intended files.
4. Commit with a conventional commit message.
5. Push when the remote is configured and appropriate.

### Commit Prefixes

| Prefix | Usage |
|---|---|
| feat | New functionality |
| fix | Bug fixes |
| docs | Documentation |
| chore | Configuration and maintenance |
| refactor | Code restructuring |
| style | Styling and formatting |
| test | Tests |
| security | Security improvements |
| perf | Performance improvements |

Example:

`feat: add project discovery page`

Typical PowerShell workflow:

```powershell
git status
git diff --check
git diff
git add <specific-files>
git status
git commit -m "feat: add project discovery page"
git push
```

Do not commit:

- `.env`
- API credentials.
- Database passwords.
- Private tokens.
- Other secrets.

Prefer staging specific files instead of blindly using `git add .` when sensitive files may be present.

Never rewrite shared Git history or force-push without explicit approval.

---

## 18. Documentation

Keep `README.md` updated.

When implementing a feature:

- Update feature descriptions.
- Update installation instructions when necessary.
- Document new environment variables.
- Update project structure when it changes.
- Update roadmap status honestly.

Distinguish completed features from planned features.

Do not claim incomplete features are implemented.

---

## 19. AI Agent Behavior

When working on RateIt:

1. Inspect the existing code before modifying it.
2. Understand existing architecture.
3. Avoid overwriting working functionality.
4. Explain significant changes.
5. Make focused modifications.
6. Preserve existing design conventions.
7. Validate code after changes.
8. Update documentation.
9. Provide Git commands after completed stages.
10. Never invent API credentials or service configurations.

Before adding a dependency, explain why it is necessary.

Before changing database schemas, explain the migration.

Ask for clarification when an important requirement is ambiguous.

Do not silently remove features.

---

## 20. Definition of Done

A feature is complete only when:

- Implementation is finished.
- Input validation exists.
- Authorization is correct.
- Errors are handled.
- Relevant tests pass.
- Responsive behavior is checked.
- Documentation is updated.
- No secrets are exposed.
- Git changes are reviewed.
- A meaningful commit is created.

---

## Final Principle

Build RateIt as a secure, reliable, maintainable, and scalable project discovery and review platform.

Prioritize correctness, security, usability, and consistency over unnecessary complexity.

**RateIt — Discover. Review. Rate. Grow.**

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
