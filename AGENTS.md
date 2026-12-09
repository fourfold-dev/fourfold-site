# fourfold-site

Bilingual (Persian RTL / English LTR) team site: members, résumés, projects, blog.
React 19 + TypeScript (strict) + Vite + TanStack Router.

## Commands

- `npm run dev`
- Before every commit, all must pass:
  - `npm run format:check` (fix with `npm run format`)
  - `npm run lint`: 0 warnings
  - `npm run typecheck`
  - `npm run test -- --run` (plain `npm run test` starts watch mode)
  - `npm run build`
- CI runs the same checks on every PR (`.github/workflows/deploy.yml`).

## Folders and import rules

- `src/api/`: the only place that calls `fetch`. One function and one type guard per data file.
- `src/lib/`: pure functions on data (filter, sort, find) that take the data as a parameter, and the data hooks `useProjects`, `useMembers`, `usePosts`.
- Components never fetch. They get data through props or the hooks in `src/lib/`.
- `src/components/ui/`: shared components (`Button`, `Card`, `Chip`). Reuse them before writing a new one.
- `src/i18n/`: `useLanguage`, `locales`, `arrows`.
- `src/types/types.ts`: shared data types. Use `import type`.
- `public/api/fa/` and `public/api/en/`: the data. Both files of a pair have the same structure; only text fields differ.
- Tests sit next to the file they test: `*.test.ts`.

## Code conventions

- TypeScript: no `any`, no enums (`erasableSyntaxOnly`), `import type` for types.
- Prettier: single quotes, no semicolons.
- CSS: one plain CSS file per component, every class prefixed with the component name (`project-card-…`).
- Colors, spacing and radius come from the theme variables in `src/styles/theme.css`. If a variable is missing, say so instead of adding one.
- Logical properties (`margin-inline`, `padding-block`, `inset-inline-start`), never left/right/top/bottom.
- CSS that moves or points in a direction (`translateX`) needs a `[dir='ltr']` rule.
- Interactive elements are at least 44px tall.
- Animations and transitions are turned off under `prefers-reduced-motion: reduce`.
- Semantic HTML first: headings in order, lists for lists, `aria-*` only when needed.

## Ownership

Each area has an owner. The owner reviews PRs that touch their area.

| Area                                                                                                      | Owner   |
| --------------------------------------------------------------------------------------------------------- | ------- |
| Projects pages and components, `src/api/`, `src/i18n/`, `docs/i18n.md`, CI/CD (`.github/`, `vercel.json`) | Fatemeh |
| Home page, layout, `src/components/ui/`, `src/styles/theme.css`, `src/router.ts`, `index.html`            | Rozhin  |
| Blog, site search, 404 page, `Dockerfile`, `nginx.conf`, `scripts/`                                       | Hamed   |
| Team and résumé pages, `src/components/team/`, `src/types/types.ts`, `public/resumes/`                    | Shayan  |

## Never

- commit or push: show the command and the person runs it
- run `git stash`, `git reset` or `git checkout` on files
- install or remove packages
- call `fetch` outside `src/api/`
- type Persian text or arrow characters in JSX
- hard-code a locale in `Intl`
- set `lang` or `dir="rtl"` on a page element
