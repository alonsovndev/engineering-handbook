# Frontend

TypeScript and CSS are the core; Ant Design is the default for application-oriented React UI, not mandatory for static content. Pick the framework by project type:

| Project type | Stack |
| --- | --- |
| SaaS, dashboard, admin | React + Vite |
| Portfolio, landing page, content | Astro + React |
| SSR, dynamic SEO, Next-specific needs | Next.js |

Do not default to Next.js when the project needs no SSR, server components, or Next-specific capability.

| Page | Covers |
| --- | --- |
| [TypeScript standards](./typescript-standards.md) | Strictness, typing, linting, accessibility |
| [React + Vite + Ant Design](./react-vite-antd.md) | Layout, components, theming, Vite, performance |
| [State and data fetching](./state-and-data-fetching.md) | Local, server, and shared state |
| [Astro standards](./astro-standards.md) | Static sites, islands, SEO, accessibility, deployment |
| [Next.js standards](./nextjs-standards.md) | App Router, rendering, data, security, deployment |

These guides elaborate the existing framework choices; adopt them according to project requirements.

For native mobile applications, see [mobile engineering](../mobile-engineering/README.md); web UI library and browser testing choices do not automatically apply.
