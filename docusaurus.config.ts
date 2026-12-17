import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Engineering Handbook",
  tagline: "A personal engineering reference: practices, conventions, and the decisions behind them.",
  favicon: "img/favicon.svg",

  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  url: "https://engineering-docs.alonsovndev.com",
  baseUrl: "/",
  trailingSlash: true,

  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    mermaid: true,
  },

  themes: ["@docusaurus/theme-mermaid"],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          // Point this to your repository to enable the "Edit this page" links.
          editUrl: "https://github.com/alonsovndev/engineering-handbook/edit/main/",
        },
        blog: {
          showReadingTime: true,
          blogTitle: "Engineering notes",
          blogDescription: "Practical lessons from software engineering and public projects.",
          onUntruncatedBlogPosts: "throw",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // Diagrams must stay legible in both color modes, since colorMode follows
    // the reader's OS preference.
    // Mermaid clips node labels wider than its 200px default instead of
    // wrapping them, so allow wider labels.
    mermaid: {
      theme: { light: "neutral", dark: "dark" },
      options: { flowchart: { wrappingWidth: 420 } },
    },
    navbar: {
      title: "Engineering Handbook",
      logo: {
        alt: "Engineering Handbook Logo",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Documentation",
        },
        {
          to: "/docs/ecosystem/",
          label: "Ecosystem",
          position: "left",
        },
        {
          to: "/docs/case-studies/",
          label: "Case studies",
          position: "left",
        },
        {
          to: "/blog/",
          label: "Blog",
          position: "left",
        },
        {
          to: "/docs/ecosystem/about/",
          label: "About",
          position: "left",
        },
        {
          href: "https://github.com/alonsovndev/engineering-handbook",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Introduction",
              to: "/docs/intro",
            },
            {
              label: "Engineering ecosystem",
              to: "/docs/ecosystem/",
            },
            {
              label: "Repository catalog",
              to: "/docs/ecosystem/repositories/",
            },
            {
              label: "Case studies",
              to: "/docs/case-studies/",
            },
            {
              label: "Engineering notes",
              to: "/blog/",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "About the author",
              to: "/docs/ecosystem/about/",
            },
            {
              label: "Portfolio",
              href: "https://alonsovndev.com",
            },
            {
              label: "LinkedIn",
              href: "https://linkedin.com/in/alonso-villanueva-naranjo-739341144",
            },
            {
              label: "GitHub",
              href: "https://github.com/alonsovndev/engineering-handbook",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Alonsovndev. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
