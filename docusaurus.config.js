// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config
 
import {themes as prismThemes} from 'prism-react-renderer';
 
// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)
 
const isProd = process.env.NODE_ENV === 'production';
 
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://gc.zgo.at",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://kaffle.goatcounter.com",
  "font-src 'self' data:",
  "connect-src 'self' https://kaffle.goatcounter.com",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');
 
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Kaffle.tech',
  tagline: 'A blog to share research and cool hackz!',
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
  trailingSlash: false,
 
  onBrokenLinks: 'throw',
 
  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
 
  headTags: [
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
    scripts: [
    {
      src: 'https://gc.zgo.at/count.v5.js',
      async: true,
      crossorigin: 'anonymous',
      integrity:
        'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ',
      'data-goatcounter': 'https://kaffle.goatcounter.com/count',
    },
  ],
  clientModules: ['./src/goatcounter.js'],
 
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
      },
    ],
  ],
 
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      /* image: 'img/docusaurus-social-card.jpg',*/
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Kaffle.tech',
        items: [
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/ctf', label: 'CTF Writeups', position: 'left'},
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
 