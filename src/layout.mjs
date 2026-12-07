import { readFileSync } from 'node:fs';
import { SITE } from './config.mjs';
const css = readFileSync(new URL('./site.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n');
const logo = readFileSync(new URL('./logo.svg', import.meta.url), 'utf8').trim();
const logoNoAria = logo.replace('role="img" aria-label="Onstra"', 'aria-hidden="true"');

export const NAV = [
  ['/services/', 'Services'], ['/packages/', 'Packages'], ['/how-it-works/', 'How it works'],
  ['/about/', 'About'], ['/contact/', 'Contact'],
];


export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/Onstra+Marketing/data=!4m2!3m1!1s0xa90dbcd80116fb91:0x7ec5f27d519be15e';
// Rating 5.0 and 5 reviews were read from this Google Maps listing on December 7, 2026 (America/New_York).
// Excerpts below are verbatim from that listing, first name only. Owner and client-named reviews were not used.
export const CONTRACT = 'No long term contracts beyond a 3 month minimum. You give 1 month (30 days) notice before you cancel.';
export function reviewsBlock() {
  const u = GOOGLE_REVIEWS_URL;
  const ext = 'target="_blank" rel="noopener"';
  return `<div class="reviews">
<p class="reviews-score"><a href="${u}" ${ext}>5.0 on Google</a> from 5 reviews</p>
<p>Read what clients have written on our Google Business Profile. Case studies with hard numbers will be posted once we have them.</p>
<div class="quotes">
<figure><blockquote><p>Onstra helped us grow our business in a huge way.</p></blockquote><figcaption>Alex</figcaption></figure>
<figure><blockquote><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote><figcaption>Blake</figcaption></figure>
<figure><blockquote><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote><figcaption>Connie</figcaption></figure>
</div>
<p><a href="${u}" ${ext}>Read our Google reviews</a></p>
</div>`;
}

export const tel = (label = `Call ${SITE.phoneDisplay}`, cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="tel:${SITE.phoneE164}" data-track="call">${label}</a>`;
export const book = (label = 'Book a free 15 minute call', cls = 'btn btn-solid') =>
  `<a class="${cls}" href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>${label}</a>`;

const ICONS = {
  search: '<path d="M11 4a7 7 0 1 0 4.4 12.4L20 21" /><circle cx="11" cy="11" r="7"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  meta: '<path d="M3 15c2-7 5-9 7-6l4 6c2 3 4 2 5-1 1-3 0-7-2-7s-4 3-6 7"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  hand: '<path d="M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3l-2.5-4a2 2 0 0 1 3.4-2L7 14"/>',
  key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 6l3 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  snow: '<path d="M12 2v20M4 7l16 10M20 7L4 17"/>',
};
export const icon = (n) => `<div class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg></div>`;

let formCount = 0;
export function leadForm({ location, page, heading = 'Get your free marketing plan', sub = 'Takes about a minute. We call you back with an honest look at your market.', h = 'h2' }) {
  const n = ++formCount;
  const id = (f) => `f${n}-${f}`;
  return `<form class="form-card" name="hvac-lead" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="company-website" aria-labelledby="${id('h')}">
<input type="hidden" name="form-name" value="hvac-lead">
<input type="hidden" name="form_location" value="${location}">
<input type="hidden" name="page" value="${page}">
<p class="hidden"><label>Leave this empty <input type="text" name="company-website" tabindex="-1" autocomplete="off"></label></p>
<${h} id="${id('h')}">${heading}</${h}>
<p class="sub">${sub}</p>
<p class="guar-chip">At least one booked job in your first 30 days, or month two management is free.</p>
<div class="fields">
<div><label for="${id('name')}">Your name</label><input id="${id('name')}" name="name" type="text" autocomplete="name" required></div>
<div><label for="${id('company')}">Company name</label><input id="${id('company')}" name="company" type="text" autocomplete="organization" required></div>
<div><label for="${id('phone')}">Phone</label><input id="${id('phone')}" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
<div><label for="${id('email')}">Email</label><input id="${id('email')}" name="email" type="email" autocomplete="email" required></div>
<div><label for="${id('area')}">Service area</label><input id="${id('area')}" name="service_area" type="text" placeholder="Main towns or counties" required></div>
<div><label for="${id('budget')}">Monthly ad budget</label><select id="${id('budget')}" name="monthly_ad_budget" required>
<option value="">Choose one</option><option>Under $1,000 (below our paid ads minimum)</option><option>$1,000 to $2,500</option><option>$2,500 to $5,000</option><option>$5,000 or more</option><option>Not sure yet</option></select></div>
<div class="full"><label for="${id('notes')}">What do you want more of? <span style="font-weight:500">(optional)</span></label><textarea id="${id('notes')}" name="notes" placeholder="For example: more replacement estimates, fewer missed calls"></textarea></div>
</div>
<button class="btn btn-primary" type="submit">Get my free plan</button>
<p class="form-note">We only use your info to contact you about your plan. No spam, and we never sell your details. See our <a href="/privacy/">privacy policy</a>.</p>
</form>`;
}

export function band({ title = 'Want an honest look at your marketing?', text = 'Book a free 15 minute call. We look at your ads, your Google listing, and how your calls get followed up, and tell you what we would change. If we are not the right fit, we will say so.' } = {}) {
  return `<section><div class="wrap"><div class="band"><div><h2>${title}</h2><p class="lead">${text}</p></div><div class="btn-row">${book()}${tel(`Call ${SITE.phoneDisplay}`, 'btn btn-ghost')}</div></div></div></section>`;
}

export function faq(items) {
  return `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}</div>`;
}
export const faqSchema = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

const ORG = {
  '@type': 'ProfessionalService', '@id': `${SITE.origin}/#business`, name: 'Onstra', alternateName: 'Onstra Marketing',
  url: `${SITE.origin}/`, telephone: '+1-919-295-0791', email: SITE.email,
  image: `${SITE.origin}${SITE.ogImage}`, logo: `${SITE.origin}/assets/onstra-logo.svg`,
  description: 'HVAC marketing and lead generation: Google Ads, Local Services Ads, Meta ads, SEO, websites, Google Business Profile, and follow up systems. Based in Clayton, North Carolina, serving HVAC companies across North Carolina and nationwide.',
  address: { '@type': 'PostalAddress', addressLocality: 'Clayton', addressRegion: 'NC', addressCountry: 'US' },
  areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'AdministrativeArea', name: 'Johnston County, NC' }, { '@type': 'City', name: 'Clayton, NC' }, { '@type': 'Country', name: 'United States' }],
  founder: { '@type': 'Person', '@id': `${SITE.origin}/about/#christopher`, name: 'Christopher Nieves', jobTitle: 'CEO' },
  knowsAbout: ['HVAC marketing', 'Google Ads', 'Local Services Ads', 'Meta ads', 'SEO', 'Website design', 'Google Business Profile', 'Missed call text back', 'Review generation'],
};

