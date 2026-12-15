# College Compass 🧭

A full-stack career and college discovery **demo MVP** for students after Class 10. Explore educational pathways, career profiles, college attributes, preference matching, comparisons and a simulated moderated review workflow.

> **Data notice:** The Pune directory uses public institutional records. Comparisons, reviews, fees, placements and career estimates use fictional examples. Confirm admissions details with the institution. Do not enter real student information. Production authentication and consent workflows are not implemented.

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

## Pune district directory

Select **Colleges** or open [the local Pune directory](http://localhost:3000/#/pune). The three views overlap. Search each by name or code and download the filtered results as CSV. The separate [demo](http://localhost:3000/#/colleges) retains the fictional comparison and review workflow. No database reset or credentials are needed for the public directory.

| View | Snapshot retrieved 15 December 2026 | Fields and scope |
|---|---|---|
| [College directory](data/pune/aishe.json) | 747 records from [Shishya’s 2026–27 AISHE listing](https://shishya.in/colleges/state/maharashtra/pune) | AISHE college ID, name, institution type, management and university across 15 universities. Shishya reports checking the source on 21 October 2026. This is a secondary listing. |
| [SPPU institutes](data/pune/sppu.json) | 617 records from the [Board of Deans](https://bcud.unipune.ac.in/utilities/college_search/All_Colleges.aspx) | Puncode, listed name including sponsoring society, address, area, type, faculties, establishment year and website where available. Includes research institutes. |
| [Engineering intake](data/pune/engineering.json) | 78 institutions in the [Maharashtra CET Cell 2026–27 first-year engineering list](https://fe2026.mahacet.org/StaticPages/frmInstituteList?did=1884) | Institute code, address, university, status, autonomy, gender, minority category and course-level choice codes and intake. Each result links to the institute summary. |

**Coverage and refresh**

- These are dated snapshots for Pune district, including Pimpri Chinchwad and rural areas. They do not cover every junior college, ITI, independent university or non-participating programme. There is no verified crosswalk between codes. Never add the three totals or join by name alone.
- For AISHE, match the published district count and preserve each C-code. For SPPU, filter the district column to Pune, exclude university departments and the two dummy entries (testasc and testeng), and omit phone numbers and email addresses. Displayed area labels shorten the two municipal corporation names. Missing and malformed values may be blank. Websites are unverified text.
- For engineering, check the district on each institute summary under the 06 and 16 code series. This snapshot checked 137 summaries and retained 78. The 460 main choice codes sum to 49,738 seats. Keep the 425 T-suffix codes separate. Match the code variant, including any E or L suffix, and check the main sum against each institute total. Intake does not indicate vacancies.
- To update, replace the relevant JSON rows by source ID, preserving codes as strings and sorting by ID. Review additions and removals, update the dates, links and counts in the API, README and tests, then run `npm run check` and `npm test`. Restart the server to load changes. There is no background fetch. Review source reuse terms before redistribution.
- The directory omits unverified fees, cutoffs, accreditation claims, placements, rankings and reviews. Confirm current details with each institution.

## Features

| Module | Implemented |
|---|---|
| Responsive frontend | Homepage, pathway cards, mobile navigation, search and detail pages |
| Educational pathways | 5 routes: science, commerce, arts, diploma and ITI/vocational |
| Career explorer | 12 sample careers, skills, pathway links, fictional salary and market factors |
| Pune directory | Search, source-specific filters, pagination, course intake and CSV downloads |
| Demo college explorer | 9 fictional Maharashtra campuses, stage/city/pathway/budget filters, sample faculty experience, events, fees, facilities and placement data |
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
  API --> Pune[Public Pune snapshots]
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
├── data/pune/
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
| GET | `/pune/aishe` | Filter by university, management or type |
| GET | `/pune/sppu` | Filter by area, faculties or type |
| GET | `/pune/engineering` | Filter by course, autonomy or management |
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

Pune endpoints accept `q` and `page` and return 12 records per page with source metadata and filter options. Add `format=csv` to export all matching institutions across pages. Engineering exports one row per main choice code for each matching institute, including all its courses. Import code columns as text to preserve leading zeros. Institute intake repeats per course, so sum only the course intake column.

Examples:

```sh
curl 'http://127.0.0.1:3000/api/v1/pune/sppu?area=Pune+City&faculties=Science'
curl 'http://127.0.0.1:3000/api/v1/pune/engineering?q=COEP&format=csv' -o coep.csv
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

The automated tests cover Pune directory records, seat reconciliation, rendering, CSV downloads, catalog and filters, static serving, scoring, comparison validation, moderation authorization, one-review enforcement and revocation. Run `npm test` locally. The Pune views have automated rendering checks. Desktop and mobile browser layout still need verification. Docker and GitHub deployment are not verified. The code includes a basic security baseline, not an audited production security system.

Before a real student-facing launch, implement and validate: authoritative and licensed source ingestion with field-level provenance, real salary and placement cohorts, normalized program-level PostgreSQL models and migrations, actual authentication and role authorization, lawful guardian-consent and account deletion processes, secure enrollment verification and evidence retention, moderation appeals/reporting, accessible UI validation, production logging, scalable rate limiting, backups and HTTPS. The prototype deliberately disables real-world rankings and real account collection. No AI services or live market feeds are connected.

See the original product specification for further requirements and planned architecture. Choose a repository license before distributing this project publicly; no license has been selected on your behalf.
