# engineering-handbook

A personal engineering reference built on practical experience and lessons learned, covering backend, frontend, testing, Git, data engineering, AI-assisted development, generative AI engineering, mobile engineering, technical leadership, and the decisions behind them. Shared for others to learn from and adapt to their own context. Built with [Docusaurus](https://docusaurus.io/).

The approach used here: one engineering platform, multiple deployment profiles (static, lean, enterprise).

Created by [Alonso Villanueva](https://alonsovndev.com), Senior Software Engineer and Team Lead. Explore the [engineering ecosystem](docs/ecosystem/README.md), [repository catalog](docs/ecosystem/repositories.md), and [author profile](docs/ecosystem/about.md).

## Run locally

Use Node 22 to match CI and Cloudflare builds.

```bash
npm ci
npm start        # dev server
npm run build    # production build; fails on broken links
npm run typecheck
```

## Structure

```text
docs/
├── architecture/
├── backend/
├── frontend/
├── testing/
├── git/
├── ci-cd/
├── cloud/
├── security/
├── observability/
├── data-engineering/
├── distributed-systems/
├── ai-development/
├── generative-ai/
├── mobile-engineering/
├── technical-leadership/
├── case-studies/
├── ecosystem/
└── adr/
```

Start at [`docs/intro.md`](docs/intro.md). Explore [case studies](docs/case-studies/README.md) and the technical articles in `blog/` (published under `/blog/`).

## Deployment

The production hostname is **https://engineering-docs.alonsovndev.com**. Docusaurus generates a static site in `build/`; Cloudflare Workers Builds publishes it when changes reach `main`. GitHub Actions only validates the site.

The repository connection and custom-domain activation are **TBD** until configured in Cloudflare. Follow [Handbook deployment](docs/cloud/handbook-deployment.md) for exact build settings, prerequisites, verification, and rollback. The hosting decision is recorded in [ADR-006](docs/adr/adr-006-cloudflare-handbook-hosting.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Agents: read [AGENTS.md](AGENTS.md).

## License

See [LICENSE](LICENSE).