function gtmHead() {
  return `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${SITE.GTM_ID}');</script>
<!-- End Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.GA4_ID}"></script>
<script>
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${SITE.GA4_ID}');
</script>`;
}

function gtmNoscript() {
  return `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${SITE.GTM_ID}"
height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
}

function trackingScript() {
  return `<script>
(function(){
window.dataLayer=window.dataLayer||[];
function trackLead(method){
  dataLayer.push({event:'generate_lead',lead_method:method,page_path:location.pathname});
  if(typeof gtag==='function')gtag('event','generate_lead',{method:method,page_path:location.pathname});
}
window.onstraTrack=function(name,p){p=p||{};var o={event:name};for(var k in p)o[k]=p[k];dataLayer.push(o);if(typeof gtag==='function')gtag('event',name,p);};
document.querySelectorAll('form[name="hvac-lead"]').forEach(function(f){f.addEventListener('submit',function(){trackLead('form');});});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"]');if(a)trackLead('call');});
var calLoaded=false;
function openCal(url){if(window.Calendly){Calendly.initPopupWidget({url:url});return;}if(calLoaded)return;calLoaded=true;var l=document.createElement('link');l.rel='stylesheet';l.href='https://assets.calendly.com/assets/external/widget.css';document.head.appendChild(l);var s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.async=true;s.onload=function(){Calendly.initPopupWidget({url:url})};s.onerror=function(){window.open(url,'_blank','noopener')};document.head.appendChild(s);}
document.querySelectorAll('a[data-calendly]').forEach(function(a){a.addEventListener('click',function(e){trackLead('booking');e.preventDefault();openCal(a.href);});});
window.addEventListener('message',function(e){if(e.origin!=='https://calendly.com'||!e.data||typeof e.data.event!=='string')return;if(e.data.event==='calendly.event_scheduled'){dataLayer.push({event:'booking_scheduled',page_path:location.pathname});if(typeof gtag==='function')gtag('event','booking_scheduled',{page_path:location.pathname});}});
var m=document.querySelector('.menu');if(m)m.addEventListener('click',function(e){if(e.target.closest('a'))m.removeAttribute('open');});
})();
</script>`;
}

export function render(p) {
  const url = `${SITE.origin}${p.path}`;
  const title = p.title;
  const graph = [ORG, { '@type': 'WebSite', '@id': `${SITE.origin}/#website`, url: `${SITE.origin}/`, name: 'Onstra', publisher: { '@id': `${SITE.origin}/#business` }, inLanguage: 'en-US' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description: p.desc, isPartOf: { '@id': `${SITE.origin}/#website` }, inLanguage: 'en-US' }];
  if (p.crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...p.crumbs].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${SITE.origin}${u}` })) });
  if (p.schema) graph.push(...p.schema);
  const ld = p.noindex ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  const hreflang = p.noindex ? '' : `<link rel="alternate" hreflang="en-US" href="${url}">${SITE.spanishEnabled && p.es ? `<link rel="alternate" hreflang="es-US" href="${SITE.origin}${p.es}">` : ''}<link rel="alternate" hreflang="x-default" href="${url}">`;
  const navLinks = NAV.map(([h, l]) => `<a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const crumbsHtml = p.crumbs ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / ${p.crumbs.map(([n, u], i) => i === p.crumbs.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${u}">${n}</a>`).join(' / ')}</nav>` : '';
  const body = p.body.replace('{{crumbs}}', crumbsHtml);
  return `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${gtmHead()}
<title>${title}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow">`}
${hreflang}
<meta name="theme-color" content="#0A0A0A">
<link rel="preload" href="/assets/fonts/inter-latin-var.woff2" as="font" type="font/woff2" crossorigin>
${p.preload || ''}
<link rel="icon" type="image/svg+xml" href="/assets/onstra-asterisk.svg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Onstra">
<meta property="og:title" content="${p.ogTitle || title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.origin}${SITE.ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Onstra: more booked jobs for HVAC companies">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${p.ogTitle || title}">
<meta name="twitter:description" content="${p.desc}">
<meta name="twitter:image" content="${SITE.origin}${SITE.ogImage}">
${ld}
<style>${css}</style>
</head>
<body>
${gtmNoscript()}
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/" aria-label="Onstra home">${logoNoAria}</a>
<nav class="nav" aria-label="Main">${navLinks}</nav>
<a class="btn btn-solid btn-sm head-cta" href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>Book a free call</a>
<details class="menu"><summary><span class="bars" aria-hidden="true"></span>Menu</summary>
<nav class="menu-panel" aria-label="Mobile">${navLinks}<a href="/areas/">Areas we serve</a><a href="/hvac-marketing/">HVAC marketing</a><a class="btn btn-solid" href="tel:${SITE.phoneE164}">Call ${SITE.phoneDisplay}</a></nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer class="site-footer"><div class="wrap">
<div class="foot">
<div><a class="brand" href="/" aria-label="Onstra home">${logoNoAria}</a>
<p style="margin-top:12px">We get HVAC shops more booked jobs from Google, ads, and their own customer list. Based in Clayton, Johnston County, North Carolina, working with HVAC companies nationwide.</p>
<p><a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<div><h2>Services</h2><ul><li><a href="/services/#google-ads">Google Ads</a></li><li><a href="/services/#local-services-ads">Local Services Ads</a></li><li><a href="/services/#meta-ads">Meta ads</a></li><li><a href="/services/#seo">SEO</a></li><li><a href="/services/#websites">Websites</a></li><li><a href="/services/#follow-up">Follow up system</a></li></ul></div>
<div><h2>Areas</h2><ul>
<li><a href="/areas/">Areas we serve</a></li>
<li><a href="/hvac-marketing-clayton-nc/">Clayton, NC</a></li>
<li><a href="/hvac-marketing-north-carolina/">North Carolina</a></li>
<li><a href="/hvac-marketing-raleigh-nc/">Raleigh</a></li>
<li><a href="/hvac-marketing-charlotte-nc/">Charlotte</a></li>
<li><a href="/hvac-marketing-durham-nc/">Durham</a></li>
<li><a href="/hvac-marketing-greensboro-nc/">Greensboro</a></li>
<li><a href="/hvac-marketing-fayetteville-nc/">Fayetteville</a></li>
<li><a href="/hvac-marketing-wilmington-nc/">Wilmington</a></li>
<li><a href="/hvac-marketing-greenville-nc/">Greenville</a></li>
</ul></div>
<div><h2>Company</h2><ul><li><a href="/about/">About</a></li><li><a href="/packages/">Packages</a></li><li><a href="/how-it-works/">How it works</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li></ul></div>
</div>
<div class="foot-base"><span>&copy; ${SITE.year} Onstra. All rights reserved.</span>
<!-- Language switch slot, hidden until the Spanish pages exist (see src/config.mjs). -->
${SITE.spanishEnabled ? '<div class="lang-switch"><a href="/es/" hreflang="es" lang="es">Español</a></div>' : '<div class="lang-switch" hidden></div>'}</div>
</div></footer>
<div class="mbar">${tel('Call now', 'btn btn-ghost')}${book('Book a call', 'btn btn-solid')}</div>
${trackingScript()}
</body>
</html>
`;
}
