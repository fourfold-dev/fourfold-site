# fourfold-site

Team website for Fourfold, a team of four front-end developers: members,
résumés, projects and blog, in Persian and English.

**Live site:** [fourfold-site.vercel.app](https://fourfold-site.vercel.app/)

## Features

- **Bilingual:** Persian (RTL) and English (LTR). The language button in the
  header switches the texts, the data, number and date formats, and the page
  direction. The choice is saved.
- **Projects with filters in the URL:** search, tag and member filters are
  stored in the address (`/projects?q=…&tag=…&member=…`), so a filtered list
  can be shared, bookmarked and restored with the back button.
- **Site search:** `Ctrl K` (`⌘K` on Mac) opens a search for pages, members,
  projects and posts. It also works with a Persian keyboard layout.
- **Themes:** light and dark. The site follows the system setting until you
  choose one, and then remembers it.
- **Members and résumés:** a team page with an availability filter, and a
  résumé page per member with a PDF download and print styles.
- **Accessibility:** semantic HTML and landmarks, visible keyboard focus,
  touch targets of at least 44px, `prefers-reduced-motion`, and labels for
  screen readers where the visible text is not enough.

## Team

| Member                                                               | Contributions                                                                       | Pull requests                                                                                                              |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [Fatemeh TayebiSalar](https://fourfold-site.vercel.app/team/fatemeh) | Project setup, API, project pages and filters, localization, CI/CD and tests        | [#1][], [#2][], [#15][], [#20][], [#29][], [#39][], [#44][], [#46][], [#57][]                                              |
| [Rozhin Hesadi](https://fourfold-site.vercel.app/team/rozhin)        | Home page, routing, shared layout and theme, SEO and availability data              | [#4][], [#9][], [#10][], [#16][], [#42][], [#53][], [#60][]                                                                |
| [Hamed Abbasi](https://fourfold-site.vercel.app/team/hamed)          | Blog, site search, 404 page, Docker and the team availability filter                | [#5][], [#25][], [#31][], [#40][], [#45][], [#59][]                                                                        |
| [Shayan Khoshniyat](https://fourfold-site.vercel.app/team/shayan)    | Shared types, member data, team cards and résumés with PDF, print and email actions | [#3][], [#7][], [#11][], [#12][], [#17][], [#18][], [#22][], [#24][], [#36][], [#38][], [#41][], [#58][], [#61][], [#63][] |

The [collaboration availability issue][availability-issue] connects the
member data ([#53][]), status badges ([#58][]) and team filter ([#59][]).
Try the [availability filter on the live site][availability-demo].

## Tech stack

| Tool            | Version     | Used for                                   |
| --------------- | ----------- | ------------------------------------------ |
| React           | `^19.3.1`   | UI                                         |
| TypeScript      | `~7.0.2`    | Types, in `strict` mode                    |
| Vite            | `^8.4.0`    | Dev server and build                       |
| TanStack Router | `^1.170.46` | Routing and type-checked URL search params |
| Vitest          | `^5.1.2`    | Tests                                      |
| Oxlint          | `^1.94.0`   | Linting, including React hooks rules       |
| Prettier        | `^3.10.1`   | Formatting (single quotes, no semicolons)  |

No other runtime dependencies: translations use plain objects and `Intl`, and
data loading uses small custom hooks.

## Getting started

Requires Node 22+ (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open [localhost:5173](http://localhost:5173).

| Script                 | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | Starts the Vite dev server                                |
| `npm run build`        | Type-checks, then builds the site into `dist/`            |
| `npm run preview`      | Serves the built `dist/` locally                          |
| `npm run lint`         | Runs Oxlint                                               |
| `npm run format`       | Formats every file with Prettier                          |
| `npm run format:check` | Checks the formatting without changing files (used in CI) |
| `npm run typecheck`    | Runs the TypeScript compiler without building             |
| `npm run test`         | Runs Vitest in watch mode; add `-- --run` to run once     |

## Project structure

```text
public/
  api/fa/, api/en/   JSON data per language: members, projects, posts
  images/, resumes/  Photos and résumé PDFs
  assets/fonts/      Fonts
src/
  api/               The only code that fetches: fetchJson and type guards
  lib/               Pure data functions (filter, sort, find) and data hooks
  i18n/              Language context, locales and arrows per language
  components/
    ui/              Shared components: Button, Card, Chip
    layout/          Header, footer, theme and language buttons
    projects/, team/, search/, home/
  pages/             One component (and CSS file) per page
  data/              Navigation and fixed site texts
  styles/theme.css   Theme variables: colors, spacing, light and dark
  types/types.ts     Shared data types
  router.ts          Routes and URL search validation
scripts/             check-container.mjs for the Docker image
docs/i18n.md         How to make a page bilingual
```

## How data works

1. Data lives in JSON files: `public/api/fa/` and `public/api/en/`, with the
   same structure in both. Only the text fields are translated.
2. Only `src/api/` fetches. `fetchJson` caches each file, so one file is
   requested once.
3. Each data type has a type guard (`isProject`, `isMember`, `isPost`). Invalid
   items are removed with a warning instead of breaking the page.
4. Components load data through the hooks in `src/lib/` (`useProjects`,
   `useMembers`, `usePosts`), which load the file for the current language and
   return a loading, error or success state.
5. Logic on the data (filtering, finding) is in pure functions in `src/lib/`
   that take the data as a parameter.

## Bilingual site

- `LanguageProvider` keeps the current language and sets `lang` and `dir` on
  `<html>`. A small script in `index.html` sets them before React loads, so
  English pages don't flash in Persian.
- Each component keeps its texts in a `fa` object and an `en: typeof fa`
  object, so the typecheck fails if a translation is missing.
- Numbers and dates use `Intl` with the current locale; arrows come from the
  language, so they point the right way in RTL and LTR.
- CSS uses logical properties (`margin-inline`, `padding-block`), so the
  layout flips with the direction.

How to make a page bilingual: [docs/i18n.md](docs/i18n.md).

## Testing

Tests sit next to the file they test (`*.test.ts`) and run with Vitest:

- Pure functions in `src/lib`: project filters and URL search validation,
  member and post helpers, site search and its index.
- `src/api`: the fetch client (with a mocked `fetch`) and the type guards.
- The real data files: every item passes its type guard, ids are unique,
  references point to existing members, and the Persian and English files
  differ only in text fields.

```bash
npm run test -- --run
```

Components are checked by hand in the browser, in both languages and both
themes.

## CI/CD and deploy

One workflow, `.github/workflows/deploy.yml`, runs on every pull request and
on every push to `main`:

| Job       | When                                       | What                                                             |
| --------- | ------------------------------------------ | ---------------------------------------------------------------- |
| `check`   | Always                                     | Format check, lint, typecheck, tests, build                      |
| `deploy`  | After `check`                              | Vercel **preview** for a PR, **production** for a push to `main` |
| `docker`  | Always                                     | Builds the Docker image, so a broken `Dockerfile` fails the PR   |
| `publish` | Push to `main`, after `check` and `docker` | Pushes the image to GHCR                                         |

- Vercel's own Git deploys are turned off in `vercel.json`; only the workflow
  deploys. The preview URL is shown in the run summary. PRs from forks don't
  get a preview, because they can't use the Vercel secrets.
- The image is built for `linux/amd64` and `linux/arm64` and tagged with the
  version from `package.json`, the commit SHA and `latest`:
  `ghcr.io/fourfold-dev/fourfold-site`.

### Run with Docker

The image builds the site with Node 22 and serves it with nginx. With a
running Docker engine, build and start the production site from the project
root:

```bash
docker build -t fourfold-site .
docker run --rm -p 127.0.0.1:8080:80 fourfold-site
```

Open [localhost:8080](http://localhost:8080). Open
[localhost:8080/blog](http://localhost:8080/blog) directly and refresh to verify
client-side routing.

With the container running, use Node 22+ in a second terminal to check the
homepage, direct blog navigation, cache headers, JSON, PDF, and missing assets:

```bash
node scripts/check-container.mjs
```

Press Ctrl+C in the first terminal to stop the container.

## How we work

- Never commit directly to `main`. Create a branch for each task
  (e.g. `feat/projects-filters`, `fix/header-menu`) and open a Pull Request.
- Commit messages follow Conventional Commits:
  `type(scope): description`, e.g. `fix(i18n): never show the previous language's data`.
- Keep PRs small: one task each. Bigger changes go in a chain of smaller PRs.
- `main` is protected: a PR needs one approving review from a teammate and a
  passing `check` job before it can be merged. Force pushes and deleting
  `main` are blocked.
- Before every commit, run:

```bash
npm run format
npm run lint
```

`format` makes the code style identical for everyone, so PRs only show real
changes. CI also runs the typecheck, tests and build.

- Empty folders contain a `.gitkeep` file so Git keeps them.
  When you add the first real file to a folder, delete its `.gitkeep`.

## Team documentation

- [Coding assistant instructions](AGENTS.md)
- [AI usage disclosure](AI-USAGE.md)

[availability-issue]: https://github.com/fourfold-dev/fourfold-site/issues/51
[availability-demo]: https://fourfold-site.vercel.app/team?available=true
[#1]: https://github.com/fourfold-dev/fourfold-site/pull/1
[#2]: https://github.com/fourfold-dev/fourfold-site/pull/2
[#3]: https://github.com/fourfold-dev/fourfold-site/pull/3
[#4]: https://github.com/fourfold-dev/fourfold-site/pull/4
[#5]: https://github.com/fourfold-dev/fourfold-site/pull/5
[#7]: https://github.com/fourfold-dev/fourfold-site/pull/7
[#9]: https://github.com/fourfold-dev/fourfold-site/pull/9
[#10]: https://github.com/fourfold-dev/fourfold-site/pull/10
[#11]: https://github.com/fourfold-dev/fourfold-site/pull/11
[#12]: https://github.com/fourfold-dev/fourfold-site/pull/12
[#15]: https://github.com/fourfold-dev/fourfold-site/pull/15
[#16]: https://github.com/fourfold-dev/fourfold-site/pull/16
[#17]: https://github.com/fourfold-dev/fourfold-site/pull/17
[#18]: https://github.com/fourfold-dev/fourfold-site/pull/18
[#20]: https://github.com/fourfold-dev/fourfold-site/pull/20
[#22]: https://github.com/fourfold-dev/fourfold-site/pull/22
[#24]: https://github.com/fourfold-dev/fourfold-site/pull/24
[#25]: https://github.com/fourfold-dev/fourfold-site/pull/25
[#29]: https://github.com/fourfold-dev/fourfold-site/pull/29
[#31]: https://github.com/fourfold-dev/fourfold-site/pull/31
[#36]: https://github.com/fourfold-dev/fourfold-site/pull/36
[#38]: https://github.com/fourfold-dev/fourfold-site/pull/38
[#39]: https://github.com/fourfold-dev/fourfold-site/pull/39
[#40]: https://github.com/fourfold-dev/fourfold-site/pull/40
[#41]: https://github.com/fourfold-dev/fourfold-site/pull/41
[#42]: https://github.com/fourfold-dev/fourfold-site/pull/42
[#44]: https://github.com/fourfold-dev/fourfold-site/pull/44
[#45]: https://github.com/fourfold-dev/fourfold-site/pull/45
[#46]: https://github.com/fourfold-dev/fourfold-site/pull/46
[#53]: https://github.com/fourfold-dev/fourfold-site/pull/53
[#57]: https://github.com/fourfold-dev/fourfold-site/pull/57
[#58]: https://github.com/fourfold-dev/fourfold-site/pull/58
[#59]: https://github.com/fourfold-dev/fourfold-site/pull/59
[#60]: https://github.com/fourfold-dev/fourfold-site/pull/60
[#61]: https://github.com/fourfold-dev/fourfold-site/pull/61
[#63]: https://github.com/fourfold-dev/fourfold-site/pull/63
