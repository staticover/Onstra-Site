import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book, reviewsBlock, GOOGLE_REVIEWS_URL, CONTRACT, FIVE_STARS } from './layout.mjs';

const photo = (w, h, sizes) => `<picture>
  <source type="image/avif" srcset="/assets/img/christopher-nieves-160.avif 160w, /assets/img/christopher-nieves-320.avif 320w, /assets/img/christopher-nieves-640.avif 640w" sizes="${sizes}">
  <source type="image/webp" srcset="/assets/img/christopher-nieves-160.webp 160w, /assets/img/christopher-nieves-320.webp 320w, /assets/img/christopher-nieves-640.webp 640w" sizes="${sizes}">
  <img src="/assets/img/christopher-nieves-640.webp" alt="Christopher Nieves, founder of Onstra" width="${w}" height="${h}" loading="lazy" decoding="async">
</picture>`;
const smallPhoto = photo(160, 170, '80px');
export { photo, smallPhoto };

const ICONS = {"ads":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\" fill=\"currentColor\"/><path d=\"M12 3v2M21 12h-2\"/>","pin":"<path d=\"M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>","code":"<path d=\"M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15\"/>","shield":"<path d=\"M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3z\"/><path d=\"m8.8 12 2.2 2.2 4.3-4.4\"/>","key":"<circle cx=\"8\" cy=\"14\" r=\"4\"/><path d=\"m11 11 9-9M17 5l2.5 2.5M14.5 7.5 17 10\"/>","chat":"<path d=\"M4 5h16v11H9l-5 4V5z\"/><path d=\"M8 9h8M8 12.5h5\"/>"};
const iconEl = (n) => '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg></span>';

export const guaranteeSection = (dark = true) => `<section class="${dark ? 'dark' : 'bg-grey'}" id="guarantee" aria-labelledby="g-h"><div class="wrap split">
<div><span class="eyebrow">Our guarantee</span><h2 id="g-h">At least one booked job in 30 days, or month two management is free.</h2>
<p class="lead">No long term contracts. 3 month minimum, then 1 month notice to cancel.</p></div>
<ul class="terms">
<li><strong>You own your accounts:</strong> Your Google Ads account, website, and call data stay in your name.</li>
<li><strong>Call tracking included:</strong> See the real calls your marketing brings in.</li>
<li><strong>Fast launch:</strong> Google Ads go live within 5 to 7 business days of kickoff.</li>
</ul>
</div></section>`;

