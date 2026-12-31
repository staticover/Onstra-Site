import { readFileSync } from 'node:fs';
import { SITE } from './config.mjs';
const css = readFileSync(new URL('./site.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n');
const logo = readFileSync(new URL('./logo.svg', import.meta.url), 'utf8').trim();
const logoNoAria = logo.replace('role="img" aria-label="Onstra"', 'aria-hidden="true"');

export const NAV = [
  ['/hvac-marketing-services-north-carolina/', 'Services'], ['/packages/', 'Packages'], ['/google-ads-for-hvac-companies-north-carolina/', 'HVAC'], ['/how-it-works/', 'How it works'],
  ['/about/', 'About'], ['/contact/', 'Contact'],
];


export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/Onstra+Marketing/data=!4m2!3m1!1s0xa90dbcd80116fb91:0x7ec5f27d519be15e';
// Rating 5.0 and 5 reviews were read from this Google Maps listing on December 7, 2026 (America/New_York).
// Excerpts below are verbatim from that listing, first name only. Owner and client-named reviews were not used.
export const CONTRACT = 'No long term contracts beyond a 3 month minimum. You give 1 month (30 days) notice before you cancel.';
export const FIVE_STARS = '<span class="stars" aria-hidden="true">' + '<svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg>'.repeat(5) + '</span>';

export function reviewsBlock() {
  const u = GOOGLE_REVIEWS_URL;
  const ext = 'target="_blank" rel="noopener"';
  return `<div class="reviews">
<p class="reviews-score">${FIVE_STARS}<a href="${u}" ${ext}>5.0 on Google</a> from 5 verified reviews</p>
<div class="quotes">
<figure><blockquote><p>Onstra helped us grow our business in a huge way.</p></blockquote><figcaption><span>Alex</span><span>Google review</span></figcaption></figure>
<figure><blockquote><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote><figcaption><span>Blake</span><span>Google review</span></figcaption></figure>
<figure><blockquote><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote><figcaption><span>Connie</span><span>Google review</span></figcaption></figure>
</div>
<p style="margin-top:18px"><a href="${u}" ${ext}>See all reviews on Google</a></p>
</div>`;
}

export const NAV_ES = [['/es/', 'Inicio'], ['/es/anuncios-en-google-hvac-carolina-del-norte/', 'Marketing para HVAC']];
// Same three Google reviews as the English block. Quotes stay in English (as written), with a labeled Spanish translation.
export function reviewsBlockEs() {
  const u = GOOGLE_REVIEWS_URL;
  const ext = 'target="_blank" rel="noopener"';
  return `<div class="reviews">
<p class="reviews-score"><a href="${u}" ${ext}>5.0 en Google</a> de 5 reseñas</p>
<p>Lea lo que han escrito nuestros clientes en nuestro Perfil de Empresa de Google. Las reseñas que mostramos están en inglés, tal como las escribieron, y debajo de cada una va nuestra traducción. Publicaremos casos de estudio con números concretos cuando los tengamos.</p>
<div class="quotes">
<figure><blockquote lang="en"><p>Onstra helped us grow our business in a huge way.</p></blockquote><p class="tr">Traducción nuestra: Onstra nos ayudó a hacer crecer nuestro negocio en grande.</p><figcaption>Alex</figcaption></figure>
<figure><blockquote lang="en"><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote><p class="tr">Traducción nuestra: Onstra me ayudó a poner en marcha mi pequeño negocio de café en Clayton. No sabía por dónde empezar y fueron muy pacientes y conocedores. ¡No puedo recomendarlos lo suficiente!</p><figcaption>Blake</figcaption></figure>
<figure><blockquote lang="en"><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote><p class="tr">Traducción nuestra: ¡Recomiendo muchísimo esta empresa a cualquiera que esté empezando un negocio!</p><figcaption>Connie</figcaption></figure>
</div>
<p><a href="${u}" ${ext}>Lea nuestras reseñas en Google</a></p>
</div>`;
}

export const tel = (label = 'Call now', cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="tel:${SITE.phoneE164}" data-track="call">${label}</a>`;
export const book = (label = 'Book a free consultation', cls = 'btn btn-solid') =>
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

export const ES_TRUST = 'Hablamos español: su llamada es en español.';
let formCount = 0;
export function leadForm({ location, page, heading = 'Tell us about your business', sub = 'A few details help us prepare an honest plan before we call.', h = 'h2' }) {
  const n = ++formCount;
  const id = (f) => `f${n}-${f}`;
  const services = ['Local Website Setup', 'Google Business Profile', 'Local SEO', 'Google Ads', 'Meta Ads', 'SEO', 'Social Media'];
  return `<form class="form-card form-prequal" name="hvac-lead" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="company-website" aria-labelledby="${id('h')}">
<input type="hidden" name="form-name" value="hvac-lead">
<input type="hidden" name="form_location" value="${location}">
<input type="hidden" name="page" value="${page}">
<p class="hidden"><label>Leave this empty <input type="text" name="company-website" tabindex="-1" autocomplete="off"></label></p>
<${h} id="${id('h')}">${heading}</${h}>
<p class="sub">${sub}</p>
<div class="fields">
<div><label for="${id('name')}">Your name</label><input id="${id('name')}" name="name" type="text" autocomplete="name" required></div>
<div><label for="${id('company')}">Business name</label><input id="${id('company')}" name="company" type="text" autocomplete="organization" required></div>
<div><label for="${id('phone')}">Phone</label><input id="${id('phone')}" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
<div><label for="${id('email')}">Email</label><input id="${id('email')}" name="email" type="email" autocomplete="email" required></div>
<div class="full"><label for="${id('desc')}">Describe your business</label><input id="${id('desc')}" name="business_description" type="text" placeholder="For example: family owned plumbing company in Raleigh"></div>
<div><label for="${id('budget')}">Monthly marketing budget</label><select id="${id('budget')}" name="monthly_marketing_budget" aria-describedby="${id('budget-note')}" required>
<option value="">Choose one</option><option>Under $750</option><option>$750 to $2,000</option><option>$2,000 to $5,000</option><option>$5,000 or more</option><option>One time website only</option><option>Not sure yet</option></select><p class="field-hint" id="${id('budget-note')}">Ad spend for Google and Meta is separate. You pay it directly to those platforms.</p></div>
<div><label for="${id('years')}">Years in business</label><select id="${id('years')}" name="years_in_business">
<option value="">Choose one</option><option>Less than 1 year</option><option>1 to 3 years</option><option>3 to 5 years</option><option>5 to 10 years</option><option>More than 10 years</option></select></div>
<div><label for="${id('start')}">Looking to start when?</label><select id="${id('start')}" name="start_timing">
<option value="">Choose one</option><option>ASAP</option><option>Within 30 days</option><option>1 to 3 months</option><option>Just researching</option></select></div>
<div><label for="${id('heard')}">How did you hear about us?</label><select id="${id('heard')}" name="referral_source">
<option value="">Choose one</option><option>Google Search</option><option>Google Maps</option><option>Referral</option><option>Social media</option><option>Email or outreach</option><option>Other</option></select></div>
<fieldset class="full svc-checks">
<legend>Services interested in</legend>
<div class="svc-check-grid">
${services.map((sv, i) => `<label class="svc-check" for="${id('svc' + i)}"><input id="${id('svc' + i)}" type="checkbox" name="services_interested" value="${sv}"><span>${sv}</span></label>`).join('')}
</div>
</fieldset>
<div class="full"><label for="${id('help')}">How can we help?</label><textarea id="${id('help')}" name="help_needed"></textarea></div>
</div>
<div class="consent-row">
<input id="${id('sms')}" name="sms_consent" type="checkbox" value="yes">
<label for="${id('sms')}">I agree to receive text messages from Onstra Marketing regarding my request. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional.</label>
</div>
<button class="btn btn-primary" type="submit">Send my request</button>
<p class="form-note">We only use your info to respond to your request. No spam, and we never sell your details. See our <a href="/privacy/">privacy policy</a>.</p>
</form>`;
}

export function leadFormEs({ location, page, heading = 'Reciba su plan de marketing gratis', sub = 'Toma cerca de un minuto. Le devolvemos la llamada con un análisis honesto de su mercado.', h = 'h2' }) {
  const n = ++formCount;
  const id = (f) => `f${n}-${f}`;
  // Same Netlify form name and field names as the English form, so submissions land in one place.
  return `<form class="form-card" name="hvac-lead" method="POST" action="/es/gracias/" data-netlify="true" netlify-honeypot="company-website" aria-labelledby="${id('h')}">
<input type="hidden" name="form-name" value="hvac-lead">
<input type="hidden" name="form_location" value="${location}">
<input type="hidden" name="page" value="${page}">
<p class="hidden"><label>Deje este campo vacío <input type="text" name="company-website" tabindex="-1" autocomplete="off"></label></p>
<${h} id="${id('h')}">${heading}</${h}>
<p class="sub">${sub}</p>
<p class="guar-chip">1 llamada en 30 días o el segundo mes es gratis.</p>
<div class="fields">
<div><label for="${id('name')}">Su nombre</label><input id="${id('name')}" name="name" type="text" autocomplete="name" required></div>
<div><label for="${id('company')}">Nombre de la empresa</label><input id="${id('company')}" name="company" type="text" autocomplete="organization" required></div>
<div><label for="${id('phone')}">Teléfono</label><input id="${id('phone')}" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
<div><label for="${id('email')}">Correo electrónico</label><input id="${id('email')}" name="email" type="email" autocomplete="email" required></div>
<div><label for="${id('area')}">Área de servicio</label><input id="${id('area')}" name="service_area" type="text" placeholder="Pueblos o condados principales" required></div>
<div><label for="${id('budget')}">Inversión mensual en anuncios</label><select id="${id('budget')}" name="monthly_ad_budget" required>
<option value="">Elija una</option><option>Menos de $750</option><option>$750 a $2,000</option><option>$2,000 a $5,000</option><option>$5,000 o más</option><option>Solo sitio web, pago único</option><option>Todavía no estoy seguro</option></select></div>
<div class="full"><label for="${id('notes')}">¿Qué quiere más? <span style="font-weight:500">(opcional)</span></label><textarea id="${id('notes')}" name="notes" placeholder="Por ejemplo: más cambios de sistema, menos llamadas perdidas"></textarea></div>
</div>
<button class="btn btn-primary" type="submit">Quiero mi plan gratis</button>
<p class="es-line">${ES_TRUST}</p>
<p class="form-note">Usamos su información solo para comunicarnos con usted sobre su plan. Sin spam, y nunca vendemos sus datos. Vea nuestra <a href="/privacy/" lang="en">política de privacidad (en inglés)</a>.</p>
</form>`;
}

export function band({ title = 'Want an honest look at your marketing?', text = 'Book a free consultation. We look at your ads, your Google listing, and how your calls get followed up, and tell you what we would change. If we are not the right fit, we will say so.' } = {}) {
  return `<section><div class="wrap"><div class="band"><div><h2>${title}</h2><p class="lead">${text}</p></div><div class="btn-row">${book()}${tel('Call now', 'btn btn-ghost')}</div></div></div></section>`;
}

export function faq(items) {
  return `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}</div>`;
}
export const faqSchema = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

const ORG = {
  '@type': 'ProfessionalService', '@id': `${SITE.origin}/#business`, name: 'Onstra', alternateName: 'Onstra Marketing',
  url: `${SITE.origin}/`, telephone: '+1-919-295-0791', email: SITE.email,
  image: `${SITE.origin}${SITE.ogImage}`, logo: `${SITE.origin}/assets/onstra-logo.svg`,
  description: 'Digital marketing for local service businesses nationwide, with deep proof in HVAC: SEO, Google Ads, Google Business Profile, Meta Ads, and web design. Home based in Clayton, North Carolina, serving clients in English and Spanish.',
  address: { '@type': 'PostalAddress', addressLocality: 'Clayton', addressRegion: 'NC', addressCountry: 'US' },
  areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'AdministrativeArea', name: 'Johnston County, NC' }, { '@type': 'City', name: 'Clayton, NC' }, { '@type': 'Country', name: 'United States' }],
  founder: { '@type': 'Person', '@id': `${SITE.origin}/about/#christopher`, name: 'Christopher Nieves', jobTitle: 'CEO' },
  knowsAbout: ['HVAC marketing', 'Google Ads', 'Local Services Ads', 'Meta ads', 'SEO', 'Website design', 'Google Business Profile', 'Missed call text back', 'Review generation'],
};

