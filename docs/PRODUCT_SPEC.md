# 🎓 College Compass

> Discover your potential. Choose the right career. Find the right college.

![Status](https://img.shields.io/badge/status-planned-blue) ![TypeScript](https://img.shields.io/badge/stack-TypeScript-blue) ![Database](https://img.shields.io/badge/database-PostgreSQL-336791)

**Project type:** Full-stack educational discovery and decision-support platform  
**Initial market:** India, starting with Pune and Maharashtra  
**Target audience:** Class 10 students, parents, current college students and alumni  
**Status:** Product specification and implementation blueprint — not yet implemented

## Table of contents

- [Overview](#1-overview)
- [Product objectives and scope](#2-product-objectives-and-scope)
- [User roles and journeys](#3-user-roles-and-journeys)
- [Features and functional requirements](#4-features-and-functional-requirements)
- [Career intelligence and scoring](#5-career-intelligence-and-scoring)
- [College intelligence and scoring](#6-college-intelligence-and-scoring)
- [Verified student reviews](#7-verified-student-reviews)
- [UI/UX and routes](#8-uiux-and-routes)
- [Technical architecture and stack](#9-technical-architecture-and-stack)
- [Database design](#10-database-design)
- [REST API contract](#11-rest-api-contract)
- [Data sources and ingestion](#12-data-sources-and-ingestion)
- [Security, privacy and trust](#13-security-privacy-and-trust)
- [Repository structure](#14-repository-structure)
- [Local development and deployment](#15-local-development-and-deployment)
- [Testing and release criteria](#16-testing-and-release-criteria)
- [Development roadmap](#17-development-roadmap)
- [Success metrics and business model](#18-success-metrics-and-business-model)
- [Risks and limitations](#19-risks-and-limitations)
- [Contributing and license](#20-contributing-and-license)

## 1. Overview

College Compass helps students understand which educational routes are available after Class 10, explore emerging and established careers, compare realistic salary and employment outcomes, and discover institutions that match their interests, academic eligibility, financial constraints and location preferences.

### Problem statement

- Students often choose streams without understanding their long-term educational and career implications.
- Career information is fragmented across reports, websites and promotional content.
- A college's highest advertised package may not represent a typical graduate's experience.
- Comparing institutions by faculty experience, affordability, events, infrastructure and student satisfaction is difficult.
- Anonymous or incentivized reviews can distort perceptions of college quality.
- Junior colleges, polytechnics, ITIs and universities serve different educational stages, but are often mixed together in search results.

### Proposed solution

Build a single platform that links educational pathways, career opportunities, institution profiles and verified student feedback. It should explain why a recommendation was made, provide evidence for factual claims, and support students in making their own decisions instead of declaring one field universally best.

### Key differentiators

| Module | Value proposition |
|---|---|
| Career Explorer | Compare job demand, salary distributions, entry requirements, skill needs and future uncertainty. |
| Pathway Navigator | Connect Class 10 choices with later courses, qualifications and career roles. |
| College Explorer | Find eligible institutions using detailed, sourced attributes. |
| Compare | Compare up to four careers or four comparable college programs side by side. |
| Match Engine | Provide explainable, adjustable recommendations based on interests and constraints. |
| Verified Reviews | Accept reviews from verified current students and alumni with moderation. |
| Evidence Center | Display source, cohort, date, completeness and confidence for material claims. |
| Admin Console | Manage institutional records, source updates, reviews and corrections. |

## 2. Product objectives and scope

### MVP goals

- Provide useful public browsing without an account.
- Support Science, Commerce, Humanities/Arts, diploma/polytechnic and ITI/vocational routes.
- Launch with curated data for Pune/Maharashtra, designed for eventual expansion across India.
- Seed a target of 30–50 institution campuses and 20–30 career roles using validated sources, not fabricated records.
- Deliver search, filters, detail pages, comparison, local-first shortlists, a lightweight career assessment and a moderated review workflow.
- Implement explainable scoring before considering complex machine learning.

### Educational stages

| Stage | Institution or qualification | Main decision |
|---|---|---|
| Immediately after Class 10 | Junior college/Class 11–12, polytechnic, ITI, eligible vocational programs | What can I join now? |
| After Class 12 or equivalent | Undergraduate degree, professional courses and other eligible programs | What can I pursue later? |
| After diploma/degree | Employment, further education, eligible lateral entry or professional qualifications | What options follow? |

Eligibility is program-, state-, admission-cycle- and institution-specific. Show conditional routes and link to official admission rules; never imply a specific transition is automatic. Compare programs at the same level and in the same discipline wherever possible.

### Not included in the initial release

- Admission application submission, payment processing, guaranteed placements or admission predictions.
- Public student messaging, unrestricted social profiles or unmoderated communities.
- Nationwide exhaustive data, automated live salary feeds or predictive AI salary forecasts.
- Native mobile apps; the MVP is a responsive website.
- Real student account data in local demo or public test environments.

## 3. User roles and journeys

| Role | Permissions |
|---|---|
| Guest | Browse, compare, filter, use local assessment and shortlist without an account. |
| Prospective student | Optional consent-gated account, private preferences and synced shortlist. |
| Parent/guardian | Manage their own shortlist and consent records; access a child's data only through an authorized, scoped flow. |
| Verified student/alumnus | Submit a review for a verified enrollment, edit own review and report inaccurate content. |
| Institution representative | Claim an institution, propose factual corrections, submit evidence and provide moderated public replies. |
| Moderator | Review reports and content, inspect only necessary verification information, record decisions. |
| Administrator/data curator | Manage catalog, permissions, verified data publishing, ingestion jobs, audit logs and ranking versions. |

### Primary student journey

```mermaid
flowchart TD
    A[Home] --> B{Explore or take assessment?}
    B -->|Explore| C[Browse streams and careers]
    B -->|Assessment| D[Interests and preferences]
    D --> E[Explainable career matches]
    C --> F[Career details]
    E --> F
    F --> G[Class 10 pathway roadmap]
    G --> H[Eligible programs and institutions]
    H --> I[College comparison]
    I --> J[Private shortlist]
    J --> K[Official admission information]
```

### Example scenario

A student interested in computers, design and mathematics selects Maharashtra, a flexible budget and their preferred learning style. The platform presents multiple paths such as computing, design and relevant diploma options. It explains entry requirements, compares costs and career outcomes, separates colleges they can join now from those they could pursue later, and lets the student save options for discussion with their family.

## 4. Features and functional requirements

### 4.1 Stream and pathway explorer — P0

- Stream profiles: subjects, typical learning experience, available courses, skills and career options.
- Science (including subject combinations), Commerce, Arts/Humanities, diploma, ITI and vocational pathways.
- Visual roadmaps from Class 10 to qualifications, internships and career roles.
- Required subjects, entrance examinations, eligibility, study duration, fees and alternative routes.
- Separate immediate and future institution recommendations.
- Explain conditional eligibility and mark missing prerequisites instead of rejecting uncertain cases silently.

### 4.2 Career explorer — P0

Include examples across diverse disciplines: software engineering, AI/data science, cybersecurity, healthcare, accounting, finance, renewable energy, electronics, design, law, education, logistics, hospitality and skilled trades. Inclusion is not a claim that these careers are booming.

Each career profile contains:

- Role overview, responsibilities, typical work environment and transferable skills.
- Related industries, qualifications, subject prerequisites and certifications where applicable.
- Entry-level, mid-career and experienced salary ranges (only where credible data exists).
- Currency, geography, experience band, compensation basis, sample size if known, and observation year.
- Hiring demand indicator, historical trend, projected outlook with horizon, and evidence confidence.
- Potential opportunities, challenges, automation exposure and alternative roles.
- Education pathways, estimated study duration and cost ranges where available.
- Related programs, institutions and source references.

### 4.3 Career preference assessment — P0

A short, non-diagnostic questionnaire explores subjects, activities, interests, learning preferences, educational duration, cost and location. Questions may be skipped. It does not measure intelligence or diagnose ability; school marks are used only for optional eligibility checks, not as a proxy for potential.

- Output: multiple suggested careers with score breakdown, tradeoffs and suggested next steps.
- Allow changing preferences and weights, inspecting alternatives and exploring any field independently of the result.
- Run guest assessments locally; do not store or transmit responses by default.
- Do not collect sensitive personal traits or infer protected characteristics.

### 4.4 College explorer — P0

Search by institution, program, district, city, state and aliases. Filters include institution type, educational stage, stream, fees, course duration, admission requirements, accessibility, hostel availability, verified rating, and placement statistics when applicable. Sort by fit, cost, rating, name or relevant outcome metric. Show missing data explicitly.

Every institution page should have the following sections:

| Section | Fields |
|---|---|
| Overview | Name, campus, type, management, establishment year, address, official website, public institutional contact details. |
| Recognition | Affiliations, applicable regulatory approval, accreditation, category, validity and official evidence. |
| Courses | Program name, stage, stream, qualification, duration, intake, subjects, prerequisites and progression routes. |
| Admissions | Admission cycle, application window, official portal, exams, seat availability if published, historical cutoffs and relevant quota/round context. |
| Fees | Tuition, one-time charges, mandatory fees, hostel, scholarships, annual/total costs and academic year. |
| Faculty | Department, faculty headcount, teaching experience (mean/median where reported), qualifications, student–faculty ratio and reporting year. |
| Placements | Program/cohort, graduates, eligible students if reported, students placed, median/mean/highest package if published, rate denominator, recruiters and internship outcomes. |
| Events | Workshops, fests, seminars, cultural/sports activities, competitions, clubs, guest talks, dates and source evidence. |
| Facilities | Labs, libraries, sports, hostels, accessibility, transport, internet and student support. |
| Student reviews | Verified average, rating distribution, review count, program/cohort filters and anonymized public reviews. |
| Evidence | Field-level source, retrieval date, observation period, verification status and correction/report link. |

Avoid collecting personal staff contact information, private profiles or unnecessary identifiers. Use department-level faculty statistics and official professional information only. Event photographs require appropriate usage rights and safeguarding checks.

### 4.5 Placement and salary dashboard — P0

- Display median and average packages independently; never substitute one for the other.
- Define CTC, base pay, stipend and take-home pay separately; do not treat them as interchangeable.
- Show highest package as an optional contextual metric, not a ranking driver.
- Chart year-wise data only when measurement definitions and cohorts are comparable.
- Display placement rate and denominator, plus sample coverage; distinguish offers from students placed.
- Use INR/year as the normalized unit; convert to lakh per annum (LPA) for presentation.
- Junior colleges: display progression, academic outcomes and support when reliable; label salary/placements as not applicable unless a relevant, evidenced outcome exists.

### 4.6 College and career comparison — P0

- Compare 2–4 institutions/programs or 2–4 careers at a time.
- Side-by-side details, source dates, cost, qualifications, placement metrics and student satisfaction.
- Flag incompatible programs, incomparable cohorts and missing data; disable misleading metric rankings.
- Highlight verified differences without declaring a universal winner.
- Allow selection of comparison weights, accessible tabular views and print-friendly output.

### 4.7 Student dashboard — P1

Private shortlist, saved comparisons, optional preferences, recent catalog updates and official admission links. Provide guest storage without a login and consent-gated synchronization. Calendar reminders and deadline notifications are opt-in, with no tracking or promotional targeting.

### 4.8 Institution and admin dashboards — P0/P1

Admin MVP: CRUD for careers, pathways, campuses, programs, source records, data import, review moderation, consent/revocation handling and audit logs. Institution self-service is P1: proof of authority, draft submissions, placement uploads, event proposals and moderated replies. Administrators must approve evidence before publication. Representatives cannot modify reviews, ratings or ranking logic.

### 4.9 Future features — P2

- Source-grounded multilingual AI career assistant, including Marathi and Hindi.
- Read-only answers using curated career and college records, citations and explicit uncertainty.
- More regions, official scholarship discovery, accessibility improvements and program-level outcome dashboards.
- Personalized explanations generated from deterministic ranking data; AI does not invent prices, salaries, cutoffs, sources or admission guarantees.
- No external AI transmission of assessment answers or other children's personal data without a reviewed lawful basis and safeguards; default to generic, de-identified queries.

## 5. Career intelligence and scoring

### 5.1 Market opportunity index (0–100)

Use published labor-market observations and forecasts, not invented percentages. Proposed initial weights:

| Factor | Weight | Measurement |
|---|---:|---|
| Current hiring demand | 30% | Licensed vacancy data or relevant labor-market indicators. |
| Projected employment growth | 25% | Sourced forecast over a defined horizon and geography. |
| Typical compensation | 20% | Comparable median compensation by geography and experience. |
| Industry breadth | 15% | Evidence of demand across sectors. |
| Transferable skills | 10% | Curated, evidence-backed rubric for cross-role applicability. |

Normalize metrics to 0–100 using versioned, documented benchmarks within comparable geography, experience and time windows. Prefer robust percentile methods with adequate samples; avoid treating employer sentiment or search popularity as actual job openings. Do not convert qualitative statements into precise growth rates. Maintain distinct market outlook and personal-fit scores.

### 5.2 Personal career match

```text
Career Match = 0.35 × Interest alignment
             + 0.20 × Learning/subject preferences
             + 0.20 × Market opportunity
             + 0.15 × Cost and study-duration fit
             + 0.10 × Work-environment preferences
```

All inputs are normalized to 0–100. Example (synthetic): interest 90, learning 80, market 75, cost/duration 70, work preferences 80 gives a match of 81/100. This is an illustrative weighted score, not a probability of career success. Users may adjust weights; normalize weights to sum to 1.

### 5.3 Missing data and uncertainty

```text
coverage = sum(weights for available, comparable factors)
score = sum(weight_i × normalized_factor_i) / coverage
```

Proposed publication policy: suppress scores when coverage < 0.70 or required evidence is missing. Label reweighted scores with coverage and list excluded factors. Rank only sufficiently comparable records with similar evidence coverage; otherwise show them unranked. Define separate confidence bands using source quality, recency, sample size and scope. Never treat unknown as zero or assign it a favorable value. Never combine scores generated under incompatible methodology versions.

Forecasts are uncertain; no role is future-proof. Version each score with methodology version, date, normalized factors, raw observations, sources and explanation. Publish a human-readable methodology and test score stability before launch.

## 6. College intelligence and scoring

### 6.1 Program-level fit index

Hard eligibility checks are evaluated before sorting: educational stage, confirmed prerequisites, required subjects and applicable admission constraints. An unknown eligibility value produces a `check_requirements` state; it must not be shown as confirmed eligibility. Budget and location can be hard or soft constraints based on user preference.

Illustrative weights for degree/diploma programs with relevant placement outcomes:

| Criterion | Weight |
|---|---:|
| Graduate outcomes (median pay, placement rate, progression) | 25% |
| Teaching quality and faculty experience | 20% |
| Verified student feedback | 15% |
| Affordability and scholarships | 15% |
| Infrastructure, labs and student support | 10% |
| Events, clubs, practical exposure | 10% |
| Location/access preferences | 5% |

Junior-college-specific weights: academic progression/support 30%, teaching quality 25%, verified feedback 15%, affordability 15%, facilities/accessibility 10%, activities 5%. Location remains a configurable filter. ITI and other institution types require their own rubrics before ranking.

Use published normalization bounds and rubric anchors. Assess faculty experience alongside qualification, support and ratios, not years alone. Measure events by diversity, relevance and accessibility, not raw volume alone. Recognition and regulatory eligibility are verified separately from score. Unknown or expired recognition is surfaced and excluded from confirmed recommendations where required. Apply the coverage policy from Section 5.3; disclose unavailable attributes.

### 6.2 Placement definitions

```text
Placement rate among graduates = distinct graduates placed / graduates × 100
Placement rate among eligible students = distinct eligible students placed / eligible students × 100
```

Use only the definition matching the source, show the denominator, and prevent division by zero. Do not equate placement offers with distinct students. Store reported, calculated and corrected values separately. For college fit, use comparable outcome data only; avoid comparing a junior college's exam performance to a degree's salary.

### 6.3 Smoothed verified rating

```text
Adjusted rating = (v × R + m × C) / (v + m)
```

`v` is published verified review count; `R` is their mean rating; `C` is the eligible comparison group's mean; `m` is the prior strength (initial proposal: 10). Show the raw average, count and distribution publicly; use adjusted rating only in ranking. Example: 4.8 from 5 reviews with a 3.8 prior gives approximately 4.13. With zero reviews display “No verified reviews yet”; exclude rating from scoring instead of displaying the prior as a real rating. For small samples, suppress granular breakdowns and show low confidence.

## 7. Verified student reviews

### Verification workflow

1. Require an authenticated, consent-eligible account before collecting personal verification data.
2. Ask for institution, program and enrollment period; prefer institution-issued email verification or authorized enrollment confirmation.
3. Institutional email proves control of an address, not necessarily current enrollment. Confirm the enrollment relationship separately when necessary.
4. If email is unavailable, accept an appropriately redacted proof through a private, access-controlled upload workflow; do not request Aadhaar or unredacted identity documents.
5. Authorized reviewers confirm affiliation and assign a scoped verification record with expiry/revocation status.
6. Delete raw proof after the decision according to a short documented retention period, unless a specific justified obligation requires otherwise.
7. Allow one active review per verified enrollment and campus/program. Edits create revisions rather than duplicate votes.
8. Moderate content for spam, identifying details, harassment and unsupported personal allegations before publication. Negative experiences are permitted under the same standards as positive reviews.

### Rating categories

- Teaching and faculty support
- Curriculum and practical learning
- Infrastructure and accessibility
- Events and campus experience
- Career guidance/placement support (where applicable)
- Value for money
- Overall experience

All ratings use 1–5 stars. Optional categories can be not applicable. Keep overall rating separate and require a clear description of how aggregates are calculated. Public display: pseudonym, verified affiliation badge, broad program and year band only if safe, ratings, review date and moderated text. Do not expose identity, contact information, document, exact class section or minor status.

### Review state machine

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Pending: Submit with valid verification
    Pending --> Published: Approve
    Pending --> ChangesRequested: Revise
    Pending --> Rejected: Policy violation
    ChangesRequested --> Pending: Resubmit
    Published --> Pending: Submit edit
    Published --> Hidden: Report upheld or verification revoked
    Hidden --> Published: Appeal upheld and verification valid
    Rejected --> Pending: Appeal accepted for reconsideration
```

Keep previously approved content live during an ordinary edit only while it remains eligible; remove immediately when necessary for privacy, safety or verification revocation. Recompute aggregates transactionally or through idempotent jobs. All moderation decisions need reason codes and an appeal path. Colleges cannot pay for removal of criticism or rating changes.

## 8. UI/UX and routes

### Design direction

A professional education dashboard with a clean, responsive interface, accessible charts and clear typography. Suggested colors: navy `#14213D`, blue `#2563EB`, teal `#0F766E`, warm off-white `#F8FAFC`. Check contrast for actual text/background pairings; use icons and labels in addition to colors. No pressure-inducing notifications or artificial scarcity.

| Route | Screen |
|---|---|
| `/` | Landing page, career search, explore pathways, featured evidence-backed content. |
| `/pathways` | Explore after-Class-10 routes. |
| `/pathways/[slug]` | Subjects, requirements, milestones and alternatives. |
| `/careers` | Searchable careers and market indicators. |
| `/careers/[slug]` | Role details, salary, outlook, skills, sources and pathways. |
| `/assessment` | Optional questionnaire and local results. |
| `/colleges` | College/program search, filters and sort. |
| `/colleges/[slug]` | Institution overview, programs, faculty, outcomes, reviews and events. |
| `/colleges/[slug]/programs/[programSlug]` | Program-specific eligibility, fees and evidence. |
| `/compare` | Career or institution comparison. |
| `/methodology` | Score formulas, limitations, versions and data coverage. |
| `/dashboard` | Private shortlist and preferences. |
| `/reviews/new` | Verification-gated review submission. |
| `/account/privacy` | Consent, export, correction, deletion. |
| `/institution` | Authorized institution dashboard (P1). |
| `/admin` | Restricted administration and moderation. |

### Landing page layout

1. Navigation: Explore careers, After 10th, Colleges, Compare, Sign in.
2. Hero: “Find your next step after Class 10” with search and assessment CTA.
3. Pathway cards (Science, Commerce, Arts, Diploma, ITI/Vocational).
4. Career discovery section with evidence dates and salary ranges when available.
5. College discovery section grouped by stage and region.
6. How verified reviews and transparent scoring work.
7. Footer: sources, methodology, privacy, contact and correction request.

Target WCAG 2.2 AA; keyboard navigation, visible focus, semantic headings, form errors, accessible chart tables, reduced motion and mobile layouts. Use neutral labels for missing data and uncertainty. Avoid exposing exact locations of students.

## 9. Technical architecture and stack

### Recommended stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js, React, TypeScript | SEO-friendly catalog, responsive application and server rendering. |
| UI | Tailwind CSS, shadcn/ui, Lucide | Reusable, accessible interface components. |
| Charts | Recharts | Salary, trends and review distributions, with accessible text/table alternatives. |
| Backend | Node.js + NestJS (TypeScript) | Modular REST APIs, business rules and role authorization. |
| Database | PostgreSQL + Prisma | Relational data, migrations and transactions. |
| Search | PostgreSQL full-text search + pg_trgm | Search and fuzzy aliases without an additional service. |
| Background work | Redis + BullMQ | Data ingestion, notification jobs and aggregate refresh. |
| Authentication | Managed OIDC provider, server-side sessions | Identity, secure session cookies and MFA for privileged roles. |
| Object storage | S3-compatible private bucket | Temporary proof uploads and restricted source documents. |
| API validation | Zod or NestJS DTO validation | Explicit request schemas and shared contracts. |
| Testing | Vitest, Supertest, Playwright | Unit, integration and end-to-end tests. |
| CI/CD | GitHub Actions, Docker | Repeatable validation, build and deployment. |
| Hosting | Managed Next.js host, container API/worker, managed PostgreSQL/Redis | Portable deployment with secret management and backups. |

Use a modular monolith initially, not microservices. Choose supported versions when scaffolding and pin them with a lockfile. Redis/worker can be introduced when ingestion workload warrants it; core catalog, comparison and scoring should work independently. Keep a same-origin `/api` proxy for secure cookie handling; only the API accesses the database. Do not expose database credentials or privileged service keys to browsers.

```mermaid
flowchart TB
    U[Student / Parent / Reviewer] --> W[Next.js frontend]
    A[Admin / Moderator] --> W
    W -->|HTTPS / same-origin API proxy| API[NestJS modular API]
    API --> AUTH[OIDC identity provider]
    API --> DB[(PostgreSQL)]
    API --> Q[(Redis / job queue)]
    API --> S[(Private object storage)]
    Q --> WORKER[Background worker]
    WORKER --> DB
    WORKER --> S
    SOURCES[Authorized official and licensed sources] --> WORKER
    API --> OBS[Redacted logs and monitoring]
    WORKER --> OBS
```

### Backend modules

`auth`, `users`, `consent`, `institutions`, `programs`, `admissions`, `careers`, `pathways`, `market-data`, `recommendations`, `comparisons`, `reviews`, `verification`, `moderation`, `sources`, `ingestion`, `shortlists`, `admin`, `audit`.

### Non-functional goals (initial targets)

- Catalog p95 API latency < 500 ms under representative pilot traffic, excluding imports.
- Public mobile LCP ≤ 2.5 seconds at the 75th percentile where feasible.
- 99.5% monthly service availability target for the pilot; verify operational capacity before public claims.
- Cursor pagination, cache public catalog only, index common filters, limit query complexity.
- Versioned API, consistent errors, idempotent imports and asynchronous retries.
- Daily encrypted backups; target RPO 24 hours and RTO 8 hours, tested through recovery exercises.

## 10. Database design

Use UUID primary keys, UTC timestamps, foreign keys and appropriate uniqueness constraints. Store money as integer rupees or fixed-precision decimals, not floats. Separate institution identity, campus, program and time-series facts. The following is a proposed logical schema, not an executed migration.

| Table | Key columns and purpose |
|---|---|
| `users` | id, auth_subject unique, role, account_status, created_at; restricted identity data. |
| `consents` | id, user_id, guardian_ref, scope, policy_version, verified_at, revoked_at, status; restricted. |
| `student_preferences` | user_id, interest_tags, subject_preferences, budget_band, preferred_regions, updated_at; optional and consent-gated. |
| `institutions` | id, name, slug, management_type, official_website, external_identifiers, status. |
| `campuses` | id, institution_id, slug, district, city, state, address, institution_type, established_year. |
| `recognitions` | id, campus_id, program_id nullable, authority, category, reference_number, valid_from, valid_to, source_id. |
| `streams` | id, slug, title, description. |
| `careers` | id, slug, title, industry, overview, status. |
| `skills` | id, name, taxonomy_version. |
| `career_skills` | career_id, skill_id, relevance, source_id. |
| `programs` | id, campus_id, stream_id, slug, title, qualification, stage, duration_months, intake, status. |
| `pathways` | id, title, entry_stage, description, source_id. |
| `pathway_steps` | id, pathway_id, sequence, qualification, program_type, prerequisites, duration_months, source_id. |
| `career_pathways` | career_id, pathway_id, source_id. |
| `program_careers` | program_id, career_id, relation_type, source_id. |
| `admission_cycles` | id, program_id, academic_year, eligibility_rules, application_open, application_close, official_url, source_id. |
| `cutoffs` | id, admission_cycle_id, round, category_context, marks_or_rank, metric_type, source_id. |
| `fees` | id, program_id, academic_year, fee_type, amount_inr, period, source_id. |
| `scholarships` | id, title, eligibility, official_url, amount_or_range, valid_until, source_id. |
| `program_scholarships` | program_id, scholarship_id. |
| `faculty_stats` | id, campus_id, program_id nullable, department, year, headcount, mean_experience_years, median_experience_years, qualification_counts, source_id. |
| `placement_stats` | id, program_id nullable, campus_id, cohort_year, scope, graduates, eligible, placed, median_ctc_inr, mean_ctc_inr, highest_ctc_inr, compensation_basis, rate_definition, source_id. |
| `progression_stats` | id, program_id, cohort_year, metric, numerator, denominator, source_id. |
| `events` | id, campus_id, title, type, start_at, end_at, status, description, source_id. |
| `facilities` | id, campus_id, facility_type, availability, description, verified_at, source_id. |
| `salary_observations` | id, career_id, geography, experience_band, year, p25_inr, median_inr, p75_inr, sample_size, pay_basis, source_id. |
| `market_observations` | id, career_id, geography, metric_type, value, unit, observation_period, forecast_horizon, source_id. |
| `sources` | id, url, publisher, title, source_type, published_at, retrieved_at, license_status, quality_tier, checksum. |
| `field_evidence` | id, entity_type, entity_id, field_key, source_id, locator, observed_at, status; validate entity references in service layer. |
| `verifications` | id, user_id, campus_id, program_id nullable, enrollment_period, method, status, expires_at, proof_ref nullable; restricted. |
| `reviews` | id, verification_id unique, user_id, overall_rating, category_ratings, status, published_revision_id, created_at. |
| `review_revisions` | id, review_id, body, overall_rating, category_ratings, submitted_at, moderation_status. |
| `review_reports` | id, review_id, reporter_id nullable, reason, status, created_at. |
| `moderation_actions` | id, review_id or verification_id, moderator_id, decision, reason_code, created_at. |
| `rating_aggregates` | campus_id, program_scope, raw_average, adjusted_average, count, distribution, refreshed_at. |
| `shortlists` | id, user_id, entity_type, entity_id, created_at. |
| `score_snapshots` | id, entity_type, entity_id, comparison_group, methodology_version, score, coverage, confidence, factors, computed_at; public nonpersonal scores only. |
| `institution_claims` | id, user_id, institution_id, authority_proof_ref, status, reviewed_at. |
| `import_runs` | id, source_id, job_key unique, state, record_counts, errors_redacted, started_at, completed_at. |
| `audit_logs` | id, actor_id, action, resource_type, resource_id, reason_code, timestamp; no raw proof or unnecessary personal content. |

### Relationships (core ERD)

```mermaid
erDiagram
    INSTITUTIONS ||--o{ CAMPUSES : has
    CAMPUSES ||--o{ PROGRAMS : offers
    STREAMS ||--o{ PROGRAMS : classifies
    PROGRAMS ||--o{ ADMISSION_CYCLES : has
    PROGRAMS ||--o{ FEES : costs
    CAMPUSES ||--o{ PLACEMENT_STATS : reports
    PROGRAMS o|--o{ PLACEMENT_STATS : scopes
    CAMPUSES ||--o{ FACULTY_STATS : employs
    CAMPUSES ||--o{ EVENTS : hosts
    CAREERS ||--o{ SALARY_OBSERVATIONS : has
    CAREERS ||--o{ MARKET_OBSERVATIONS : has
    CAREERS ||--o{ CAREER_PATHWAYS : connects
    PATHWAYS ||--o{ CAREER_PATHWAYS : connects
    PATHWAYS ||--o{ PATHWAY_STEPS : includes
    PROGRAMS ||--o{ PROGRAM_CAREERS : relates
    CAREERS ||--o{ PROGRAM_CAREERS : relates
    USERS ||--o{ VERIFICATIONS : requests
    CAMPUSES ||--o{ VERIFICATIONS : confirms
    VERIFICATIONS ||--o| REVIEWS : permits
    REVIEWS ||--o{ REVIEW_REVISIONS : has
    REVIEWS ||--o{ REVIEW_REPORTS : receives
    SOURCES ||--o{ FIELD_EVIDENCE : supports
```

Constraints: ratings 1–5; monetary values nonnegative; valid date intervals; unique campus/program slugs within their parent; nonnegative cohort counts and placed ≤ corresponding denominator when defined; unique active scoped enrollment verification; review ownership must match verification ownership. Use a review revision FK and an application transaction to enforce that the published revision belongs to the same review. Add indexes on `(city, institution_type)`, program stage/stream, source dates, cohort year, review moderation state and public search fields. Review and consent tables require restricted access and separate retention rules.

## 11. REST API contract

Base URL: `/api/v1`. Public catalog endpoints require no account. Restricted endpoints require authentication, server-side authorization and appropriate consent/verification. All examples are planned contracts.

| Method | Endpoint | Purpose / access |
|---|---|---|
| GET | `/pathways` | List pathways; public. |
| GET | `/pathways/:slug` | Pathway detail; public. |
| GET | `/careers` | Career search/filter/sort; public. |
| GET | `/careers/:slug` | Career detail and evidence; public. |
| GET | `/careers/:slug/market` | Market and salary observations; public. |
| GET | `/colleges` | Campus and program discovery; public. |
| GET | `/colleges/:slug` | Campus details; public. |
| GET | `/colleges/:slug/programs` | Programs; public. |
| GET | `/programs/:id` | Fees, admissions, outcomes; public. |
| GET | `/colleges/:slug/reviews` | Published verified reviews; public. |
| POST | `/comparisons` | Compare 2–4 public entities; stateless. |
| GET | `/methodology` | Active scoring versions and rules; public. |
| POST | `/recommendations` | Optional server-side matching, only for appropriately consented accounts; guest matching uses shared local scoring code. |
| GET | `/me` | Private account profile. |
| PATCH | `/me/preferences` | Update private preferences. |
| GET/POST | `/me/shortlist` | View/add saved entities. |
| DELETE | `/me/shortlist/:id` | Remove own shortlist item. |
| POST | `/me/verification-requests` | Start scoped verification. |
| POST | `/me/verification-requests/:id/proof-upload` | Issue short-lived restricted upload authorization. |
| POST | `/reviews` | Submit verified review. |
| PATCH/DELETE | `/reviews/:id` | Edit/delete own review. |
| POST | `/reviews/:id/reports` | Report content; rate-limited. |
| POST | `/consent/requests` | Initiate reviewed guardian-consent workflow. |
| POST | `/consent/revoke` | Revoke authorized consent. |
| POST | `/me/export` | Request private data export. |
| DELETE | `/me` | Request account deletion. |
| POST | `/institution/claims` | Request representative access; P1. |
| POST | `/institution/corrections` | Submit evidence-backed correction; P1. |
| POST | `/admin/imports` | Create authorized ingestion job. |
| PATCH | `/admin/reviews/:id/moderation` | Moderate with recorded reasons. |
| PATCH | `/admin/verifications/:id` | Scoped verification decision. |
| POST | `/admin/catalog/:entity/publish` | Approve validated staged data. |

### Example query

```http
GET /api/v1/colleges?city=Pune&stage=post_10_diploma&maxAnnualTuitionInr=80000&sort=fit&limit=20
```

`sort=fit` requires valid matching criteria; otherwise fall back to a disclosed default sort. For guests, use a public nonpersonal score or local reranking with disclosed criteria. Explicitly distinguish annual tuition from total cost.

### Example response — entirely synthetic, not a real college

```json
{
  "data": [{
    "id": "demo-program-001",
    "collegeName": "Example Polytechnic",
    "stage": "post_10_diploma",
    "program": "Example Diploma Program",
    "annualTuitionInr": 48000,
    "facultyMeanExperienceYears": 9.5,
    "placement": {
      "cohortYear": 2025,
      "graduates": 100,
      "placed": 70,
      "placementRate": 0.7,
      "denominator": "graduates",
      "medianCtcInr": 320000,
      "meanCtcInr": null
    },
    "rating": { "average": 4.2, "verifiedCount": 18 },
    "eligibilityStatus": "check_requirements",
    "fit": { "score": 78, "coverage": 0.85, "confidence": "medium", "version": "1.0-demo" },
    "isDemo": true
  }],
  "meta": { "nextCursor": null, "methodologyVersion": "1.0-demo" }
}
```

Production responses include field evidence IDs and dates; demo responses must never appear as verified data. Return `null` for unknown numerical values and explicit applicability state for not applicable. Response error example: `{"error":{"code":"VALIDATION_ERROR","message":"Invalid filter","requestId":"req_demo"}}`. Use 400, 401, 403, 404, 409, 422, 429 and 500 appropriately. Generate OpenAPI documentation, request/response validation, and pagination limits.

## 12. Data sources and ingestion

The largest dependency is credible data, not the frontend. Do not promise comprehensive coverage or a live API where none is available. Obtain permission or use published/licensed downloads in accordance with terms; public visibility is not blanket permission to scrape or republish.

| Source | Intended use |
|---|---|
| [Maharashtra FYJC admissions](https://mahafyjcadmissions.in/) | Junior college discovery, admissions, cutoffs and stream information where published. |
| [DTE Maharashtra](https://dte.maharashtra.gov.in/) | Diploma and technical admission resources. |
| [DVET Maharashtra](https://www.dvet.gov.in/) | ITI/vocational information; confirm current official admission links. |
| [AISHE institution directory](https://dashboard.aishe.gov.in/hedirectory/) | Higher education institutional identifiers and directory reconciliation. |
| [UGC](https://www.ugc.gov.in/) / [AICTE](https://www.aicte-india.org/) | Applicable institution/program recognition; verify exact scope and validity. |
| [NIRF](https://www.nirfindia.org/) | Category/year-specific rankings and submitted outcome data, including median pay for reported cohorts. Not universal coverage or independent verification of every submitted field. |
| [National Career Service](https://www.ncs.gov.in/) | Career information and authorized labor-market resources where available. |
| [MoSPI](https://www.mospi.gov.in/) | Published labor-force indicators, including PLFS; not necessarily role-specific pay or hiring forecasts. |
| [WEF Future of Jobs reports](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) | Employer survey outlook and skill trends; store edition, geography and forecast horizon. Global survey trends are not automatically Indian salary or hiring forecasts. |
| Official institution disclosures | Program fees, faculty reports, events, placement records and facilities. Label institution-reported claims. |
| Licensed salary/job datasets | Comparable compensation and hiring demand, only with valid usage rights and adequate samples. |
| Verified student submissions | Subjective experience, not proof of objective salary or accreditation claims. |

### Source hierarchy and labels

For each field, prefer the applicable regulator or admission authority, then documented official disclosures and licensed evidence. Show `official-source`, `institution-reported`, `licensed-survey`, `verified-student-opinion`, `unverified`, `stale`, `conflicting`, `not-available` or `not-applicable` as appropriate. These are evidence states, not blanket guarantees. Preserve conflicting observations and investigate; do not silently overwrite material differences.

### Data pipeline

```mermaid
flowchart LR
    A[Allowed CSV/API/manual entry] --> B[Staging]
    B --> C[Schema and range validation]
    C --> D[Institution/program matching]
    D --> E[Deduplicate and normalize units]
    E --> F[Evidence and anomaly checks]
    F --> G[Human review]
    G --> H[Publish versioned records]
    H --> I[Refresh cache and scores]
    F --> J[Quarantine invalid records]
```

Each import stores source URL, publication date, acquisition timestamp, field locator, license status and checksums where appropriate. Reconcile campuses by official identifiers, not name alone. Validate year, currency, scope, fee period, and metric definitions. Never ingest private student contact lists or fabricate missing data. For PDF reports, review extracted tables against the original documents before publishing.

### Refresh policy (targets, subject to source publication)

| Dataset | Refresh target |
|---|---|
| Admissions and cutoffs | Weekly during active admission cycles; mark expired dates. |
| Fees and faculty | Each academic year and upon documented changes. |
| Placements | On cohort disclosure; check quarterly for new reports. |
| Career market and salary data | Quarterly checks; annual or source-specific publication updates. |
| Events | Weekly where authorized; separate planned/completed/cancelled events. |
| Reviews | On approved publish, edit, withdrawal or verification revocation. |

Use queue retries, backoff, idempotency keys and a dead-letter path; require manual approval for high-impact changes. Source refresh does not mean new data exists. Mark stale records visibly using dataset-specific thresholds and provide correction requests.

## 13. Security, privacy and trust

Students after Class 10 are often minors. Public browsing and local-first assessments are essential, not optional extras.

### Child and student privacy

- Design for applicable Indian data protection requirements, including the DPDP Act 2023 and DPDP Rules 2025. Review commencement dates, exemptions and obligations with qualified counsel before launch; this README is not a legal compliance certification.
- Treat users under 18 as children for the DPDP design. Obtain required verifiable parental/guardian consent before processing children's personal data, where applicable. Do not assume an education exemption applies to a commercial discovery service.
- Use minimal age-band screening and a legally reviewed consent provider/flow before creating a child profile, cloud assessment or review. If this is not implemented, keep child-facing features local/guest-only and disable account-dependent collection.
- Avoid behavioral monitoring, targeted advertising, public minor profiles, private messaging and collection of precise location or school section.
- No public personal emails, phone numbers or verification documents. Use coarse region preferences only.
- Clear privacy notice, data export, correction, deletion, consent withdrawal and complaint process. Propagate deletion to caches, vendors and backups according to a documented schedule.
- Use aggregate operational metrics without tracking identifiable children. Minimize IP retention and avoid analytics SDKs or session replay that capture assessment inputs.
- No real proof uploads or real accounts in demos before privacy/security review.

Official reference: [MeitY](https://www.meity.gov.in/) and [PIB summary of DPDP Rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&lang=2&reg=3).

### Application security checklist

- HTTPS everywhere; Secure, HttpOnly, SameSite session cookies; CSRF tokens/origin checks for state changes.
- Managed OIDC with PKCE, short session lifetimes, secure rotation/revocation; MFA for admin/moderator roles.
- Server-side role-based access control and ownership checks on every restricted resource; deny by default.
- Schema validation, parameterized queries, sanitized review rendering, CSP and rate limits.
- Private uploads with short-lived authorization, size/type checks, malware scan, isolated storage, least privilege and no public ACL.
- Encryption at rest and in transit, secrets manager, separate dev/staging/prod credentials, minimal database privileges.
- Restricted verification access with audit trails; no raw proof or user tokens in logs. Define deletion windows (proposal: remove raw proof within seven days of a final decision; review legal exceptions).
- Dependency scanning, security headers, SSRF safeguards for any source fetching, secure backups and incident response.
- Human moderation, abuse reporting and appeal workflow, and periodic tests for fake/incentivized reviews.
- Do not sell identifiable student data. Paid institution services must never influence rankings or review moderation.

## 14. Repository structure

Proposed pnpm workspace (create these files during implementation):

```text
college-compass/
├── apps/
│   ├── web/                      # Next.js frontend
│   │   ├── app/                  # Pages and route layouts
│   │   ├── components/           # UI, cards, charts, filters
│   │   ├── features/             # Careers, colleges, assessment
│   │   ├── lib/                  # API client, session, formatting
│   │   └── public/
│   ├── api/                      # NestJS REST API
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   ├── common/           # Guards, pipes, filters
│   │   │   └── main.ts
│   │   └── test/
│   └── worker/                   # Background ingestion and jobs
├── packages/
│   ├── db/                       # Prisma schema, migrations, seed
│   ├── contracts/                # Shared API types and validators
│   ├── scoring/                  # Pure, versioned ranking logic
│   ├── ui/                       # Shared components
│   └── config/                   # TypeScript, lint configuration
├── data/
│   ├── fixtures/                 # Clearly labeled synthetic data
│   └── import-templates/         # CSV schemas (no private data)
├── docs/
│   ├── architecture.md
│   ├── methodology.md
│   ├── data-dictionary.md
│   ├── privacy-and-retention.md
│   └── api.md
├── infra/
├── .github/workflows/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 15. Local development and deployment

The following commands are the **intended developer workflow after scaffolding**. This README alone does not provide an executable application. Implement root scripts and Docker Compose services to match the commands; commit an example environment file without secrets.

### Prerequisites

Supported Node.js LTS, pnpm, Git, Docker with Compose, and a test OIDC configuration. Production also requires authorized data sources and a reviewed consent/verification workflow.

```bash
# Clone once the repository exists (replace OWNER with your GitHub username)
git clone https://github.com/OWNER/college-compass.git
cd college-compass
pnpm install --frozen-lockfile
cp .env.example .env
# Local database and Redis services
docker compose up -d postgres redis
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Proposed scripts: `dev` starts web/API/worker, `db:generate` generates Prisma client, `db:migrate` applies local development migrations, `db:seed` loads synthetic fixtures, `lint`, `typecheck`, `test`, `test:e2e`, `build`. Use a separate production migration script based on reviewed deploy migrations, not a development migration command. Run destructive commands only against disposable databases.

### Example environment variables

```dotenv
NODE_ENV=development
WEB_ORIGIN=http://localhost:3000
API_PORT=4000
NEXT_PUBLIC_API_BASE=/api/v1
API_INTERNAL_URL=http://localhost:4000
DATABASE_URL=postgresql://compass:LOCAL_PASSWORD@localhost:5432/college_compass
REDIS_URL=redis://localhost:6379
OIDC_ISSUER_URL=
OIDC_CLIENT_ID=
OIDC_CLIENT_SECRET=
SESSION_SECRET=
OBJECT_STORAGE_ENDPOINT=
OBJECT_STORAGE_BUCKET=
OBJECT_STORAGE_ACCESS_KEY=
OBJECT_STORAGE_SECRET_KEY=
DEMO_MODE=true
```

Replace placeholders with local-only values and match Docker Compose credentials. Validate configuration at startup. Only explicitly public values may use `NEXT_PUBLIC_`; keep secrets server-side. Disable proof uploads and real user registration in demo mode. Expected local URLs: web `http://localhost:3000`, API `http://localhost:4000/api/v1`, Swagger `http://localhost:4000/docs` (restricted/disabled in production as needed).

### Deployment plan

- Host web on a managed Next.js-compatible platform and API/worker on a managed container service, with managed PostgreSQL, Redis and private object storage in an approved region.
- CI checks: lockfile install, lint, typecheck, unit/integration tests, build, dependency scan and migration review.
- Deploy to staging, run smoke tests, verify data and privacy controls, then approve production release. Use backward-compatible migrations and tested rollback/recovery.
- Configure domain, TLS, same-origin API proxy, OIDC redirect URIs, secrets, storage access rules, monitoring and backup policies.
- Set budget alerts and rate limits; verify vendor data processing terms and residency/transfer obligations. Avoid publishing real student data in previews.

## 16. Testing and release criteria

| Test level | Cases |
|---|---|
| Unit | Score formulas, missing data, normalization, date/fee conversion, eligibility, review aggregation. |
| Integration | API schema, DB constraints, role access, consent enforcement, duplicate reviews, import retries. |
| E2E | Browse → career → pathway → college → compare → shortlist; verified reviewer/moderator lifecycle. |
| Security | Unauthorized object access, role escalation, malicious review content, upload abuse, CSRF, session revocation. |
| Data quality | Duplicates, conflicting cohorts, source links, impossible rates, stale facts, demo isolation. |
| Accessibility | Keyboard, contrast, screen-reader navigation, charts and form errors. |
| Privacy | Guest local-first flow, no unauthorized child data, consent revocation, deletion and redacted logs. |
| Performance | Catalog filters, p95 latency, responsive rendering and cache behavior. |

### MVP definition of done

- [ ] Search and detail pages work on mobile and desktop.
- [ ] Each published material fact has a valid source and observation period or a clear unavailable state.
- [ ] Class 10 immediate routes are separated from later degree routes.
- [ ] Comparison prevents incompatible salary/placement interpretations.
- [ ] Ranking methodology is visible, reproducible, tested and includes missing-data treatment.
- [ ] Only verified, approved reviews affect public ratings; count/rating updates on withdrawal or revocation.
- [ ] Privacy-safe guest experience and no real child account data until consent safeguards are reviewed and implemented.
- [ ] Access controls, retention policies, reporting and audit logs are tested.
- [ ] Pilot data quality has passed manual review; all synthetic records are conspicuously labeled or isolated.
- [ ] CI, staging, backups and rollback procedure are operational.

## 17. Development roadmap

Suggested eight-week solo-developer MVP plan, assuming limited regional scope and data available for the pilot. This is an estimate, not a delivery commitment; real-data verification and child privacy review may extend it.

| Phase | Deliverables |
|---|---|
| Week 1 — Foundation | Requirements, wireframes, workspace, database schema, seed fixtures, lint/CI. |
| Week 2 — Catalog | Institution/program API, admin CRUD, sources, public search and detail pages. |
| Week 3 — Careers | Streams, career profiles, roadmap relationships, market/salary observations. |
| Week 4 — Comparison | Filters, compare screen, local assessment and transparent scoring. |
| Week 5 — Trust | Auth, RBAC, verification/moderation workflow using synthetic data, consent design. |
| Week 6 — Data | Authorized imports, Pune/Maharashtra validation, review aggregates, correction workflows. |
| Week 7 — Quality | Integration/E2E/security tests, accessibility, performance and privacy checks. |
| Week 8 — Pilot | Staging, deployment, curated content, feedback and documented release gates. |

MVP backlog: P0 catalog, evidence, comparison, pathways, local assessment, scoring, administrative controls and moderation; P1 account sync after consent readiness, institution self-service, scholarships and deadline features; P2 multilingual assistant, expanded datasets, enhanced analytics and additional regions.

## 18. Success metrics and business model

### Metrics

Track aggregate catalog coverage, percentage of sourced facts, age of evidence, search success, comparison completion, reported data errors, verified review count, moderation turnaround, accessibility defects and reliability. Evaluate recommendation quality through voluntary feedback and expert review without tracking identifiable minors. Do not optimize solely for time on site or clicks; prioritize informed decisions and trust.

### Sustainable business options (after MVP)

- Free core career discovery, evidence, comparison and reviews.
- Institution-paid tools for managing documented information and aggregate reporting, clearly separated from ranking.
- Optional institutional subscriptions or partnerships with appropriate transparency.
- No sale of student data, no targeted advertising to minors, no paid placement inside organic rankings, no pay-to-remove reviews, and no misleading guarantees.

Start with a low-cost deployment, small dataset and manual evidence curation. Costs depend on infrastructure, identity/consent services, moderation and licensed datasets. Obtain quotes and review data rights before budgeting; no vendor prices are assumed here.

## 19. Risks and limitations

| Risk | Mitigation |
|---|---|
| Missing or inconsistent college data | Field-level evidence, manual review, unavailable states and confidence indicators. |
| Misleading high package claims | Cohort-specific median, comparable definitions, highest package context only. |
| Changing job market | Dated forecasts, refresh rules, uncertainty, multiple career alternatives. |
| Fake reviews | Scoped enrollment verification, uniqueness, moderation, audit and appeals. |
| Ranking bias | Comparable groups, documented weights, adjustable fit, fairness testing and correction mechanisms. |
| Children's privacy | Local-first browsing, reviewed consent, restricted features and minimal collection. |
| Limited data licenses | Source agreements, approved imports and no unauthorized scraping. |
| Operational complexity | Modular monolith, limited pilot, gradual automation and tested recovery. |

**Disclaimer:** College Compass is an educational decision-support tool, not an admissions authority or employment guarantee. Scores reflect an explicit methodology and available evidence, not a student's inherent ability or guaranteed future income. Always confirm current requirements, costs and deadlines with official institutions. The weights, stack, targets and roadmap in this document are proposals; validate them with stakeholders and representative data before release.

## 20. Contributing and license

Proposed contribution workflow: open an issue describing the feature or data correction, create a feature branch, add tests and documentation, run CI, and submit a pull request. Do not commit credentials, identity proofs, student personal data, proprietary datasets or unlicensed media. Require review of changes to scoring methodology, consent, moderation and data pipelines.

Suggested code license: MIT, subject to project owner approval. Add a `LICENSE` file only after that decision. Third-party data, logos and content retain their own licensing terms; an open-source code license does not grant rights to republish them.

---

**College Compass — Making education choices clearer, one student at a time.**