export const home = {
  path: '/',
  es: '/es/',
  title: 'Onstra Marketing | Local Service Businesses Get Found and Get Booked',
  desc: 'Onstra helps local service businesses nationwide get found and get booked with Google Ads, Google Business Profile, local SEO, and websites. 30 day guarantee. Se habla español.',
  ogTitle: 'Onstra Marketing | Local Service Businesses Get Found and Get Booked',
  ogAlt: 'Onstra Marketing for local service businesses nationwide',
  body: `<!-- 1 Hero -->
<section class="hero hero-rs" aria-labelledby="h1">
<div class="wrap">
<span class="eyebrow">Local Service Marketing · Nationwide</span>
<h1 id="h1">Get found.<br>Get booked.</h1>
<p class="lead">We help local service businesses turn Google searches into booked jobs.</p>
<div class="btn-row">
${book('Schedule Your First Call', 'btn btn-solid')}
<a class="btn btn-ghost" href="#work">See Our Work</a>
</div>
<p class="hero-trust"><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">5.0 on Google</a> · 30 day guarantee · Se habla español</p>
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
<p class="sec-foot"><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">See all reviews on Google</a></p>
</div>
</section>

<!-- 3 Services -->
<section class="bg-grey" id="services" aria-labelledby="svc-h">
<div class="wrap">
<div class="sec-head center">
<span class="eyebrow">What We Do</span>
<h2 id="svc-h">Three ways we bring in jobs</h2>
</div>
<div class="svc3">
<article class="svc-card">${iconEl('ads')}<h3>Google Ads</h3><p>Ads that bring calls from people ready to hire.</p></article>
<article class="svc-card">${iconEl('pin')}<h3>Google Profile and Local SEO</h3><p>Show up on Maps when nearby customers search.</p></article>
<article class="svc-card">${iconEl('code')}<h3>Websites</h3><p>Fast, clear sites built to turn visits into calls.</p></article>
</div>
<p class="sec-foot center"><a href="/hvac-marketing-services-north-carolina/">See all services</a></p>
</div>
</section>

<!-- 4 HVAC proof -->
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
<a href="https://topairllc.com/" target="_blank" rel="noopener">Visit topairllc.com</a>
</article>
<article class="proof-tile">
<p class="proof-kicker">Clayton, NC</p>
<h3>Mars Heating and Air</h3>
<p>A 19 page website with real job photos and verified reviews. Not launched yet.</p>
</article>
</div>
<p class="sec-foot"><a href="/google-ads-for-hvac-companies-north-carolina/">More about our HVAC work</a></p>
</div>
</section>

<!-- 5 Why Onstra + guarantee -->
<section id="why" aria-labelledby="why-h">
<div class="wrap">
<div class="sec-head center">
<span class="eyebrow">Why Onstra</span>
<h2 id="why-h">Honest terms, in writing</h2>
</div>
<div class="why3">
<div class="why-item">${iconEl('shield')}<h3>30 day guarantee</h3><p>At least one booked job in 30 days, or month two management is free.</p></div>
<div class="why-item">${iconEl('key')}<h3>You own your accounts</h3><p>Your Google Ads account stays in your name. No long term contracts.</p></div>
<div class="why-item">${iconEl('chat')}<h3>Se habla español</h3><p>Work with us in English or Spanish.</p></div>
</div>
</div>
</section>

<!-- 6 Service area + map -->
<section class="bg-grey" id="service-area" aria-labelledby="area-h">
<div class="wrap map-split">
<div>
<span class="eyebrow">Where We Work</span>
<h2 id="area-h">Based in Clayton, NC. Serving businesses nationwide.</h2>
<p class="lead">We meet nearby clients in person and work with everyone else by phone and video.</p>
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

<!-- 7 Lead form -->
<section class="dark" id="lead-form" aria-labelledby="lead-h">
<div class="wrap lead-split">
<div>
<span class="eyebrow">Get Started</span>
<h2 id="lead-h">Tell us about your business</h2>
<p class="lead">We will call you back with an honest look at your market.</p>
<div class="contact-direct">
<a class="phone-link" href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a>
<p style="margin:0"><a href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>Or schedule a free 15 minute call</a></p>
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
  path: '/hvac-marketing-services-north-carolina/', title: 'HVAC Marketing Services in North Carolina | Onstra',
  ogAlt: 'Onstra: HVAC marketing services in North Carolina',
  desc: 'Google Ads, Local Services Ads, Meta ads, SEO, websites, Google Business Profile, and a follow up system for HVAC companies. Call tracking included.',
  crumbs: [['Services', '/hvac-marketing-services-north-carolina/']],
  schema: [{ '@type': 'ItemList', name: 'Onstra HVAC marketing services', itemListElement: ['Google Ads management', 'Local Services Ads management', 'Meta ads', 'SEO for HVAC companies', 'HVAC websites', 'Google Business Profile management', 'Follow up system: missed call text back, estimate follow up, review requests, seasonal reminders'].map((n, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: n, provider: { '@id': `${SITE.origin}/#business` }, serviceType: 'HVAC marketing' } })) }, faqSchema(svcFaq)],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Services</span>
<h1>HVAC marketing services in North Carolina that end in booked jobs.</h1>
<p class="lead">Our HVAC marketing services in North Carolina bring in calls from Google and ads, then make sure fewer of them slip away. Every plan includes call tracking, plain English reporting, and accounts in your name.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>

<section aria-labelledby="g1"><div class="wrap">
<span class="eyebrow">Get found</span><h2 id="g1">HVAC marketing services in North Carolina: calls from Google and ads</h2>
<div class="grid g2">
<div class="card accent" id="google-ads">${icon('search')}<h3>Google Ads (PPC)</h3><p>Puts your company at the top of Google when homeowners search for AC repair, furnace repair, heat pump service, or a new system. You pay per click, and we build campaigns around the jobs you want and the towns you serve.</p><ul class="check"><li>Search campaigns split by repair, emergency, and replacement</li><li>Negative keywords so you are not paying for job seekers and DIY searches</li><li>Ad spend paid straight to Google in your account</li></ul></div>
<div class="card accent" id="local-services-ads">${icon('shield')}<h3>Local Services Ads</h3><p>The Google Guaranteed listings at the very top of results, where homeowners can call you directly. You pay per lead, not per click. We handle setup, verification help, budgets, and lead disputes.</p><ul class="check"><li>Help getting through Google screening</li><li>Service and town settings matched to the work you want</li><li>Weekly check on lead quality</li></ul></div>
<div class="card accent" id="meta-ads">${icon('meta')}<h3>Meta ads (Facebook and Instagram)</h3><p>Keeps your name in front of homeowners in your service area before they need you, with tune up offers, replacement financing promos, and seasonal pushes.</p><ul class="check"><li>Offers built for your slow months</li><li>Audiences limited to your towns</li><li>Leads sent to you right away</li></ul></div>
<div class="card accent" id="google-business-profile">${icon('pin')}<h3>Google Business Profile</h3><p>Your listing in Google Maps is often the first thing a homeowner sees. We clean it up, keep it active with photos and posts, and make sure your services and service area are right.</p><ul class="check"><li>Categories, services, and service area set correctly</li><li>Regular posts and photos</li><li>Review replies drafted for you</li></ul></div>
<div class="card accent" id="seo">${icon('chart')}<h3>SEO for HVAC companies</h3><p>Helps you rank in the map pack and organic results for your services and towns, so more calls come in without paying per click. It takes longer than ads, and we will be honest about the timeline.</p><ul class="check"><li>Service and town pages written for real homeowners</li><li>Technical fixes, speed, and schema</li><li>Listings with the same name, address, and phone everywhere</li></ul></div>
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
