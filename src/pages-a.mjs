import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book, reviewsBlock, GOOGLE_REVIEWS_URL, CONTRACT, FIVE_STARS } from './layout.mjs';

const photo = (w, h, sizes) => `<picture>
  <source type="image/avif" srcset="/assets/img/christopher-nieves-160.avif 160w, /assets/img/christopher-nieves-320.avif 320w, /assets/img/christopher-nieves-640.avif 640w" sizes="${sizes}">
  <source type="image/webp" srcset="/assets/img/christopher-nieves-160.webp 160w, /assets/img/christopher-nieves-320.webp 320w, /assets/img/christopher-nieves-640.webp 640w" sizes="${sizes}">
  <img src="/assets/img/christopher-nieves-640.webp" alt="Christopher Nieves, founder of Onstra" width="${w}" height="${h}" loading="lazy" decoding="async">
</picture>`;
const smallPhoto = photo(160, 170, '80px');
export { photo, smallPhoto };

const ICONS = {
  seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8M8 11.5l2 2 3.5-4"/>',
  meta: '<path d="M4 14c0-4 1.6-7 4-7 3.5 0 4.5 10 8 10 2.4 0 4-3 4-7s-1.6-7-4-7c-3.5 0-4.5 10-8 10-2.4 0-4-3-4-6z"/>',
  social: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
  ppc: '<path d="M5 4.5 18.5 12 12 13.8 9.6 20z"/><path d="m12.5 14.5 3.5 5"/>',"ads":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\" fill=\"currentColor\"/><path d=\"M12 3v2M21 12h-2\"/>","pin":"<path d=\"M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>","code":"<path d=\"M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15\"/>","shield":"<path d=\"M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3z\"/><path d=\"m8.8 12 2.2 2.2 4.3-4.4\"/>","key":"<circle cx=\"8\" cy=\"14\" r=\"4\"/><path d=\"m11 11 9-9M17 5l2.5 2.5M14.5 7.5 17 10\"/>","chat":"<path d=\"M4 5h16v11H9l-5 4V5z\"/><path d=\"M8 9h8M8 12.5h5\"/>"};
const iconEl = (n) => '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg></span>';


export const PACKAGES = [
  { name: 'Launch', price: '$750', unit: 'Per month', note: 'No ad spend needed',
    items: ['Google Business Profile management', 'Weekly Google posts', 'Review requests', 'Local SEO pages', 'Monthly report'], monthly: true },
  { name: 'Pillar', price: '$2,000', unit: 'Per month plus ad spend', note: 'You pay ad spend separately, directly to Google and Meta',
    items: ['Google and Meta ads', 'Call tracking', 'Monthly report'], monthly: true },
  { name: 'Summit', price: '$5,000', prefix: 'Starting at', unit: 'Per month plus ad spend', note: 'You pay ad spend separately, directly to Google and Meta',
    items: ['Everything in Launch and Pillar', 'SEO', 'Social posting'], monthly: true },
];
const PACKAGES_ES = [
  { ...PACKAGES[0], unit: 'Al mes', note: 'No necesita inversión en anuncios',
    items: ['Administración del Perfil de Empresa de Google', 'Publicaciones semanales en Google', 'Solicitudes de reseñas', 'Páginas de SEO local', 'Reporte mensual'] },
  { ...PACKAGES[1], unit: 'Al mes más inversión en anuncios', note: 'Usted paga la inversión en anuncios por separado, directamente a Google y Meta',
    items: ['Anuncios en Google y Meta', 'Seguimiento de llamadas', 'Reporte mensual'] },
  { ...PACKAGES[2], prefix: 'Desde', unit: 'Al mes más inversión en anuncios', note: 'Usted paga la inversión en anuncios por separado, directamente a Google y Meta',
    items: ['Todo lo incluido en Launch y Pillar', 'SEO', 'Publicaciones en redes sociales'] },
];
export function oneTimeSetup(es = false) {
  const items = es
    ? ['Sitio web nuevo de 5 a 7 páginas', 'Configuración del Perfil de Empresa de Google', 'Configuración de Facebook y perfiles en redes sociales', 'Seguimiento de llamadas y formularios']
    : ['New 5 to 7 page website', 'Google Business Profile setup', 'Facebook and social profiles setup', 'Call and form tracking'];
  return `<aside class="onetime" aria-labelledby="onetime-h">
<div class="onetime-main">
<span class="onetime-label">${es ? '[ PAGO ÚNICO ]' : '[ ONE TIME ]'}</span>
<h3 id="onetime-h">${es ? 'Configuración de sitio web local' : 'Local Website Setup'}</h3>
<p>${es ? 'Muchos negocios comienzan aquí y luego agregan un plan mensual.' : 'Many shops start here, then add a monthly plan.'}</p>
</div>
<div class="onetime-details">
<p class="onetime-price"><b>$1,500</b> <span>${es ? 'Pago único' : 'One time'}</span></p>
<p class="onetime-note">${es ? '50% al comenzar y 50% al entregar' : '50% to start and 50% on delivery'}</p>
<ul class="check onetime-list">${items.map(x => `<li>${x}</li>`).join('')}</ul>
</div>
<div class="onetime-action">${book(es ? 'Reservar una consulta gratis' : 'Book a free consultation', 'btn btn-ghost').replace('<a ', `<a aria-label="${es ? 'Reservar una consulta gratis sobre la configuración de sitio web local' : 'Book a free consultation about Local Website Setup'}" `)}</div>
</aside>`;
}

