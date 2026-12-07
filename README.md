# fourfold-site

Team website for fourfold — members, resumes, projects and blog.

## Run locally

Requires Node 22+ (see `.nvmrc`).

```bash
npm install
npm run dev
```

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
