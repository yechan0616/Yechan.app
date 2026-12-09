# yechan.app

A portfolio site whose content is edited live from an admin studio, with no code change or rebuild.

## About

yechan.app is the portfolio at [www.yechan.app](https://www.yechan.app): a profile, projects, and history. Every page is a list of blocks stored in a database. The owner edits pages, text, links, and order in a Payload CMS studio, and the public site shows the change on the next request. Code changes only when a new block type or a design change is needed. The public Next.js site and the Payload studio live in one monorepo.

## Key Features

### Home

Profile, a three-column overview (featured projects, projects, highlighted history), a "Now" section, contact, and social icons.

<!-- TODO: screenshot -->

### Projects

A list filtered by status (all, in progress, completed) with pagination, both kept in the URL, and a detail page with period, scope, skills, how it works, and design focus.

<!-- TODO: screenshot -->

### History

Work, education, awards, hackathons, certifications, and more in one list, grouped by year and ordered by drag in the studio.

<!-- TODO: screenshot -->

### Studio

Payload admin with drafts, drag ordering, and media uploads. Sign in with email and password or with a passkey.

<!-- TODO: screenshot -->

## Tech Stack

| Category   | Stack                                                                              |
| ---------- | ---------------------------------------------------------------------------------- |
| Monorepo   | pnpm 10, Turborepo, TypeScript 6, ESLint, Prettier                                 |
| Web        | Next.js 16 (App Router), React 19, Emotion, framer-motion                          |
| Studio     | Payload CMS 3 (embedded in Next.js), Lexical rich text, SimpleWebAuthn             |
| Database   | PostgreSQL 18                                                                      |
| CI         | GitHub Actions (format, lint, typecheck; multi-arch images to GHCR; uptime checks) |
| Deployment | Docker Compose on a home server, Cloudflare Tunnel, Nginx Proxy Manager, Tailscale |

## Architecture

```text
studio (Payload) ── save ──▶ PostgreSQL
       │ afterChange / afterDelete hook
       ▼
POST web/api/revalidate { tags }  ──▶  revalidateTag(tag)
                                            │ next request
                                            ▼
web server component ── fetch(REST, tags) ──▶ studio /api/...
       │
       ▼
blocks[] ──▶ RenderBlocks ──▶ one component per block type
```

The web app never touches the database. It reads published content through the studio's REST API, and every request carries cache tags.
When a document is saved or deleted, the studio tells the web app which tags to drop, and the next visitor gets fresh content.
Blocks exist on both sides under the same slug: a Payload schema in the studio and a React component in the web app.

## Technical Highlights

- **Content without rebuilds** — Pages are built on first request and cached by tag. Saving in the studio expires those tags right away (`expire: 0`), so the change shows on the next request without a deploy.
- **One source of cache tags** — Tag strings come only from `@yechan/cms-types`, which both apps import, so a typo cannot leave a page stale. Each hook drops only its own tags; a fetch that pulls in another collection declares that collection's tag too.
- **Type-checked block registry** — The web registry is a mapped type over the generated Payload types. Adding a block to the studio without a web component is a type error.
- **Catch-all routing** — One `[[...slug]]` route renders every CMS page, so a new page is made in the studio, not in code. The build never calls the CMS.
- **Passkeys next to passwords** — WebAuthn sign-in with resident keys, challenges stored in the database (5-minute expiry, single use) and rate limited per IP. A verified passkey gets the same session cookie as a Payload password login.
- **Shared design system** — Tokens in `@yechan/theme` and UI components in `@yechan/ui` are used by both apps. Emotion styles live in client modules so components can stay server components.
- **Layered structure** — Both apps use `blocks` + `features` + `shared`, with one-way imports enforced by ESLint.
- **Private admin surface** — The public site comes in through a Cloudflare Tunnel with no open ports. The studio and proxy admin are reachable only over Tailscale.

## Project Structure

```text
apps/
├── web/          Public site (www.yechan.app) — app / blocks / features / shared
└── studio/       Payload CMS (studio.yechan.app) — blocks / features / shared, migrations, seed
packages/
├── cms-types/    Generated Payload types, cache tags, locales
├── theme/        Design tokens
├── ui/           Shared components, Emotion registry, global styles
├── eslint-config/
└── typescript-config/
deploy/           Production compose, edge stack, Dockerfiles, deploy and backup scripts
```

## Getting Started

pnpm 10 and Docker are required. pnpm downloads the matching Node version (`devEngines`).

```bash
pnpm install
cp apps/studio/.env.example apps/studio/.env.local
cp apps/web/.env.example apps/web/.env.local
pnpm db:up                                # local PostgreSQL on port 5432
pnpm dev                                  # web :3000, studio :3001
pnpm --filter @yechan/studio seed         # optional: sample content
pnpm format:check && pnpm lint && pnpm typecheck
```

- In development, Payload syncs the schema to the local database. Production uses migrations only: `pnpm --filter @yechan/studio migrate:create <name>`.
- After a schema change, run `pnpm --filter @yechan/studio generate:types` and commit the generated types.
- Open `http://localhost:3001` and create the first admin user.

## Deployment

A push to `main` builds the web and studio images for amd64 and arm64, pushes them to GHCR, and deploys them through a self-hosted runner: pull, migrate, restart, then a health check. The database and media are backed up daily and copied off the server.

## License

[MIT](LICENSE)