export function packageCards(es = false) {
  return (es ? PACKAGES_ES : PACKAGES).map((p) => `<article class="ptier">
<h3>${p.name}</h3>
<div class="ptier-price"><p class="ptier-amount">${p.prefix ? `<span>${p.prefix}</span>` : ''}<b>${p.price}</b></p><span>${p.unit}</span></div>
<p class="ptier-note">${p.note}</p>
<ul class="check">${p.items.map((x) => `<li>${x}</li>`).join('')}</ul>
<div class="ptier-terms">${p.monthly ? (es ? '<strong>Mínimo de 3 meses</strong><span>1 llamada en 30 días o el segundo mes es gratis.</span>' : '<strong>3 month minimum</strong><span>1 call in 30 days or the second month is free.</span>') : ''}</div>
${book(es ? 'Reservar una consulta gratis' : 'Book a free consultation', 'btn btn-primary').replace('<a ', `<a aria-label="${es ? 'Reservar una consulta gratis sobre' : 'Book a free consultation about'} ${p.name}" `)}
</article>`).join("\n");
}

export const guaranteeSection = (dark = true) => `<section class="${dark ? 'dark' : 'bg-grey'}" id="guarantee" aria-labelledby="g-h"><div class="wrap split">
<div><span class="eyebrow">Our guarantee</span><h2 id="g-h">1 call in 30 days or the second month is free.</h2>
<p class="lead">This guarantee applies to all monthly plans: Launch, Pillar, and Summit. 3 month minimum, then 1 month notice to cancel.</p></div>
<ul class="terms">
<li><strong>You own your accounts:</strong> Your Google Ads account, website, and call data stay in your name.</li>
<li><strong>Call tracking included:</strong> See the real calls your marketing brings in.</li>
<li><strong>Fast launch:</strong> Google Ads go live within 5 to 7 business days of kickoff.</li>
</ul>
</div></section>`;