function gtmHead() {
  return `<!-- Google Consent Mode v2: denied by default, updated from the saved cookie choice -->
<script>
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
try{var oc=JSON.parse(localStorage.getItem('onstra_cookie_consent')||'null');if(oc&&typeof oc==='object'){gtag('consent','update',{analytics_storage:oc.analytics?'granted':'denied',ad_storage:oc.marketing?'granted':'denied',ad_user_data:oc.marketing?'granted':'denied',ad_personalization:oc.marketing?'granted':'denied'});}}catch(e){}
</script>
<!-- Google Tag Manager -->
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
if(m)document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.removeAttribute('open');m.querySelector('summary').focus();}});
})();
</script>`;
}


function cookieBanner(es) {
  const t = es ? {
    label: 'Aviso de cookies', title: 'Cookies en este sitio',
    text: 'Usamos cookies necesarias para que el sitio funcione. Con su permiso, también usamos cookies de análisis y de marketing para entender cómo se usa el sitio.',
    accept: 'Aceptar todo', reject: 'Rechazar todo', prefs: 'Preferencias', save: 'Guardar preferencias', close: 'Cerrar preferencias de cookies',
    nec: 'Necesarias', necD: 'Necesarias para que el sitio funcione y para recordar su elección. Siempre activas.',
    ana: 'Análisis', anaD: 'Nos ayudan a ver cómo los visitantes usan el sitio, con Google Analytics.',
    mkt: 'Marketing', mktD: 'Se usan para medir anuncios y mostrar anuncios relevantes.',
    always: 'Siempre activas', more: 'Lea nuestra política de privacidad (en inglés)', moreHref: '/privacy/#cookies',
  } : {
    label: 'Cookie notice', title: 'Cookies on this site',
    text: 'We use necessary cookies to make this site work. With your permission, we also use analytics and marketing cookies to understand how the site is used.',
    accept: 'Accept all', reject: 'Reject all', prefs: 'Preferences', save: 'Save preferences', close: 'Close cookie preferences',
    nec: 'Necessary', necD: 'Needed for the site to work and to remember your choice. Always on.',
    ana: 'Analytics', anaD: 'Help us see how visitors use the site, using Google Analytics.',
    mkt: 'Marketing', mktD: 'Used to measure ads and show relevant ads.',
    always: 'Always on', more: 'Read our privacy policy', moreHref: '/privacy/#cookies',
  };
  return `<section class="cookie" id="cookie-banner" role="region" aria-label="${t.label}" hidden>
<div class="cookie-main">
<p class="cookie-title">${t.title}</p>
<p class="cookie-text">${t.text} <a href="${t.moreHref}"${es ? ' lang="en"' : ''}>${t.more}</a>.</p>
<div class="cookie-actions cookie-actions-main">
<button type="button" class="btn btn-primary btn-sm" data-cookie-accept>${t.accept}</button>
<button type="button" class="btn btn-ghost btn-sm" data-cookie-reject>${t.reject}</button>
<button type="button" class="btn btn-ghost btn-sm" data-cookie-prefs aria-expanded="false" aria-controls="cookie-prefs">${t.prefs}</button>
</div>
</div>
<div class="cookie-prefs" id="cookie-prefs" hidden>
<div class="cookie-opt"><div><span class="cookie-opt-name" id="ck-nec">${t.nec}</span><span class="cookie-opt-desc" id="ck-nec-d">${t.necD}</span></div><span class="cookie-always">${t.always}</span></div>
<div class="cookie-opt"><div><label class="cookie-opt-name" for="ck-analytics">${t.ana}</label><span class="cookie-opt-desc" id="ck-ana-d">${t.anaD}</span></div><input type="checkbox" id="ck-analytics" role="switch" aria-describedby="ck-ana-d"></div>
<div class="cookie-opt"><div><label class="cookie-opt-name" for="ck-marketing">${t.mkt}</label><span class="cookie-opt-desc" id="ck-mkt-d">${t.mktD}</span></div><input type="checkbox" id="ck-marketing" role="switch" aria-describedby="ck-mkt-d"></div>
<div class="cookie-actions"><button type="button" class="btn btn-primary btn-sm" data-cookie-save>${t.save}</button></div>
</div>
</section>`;
}

