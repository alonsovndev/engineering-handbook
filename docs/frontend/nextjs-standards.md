# Next.js standards

Use Next.js when server rendering, dynamic metadata, server components or other Next-specific features justify its runtime complexity. Prefer React + Vite for dashboards and Astro for content-first static sites when they meet the requirements.

## Architecture

```text
src/
  app/
    layout.tsx
    page.tsx
    error.tsx
    not-found.tsx
  features/
    project/
      components/
      api/
      types.ts
  shared/
    components/
    lib/
    styles/
```

Use App Router for new projects. Keep route composition in app and feature behavior in features; do not turn routing files into large business modules. Server Components are the default in the App Router; add client boundaries only for interaction, browser APIs or client providers. Pass serializable, non-sensitive props across the boundary.

## Data and security

- Fetch server-owned data on the server when appropriate; use TanStack Query for interactive client-managed server state under the existing [state guidance](./state-and-data-fetching.md). Avoid redundant fetching and competing caches.
- Specify cache/revalidation behavior explicitly according to data freshness and identity; never put tenant-specific or authenticated responses into shared public caches. Verify semantics against the installed Next.js version.
- Treat Route Handlers and Server Actions as externally callable boundaries. Validate input, authenticate and authorize every protected operation, enforce ownership in the backend and apply the [security baseline](../security/README.md).
- Keep secrets in server-only modules and runtime configuration. NEXT_PUBLIC variables and serialized props are public. Build-time client settings can require rebuilding the artifact for each environment.
- Keep the backend API authoritative; do not duplicate business rules in a frontend proxy.

## UI and performance

For dashboard-like features, use Ant Design with a compatible SSR style registry and scoped client providers as in the reference template. Follow existing accessibility and design tokens. Add loading, error and not-found boundaries where appropriate. Optimize images/fonts, avoid unnecessary hydration, inspect server and client bundles, and use metadata appropriate to each route.

## Deployment

Choose static export only if all required routes and framework features support it. Otherwise use a compatible server runtime or verified adapter. Do not assume a static Cloudflare deployment can run arbitrary Next.js server features; verify the actual provider, runtime APIs and caching behavior. Apply the [release controls](../ci-cd/release-pipeline.md) and [monitoring selection](../observability/monitoring-platforms.md).

## Verification

```bash
npm ci
npm run type-check
npm run test
npm run build
npm run test:e2e
```

Run lint, formatting, coverage and production-build tests as well. Exercise server-rendered routes, client hydration, protected actions, cache isolation and production navigation. Use browser tests for async server rendering where unit tools do not cover it.

The [Next.js template](https://github.com/alonsovndev/template-nextjs) implements App Router, Ant Design, TanStack Query and test tooling; its README explicitly defers Sentry, authentication and deployment. Verify those capabilities separately when adopting it.

References: [Next.js documentation](https://nextjs.org/docs) and [Astro documentation](https://docs.astro.build/).
