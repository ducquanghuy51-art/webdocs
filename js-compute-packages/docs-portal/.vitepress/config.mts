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

const domainItems = (prefix: string) => [
  { text: '01. Getting Started', link: `${prefix}/01-getting-started` },
  { text: '02. Core Concepts', link: `${prefix}/02-core-concepts` },
  { text: '05. API Reference', link: `${prefix}/05-api-reference` },
];

export default defineConfig({
  title: 'fast*.js Ecosystem',
  description: 'Unified documentation portal for Math (fastgeo, fastcalc, fastgraph, faststats), Physics (fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum) & Chemistry (fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)',
  rewrites: {
    '../fastgeo/docs/:slug*': 'geo/:slug*',
    '../fastcalc/docs/:slug*': 'calc/:slug*',
    '../fastgraph/docs/:slug*': 'graph/:slug*',
    '../faststats/docs/:slug*': 'stats/:slug*',
    '../fastmechanicdynamics/docs/:slug*': 'mechanics/:slug*',
    '../fastthermodynamics/docs/:slug*': 'thermo/:slug*',
    '../fastelectromagnetics/docs/:slug*': 'em/:slug*',
    '../fastnuclearquantum/docs/:slug*': 'nuclear/:slug*',
    '../fastgeneralchemistry/docs/:slug*': 'chem-general/:slug*',
    '../fastinorganicchemistry/docs/:slug*': 'chem-inorganic/:slug*',
    '../fastorganicchemistry/docs/:slug*': 'chem-organic/:slug*',
    '../fastappliedchemistry/docs/:slug*': 'chem-applied/:slug*',
  },
  themeConfig: {
    nav: [
      {
        text: 'Toán học',
        items: [
          { text: 'Geometry (fastgeo)', link: '/geo/01-getting-started' },
          { text: 'Calculus (fastcalc)', link: '/calc/01-getting-started' },
          { text: 'Graphs (fastgraph)', link: '/graph/01-getting-started' },
          { text: 'Statistics (faststats)', link: '/stats/01-getting-started' },
        ],
      },
      {
        text: 'Vật lý',
        items: [
          { text: 'Mechanics (fastmechanicdynamics)', link: '/mechanics/01-getting-started' },
          { text: 'Thermodynamics (fastthermodynamics)', link: '/thermo/01-getting-started' },
          { text: 'Electromagnetics (fastelectromagnetics)', link: '/em/01-getting-started' },
          { text: 'Nuclear & Quantum (fastnuclearquantum)', link: '/nuclear/01-getting-started' },
        ],
      },
      {
        text: 'Hóa học',
        items: [
          { text: 'General (fastgeneralchemistry)', link: '/chem-general/01-getting-started' },
          { text: 'Inorganic (fastinorganicchemistry)', link: '/chem-inorganic/01-getting-started' },
          { text: 'Organic (fastorganicchemistry)', link: '/chem-organic/01-getting-started' },
          { text: 'Applied (fastappliedchemistry)', link: '/chem-applied/01-getting-started' },
        ],
      },
      { text: 'JSAtlas (Interactive)', link: 'http://localhost:3001', target: '_blank' },
    ],
    sidebar: {
      '/geo/': [{ text: 'fastgeo', items: guideItems('/geo') }],
      '/calc/': [{ text: 'fastcalc', items: guideItems('/calc') }],
      '/graph/': [{ text: 'fastgraph', items: guideItems('/graph') }],
      '/stats/': [{ text: 'faststats', items: guideItems('/stats') }],
      '/mechanics/': [{ text: 'fastmechanicdynamics', items: domainItems('/mechanics') }],
      '/thermo/': [{ text: 'fastthermodynamics', items: domainItems('/thermo') }],
      '/em/': [{ text: 'fastelectromagnetics', items: domainItems('/em') }],
      '/nuclear/': [{ text: 'fastnuclearquantum', items: domainItems('/nuclear') }],
      '/chem-general/': [{ text: 'fastgeneralchemistry', items: domainItems('/chem-general') }],
      '/chem-inorganic/': [{ text: 'fastinorganicchemistry', items: domainItems('/chem-inorganic') }],
      '/chem-organic/': [{ text: 'fastorganicchemistry', items: domainItems('/chem-organic') }],
      '/chem-applied/': [{ text: 'fastappliedchemistry', items: domainItems('/chem-applied') }],
    },
  },
});
