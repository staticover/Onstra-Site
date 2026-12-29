import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book, reviewsBlock, GOOGLE_REVIEWS_URL, CONTRACT, FIVE_STARS } from './layout.mjs';

const photo = (w, h, sizes) => `<picture>
  <source type="image/avif" srcset="/assets/img/christopher-nieves-160.avif 160w, /assets/img/christopher-nieves-320.avif 320w, /assets/img/christopher-nieves-640.avif 640w" sizes="${sizes}">
  <source type="image/webp" srcset="/assets/img/christopher-nieves-160.webp 160w, /assets/img/christopher-nieves-320.webp 320w, /assets/img/christopher-nieves-640.webp 640w" sizes="${sizes}">
  <img src="/assets/img/christopher-nieves-640.webp" alt="Christopher Nieves, founder of Onstra" width="${w}" height="${h}" loading="lazy" decoding="async">
</picture>`;
const smallPhoto = photo(160, 170, '80px');
export { photo, smallPhoto };

export const guaranteeSection = (dark = true) => `<section class="${dark ? 'dark' : 'bg-grey'}" id="guarantee" aria-labelledby="g-h"><div class="wrap split">
<div><span class="eyebrow">Our guarantee</span><h2 id="g-h">At least one booked job in 30 days, or month two management is free.</h2>
<p class="promise">We earn our keep with real calls and booked work, not vanity click reports.</p>
<p class="lead">${CONTRACT}</p></div>
<ul class="terms">
<li><strong>You own your accounts:</strong> Your Google Ads account, website, and call data stay in your name from day one.</li>
<li><strong>Call tracking included:</strong> Hear and count the real inbound calls your marketing brings in.</li>
<li><strong>Fast launch:</strong> Google Ads campaigns go live within 5 to 7 business days of kickoff.</li>
<li><strong>Serve first, always:</strong> We are a faith based company. If now is not the right time to spend on ads, we will tell you honestly.</li>
</ul>
</div></section>`;

