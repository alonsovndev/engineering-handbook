# Astro standards

Use Astro for portfolios, landing pages, content and marketing sites that do not require a full client application. This elaborates the existing [frontend framework selection](./README.md).

## Architecture

```text
src/
  pages/
  layouts/
  components/
  features/
  content/
  config/
  styles/
public/
```

Use static generation by default. Keep routing and page composition in pages, shared page shells in layouts, content schemas and collections where appropriate, and interactive features in focused islands. Use strict TypeScript and native HTML/CSS before adding a framework component. Ant Design is optional for suitable interactive features, not a dependency of every content site.

## Interactivity

Prefer HTML links, forms and disclosure controls for basic behavior. Use React islands for interactions that require state or reusable React components. Choose hydration according to need: load critical controls promptly, defer below-the-fold widgets until visible, and avoid client-only rendering unless necessary. Ensure essential content and navigation work without JavaScript.

## SEO and accessibility

Provide unique page titles/descriptions, canonical URLs, social metadata, sitemap, robots directives and semantic headings. Validate structured data against actual visible content. Use meaningful alt text, keyboard navigation and appropriate focus behavior. Optimize responsive images, fonts and client bundle size. Replace fictional starter content and placeholder URLs before publication.

## Configuration and hosting

Treat public client variables as public. Keep secrets server-side; static output must not embed credentials. Use a supported Node LTS pinned per repository and a committed lockfile. For static builds deploy the generated output through the chosen static profile; introduce SSR or a server adapter only for justified runtime needs and verify provider support. See [deployment profiles](../architecture/deployment-profiles.md) and [release controls](../ci-cd/release-pipeline.md).

## Verification

```bash
npm ci
npm run type-check
npm run test
npm run build
npm run test:e2e
```

These commands match the [Astro reference template](https://github.com/alonsovndev/template-astro). Include lint/format and the existing coverage gate for testable application code, check generated pages, links, accessibility, metadata and mobile layout with Playwright. The template currently selects Node 24; this does not mandate the same version across all existing projects. The [portfolio](https://alonsovndev.com) is a separate applied example, not evidence that every control has been verified.
