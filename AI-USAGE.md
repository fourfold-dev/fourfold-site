# AI Usage

We used AI coding assistants as part of our workflow on this project, the same way we use other developer tools.

## Tools

- **Fatemeh:** Claude
- **Rozhin, Hamed and Shayan:** Codex

Each of us used the assistant in two ways:

- As a coding agent that wrote code from our step-by-step instructions.
- As a chat for explaining concepts and reviewing our plans before we built them.

## How we worked

- We planned the site ourselves: the split of work, the data structure, the folder rules, and the design decisions on each page.
- The assistants wrote code from our instructions, one small step at a time. Each of us decided what to build and how, and chose between the options when there was more than one way.
- Every change went through a pull request and was reviewed by a teammate before it was merged. `main` can't be merged without an approval and a passing CI check.
- CI runs formatting, lint, type checking, tests and the build on every pull request, for all code, whoever or whatever wrote it.
- The assistants never committed or pushed. Each of us made our own commits.
