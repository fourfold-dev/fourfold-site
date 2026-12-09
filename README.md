# Fourfold

Fourfold is the portfolio of four frontend developers who built one bilingual team
website together. Explore the team and its projects, read the development blog,
or open a member's profile to download their PDF résumé.

[Live site](https://fourfold-site.vercel.app/) · [GitHub repository](https://github.com/fourfold-dev/fourfold-site)

## Run locally

Requires Node 22+ (see `.nvmrc`).

```bash
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173).
Use `npm run build` to create the production site in `dist/`.

## Run with Docker

With a running Docker engine, build and start the production site from the project root:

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

## Site structure

- [Team](https://fourfold-site.vercel.app/team) shows the four member cards. Open a résumé to see the member's
  skills, experience, projects, writing, contact links, and PDF download.
- [Projects](https://fourfold-site.vercel.app/projects) supports shareable searches and filters in the URL.
  Project details include the contributors and links to their profiles.
- [Blog](https://fourfold-site.vercel.app/blog) contains the team's development notes and links to the authors.
- Persian and English content comes from `public/api/fa/` and `public/api/en/`.
  See the [localization guide](docs/i18n.md) for the UI conventions.

## Team contributions

| Member                                                               | Work delivered                                                                                                | Pull requests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Rozhin Hesadi](https://fourfold-site.vercel.app/team/rozhin)        | Site routes, shared theme and layout, home page, and collaboration availability data                          | [#4](https://github.com/fourfold-dev/fourfold-site/pull/4), [#9](https://github.com/fourfold-dev/fourfold-site/pull/9), [#10](https://github.com/fourfold-dev/fourfold-site/pull/10), [#16](https://github.com/fourfold-dev/fourfold-site/pull/16), [#42](https://github.com/fourfold-dev/fourfold-site/pull/42), [#53](https://github.com/fourfold-dev/fourfold-site/pull/53), [#60](https://github.com/fourfold-dev/fourfold-site/pull/60)                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [Shayan Khoshniyat](https://fourfold-site.vercel.app/team/shayan)    | Shared types, member data, team cards, résumé pages, PDF download and print, and collaboration status display | [#3](https://github.com/fourfold-dev/fourfold-site/pull/3), [#7](https://github.com/fourfold-dev/fourfold-site/pull/7), [#11](https://github.com/fourfold-dev/fourfold-site/pull/11), [#12](https://github.com/fourfold-dev/fourfold-site/pull/12), [#17](https://github.com/fourfold-dev/fourfold-site/pull/17), [#18](https://github.com/fourfold-dev/fourfold-site/pull/18), [#22](https://github.com/fourfold-dev/fourfold-site/pull/22), [#24](https://github.com/fourfold-dev/fourfold-site/pull/24), [#36](https://github.com/fourfold-dev/fourfold-site/pull/36), [#38](https://github.com/fourfold-dev/fourfold-site/pull/38), [#41](https://github.com/fourfold-dev/fourfold-site/pull/41), [#58](https://github.com/fourfold-dev/fourfold-site/pull/58), [#61](https://github.com/fourfold-dev/fourfold-site/pull/61), [#63](https://github.com/fourfold-dev/fourfold-site/pull/63) |
| [Fatemeh TayebiSalar](https://fourfold-site.vercel.app/team/fatemeh) | CI and Vercel deployment, project list, filters and details, tests, and bilingual support                     | [#1](https://github.com/fourfold-dev/fourfold-site/pull/1), [#2](https://github.com/fourfold-dev/fourfold-site/pull/2), [#15](https://github.com/fourfold-dev/fourfold-site/pull/15), [#20](https://github.com/fourfold-dev/fourfold-site/pull/20), [#29](https://github.com/fourfold-dev/fourfold-site/pull/29), [#39](https://github.com/fourfold-dev/fourfold-site/pull/39), [#44](https://github.com/fourfold-dev/fourfold-site/pull/44), [#46](https://github.com/fourfold-dev/fourfold-site/pull/46), [#57](https://github.com/fourfold-dev/fourfold-site/pull/57)                                                                                                                                                                                                                                                                                                                       |
| [Hamed Abbasi](https://fourfold-site.vercel.app/team/hamed)          | Blog, shared 404 page, site search, Docker, and the URL-based collaboration filter                            | [#5](https://github.com/fourfold-dev/fourfold-site/pull/5), [#25](https://github.com/fourfold-dev/fourfold-site/pull/25), [#31](https://github.com/fourfold-dev/fourfold-site/pull/31), [#40](https://github.com/fourfold-dev/fourfold-site/pull/40), [#45](https://github.com/fourfold-dev/fourfold-site/pull/45), [#59](https://github.com/fourfold-dev/fourfold-site/pull/59)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

The collaboration availability change is tracked in [issue #51](https://github.com/fourfold-dev/fourfold-site/issues/51).
Its three implementation PRs are listed under Rozhin, Shayan, and Hamed above.
Try the [availability filter on the live site](https://fourfold-site.vercel.app/team?available=true).

## Checks and deployment

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test -- --run
npm run build
```

The [GitHub Actions workflow](.github/workflows/deploy.yml) runs these checks and
builds the Docker image. Pull requests from this repository get Vercel previews
after the checks pass. Pushes to `main` trigger production deployment and Docker
image publishing through the workflow.

See [AGENTS.md](AGENTS.md) for coding assistant instructions and
[AI-USAGE.md](AI-USAGE.md) for the team disclosure.

## Contributing

- Never commit directly to `main`. Create a branch for each task
  (e.g. `feat/projects-filters`, `fix/header-menu`) and open a Pull Request.
  Every PR needs one review from a teammate before merging.
- Before every commit, run:

```bash
  npm run format
  npm run lint
```

`format` makes the code style identical for everyone, so PRs only show real changes.

- Empty folders contain a `.gitkeep` file so Git keeps them.
  When you add the first real file to a folder, delete its `.gitkeep`.
