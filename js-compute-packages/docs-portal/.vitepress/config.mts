import { defineConfig } from 'vitepress';

const guideItems = (prefix: string) => [
  { text: '01. Getting Started', link: `${prefix}/01-getting-started` },
  { text: '02. Core Concepts', link: `${prefix}/02-core-concepts` },
  { text: '03. Tutorials', link: `${prefix}/03-tutorials` },
  { text: '04. Recipes & Integrations', link: `${prefix}/04-recipes-integrations` },
  { text: '05. API Reference', link: `${prefix}/05-api-reference` },
  { text: '06. Theming & Extensibility', link: `${prefix}/06-theming-extensibility` },
  { text: '07. Errors & Troubleshooting', link: `${prefix}/07-errors-troubleshooting` },
  { text: '08. Performance, Security & SSR', link: `${prefix}/08-performance-security-ssr` },
];

export default defineConfig({
  title: 'fast*.js Ecosystem',
  description: 'Unified documentation portal for fastgeo, fastcalc, fastgraph, and faststat',
  rewrites: {
    '../fastgeo.js/docs/:slug*': 'geo/:slug*',
    '../fastcalc.js/docs/:slug*': 'calc/:slug*',
    '../fastgraph.js/docs/:slug*': 'graph/:slug*',
    '../faststat.js/docs/:slug*': 'stat/:slug*',
  },
  themeConfig: {
    nav: [
      { text: 'Geometry (fastgeo)', link: '/geo/01-getting-started' },
      { text: 'Calculus (fastcalc)', link: '/calc/01-getting-started' },
      { text: 'Graphs (fastgraph)', link: '/graph/01-getting-started' },
      { text: 'Statistics (faststat)', link: '/stat/01-getting-started' },
      { text: 'JSAtlas (Interactive)', link: 'http://localhost:3001', target: '_blank' },
    ],
    sidebar: {
      '/geo/': [{ text: 'fastgeo', items: guideItems('/geo') }],
      '/calc/': [{ text: 'fastcalc.js', items: guideItems('/calc') }],
      '/graph/': [{ text: 'fastgraph', items: guideItems('/graph') }],
      '/stat/': [{ text: 'faststat', items: guideItems('/stat') }],
    },
  },
});
