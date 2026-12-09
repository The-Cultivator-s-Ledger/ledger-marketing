# Decision log

Binding decisions for the public website. Append new entries at the end; amend
an entry only by adding a superseding entry that references it. Dates are the
date of the decision, not the date of the edit.

## D-001 — One name for company and application

**2026-12-09 · accepted**

- **Company:** The Cultivator's Ledger
- **Application:** The Cultivator's Ledger
- **Retired:** CultivationOS (was used only on the marketing site)

The name "CultivationOS" did not appear in the application's documentation or
source, and created a third identity alongside the company name and the domain.
It is removed from all public copy. A separate product name may be reintroduced
only if a genuine need arises (a second product, a platform tier, or a licensable
line); until then the shared name is deliberate.

**Consequences.** The name reads more like a tool than a company, so the company
identity must be carried by content — mission, standards, corrections policy —
rather than by the name. Technical identifiers (repository names, GitHub
organisation, domain) are unchanged; brand presentation and technical
identifiers are allowed to differ.

## D-002 — Hold the line on site scope

**2026-12-09 · accepted**

The site remains a single honest page while the application MVP is in
development. The approved integrity pass covers only: naming consistency,
capability accuracy, public contact, existing-functionality fixes (mobile
navigation, font loading, responsive layout, links, accessibility), and
repository documentation.

**Not authorised:** redesign, new pages or sections, new frameworks or
dependencies, new branding concepts, analytics or external services.

**Expansion trigger.** Revisit the knowledge platform when either (1) the first
external user begins using the application, or (2) an experiment with a
defensible methodology and substantive findings is ready to publish. A completed,
genuinely useful technical resource may justify earlier publication.

## D-003 — Public contact address

**2026-12-09 · accepted**

`info@cultivatorsledger.com` is the only public contact address. It is monitored
directly by the founder. `admin@cultivatorsledger.com` is private and must never
be published.

No response-time commitments, support departments, ticket systems, mailing
lists, or newsletters are implied on the site. Early access may be mentioned but
never promised.

## D-004 — Repository boundary

**2026-12-09 · accepted**

This repository owns public-facing material: site content, brand assets as they
appear on the site, deployment notes, and the decision log.

The company's canonical internal document (mission, philosophy, founder operating
rules) remains in the application repository at
`docs/01 - Founder Manual/Founder Operating Manual v1.0.md`. Company documents
must not be duplicated here. If the company later needs its own documentation
home, move the manual deliberately rather than maintaining copies.

## D-005 — Do not assert product availability either way

**2026-12-09 · accepted**

The application is developed and deployed from a separate repository and is
reachable, including a sign-up flow. The site must not state that the application
is "not yet publicly available"; the claim is unverifiable and would be easy to
falsify.

**Decision.** Public copy describes the development stage ("early alpha") and
makes no promise of access, availability, or timing. Whether and when this site
should link to the application is a separate decision for the founder and remains
open. Until it is made, the site neither links to the application nor claims that
it is unavailable.

## D-006 — Expand the marketing repository into the knowledge and publishing workspace

**2026-12-09 · accepted**

The `ledger-marketing` repository is the company's working home for its public website and the publishing and knowledge-development system supporting The Cultivator's Ledger.

Its responsibilities include:

- Public website and published educational resources.
- Editorial, evidence, and publication standards.
- Resource-authoring and contribution templates.
- Research notes, sources, methodologies, datasets, and findings.
- Calculator and tool specifications, formulas, and validation documentation.
- Draft and reviewed educational material.

This supersedes the public-facing-material-only boundary in D-004.

**Repository boundary retained.** The canonical Founder Operating Manual and application-specific documentation remain in the application repository. They must not be duplicated here. This repository may reference those documents where necessary.

**Publication control.** Working notes, research, drafts, and contributions are not automatically public-facing claims. Material must pass the applicable review and approval process before publication.

**Website scope remains unchanged.** This decision does not authorize additional website pages, sections, services, or features. The existing website scope and expansion criteria in D-002 remain in effect.

## D-007 — Establish a scalable website and publishing platform

**2026-12-09 · Accepted**

The Cultivator's Ledger website will transition from a single-page static HTML site into a structured, content-driven website capable of supporting the company's software, educational, research, engineering, and practical tool offerings.

**Architecture direction**
- Use Astro with TypeScript as the website framework.
- Use Markdown and Astro Content Collections for structured editorial content.
- Generate a static website for deployment.
- Use GitHub Actions for deployment to GitHub Pages.
- Retain the existing custom domain.
- Introduce interactive functionality selectively, avoiding unnecessary frameworks and dependencies.

**Website responsibilities**

The website will support distinct destinations for company information, educational knowledge, research, practical tools, technology, and software.

These are architectural capabilities, not a requirement to publish empty sections. Navigation and public pages should reflect available, useful content.

**Publishing boundary**

The editorial repository remains the authoritative working environment for drafts, research, standards, and approved material. The website must publish only reviewed and approved resources. Avoid independently maintained duplicate content.

**Design continuity**

The existing website's visual identity, accessibility improvements, and accurate product descriptions should inform the new implementation. A framework migration does not authorize an unnecessary visual redesign.

**Deployment and release control**

Development and migration must not replace the live website with an incomplete implementation. Use a separate development branch and preview/testing process before deploying to the production domain.

**Supersedes:** D-002's single-page restriction, prohibition on frameworks and additional pages, and original expansion trigger. Its principles of accuracy, restrained scope, and deliberate expansion remain applicable.