const COOKIE_SCRIPT = `<script>
(function(){
var KEY='onstra_cookie_consent';
var banner=document.getElementById('cookie-banner');if(!banner)return;
var prefs=document.getElementById('cookie-prefs');
var prefsBtn=banner.querySelector('[data-cookie-prefs]');
var ana=document.getElementById('ck-analytics'),mkt=document.getElementById('ck-marketing');
var lastFocus=null;
function read(){try{var c=JSON.parse(localStorage.getItem(KEY)||'null');return c&&typeof c==='object'?c:null;}catch(e){return null;}}
function apply(c){if(typeof gtag==='function')gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:c.marketing?'granted':'denied',ad_user_data:c.marketing?'granted':'denied',ad_personalization:c.marketing?'granted':'denied'});}
function save(c){c.necessary=true;c.updated=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){}apply(c);close();}
function syncToggles(){var c=read()||{};ana.checked=!!c.analytics;mkt.checked=!!c.marketing;}
function open(showPrefs,trigger){lastFocus=trigger||document.activeElement;banner.hidden=false;document.body.classList.add('cookie-open');syncToggles();prefs.hidden=!showPrefs;prefsBtn.setAttribute('aria-expanded',showPrefs?'true':'false');var f=showPrefs?ana:banner.querySelector('[data-cookie-accept]');if(f)f.focus();}
function close(){banner.hidden=true;document.body.classList.remove('cookie-open');prefs.hidden=true;prefsBtn.setAttribute('aria-expanded','false');if(lastFocus&&lastFocus.focus&&document.contains(lastFocus))lastFocus.focus();lastFocus=null;}
banner.querySelector('[data-cookie-accept]').addEventListener('click',function(){save({analytics:true,marketing:true});});
banner.querySelector('[data-cookie-reject]').addEventListener('click',function(){save({analytics:false,marketing:false});});
banner.querySelector('[data-cookie-save]').addEventListener('click',function(){save({analytics:ana.checked,marketing:mkt.checked});});
prefsBtn.addEventListener('click',function(){var show=prefs.hidden;prefs.hidden=!show;prefsBtn.setAttribute('aria-expanded',show?'true':'false');if(show)ana.focus();});
document.querySelectorAll('[data-cookie-open]').forEach(function(b){b.addEventListener('click',function(){open(true,b);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!banner.hidden&&read())close();});
if(!read()){banner.hidden=false;document.body.classList.add('cookie-open');}
})();
</script>`;