export const home = {
  path: '/',
  es: '/es/',
  title: 'Onstra Marketing | Get Found and Get Booked for Local Service Businesses',
  desc: 'Onstra helps local service businesses nationwide get found and get booked with Google Ads, Google Business Profile, local SEO, and fast websites. 30 day guarantee. Se habla español.',
  ogTitle: 'Onstra Marketing | Local Service Businesses Get Found and Get Booked',
  ogAlt: 'Onstra Marketing for local service businesses nationwide',
  body: `<!-- Section 1: Hero -->
<section class="hero" aria-labelledby="h1">
<div class="wrap">
<div class="hero-inner">
<span class="eyebrow">Local service marketing · Nationwide</span>
<h1 id="h1">We help local service businesses <span class="hl">get found and get booked.</span></h1>
<p class="lead">Honest Google Ads, Google Business Profile optimization, local SEO, and fast websites for local service companies across the country. Built to bring in real phone calls and booked jobs, with zero hype and clear reporting.</p>
<div class="btn-row">
<a class="btn btn-primary" href="#lead-form">Get your free plan</a>
${book('Book a 15 minute call', 'btn btn-solid')}
${tel(`Call ${SITE.phoneDisplay}`, 'btn btn-ghost')}
</div>
<div class="hero-sub-meta">
<span><span class="dot" aria-hidden="true"></span><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">5.0 on Google (5 reviews)</a></span>
<span><span class="dot" aria-hidden="true"></span>30 day booked job guarantee</span>
<span><span class="dot" aria-hidden="true"></span>You own your accounts</span>
<span><span class="dot" aria-hidden="true"></span>Se habla español</span>
</div>
</div>
</div>
</section>

<!-- Section 2: Live Google Reviews + Spanish Support -->
<section id="reviews" aria-labelledby="rev-h">
<div class="wrap">
<div class="reviews-head">
<div>
<span class="eyebrow">Verified Google reviews</span>
<h2 id="rev-h">Trusted by local business owners.</h2>
</div>
<div class="rating-badge">
${FIVE_STARS}
<span>5.0 on Google · 5 reviews</span>
</div>
</div>
<div class="quotes">
<figure>
<blockquote><p>Onstra helped us grow our business in a huge way.</p></blockquote>
<figcaption><span>Alex</span><span>Verified Google review</span></figcaption>
</figure>
<figure>
<blockquote><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote>
<figcaption><span>Blake</span><span>Verified Google review</span></figcaption>
</figure>
<figure>
<blockquote><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote>
<figcaption><span>Connie</span><span>Verified Google review</span></figcaption>
</figure>
</div>
<p style="margin-top:20px;font-weight:700"><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">See all reviews on Google</a></p>
<div class="es-callout">
<p><strong>Se habla español.</strong> Our founder is a native Spanish speaker, so your strategy call, website, and ads can be handled in English or Spanish.</p>
<a href="/es/">Ver sitio en español</a>
</div>
</div>
</section>

<!-- Section 3: What We Do & How It Works -->
<section class="bg-mist" id="what-we-do" aria-labelledby="svc-h">
<div class="wrap">
<span class="eyebrow">What we do</span>
<h2 id="svc-h">Four clear ways we keep your schedule full.</h2>
<p class="lead">No bloated retainers or confusing jargon. We focus on the channels that put your business in front of people ready to hire today.</p>
<div class="svc-grid">
<div class="svc-item">
<span class="svc-num">01</span>
<h3>Google Ads that bring in real calls</h3>
<p>High intent search campaigns built around booked jobs, not wasted clicks. Call tracking is included, you own your ad account, and campaigns go live within 5 to 7 business days of kickoff.</p>
</div>
<div class="svc-item">
<span class="svc-num">02</span>
<h3>Google Business Profile and local SEO</h3>
<p>Clean categories, service areas, weekly updates, and local pages that help your company show up when nearby customers search Google Maps.</p>
</div>
<div class="svc-item">
<span class="svc-num">03</span>
<h3>Fast, accessible websites built to convert</h3>
<p>Mobile first websites that load quickly, meet WCAG 2.1 AA accessibility standards, and make calling or requesting a quote effortless on a phone.</p>
</div>
<div class="svc-item">
<span class="svc-num">04</span>
<h3>Simple three step process</h3>
<p>Start with a free 15 minute audit call. We launch within 5 to 7 business days and report back clearly on real calls and booked jobs each month.</p>
</div>
</div>
<div class="btn-row">
<a class="btn btn-solid" href="/hvac-marketing-services-north-carolina/">See all services</a>
<a class="btn btn-ghost" href="/how-it-works/">See how it works</a>
</div>
</div>
</section>

<!-- Section 4: HVAC Proof Industry -->
<section id="hvac-proof" aria-labelledby="proof-h">
<div class="wrap">
<span class="eyebrow">Our proof industry · HVAC</span>
<h2 id="proof-h">Built and tested in one of the toughest local trades.</h2>
<p class="lead">When a homeowner has a broken air conditioner or furnace, they call the company that shows up first and earns trust fastest. We sharpened our system in HVAC, and we bring that same focus to local service companies nationwide.</p>
<div class="proof-grid">
<article class="proof-card">
<div class="proof-meta">
<span>Smithfield and Johnston County, NC</span>
<span class="proof-tag">Live site and GBP</span>
</div>
<h3>Top Air HVAC</h3>
<p>Rebuilt topairllc.com from the ground up into a fast, multi page bilingual English and Spanish website with GA4 call and form tracking, paired with a full Google Business Profile optimization in December 2026.</p>
<ul class="proof-list">
<li>Multi page bilingual English and Spanish architecture</li>
<li>Tracked phone links, quote forms, and UTM tagged GBP website link</li>
<li>Expanded Google Business Profile categories, services, service area, and weekly posts</li>
</ul>
<a class="more" href="https://topairllc.com/" target="_blank" rel="noopener">Visit topairllc.com</a>
</article>
<article class="proof-card">
<div class="proof-meta">
<span>Clayton, NC</span>
<span class="proof-tag">19 page custom build</span>
</div>
<h3>Mars Heating and Air</h3>
<p>Designed and built a 19 page custom HVAC website featuring real crew and equipment photography, verified customer reviews, local service area pages, and full WCAG 2.1 AA accessibility, currently in final pre launch review.</p>
<ul class="proof-list">
<li>19 dedicated service and local town pages structured for search</li>
<li>Real truck, crew, and Bryant equipment photography throughout</li>
<li>Verified 5 out of 5 customer reviews and accessible Google Map embed</li>
</ul>
</article>
</div>
<div class="btn-row">
<a class="btn btn-solid" href="/google-ads-for-hvac-companies-north-carolina/">Explore our HVAC marketing page</a>
</div>
</div>
</section>

<!-- Section 5: Guarantee & Plain Terms -->
<section class="dark" id="guarantee" aria-labelledby="g-h">
<div class="wrap">
<span class="eyebrow">Our promise</span>
<h2 id="g-h">At least one booked job in 30 days, or month two management is free.</h2>
<p class="lead">We are a faith based, serve first company. We believe marketing should be transparent, fair, and grounded in real work.</p>
<div class="promise-grid">
<div class="promise-card">
<h3>No long term contracts</h3>
<p>${CONTRACT}</p>
</div>
<div class="promise-card">
<h3>You own every asset</h3>
<p>Your Google Ads account, call tracking data, and website belong to your business from day one. We never hold accounts hostage.</p>
</div>
<div class="promise-card">
<h3>Honest counsel first</h3>
<p>If your business is not ready for paid ads yet, we will tell you straight on our first call and point you to what to fix first.</p>
</div>
</div>
</div>
</section>

<!-- Section 6: Service Area & Map -->
<section id="service-area" aria-labelledby="area-h">
<div class="wrap map-split">
<div>
<span class="eyebrow">Where we work</span>
<h2 id="area-h">Home based in Clayton, NC. Serving local service businesses nationwide.</h2>
<p class="lead">We are rooted in Clayton and Johnston County, North Carolina, and we partner with local service businesses across the United States by phone and video.</p>
<p>Whether you run an HVAC crew down the road in Eastern North Carolina or a home service company across the country, you work directly with a team that answers the phone, speaks plain English or Spanish, and cares about your reputation.</p>
<p style="font-weight:700;margin-top:16px">Se habla español · Call <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></p>
</div>
<div class="location-map">
<div class="location-map-frame">
<iframe src="https://www.google.com/maps?q=Clayton%2C%20NC&amp;z=11&amp;hl=en&amp;output=embed" title="Map of Onstra Marketing service area around Clayton, North Carolina" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>
<div class="location-map-bar">
<span>Service area based in Clayton, NC · Nationwide</span>
<a class="location-map-link" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Open in Maps</a>
</div>
</div>
</div>
</section>

<!-- Section 7: Short Bottom Lead Form -->
<section class="bg-mist" id="lead-form" aria-labelledby="lead-h">
<div class="wrap lead-split">
<div>
<span class="eyebrow">Start the conversation</span>
<h2 id="lead-h">Ready for an honest look at your marketing?</h2>
<p class="lead">Tell us a little about your business and what you want more of. We will review your market, your Google Business Profile, and your website, then call you back with clear next steps.</p>
<div class="contact-direct">
<a class="phone-link" href="tel:${SITE.phoneE164}">Call ${SITE.phoneDisplay}</a>
<p style="margin:0;color:var(--grey)">Or <a href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>book a free 15 minute call on Calendly</a>.</p>
<p style="margin:0;color:var(--grey)"><strong>Se habla español:</strong> We are happy to take your call in English or Spanish.</p>
</div>
</div>
${leadForm({ location: 'home_bottom', page: '/', heading: 'Request your free plan', sub: 'Short form, takes under a minute. No pressure and no pitch deck.', h: 'h3' })}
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
