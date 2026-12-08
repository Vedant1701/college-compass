# College Compass 🧭

A full-stack career and college discovery **demo MVP** for students after Class 10. Explore educational pathways, career profiles, college attributes, preference matching, comparisons and a simulated moderated review workflow.

> **Data notice:** All institution names and numerical observations are fictional. This is not a real college directory, verified review service, labour-market forecast or admissions recommendation. Do not enter real student information. Production authentication and consent workflows are not implemented.

## Quick start

Install Node.js 22.13 or newer (Node 22 LTS recommended), then open a terminal in this directory:

```sh
npm ci
npm start
```

Visit **http://localhost:3000**. If localhost does not resolve, use `http://127.0.0.1:3000`. No third-party dependencies or separate database installation are necessary. The SQLite database is created and seeded automatically under `runtime/`.

```sh
npm run dev    # restart on backend source changes
npm run seed   # initialize catalog, without overwriting existing rows
npm run check  # syntax checks
npm test       # unit and HTTP integration tests
```

SQLite's built-in Node API may print an experimental warning in Node 22; this is expected. The SQLite file is ignored by Git. If you change the seed catalog, stop the server, back up or delete the local demo database, then restart to reseed. Do not delete production data.

## Features

| Module | Implemented |
|---|---|
| Responsive frontend | Homepage, pathway cards, mobile navigation, search and detail pages |
| Educational pathways | 5 routes: science, commerce, arts, diploma and ITI/vocational |
| Career explorer | 12 sample careers, skills, pathway links, fictional salary and market factors |
| College explorer | 9 fictional Maharashtra campuses, stage/city/pathway/budget filters, sample faculty experience, events, fees, facilities and placement data |
| Comparison | 2–4 unique careers or colleges, with cross-stage placement suppression |
| Preference assessment | Local, explainable scores; no personal data or fake market scores used |
| Shortlist | Browser local storage; no registration |
| Review workflow | Optional local simulation: scoped token, pending review, moderation, revocation, rating aggregation |
| Backend | JSON REST API, request size limits, parameterized SQL, basic rate limiting, security headers |
| Infrastructure | SQLite schema/seed, environment template, Docker, GitHub Actions, automated tests |

## Architecture

This runnable implementation deliberately uses vanilla JavaScript, HTML and CSS with a Node.js HTTP API and built-in SQLite, rather than the proposed Next.js/NestJS/PostgreSQL stack. It avoids requiring cloud services, credentials or package downloads. The complete original specification remains in [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md); it is a future product plan, not a list of completed features.

```mermaid
flowchart LR
  Browser[Responsive frontend] -->|same-origin JSON REST| API[Node HTTP server]
  API --> DB[(SQLite)]
  Seed[Demo catalog JSON] --> DB
  Browser --> Local[Local shortlist and assessment]
  API --> Scoring[Shared scoring functions]
```

```
college-compass/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── favicon.svg
├── backend/
│   ├── server.mjs
│   ├── db.mjs
│   ├── schema.sql
│   └── seed.mjs
├── shared/scoring.mjs
├── data/catalog.json
├── docs/PRODUCT_SPEC.md
├── tests/api.test.mjs
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── compose.yaml
├── package.json
├── package-lock.json
└── README.md
```

## API reference

All endpoints use `/api/v1`.

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Health and demo-mode status |
| GET | `/pathways` or `/pathways/:slug` | Pathway catalog/detail |
| GET | `/careers` or `/careers/:slug` | Career list/detail |
| GET | `/careers/:slug/market` | Synthetic market observations |
| GET | `/colleges` or `/colleges/:slug` | Campus catalog/detail |
| GET | `/colleges/:slug/programs` | Campus programs |
| GET | `/programs/:id` | Program detail |
| GET | `/colleges/:slug/reviews` | Published, active simulated reviews |
| POST | `/comparisons` | Compare 2–4 records |
| GET | `/methodology` | Weights and limitations |
| POST | `/reviews` | Submit a fictional review with scoped token |
| POST | `/admin/verifications` | Generate demo enrollment token (admin key) |
| DELETE | `/admin/verifications/:id` | Revoke token (admin key) |
| GET | `/admin/reviews` | Moderation queue (admin key) |
| PATCH | `/admin/reviews/:id` | Publish/reject/hide (admin key) |

Examples:

```sh
curl 'http://127.0.0.1:3000/api/v1/colleges?stage=junior&city=Pune'
curl 'http://127.0.0.1:3000/api/v1/careers?q=design&sort=market'
curl -X POST http://127.0.0.1:3000/api/v1/comparisons \
  -H 'Content-Type: application/json' \
  -d '{"type":"careers","ids":["software","design"]}'
```

## Local review demo

The feature is disabled by default. To simulate it, copy `.env.example` to `.env` (`cp` on macOS/Linux, `Copy-Item` in PowerShell). Generate a local random key using `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"` and set `DEMO_ADMIN_KEY` to the generated value. Never commit `.env`. Restart the server, visit `/#/admin`, enter the key and issue a token for a fictional program. Copy the token (shown once), visit `/#/reviews/new`, and submit fictional text only. Return to the admin page, re-enter the key and approve the review with a reason. The campus page will then show the simulated rating. Tokens expire in seven days; one review per token. Admin API revocation hides the associated review. No real enrollment or identity is verified.

## Docker

```sh
docker compose up --build
```

The compose file maps the port to loopback and persists data in a volume. The Docker setup has not been executed in the authoring environment. Do not expose this demo with moderation enabled on a public network.

## Push to GitHub

Create an empty GitHub repository named `college-compass` (without an automatically generated README). Then from the extracted project directory:

```sh
git init
git add .
git commit -m "Build College Compass full-stack demo MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/college-compass.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your account name. Do not commit `.env`, database files, tokens or personal information. GitHub stores source code; GitHub Pages cannot run this Node.js backend. Use a Node-capable host with persistent storage only after reviewing privacy and security requirements.

## Testing and known limitations

The six automated tests cover catalog and filters, static serving, scoring, comparison validation, moderation authorization, one-review enforcement and revocation. Run `npm test` locally. The local Chromium policy blocked browser navigation in the authoring environment, so the frontend has not been fully browser-verified. Docker and GitHub deployment are not verified. The code includes a basic security baseline, not an audited production security system.

Before a real student-facing launch, implement and validate: authoritative and licensed source ingestion with field-level provenance, real salary and placement cohorts, normalized program-level PostgreSQL models and migrations, actual authentication and role authorization, lawful guardian-consent and account deletion processes, secure enrollment verification and evidence retention, moderation appeals/reporting, accessible UI validation, production logging, scalable rate limiting, backups and HTTPS. The prototype deliberately disables real-world rankings and real account collection. No AI services or live market feeds are connected.

See the original product specification for further requirements and planned architecture. Choose a repository license before distributing this project publicly; no license has been selected on your behalf.
