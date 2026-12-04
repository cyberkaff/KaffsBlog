// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// SECURITY: the Content Security Policy is only added to the production build.
// In development (`npm start`) it would block the live-reload connection.
const isProd = process.env.NODE_ENV === 'production';

// SECURITY: Content Security Policy — limits what the browser will load or
// send data to, which reduces the damage if anything unexpected ends up on a
// page. GitHub Pages can't send HTTP security headers, so this is set with a
// <meta> tag instead. Notes:
// - 'unsafe-inline' for scripts is needed because Docusaurus inlines a small
//   script that sets light/dark mode before the page draws.
// - When you add GoatCounter, add https://gc.zgo.at to script-src and
//   https://YOURCODE.goatcounter.com to connect-src and img-src.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Kaffle.tech',
  tagline: 'pentesting, iOS and other such fun',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://kaffle.tech',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  // GitHub Pages adds trailing slashes unless this is set explicitly
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  // SECURITY: not needed — deployment is done by the GitHub Actions workflow,
  // and leaving them out keeps your GitHub username out of the site's code.
  // organizationName: 'facebook', // Usually your GitHub org/user name.
  // projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // SECURITY: extra tags added to every page's <head>
  headTags: [
    // Only send your domain (not full page URLs) to sites you link to
    {
      tagName: 'meta',
      attributes: {
        name: 'referrer',
        content: 'strict-origin-when-cross-origin',
      },
    },
    ...(isProd
      ? [
          {
            tagName: 'meta',
            attributes: {
              'http-equiv': 'Content-Security-Policy',
              content: contentSecurityPolicy,
            },
          },
        ]
      : []),
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          routeBasePath: 'blog',
          blogTitle: 'Blog',
          blogDescription: 'Posts about pentesting, iOS and tooling',
          showReadingTime: true,
          blogSidebarTitle: 'All posts',
          blogSidebarCount: 'ALL',
          postsPerPage: 10,
          feedOptions: {type: ['rss', 'atom']},
          onInlineTags: 'ignore',
          onInlineAuthors: 'ignore',
          // SECURITY: no editUrl, so posts don't link back to the repo
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'ctf',
        path: './ctf',
        routeBasePath: 'ctf',
        blogTitle: 'CTF Writeups',
        blogDescription: 'Writeups for CTF challenges and practice boxes',
        showReadingTime: true,
        blogSidebarTitle: 'All writeups',
        blogSidebarCount: 'ALL',
        feedOptions: {type: ['rss', 'atom']},
        onInlineTags: 'ignore',
        onInlineAuthors: 'ignore',
        // SECURITY: no editUrl, so writeups don't link back to the repo
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Kaffle.tech',
        items: [
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/ctf', label: 'CTF', position: 'left'},
          // SECURITY: GitHub link removed so the blog isn't tied to your account
        ],
      },
      footer: {
        style: 'dark',
        copyright: `© ${new Date().getFullYear()} Kaffle.tech`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'powershell', 'diff'],
      },
    }),
};

export default config;