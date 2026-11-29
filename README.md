# fourfold-site

Team website for fourfold — members, resumes, projects and blog.

## Run locally

Requires Node 22+ (see `.nvmrc`).

```bash
npm install
npm run dev
```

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