function footerEn(p, _l) {
  const switchHrefEn = p.es || '/es/';
  return `<footer class="site-footer"><div class="wrap">
<div class="foot">
<div><a class="brand" href="/" aria-label="Onstra home">${logoNoAria}</a>
<p style="margin-top:12px">We help local service businesses nationwide get found and get booked through SEO, Google Ads, Google Business Profile, Meta Ads, and web design. Home based in Clayton, North Carolina. Se habla español.</p>
<p><a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<div><h2>Services</h2><ul><li><a href="/hvac-marketing-services-north-carolina/#google-ads">Google Ads</a></li><li><a href="/hvac-marketing-services-north-carolina/#local-services-ads">Local Services Ads</a></li><li><a href="/hvac-marketing-services-north-carolina/#meta-ads">Meta ads</a></li><li><a href="/hvac-marketing-services-north-carolina/#seo">SEO</a></li><li><a href="/hvac-marketing-services-north-carolina/#websites">Websites</a></li><li><a href="/hvac-marketing-services-north-carolina/#follow-up">Follow up system</a></li></ul></div>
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
<div><h2>Company</h2><ul><li><a href="/about/">About</a></li><li><a href="/packages/">Packages</a></li><li><a href="/how-it-works/">How it works</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/privacy/#cookies">Cookies</a></li><li><button type="button" class="link-btn" data-cookie-open>Cookie preferences</button></li></ul></div>
</div>
<p class="foot-faith">A faith based company. We help businesses grow so communities prosper.</p>
<div class="foot-base"><span>&copy; ${SITE.year} Onstra. All rights reserved.</span>
<div class="lang-switch"><a href="${switchHrefEn}" hreflang="es" lang="es">Español</a></div></div>
</div></footer>`;
}

