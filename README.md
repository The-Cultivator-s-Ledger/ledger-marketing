# The Cultivator's Ledger — Website and Knowledge Workspace

The working repository for The Cultivator's Ledger public website and its publishing and knowledge-development system.

It contains the website, company publishing standards, educational resources, research documentation, tool specifications, and materials being developed for eventual publication.

The company's canonical internal document — mission, philosophy, and founder operating rules — lives with the application in `CultivatorsLedger/docs/01 - Founder Manual/`. Do not duplicate it here.

## Current State

The existing public website is a single static page, live at [cultivatorsledger.com](https://cultivatorsledger.com).

The approved direction is to transition to a structured, content-driven website using Astro, TypeScript, Markdown, and Astro Content Collections. The site will be statically generated and deployed through GitHub Actions to GitHub Pages.

This migration is in progress. Until it is complete, the existing live website remains the production site.

The application is developed and deployed from a separate repository. This repository is responsible for the company's public website and knowledge-publishing system, not the application itself.

The website must accurately represent the application's actual state. The application has been described as being in early alpha; do not imply that planned capabilities are already available. See D-005 in the decision log.

## Architecture

The website will provide distinct destinations for:

- **Company** — identity, purpose, principles, and contact information.
- **Knowledge** — accessible educational explanations and technical references.
- **Research** — deeper examinations of published evidence, methodologies, uncertainty, and open questions.
- **Tools** — calculators and practical interactive resources.
- **Technology** — engineering projects, hardware, measurement systems, and technical development.
- **Software** — information about The Cultivator's Ledger application.

These are architectural capabilities, not a requirement to publish empty sections. Public navigation and pages should reflect useful content that actually exists.

### Technical direction

- Astro with TypeScript.
- Markdown and Astro Content Collections for structured editorial content.
- Static site generation.
- Custom CSS and minimal client-side JavaScript.
- GitHub Actions for production deployment to GitHub Pages.
- Existing custom domain: `cultivatorsledger.com`.
- No CMS or additional frontend framework unless a demonstrated need justifies one.

Avoid unnecessary dependencies and complexity. Interactive functionality should be introduced selectively.

## Repository Structure

```text
ledger-marketing/
├── index.html                  # Existing website during migration
├── CNAME                       # Existing custom domain configuration
├── README.md                   # Repository documentation
│
├── docs/
│   ├── decision-log.md         # Binding company and website decisions
│   ├── company-standards/      # Editorial and publishing policies
│   └── resource-templates/     # Authoring and tool specification templates
│
├── content/
│   ├── drafts/                 # Working educational resources
│   └── published/              # Approved publication-ready resources
│
├── research/                   # Research notes, sources, methods, findings
│   └── vpd/
│
├── tools/                      # Calculator and technical tool documentation
│   └── vpd/
│
├── src/                        # Astro website source (to be established)
├── public/                     # Static assets and deployment files (to be established)
└── .github/
    └── workflows/              # Build and deployment automation (to be established)
```

The structure will evolve as the website is implemented. Do not create unnecessary directories or placeholder content merely to match this outline.

## Content Ownership and Publishing

The `content/` directory is the authoritative editorial workspace for educational resources.

- `content/drafts/` contains material under development.
- `content/published/` contains resources approved for publication.
- Research notes, source material, and working findings belong in `research/`.
- Tool methodologies and specifications belong in `tools/`.

The website should consume approved content from this workspace rather than maintain independent copies. A single resource should not need to be edited in multiple locations.

Working drafts, incomplete research, and unapproved material must never be published automatically.

Publication requires editorial approval under the standards in `docs/company-standards/`.

## Editing and Quality Standards

1. **Accuracy:** Claims about the application, research, and tools must match the available evidence and actual implementation.
2. **Transparency:** Identify sources, methodologies, assumptions, limitations, uncertainty, and relevant conflicts of interest.
3. **Design continuity:** Preserve the existing visual identity and accessibility improvements. A framework migration does not authorize an unnecessary redesign.
4. **Accessibility:** Maintain semantic heading order, keyboard navigation, visible focus states, appropriate contrast, and reduced-motion support.
5. **Responsive design:** Test narrow mobile widths as well as desktop layouts.
6. **Documentation:** Record binding architectural and company decisions in `docs/decision-log.md`.
7. **Dependencies:** Add dependencies only when their benefits justify the maintenance and complexity they introduce.
8. **Publication control:** Review content and generated pages before production deployment.

## Local Development

The existing static page can be previewed with:

```sh
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

Once the Astro migration is implemented, use the project's documented package scripts for installation, local development, building, and previewing the generated site. Keep those instructions accurate as the implementation evolves.

## Deployment

Production hosting will remain GitHub Pages at `cultivatorsledger.com`.

The new deployment process will build the Astro site and publish its generated static output through GitHub Actions.

The existing custom domain must be preserved during migration. The deployment output must include the required domain configuration.

Do not replace the production website with an incomplete implementation. Develop and test on a separate branch, verify the generated site and deployment configuration, and review the result before merging and releasing to production.

## Deliberately Deferred

The following are future capabilities, not current commitments or reasons to publish empty sections:

- Large-scale technical reference library.
- Original research programmes and collaborative datasets.
- Hardware and engineering projects.
- Structured experimental contributions.
- Contributor and community programmes.
- Advanced analytics.
- Content management system.

Introduce these capabilities when there is a practical need, sufficient content, and a clear plan for maintaining quality.