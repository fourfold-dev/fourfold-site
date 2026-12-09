# Fourfold repository instructions

## Scope and workflow

- Work within the requested task and respect team ownership of shared files.
  Ask the corresponding owner when a change crosses into their area.
- Start topic branches from an up-to-date `main`. Keep commits focused and ask a
  teammate to review each pull request before merging.
- The team records AI-assisted work in [AI-USAGE.md](AI-USAGE.md). Describe
  concrete assistance and the checks that actually ran.
- Keep credentials, deployment tokens, private notes, and local generated output
  outside the repository.

## Implementation

- Follow the existing React, strict TypeScript, Vite, and TanStack Router
  patterns. Reuse shared components, types, and CSS variables.
- Read member, project, and post data through the existing hooks in `src/lib/`.
  Validate JSON at the API boundary and keep IDs and slugs consistent across
  `public/api/fa/` and `public/api/en/`.
- Follow [docs/i18n.md](docs/i18n.md). Keep Persian and English labels in sync,
  preserve both RTL and LTR layouts, and use logical CSS properties for layout.
- Keep shareable filters in the route search state. Check direct navigation and
  refresh when a route changes.
- Preserve keyboard interaction, focus visibility, error and empty states, and
  responsive layouts when modifying the UI.

## Verification

- Run the relevant checks from the [README](README.md) and report the results.
- For UI changes, check both languages and the affected viewport sizes. For
  member changes, also check the corresponding résumé, PDF link, or missing
  member state when relevant.
