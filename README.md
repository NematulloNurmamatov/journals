# SLIB Journal

`slib-journal` is a Next.js App Router platform for submitting, reviewing, and publishing
academic articles. It serves anonymous public readers browsing journals, articles, editions, and
news, and authenticated authors/staff moving submissions through payment, technical, and review
stages.

## Features

- Public browsing of articles, editions, and news (`src/app/(public)/articles`,
  `src/app/(public)/editions`, `src/app/(public)/news`) and an author directory
  (`src/app/(public)/authors`)
- An About section covering the journal, author guidelines, editorial board, and ethics policy
  (`src/app/(public)/(about)/`)
- Authenticated article submission with a staged review workflow
  (`src/app/(profile)/article-create`, `src/app/(profile)/my-applications`)
- ORCID account connection (`src/components/shared/ConnectedSystems.tsx`,
  `src/app/(profile)/profile`)
- In-app notifications via Firebase Cloud Messaging (`src/app/(profile)/notifications`,
  `src/lib/firebase/`)
- Payment and invoicing for article processing (`src/components/payment-stage/`,
  `src/types/article-type/invoiceType.ts`)
- Plagiarism and AI-detection results as part of the review stages
  (`src/components/plagiarism-check/`)
- Three-language UI: Uzbek, Russian, English (`src/locales/`)

## Screenshots

<!-- Add screenshots here, e.g. ![Homepage](docs/images/homepage.png). No images exist in the
     repository yet — capture and add them under docs/images/ when available. -->

## Tech stack

Next.js 16, React 19, TypeScript, TanStack Query, Redux Toolkit, Ant Design + Radix UI primitives,
Tailwind CSS v4, react-hook-form + Zod, Firebase (FCM). See [CLAUDE.md](CLAUDE.md) for the full
versioned stack table.

## Requirements

- Node.js 20 — taken from the `node:20-alpine` base image in the `Dockerfile`; `package.json` has
  no `engines` field, so it is not enforced by npm.
- npm — a `package-lock.json` is committed.

## Installation

```bash
npm install
```

## Environment setup

Create a `.env.local` file at the repository root (git-ignored — see `.gitignore`'s `.env*`
entry). **No `.env.example` file exists in this repository**; obtain real values from the team.

```
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_FILE_URL=
NEXT_PUBLIC_BILLING_URL=
NEXT_PUBLIC_REDIRECT_URL=
NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT=
```

- `NEXT_PUBLIC_API_URL` — base URL for backend API calls.
- `NEXT_PUBLIC_FILE_URL` — base URL for file/asset storage.
- `NEXT_PUBLIC_BILLING_URL` — base URL for the payment/billing service.
- `NEXT_PUBLIC_REDIRECT_URL` — redirect target used by the journal flow.
- `NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT` — Firebase Cloud Messaging segment identifier.

The Notifications feature additionally reads a Firebase web config, gated by
`isFirebaseConfigured()` in `src/lib/firebase/config.ts`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
```

`NODE_ENV` is also read (`src/app/api/auth/cookies.ts`, `src/lib/api/queryClient.ts`, and others)
but is set automatically by the npm scripts and by Docker — do not set it in `.env.local`.

## Running

```bash
npm run dev
```

Starts the dev server on Next.js's default port (3000). For a production run:

```bash
npm run build
npm start
```

## Scripts

| Script                 | Command              | Purpose                            |
| ---------------------- | -------------------- | ---------------------------------- |
| `npm run dev`          | `next dev`           | Start the local dev server         |
| `npm run build`        | `next build`         | Production build; also type-checks |
| `npm start`            | `next start`         | Serve a production build           |
| `npm run lint`         | `eslint`             | Lint the codebase                  |
| `npm run format`       | `prettier --write .` | Format all files                   |
| `npm run format:check` | `prettier --check .` | Check formatting without writing   |

## Project structure

```
src/
├── app/          # Next.js App Router: (public), (profile), api, auth
├── components/    # Route-scoped, feature, and shared UI components
├── lib/           # apiClient, services, hooks, Firebase, Zod validations
├── locales/       # uz/ru/en translation JSON
├── providers/     # App-wide provider composition
├── redux/         # Redux Toolkit store
└── types/         # Shared TypeScript types, one folder per domain
```

See [CLAUDE.md](CLAUDE.md) for the full annotated folder map.

## Deployment

The `Dockerfile` is a three-stage build (`deps` → `builder` → `runner`) on `node:20-alpine`. The
`runner` stage relies on `output: "standalone"` in `next.config.ts`, which produces a minimal
`server.js` plus a pruned `node_modules` that the final `CMD ["node", "server.js"]` runs.

```bash
docker build \
  --build-arg NEXT_PUBLIC_FILE_URL \
  --build-arg NEXT_PUBLIC_API_URL \
  --build-arg NEXT_PUBLIC_REDIRECT_URL \
  -t slib-journal .
```

Only these three variables are forwarded as build args; the rest are not baked into the image.
The container listens on `PORT=3000` / `HOSTNAME=0.0.0.0`.

`docker-compose.yml` builds the same image, passing the same three build args from the host:

```bash
docker compose up -d
```

This maps container port 3000 to host port 3000 and sets `NODE_ENV=production` in the container.

GitLab CI templates exist at `.gitlab/main.yml.txt`, `.gitlab/.build.yml.txt`, and
`.gitlab/.deploy.yml.txt`, but carry a `.txt` extension, so GitLab does not pick them up as
pipeline configuration.

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages. Run
`npm run format` and `npm run build` yourself before committing: a Husky pre-commit hook exists at
`.husky/pre-commit` but is tracked with mode `100644` (not executable), so Git does not run it.

## Documentation

| File                                         | For                                                    |
| -------------------------------------------- | ------------------------------------------------------ |
| [CLAUDE.md](CLAUDE.md)                       | Stack versions, command table, and folder map          |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the pieces fit together: layering, flows, workflow |
| [docs/API.md](docs/API.md)                   | Backend endpoint inventory                             |
| [docs/COMPONENTS.md](docs/COMPONENTS.md)     | Catalog of `ui/` and `shared/` components              |
| [docs/STYLEGUIDE.md](docs/STYLEGUIDE.md)     | Formatting, linting, naming, styling conventions       |
| [LESSON.md](LESSON.md)                       | Lessons learned during development                     |
| [AGENTS.md](AGENTS.md)                       | Agent-specific operating rules                         |

## License

❓ NEEDS CONFIRMATION: no license file is present; `package.json` marks the project `"private": true`.

---

_Last updated: 2026-08-03_
_Update this file when: setup steps, scripts, or the deployment process change._