function footerEs() {
  return `<footer class="site-footer"><div class="wrap">
<div class="foot">
<div><a class="brand" href="/es/" aria-label="Inicio de Onstra">${logoNoAria}</a>
<p style="margin-top:12px">Ayudamos a las empresas de HVAC a conseguir más trabajos agendados con Google, anuncios y su propia lista de clientes. Con base en Clayton, condado de Johnston, Carolina del Norte, trabajando con empresas de HVAC en todo el país.</p>
<p><a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<div><h2>Páginas</h2><ul><li><a href="/es/">Inicio</a></li><li><a href="/es/anuncios-en-google-hvac-carolina-del-norte/">Marketing para HVAC</a></li><li><a href="/privacy/" lang="en">Política de privacidad (en inglés)</a></li><li><button type="button" class="link-btn" data-cookie-open>Preferencias de cookies</button></li></ul></div>
<div><h2>Sitio en inglés</h2><ul><li><a href="/" lang="en">Onstra in English</a></li><li><a href="/packages/" lang="en">Packages</a></li><li><a href="/areas/" lang="en">Areas we serve</a></li></ul></div>
</div>
<div class="foot-base"><span>&copy; ${SITE.year} Onstra. Todos los derechos reservados.</span>
<div class="lang-switch"><a href="/" hreflang="en" lang="en">English</a></div></div>
</div></footer>`;
}

