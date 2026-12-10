// Site wide settings. Change values here, then run: node tools/build.mjs
export const SITE = {
  origin: 'https://www.onstramarketing.com',
  name: 'Onstra',
  phoneE164: '+19192950791',
  phoneDisplay: '(919)&nbsp;295&nbsp;0791', // shown without dashes per house style
  email: 'Onstrahq@gmail.com',
  calendly: 'https://calendly.com/onstrahq/setup-and-growth-consultation-1',
  // Tracking IDs from Christopher (December 7, 2026). GTM is installed on every page.
  // GA4 is loaded directly with gtag.js. Do not also add this Measurement ID as a Google tag inside GTM.
  GTM_ID: 'GTM-59C754F4',
  GA4_ID: 'G-M8KEMXMR2K',
  ogImage: '/assets/og-image.jpg',
  year: 2026,
  // Spanish is planned for a later phase (written by a fluent speaker). Reserved paths:
  //   /es/                 Spanish home
  //   /es/anuncios-en-google-hvac-carolina-del-norte/  Spanish HVAC landing page
  // When a page gets a Spanish twin, set its `es` field in pages.mjs; hreflang tags and the
  // hidden language switch in the footer turn on automatically for that page.
  spanishEnabled: true, // Spanish pages live at /es/ (see src/pages-es.mjs)
};