export const home = {
  path: '/',
  es: '/es/',
  title: 'Trusted Paid Ads and SEO Marketing Agency in Raleigh, North Carolina | Onstra',
  desc: 'Trusted paid ads and SEO marketing agency in Raleigh, North Carolina. Onstra helps local service businesses nationwide with SEO, Google Ads, Meta Ads, and web design.',
  ogTitle: 'Trusted Paid Ads and SEO Marketing Agency in Raleigh, North Carolina',
  ogAlt: 'Onstra Marketing for local service businesses nationwide',
  body: `<!-- 1 Hero -->
<section class="hero hero-rs hero-prem" aria-labelledby="h1">
<div class="wrap hero-prem-grid">
<div class="hero-copy">
<span class="eyebrow">Full Service Marketing · Nationwide</span>
<h1 id="h1">Trusted Paid Ads and SEO Marketing Agency in <span class="h1-accent">Raleigh, North Carolina</span></h1>
<p class="lead">Honest marketing for local service businesses. More calls, more booked jobs.</p>
<div class="btn-row">
${book('Book a free consultation', 'btn btn-solid')}
${tel('Call now', 'btn btn-ghost')}
</div>
<p class="hero-trust"><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">5.0 on Google</a><span>1 call in 30 days or the second month is free</span><span>Se habla español</span></p>
</div>
<div class="hero-visual hv2" aria-hidden="true">
<div class="sr-window">
<div class="sr-top"><span class="sr-dots"><i></i><i></i><i></i></span><span class="sr-brand">Google</span></div>
<div class="hv-bar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>ac repair near me</span></div>
<div class="sr-tabs"><span class="on">All</span><span>Maps</span><span>Images</span></div>
<div class="sr-ad">
<span class="sr-sponsored">Sponsored</span>
<span class="sr-url">yourcompany.com</span>
<span class="sr-title">AC Repair and Installation</span>
<span class="sr-meta">Your Google Ads result, shown to people searching right now</span>
</div>
<div class="sr-pack">
<span class="sr-pack-h">Map results</span>
<div class="sr-map"></div>
<div class="sr-biz">
<span class="sr-biz-name">Your Business</span>
<span class="sr-stars"><svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg><svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg><svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg><svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg><svg viewBox="0 0 20 20"><path d="M10 1.5l2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.3 5 16.9l.9-5.6-4-3.9 5.6-.8z"/></svg><b>5.0</b></span>
<span class="sr-biz-sub">Google Business Profile</span>
</div>
</div>
</div>
<span class="hv-example">Example</span>
</div>
</div>
</section>

<!-- 2 Reviews -->
<section id="reviews" class="sec-reviews" aria-labelledby="rev-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">Google Reviews</span>
<h2 id="rev-h">${FIVE_STARS} 5.0 on Google</h2>
</div>
<div class="quotes">
<figure><blockquote><p>Onstra helped us grow our business in a huge way.</p></blockquote><figcaption>Alex</figcaption></figure>
<figure><blockquote><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote><figcaption>Blake</figcaption></figure>
<figure><blockquote><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote><figcaption>Connie</figcaption></figure>
</div>
<p class="sec-foot"><a class="ulink" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">See all reviews on Google</a></p>
</div>
</section>

<!-- 3 Services -->
<section class="bg-grey" id="services" aria-labelledby="svc-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">What We Do</span>
<h2 id="svc-h">Full service marketing for local businesses</h2>
</div>
<div class="svc3 svc6">
<article class="svc-card">${iconEl('seo')}<h3>SEO</h3><p>Rank higher in Google for the searches that bring customers.</p></article>
<article class="svc-card">${iconEl('ads')}<h3>Google Ads</h3><p>Search ads that bring calls from people ready to hire.</p></article>
<article class="svc-card">${iconEl('meta')}<h3>Meta Ads</h3><p>Facebook and Instagram ads that keep your name in front of local customers.</p></article>
<article class="svc-card">${iconEl('pin')}<h3>Google Business Profile</h3><p>Show up on Maps when nearby customers search.</p></article>
<article class="svc-card">${iconEl('ppc')}<h3>PPC</h3><p>Pay per click campaigns managed around real leads, not clicks.</p></article>
<article class="svc-card">${iconEl('code')}<h3>Web Design</h3><p>Fast, clear websites built to turn visits into calls.</p></article>
</div>
<p class="sec-foot"><a class="ulink" href="/hvac-marketing-services-north-carolina/">See all services</a></p>
</div>
</section>

<!-- 4 How it works -->
<section id="process" aria-labelledby="proc-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">How It Works</span>
<h2 id="proc-h">Three simple steps</h2>
</div>
<ol class="steps3">
<li><span class="step-no">01</span><h3>Free audit</h3><p>We review your ads, Google profile, and website, honestly.</p></li>
<li><span class="step-no">02</span><h3>Launch in 5 to 7 business days</h3><p>Your Google Ads go live with call tracking included.</p></li>
<li><span class="step-no">03</span><h3>Get booked</h3><p>We track real calls and booked jobs.</p></li>
</ol>
</div>
</section>

<!-- 5 HVAC proof -->
<section class="dark" id="work" aria-labelledby="work-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">Our Proof · HVAC</span>
<h2 id="work-h">Real work for HVAC companies</h2>
</div>
<div class="proof2">
<article class="proof-tile">
<p class="proof-kicker">Smithfield, NC</p>
<h3>Top Air HVAC</h3>
<p>New bilingual website with call and form tracking, plus a full Google Business Profile update.</p>
<a class="ulink" href="https://topairllc.com/" target="_blank" rel="noopener">Visit topairllc.com</a>
</article>
<article class="proof-tile">
<p class="proof-kicker">Clayton, NC</p>
<h3>Mars Heating and Air</h3>
<p>A 19 page website with real job photos, service and town pages, and verified reviews.</p>
</article>
</div>
<p class="sec-foot"><a class="ulink" href="/google-ads-for-hvac-companies-north-carolina/">More about our HVAC work</a></p>
</div>
</section>

<!-- 6 Uniques + guarantee -->
<section id="why" aria-labelledby="why-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">Why Onstra</span>
<h2 id="why-h">Finally, someone honest you can trust</h2>
</div>
<div class="why3 uniq">
<div class="why-item"><span class="uniq-no">01</span><h3>We tell you the truth</h3><p>Clear reports on real calls and booked jobs. If ads are not right for you, we say so.</p></div>
<div class="why-item"><span class="uniq-no">02</span><h3>We spot what others miss</h3><p>We look from the ad to the phone call and find where jobs slip away.</p></div>
<div class="why-item"><span class="uniq-no">03</span><h3>We treat your business like ours</h3><p>Your accounts stay yours, and your results matter to us like our own.</p></div>
</div>
<div class="guar-callout">
<div class="guar-ico">${iconEl('shield')}</div>
<div><p class="guar-k">Our guarantee</p><p class="guar-t">1 call in 30 days or the second month is free.</p></div>
<a class="btn btn-primary" href="#lead-form">Get Your Free Plan</a>
</div>
</div>
</section>

<!-- Packages -->
<section class="dark pkg-sec" id="packages" aria-labelledby="pkg-h">
<div class="wrap">
<div class="sec-head">
<span class="eyebrow">Packages</span>
<h2 id="pkg-h">Pick the plan that fits your business</h2>
<p class="lead">Start with a one time setup, or choose a monthly plan to keep bringing in customers.</p>
</div>
<div class="ptiers">
${packageCards()}
</div>
${oneTimeSetup()}
<p class="sec-foot"><a class="ulink" href="/packages/">Compare packages</a></p>
</div>
</section>

<!-- 7 Service area + map -->
<section class="bg-grey" id="service-area" aria-labelledby="area-h">
<div class="wrap map-split">
<div>
<span class="eyebrow">Where We Work</span>
<h2 id="area-h">Based in Clayton, NC. Serving businesses nationwide.</h2>
<p class="lead">We meet nearby clients in person and work with everyone else by phone and video.</p>
<p class="es-inline"><strong>Se habla español.</strong> Work with us in English or Spanish.</p>
</div>
<div class="location-map">
<div class="location-map-frame">
<iframe src="https://www.google.com/maps?q=Clayton%2C%20NC&amp;z=11&amp;hl=en&amp;output=embed" title="Map of Onstra Marketing service area around Clayton, North Carolina" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>
<div class="location-map-bar">
<span>Clayton, NC · Nationwide</span>
<a class="location-map-link" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Open in Maps</a>
</div>
</div>
</div>
</section>

<!-- 8 Lead form -->
<section class="dark" id="lead-form" aria-labelledby="lead-h">
<div class="wrap lead-split">
<div>
<span class="eyebrow">Get Started</span>
<h2 id="lead-h">Tell us about your business</h2>
<p class="lead">We will call you back with an honest look at your market.</p>
<div class="contact-direct">
<a class="phone-link" href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a>
<p style="margin:0"><a class="ulink" href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>Or book a free consultation</a></p>
</div>
</div>
${leadForm({ location: 'home_bottom', page: '/', heading: 'Request your free plan', sub: 'Takes under a minute.', h: 'h3' })}
</div>
</section>`,
};