const ES_ORG_DESC = 'Marketing y generación de clientes para empresas de HVAC: Google Ads, Anuncios de Servicios Locales, anuncios en Meta, SEO, sitios web, Perfil de Empresa de Google y sistemas de seguimiento. Con base en Clayton, Carolina del Norte, trabajando con empresas de HVAC en Carolina del Norte y en todo el país.';
const ES_REVIEW_NOTE = 'NEEDS FLUENT SPANISH REVIEW BEFORE LAUNCH. Reviewer: Christopher (native Spanish speaker). Partly reviewed Dec 7, 2026: estimados and dueños de casa approved. Still open: trabajos agendados, tarifa de administración, una empresa basada en la fe. Notes: plans/spanish-review-notes.md.';

export function render(p) {
  const es = p.lang === 'es';
  const url = `${SITE.origin}${p.path}`;
  const title = p.title;
  const graph = [es ? { ...ORG, description: ES_ORG_DESC } : ORG, { '@type': 'WebSite', '@id': `${SITE.origin}/#website`, url: `${SITE.origin}/`, name: 'Onstra', publisher: { '@id': `${SITE.origin}/#business` }, inLanguage: es ? 'es' : 'en-US' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description: p.desc, isPartOf: { '@id': `${SITE.origin}/#website` }, inLanguage: es ? 'es' : 'en-US' }];
  if (p.crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: [es ? ['Inicio', '/es/'] : ['Home', '/'], ...p.crumbs].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${SITE.origin}${u}` })) });
  if (p.schema) graph.push(...p.schema);
  const ld = p.noindex ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  const alt = p.es ? [['en', url], ['es', `${SITE.origin}${p.es}`], ['x-default', url]] : p.en ? [['en', `${SITE.origin}${p.en}`], ['es', url], ['x-default', `${SITE.origin}${p.en}`]] : null;
  const hreflang = p.noindex ? '' : alt ? alt.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${h}">`).join('') : `<link rel="alternate" hreflang="en-US" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">`;
  const switchHref = es ? (p.en || '/') : (p.es || '/es/');
  const langLink = es ? `<a class="lang-link" href="${switchHref}" hreflang="en" lang="en">English</a>` : `<a class="lang-link" href="${switchHref}" hreflang="es" lang="es">Español</a>`;
  const langItem = es ? `<a class="lang-item" href="${switchHref}" hreflang="en" lang="en">English</a>` : `<a class="lang-item" href="${switchHref}" hreflang="es" lang="es">Español</a>`;
  const navLinks = (es ? NAV_ES : NAV).map(([h, l]) => `<a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const crumbsHtml = p.crumbs ? `<nav class="crumbs" aria-label="${es ? 'Ruta de navegación' : 'Breadcrumb'}"><a href="${es ? '/es/' : '/'}">${es ? 'Inicio' : 'Home'}</a> / ${p.crumbs.map(([n, u], i) => i === p.crumbs.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${u}">${n}</a>`).join(' / ')}</nav>` : '';
  const body = p.body.replace('{{crumbs}}', crumbsHtml);
  return `<!DOCTYPE html>${es ? `\n<!-- ${ES_REVIEW_NOTE} -->` : ''}
<html lang="${es ? 'es' : 'en-US'}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${gtmHead()}
<title>${title}</title>
<meta name="description" content="${p.desc}">
${process.env.ONSTRA_DRAFT === '1' ? '<meta name="robots" content="noindex, nofollow">' : (p.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow">`)}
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
<meta property="og:image:alt" content="${p.ogAlt || (es ? 'Onstra: más trabajos agendados para empresas de HVAC' : 'Onstra: more booked jobs for HVAC companies')}">
<meta property="og:locale" content="${es ? 'es_US' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${p.ogTitle || title}">
<meta name="twitter:description" content="${p.desc}">
<meta name="twitter:image" content="${SITE.origin}${SITE.ogImage}">
${ld}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
${gtmNoscript()}
${es ? '<a class="skip" href="#main">Saltar al contenido</a>' : '<a class="skip" href="#main">Skip to content</a>'}
<header class="site-header"><div class="wrap">
<a class="brand" href="${es ? '/es/' : '/'}" aria-label="${es ? 'Inicio de Onstra' : 'Onstra home'}">${logoNoAria}</a>
<nav class="nav" aria-label="${es ? 'Principal' : 'Main'}">${navLinks}</nav>
${langLink}
<a class="btn btn-solid btn-sm head-cta" href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>${es ? 'Reservar llamada' : 'Get In Touch'}</a>
<details class="menu"><summary><span class="bars" aria-hidden="true"></span>${es ? 'Menú' : 'Menu'}</summary>
<nav class="menu-panel" aria-label="${es ? 'Móvil' : 'Mobile'}">${navLinks}${es ? '' : '<a href="/areas/">Areas we serve</a><a href="/google-ads-for-hvac-companies-north-carolina/">HVAC marketing</a>'}${langItem}<a class="btn btn-solid" href="tel:${SITE.phoneE164}">${es ? 'Llama' : 'Call'} ${SITE.phoneDisplay}</a></nav></details>
</div></header>
<main id="main" tabindex="-1">
${body}
</main>
${es ? footerEs() : footerEn(p, langLink)}
<nav class="mbar" aria-label="${es ? 'Llamar o reservar' : 'Call or book'}">${es ? tel('Llama ahora', 'btn btn-ghost') + book('Reservar llamada', 'btn btn-solid') : tel('Call now', 'btn btn-ghost') + book('Book a free consultation', 'btn btn-solid')}</nav>
${cookieBanner(es)}
${trackingScript()}
${COOKIE_SCRIPT}
<script>
(function(){
if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=[].slice.call(document.querySelectorAll('main section:not(.hero) .sec-head, main .svc-card, main .steps3 li, main .proof-tile, main .why-item, main .guar-callout, main .quotes figure'));
if(!els.length)return;
document.documentElement.classList.add('rv');
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
els.forEach(function(el){el.classList.add('reveal');io.observe(el);});
window.onstraReveal=true;
})();
</script>
</body>
</html>
`;
}
