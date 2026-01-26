import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'A comprehensive textbook on embodied artificial intelligence and humanoid robotics',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://physical-ai-textbook.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'physical-ai-textbook', // Usually your GitHub org/user name.
  projectName: 'physical-ai-textbook', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },


  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        // Optional: Enable Algolia search
        // algolia: {
        //   // The application ID provided by Algolia
        //   appId: 'YOUR_APP_ID',
        //   // Public API key: it is safe to commit it
        //   apiKey: 'YOUR_SEARCH_API_KEY',
        //   indexName: 'YOUR_INDEX_NAME',
        //   // Optional: see doc section below
        //   contextualSearch: true,
        //   // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        //   externalUrlRegex: 'external\\.example\\.com|thirdparty\\.example\\.com',
        //   // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        //   replaceSearchResultPathname: {
        //     from: '/docs/', // or as RegExp: /\/docs\//
        //     to: '/',
        //   },
        //   // Optional: Algolia search parameters
        //   searchParameters: {},
        //   // Optional: path for search page that enabled by default (`false` to disable it)
        //   searchPagePath: 'search',
        // },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    sitemap: {
      changefreq: 'weekly',
      priority: 0.5,
      ignorePatterns: ['/tags/**'],
      filename: 'sitemap.xml',
    },
    navbar: {
      title: 'Physical AI & Humanoid Robotics',
      logo: {
        alt: 'Physical AI & Humanoid Robotics Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Textbook',
        },
        {
          to: '/docs/intro',
          label: 'Getting Started',
          position: 'left',
        },
        {
          type: 'dropdown',
          label: 'Chapters',
          position: 'left',
          items: [
            { to: '/docs/chapter-01-physical-ai-intro/intro', label: 'Chapter 1: Physical AI Introduction' },
            { to: '/docs/chapter-02-ros2-fundamentals/intro', label: 'Chapter 2: ROS 2 Fundamentals' },
            { to: '/docs/chapter-03-gazebo-simulation/intro', label: 'Chapter 3: Gazebo Simulation' },
            { to: '/docs/chapter-04-nvidia-isaac/intro', label: 'Chapter 4: NVIDIA Isaac' },
            { to: '/docs/chapter-05-vla-models/intro', label: 'Chapter 5: Vision-Language-Action Models' },
            { to: '/docs/chapter-06-humanoid-development/intro', label: 'Chapter 6: Humanoid Development' },
            { to: '/docs/chapter-07-conversational-robotics/intro', label: 'Chapter 7: Conversational Robotics' },
          ],
        },
        {
          type: 'html',
          position: 'left',
          value: '<div class="navbar__item navbar__item--separator"></div>',
        },
        {
          href: 'https://github.com/physical-ai-textbook/physical-ai-textbook',
          label: 'GitHub',
          position: 'right',
          className: 'github-link',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '📚 Chapters',
          items: [
            {
              label: 'Physical AI Introduction',
              to: '/docs/chapter-01-physical-ai-intro/intro',
            },
            {
              label: 'ROS 2 Fundamentals',
              to: '/docs/chapter-02-ros2-fundamentals/intro',
            },
            {
              label: 'Gazebo Simulation',
              to: '/docs/chapter-03-gazebo-simulation/intro',
            },
            {
              label: 'NVIDIA Isaac',
              to: '/docs/chapter-04-nvidia-isaac/intro',
            },
          ],
        },
        {
          title: '🔗 Quick Links',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/intro',
            },
            {
              label: 'All Chapters',
              to: '/docs/intro',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/physical-ai-textbook/physical-ai-textbook',
            },
            {
              label: 'Report Issues',
              href: 'https://github.com/physical-ai-textbook/physical-ai-textbook/issues',
            },
          ],
        },
      ],
      copyright: `
        <div class="footer__copyright-section">
          <p class="footer__copyright-text">
            © ${new Date().getFullYear()} Physical AI & Humanoid Robotics Textbook.
            Licensed under <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer">Apache 2.0</a>
          </p>
          <p class="footer__built-with">
            Built with <a href="https://docusaurus.io/" target="_blank" rel="noopener noreferrer">Docusaurus</a>
          </p>
        </div>
      `,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'yaml', 'markup', 'bash', 'json', 'javascript', 'typescript'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