const svcFaq = [
  ['Do I need every service?', 'No. Most shops need two or three of these to start. We recommend the mix that fits your market and budget, and we will tell you if something will not help.'],
  ['Who does the work?', 'We manage the strategy, setup, and reporting, and specialist fulfillment partners help deliver parts of the work. You always have a direct line to our team.'],
  ['Is call tracking extra?', 'No. Call tracking is included, so every call from your marketing is counted and you can see which source it came from.'],
];
export const services = {
  path: '/hvac-marketing-services-north-carolina/', title: 'Marketing Services: SEO, Google Ads, Meta Ads and Web Design | Onstra',
  ogAlt: 'Onstra: marketing services for local service businesses',
  desc: 'Full service marketing for local service businesses: SEO, Google Ads, PPC, Meta Ads, Google Business Profile, web design, and social media. Call tracking included.',
  crumbs: [['Services', '/hvac-marketing-services-north-carolina/']],
  schema: [{ '@type': 'ItemList', name: 'Onstra marketing services', itemListElement: ['Google Ads management', 'Local Services Ads management', 'Meta ads', 'SEO', 'Web design', 'Google Business Profile management', 'Follow up system: missed call text back, estimate follow up, review requests, seasonal reminders'].map((n, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: n, provider: { '@id': `${SITE.origin}/#business` }, serviceType: 'HVAC marketing' } })) }, faqSchema(svcFaq)],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Services</span>
<h1>Full service marketing that ends in booked jobs.</h1>
<p class="lead">We help local service businesses get found with SEO, Google Ads, Meta Ads, and web design, then make sure fewer calls slip away. Every plan includes call tracking, plain English reporting, and accounts in your name.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>

