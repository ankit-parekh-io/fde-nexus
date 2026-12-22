# FDE Nexus — Zero to Forward Deployed

![FDE Nexus — Code. Customers. Impact.](fde-nexus.svg)

[![License: MIT](https://img.shields.io/badge/license-MIT-3DDC97.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-3DDC97.svg)](CONTRIBUTING.md)

A free, open-source field guide to becoming a **Forward Deployed Engineer (FDE)** — the engineers who embed with customers, untangle their data and politics, and ship production software that changes a real business outcome.

It starts from zero with what the job actually is, then walks you along a route of stations tailored to your experience level. Each station tells you what to learn (with vetted resources), where to practice (hands-on labs) and what to build (portfolio projects). It ends with a rehearsed interview loop for the company you're targeting.

**[Open the interactive guide](https://ankit-parekh-io.github.io/fde-nexus/)** · [Start here: zero to FDE](docs/guides/START_HERE_ZERO_TO_FDE.md) · [Run locally](#run-it-locally).

## What's inside

### The journey

| Station | What happens there |
| --- | --- |
| **00 · Orientation** | Thirteen short reads with knowledge checks: what an FDE does, FDE vs SWE / SA / consultant, a week in the field, the five pillars, the starter toolkit, starting from zero, communication frameworks, your first 90 days, field triage, proving impact, how enterprises buy software, working sustainably, and how to use the guide. |
| **01–06 · Your track** | Week-by-week milestones for your level — Associate (0–2 YOE), Mid (2–5), Senior (5–9), Staff / Field CTO (10+), or role transitioner. Each milestone names the proof artifact to produce. |
| **GO · The Loop** | Rehearse your target company's interview: playbook, simulations, story bank, timed decomps and a full mock loop. |

Progress, XP, ranks, notes and stories are saved in your browser. There are no accounts and nothing is sent anywhere.

### Labs

- **Portfolio projects** — 10 mini-deployments (data explorer, messy ingestion, SSO + RBAC, air-gapped bundle, grounded RAG with evals, MCP server, streaming, decomp write-up, incident drill, exec demo), each with a customer brief and trackable acceptance criteria.
- **Decomp drill** — 12 prompts across industries, a 45-minute clock, a five-phase scaffold with hints, a mid-drill twist, a self-review rubric, and Markdown export.
- **Field simulator** — four branching client crises with live trust, integrity and velocity meters.
- **Story bank** — eight behavioral prompts every FDE loop asks, in STAR form, exportable as Markdown.
- **Skill diagnostic** — 15 scenario questions across five pillars, a radar of your strengths, a recommended track and resources for your weakest area.
- **Decomp cases** — 5 end-to-end architectures with entity models, ingestion, writeback and trade-offs.
- **Question bank** — 30 prompts across eight categories with model answers, red flags and follow-up probes.

### Field guides

Thirteen long-form manuals in [`docs/guides/`](docs/guides/), also linked from the Library page:

- **[Start here: zero to FDE](docs/guides/START_HERE_ZERO_TO_FDE.md)** — The full curriculum from no coding experience to interview-ready: a prerequisites self-check, six phases with proof artifacts and exit checkpoints, honest time estimates, a weekly study rhythm, and how learners stall.
- **[Software Fundamentals & Velocity](docs/guides/SOFTWARE_FUNDAMENTALS_AND_VELOCITY.md)** — One language deeply, the CS that shows up on the job, Git on customer repos, an API from a blank folder, pragmatic testing, reading an unfamiliar codebase in an hour, and debugging.
- **[Cloud Deployment & Operations](docs/guides/CLOUD_DEPLOYMENT_AND_OPERATIONS.md)** — SaaS vs BYOC vs on-prem, kubectl in the first hour, Helm, Terraform, cloud networking, CI/CD and supply chain, observability, upgrades and rollbacks, field incidents and postmortems, and pilot cost.
- **[Business Acumen & Domains](docs/guides/BUSINESS_ACUMEN_AND_DOMAINS.md)** — How enterprises buy software, pilot success criteria, value math, compliance regimes (SOC 2, HIPAA, PCI DSS, FedRAMP, ITAR…), and primers for eight industries.
- **[Decomposition Playbook](docs/guides/DECOMPOSITION_PLAYBOOK.md)** — A 6-phase structured blueprint for turning vague customer problems into working systems, with whiteboard time management and failure twists.
- **[Enterprise Data & Integration](docs/guides/ENTERPRISE_DATA_AND_INTEGRATION.md)** — CDC (Debezium), Spark performance tuning and skew handling, DuckDB local analysis, and probabilistic entity resolution.
- **[Air-Gap, Security & Networking](docs/guides/AIRGAP_SECURITY_AND_NETWORKING.md)** — Deploying into zero-internet customer networks, surviving TLS-inspection proxies, SAML 2.0 vs OIDC, and offline container bundles.
- **[Applied AI in Enterprise](docs/guides/APPLIED_AI_IN_ENTERPRISE.md)** — Production RAG, layout-aware parsing, hybrid search, Model Context Protocol (MCP) tool design, and CI eval harnesses.
- **[Client Diplomacy & Field Survival](docs/guides/CLIENT_DIPLOMACY_AND_SURVIVAL.md)** — Discovery interviewing (The Mom Test in enterprise), executive readouts (Minto Pyramid), scope negotiation, and the 24-hour bad news rule.
- **[Interviews & Career](docs/guides/INTERVIEW_AND_CAREER.md)** — Reading job posts, an FDE-shaped résumé and portfolio, every interview round, 4- and 8-week final-prep plans, mock interviews, offers, and the career ladder.
- **[Self-Assessment & Feedback](docs/guides/SELF_ASSESSMENT_AND_FEEDBACK.md)** — Beginner / job-ready / senior rubrics for all five pillars, review checklists, getting feedback when learning alone, and an interview-readiness check.
- **[Lectures, Talks & Reading List](docs/guides/RECOMMENDED_MEDIA.md)** — University lecture series (Harvard CS50, MIT, CMU), full courses, conference talks, articles and books, every link checked.
- **[Glossary](docs/guides/GLOSSARY.md)** — 130 business, data, AI, infrastructure and security terms in plain English.

### Library

152 vetted resources — university lecture series, beginner programming courses, official docs, books, tools, conference talks and engineering articles — grouped by skill and level (Start, Core, Deep). The link checker uses YouTube oEmbed to catch deleted videos.

### Playbooks

Interview loop stages, decomp formulas, red flags and sample questions for Palantir, Databricks, Scale AI, OpenAI & Anthropic, and Snowflake.

### Opportunity Radar

Discover curated employer job postings at [Opportunity Radar](https://ankit-parekh-io.github.io/fde-nexus/#/careers).
Filter by region, requested experience and remote listing, then explore up to two links per batch.
This is a static catalog, not a live job search or employee referral service. GitHub support is optional.

Maintainers: the dependency-free discovery engine uses the 16 candidate public ATS boards
in `scripts/job-employers.mjs`. Opportunity Radar V3 fetches the same-origin
`src/data/opportunities.json` snapshot when Discover is clicked; Next Signals
paginates locally. The previous JavaScript catalog is a fixed offline fallback,
not the current publication target. Individual postings expire after 14 days.

### Daily manual refresh (recommended)

Open [Actions → Refresh FDE Opportunities](https://github.com/ankit-parekh-io/fde-nexus/actions/workflows/refresh-fde-opportunities.yml)
and choose **Run workflow**, branch **main**.

- **preview** (default): collect and validate, with no repository or Pages writes.
- **publish**: collect, validate, compare-and-swap the canonical JSON on main,
  explicitly request a Pages build, and verify the exact public snapshot.
- **redeploy**: request a build of the existing main catalog and verify it,
  without recollecting jobs or creating another catalog commit.

Run preview once, then use publish each morning. Check the Actions job summary
for source failures, commit evidence, and public deployment verification.
The workflow has no cron, push, or pull-request trigger; runs use a standard
Ubuntu runner, are serialized, and time out after 20 minutes. No external
scheduler, additional service, or personal access token is needed for this path.

Prerequisites: Actions must be enabled for this repository by the maintainer;
the built-in workflow token must be allowed Contents and Actions write access and Pages read access;
and the existing Pages source must be **GitHub Actions**.
Do not bypass branch protection. No Pages settings are changed by the workflow.

If a catalog commit succeeds but deployment fails, inspect the Pages build and
run **redeploy** instead of publishing another snapshot. If direct publication
is denied, retain the existing catalog and use the reviewed local data PR
process. If the built-in token cannot request a Pages build, an authorized
maintainer can request it explicitly with:

```bash
gh workflow run pages.yml -R ankit-parekh-io/fde-nexus --ref main
```

Then verify the public catalog against main. No success is reported by the
workflow until the exact expected public JSON is observed.

### Optional continuous discovery and publication


- `npm run jobs:refresh -- --dry-run`: preview against the local snapshot.
- `npm run jobs:refresh`: update the local JSON snapshot atomically for review.
- `npm run jobs:sync`: preview against the canonical main-branch snapshot.
- `npm run jobs:sync -- --publish`: refresh and publish only the JSON file to
  main through the GitHub Contents API, using its current blob SHA.
- `npm run jobs:schedule -- --publish`: run immediately and at the next six-hour
  UTC boundaries (00:00, 06:00, 12:00, 18:00), without overlap within the process.

The last two publishing commands require an environment variable
`FDE_CATALOG_TOKEN` supplied securely by an approved always-on Node.js 26+
host. Use a fine-grained token scoped to this repository, with Contents
read/write only. Never commit the token or expose it in browser code.
Do not bypass branch protection: if direct data publication is disallowed,
use the reviewed local catalog PR process instead.

The refresh requires at least 75% successful sources. A large source that
loses over half of its postings is quarantined, and a catalog that shrinks
by over half is rejected. Failed source observations keep their old dates.
Exit 0 means complete; 2 means partial but above the quality threshold;
1 means fatal or blocked. No blind retry on publication failure. A successful
API response confirms a main-branch data commit, not a successful Pages
deployment. Verify the public JSON endpoint and catalog timestamp after
the initial publication and monitor scheduler logs. Keep the existing Pages
deployment configuration unchanged; no Actions activation is included.

The scheduler is opt-in and needs an existing running host/process supervisor.
No service, token, paid resource, or scheduler has been provisioned by this PR.
An n8n Schedule Trigger on an existing host can instead run
`npm run jobs:sync -- --publish` every six hours from the repository checkout.

V3 adapts MIT-licensed ATS text normalization from
[ats-jobs](https://github.com/ctriolab/ats-jobs) and first-observation
retention from [job-board-aggregator](https://github.com/Riley-Dorrington/job-board-aggregator).
The scheduled snapshot pattern is inspired by
[cf-workers-joh](https://github.com/zmxv/cf-workers-joh).
See [third-party notices](THIRD-PARTY-NOTICES.txt). No upstream restricted
company datasets, infrastructure identifiers or force-push deployment code
are reused.

## Run it locally

No runtime dependencies — plain HTML, CSS and ES modules. Dev dependencies are only for linting and tests.

```bash
git clone https://github.com/ankit-parekh-io/fde-nexus.git
cd fde-nexus
npm ci
npm start            # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm start` | Serve the site locally on port 5173 |
| `npm run lint` | Lint JavaScript, CSS, HTML and Markdown |
| `npm test` | Validate content data and run unit tests |
| `npm run test:e2e` | Run Playwright browser tests, including accessibility checks (run `npx playwright install chromium` once first) |
| `npm run test:all` | Lint plus every test |
| `npm run check:links` | Check every Library link and every external link in the guides still loads |

Routes are hash-based and deep-linkable, e.g. `#/journey`, `#/library?t=ai`, `#/labs/projects/p-rag`, `#/labs/decomp/d3`, `#/playbooks/palantir`.

The site uses a strict Content Security Policy that allows scripts from the site itself and blocks inline scripts.

## Contributing

**Learning with the guide?** Tell us what confused you or what's missing with a [Learner feedback issue](https://github.com/ankit-parekh-io/fde-nexus/issues/new). That feedback decides what gets improved next.

Contributions are very welcome — especially content from people who do this work. Good places to start:

- Add a Library resource you learned from
- Write a question in the style you were asked (in your own words)
- Add a decomp prompt from an industry you know
- Correct an outdated company playbook detail

Read the [contributing guide](CONTRIBUTING.md) for the content format and quality bar, and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) if you're changing code. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Never submit interview material covered by an NDA or that a company asked candidates to keep confidential.

## Project layout

```text
index.html            App shell
styles/               Design tokens and components (dark + light)
src/main.js           Router, views, actions
src/lib/              Pure logic: XP, ranks, scoring, drill clock, station topic matching
src/data/             All content — lessons, tracks, library, labs, questions, playbooks
scripts/              Content validator and link checker
tests/unit/           Node test runner: logic, content guardrails, dev server
tests/e2e/            Playwright: every route, progress, mobile, accessibility
docs/                 Architecture notes and the field guides (docs/guides/)
```

## Related projects

- [Contributor Ops](https://github.com/ankit-parekh-io/contributor-ops) — Find open-source issues, prepare pull requests, and turn contributions into portfolio evidence.
- [Angular AI Copilot Starter](https://github.com/ankit-parekh-io/angular-ai-copilot-starter) — Explore streaming chat, RAG source cards, tool calls, action approvals, and mock MCP tools.
- [ngx-copilot-platform](https://github.com/ankit-parekh-io/ngx-copilot-platform) — Explore an Angular copilot SDK, a Next.js RAG backend, and Supabase vector search.

## Support

If this guide helped you, [star the repository on GitHub](https://github.com/ankit-parekh-io/fde-nexus) or share it with someone preparing for an FDE role.

## Disclaimer

This is an independent community project. It is not affiliated with, endorsed by, or sponsored by any company named in it. Company names are used only to describe publicly known roles and interview formats, which change over time. Compensation figures are approximate. Always confirm details with the company's official careers pages.

## License

[MIT](LICENSE) © Ankit Parekh and upstream contributors. See the license for copyright notices.