<section aria-labelledby="g1"><div class="wrap">
<span class="eyebrow">Get found</span><h2 id="g1">Get found: SEO, Google Ads, and your Google profile</h2>
<div class="grid g2">
<div class="card accent" id="google-ads">${icon('search')}<h3>Google Ads (PPC)</h3><p>Puts your company at the top of Google when homeowners search for AC repair, furnace repair, heat pump service, or a new system. You pay per click, and we build campaigns around the jobs you want and the towns you serve.</p><ul class="check"><li>Search campaigns split by repair, emergency, and replacement</li><li>Negative keywords so you are not paying for job seekers and DIY searches</li><li>Ad spend paid straight to Google in your account</li></ul></div>
<div class="card accent" id="local-services-ads">${icon('shield')}<h3>Local Services Ads</h3><p>The Google Guaranteed listings at the very top of results, where homeowners can call you directly. You pay per lead, not per click. We handle setup, verification help, budgets, and lead disputes.</p><ul class="check"><li>Help getting through Google screening</li><li>Service and town settings matched to the work you want</li><li>Weekly check on lead quality</li></ul></div>
<div class="card accent" id="meta-ads">${icon('meta')}<h3>Meta ads (Facebook and Instagram)</h3><p>Keeps your name in front of homeowners in your service area before they need you, with tune up offers, replacement financing promos, and seasonal pushes.</p><ul class="check"><li>Offers built for your slow months</li><li>Audiences limited to your towns</li><li>Leads sent to you right away</li></ul></div>
<div class="card accent" id="google-business-profile">${icon('pin')}<h3>Google Business Profile</h3><p>Your listing in Google Maps is often the first thing a homeowner sees. We clean it up, keep it active with photos and posts, and make sure your services and service area are right.</p><ul class="check"><li>Categories, services, and service area set correctly</li><li>Regular posts and photos</li><li>Review replies drafted for you</li></ul></div>
<div class="card accent" id="seo">${icon('chart')}<h3>SEO</h3><p>Helps you rank in the map pack and organic results for your services and towns, so more calls come in without paying per click. It takes longer than ads, and we will be honest about the timeline.</p><ul class="check"><li>Service and town pages written for real homeowners</li><li>Technical fixes, speed, and schema</li><li>Listings with the same name, address, and phone everywhere</li></ul></div>
<div class="card accent" id="websites">${icon('screen')}<h3>Websites</h3><p>A fast, mobile first site built to turn visitors into calls, with your phone number and a short form front and center. Built to load quickly on a phone in a parking lot.</p><ul class="check"><li>Click to call and short quote forms</li><li>Pages for each service and main town</li><li>Tracking so you know which page brought the call</li></ul></div>
</div></div></section>

<section class="bg-grey" id="follow-up" aria-labelledby="g2"><div class="wrap">
<span class="eyebrow">Keep the work you earned</span><h2 id="g2">The follow up system</h2>
<p class="lead">This is where we are strongest. Simple automations that run in the background so missed calls, open estimates, and past customers turn into booked jobs.</p>
<div class="grid g4">
<div class="card warm">${icon('phone')}<h3>Missed call text back</h3><p>If nobody picks up, the caller gets a friendly text from your business within moments, so the conversation keeps going.</p></div>
<div class="card warm">${icon('clock')}<h3>Estimate follow up</h3><p>Open estimates get a polite series of texts and emails, so a big replacement quote does not just go quiet.</p></div>
<div class="card warm">${icon('star')}<h3>Review requests</h3><p>After the job is done, customers get an easy link to leave a Google review. We never buy or fake reviews.</p></div>
<div class="card warm">${icon('cal')}<h3>Seasonal reminders</h3><p>Before summer and winter, past customers hear from you about tune ups and checkups, so slow weeks fill up.</p></div>
</div></div></section>

<section aria-labelledby="g3"><div class="wrap split">
<div><span class="eyebrow">Always included</span><h2 id="g3">What every plan comes with</h2><p class="lead">No matter which services you pick, these are part of how we work.</p></div>
<ul class="check"><li>Call tracking, so every call is counted by source</li><li>You own your Google Ads, Local Services Ads, Meta, and Google Business Profile accounts</li><li>A monthly report in plain English: spend, calls, booked jobs, and next steps</li><li>A direct line to our team, not a ticket system</li><li>One flat monthly fee, never a percentage of your ad spend</li></ul>
</div></section>

<section class="bg-grey" aria-labelledby="sf"><div class="wrap"><div class="center"><h2 id="sf">Service questions</h2></div>${faq(svcFaq)}</div></section>
${band()}`,
};
