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

const homeFaqItems = [["How does your 30 day booked job guarantee work?","On paid ad plans, if we do not bring your business at least one booked job in your first 30 days, your second month of management is free. We want our work tied to real jobs on your calendar, not empty clicks."],["Do I have to sign a long term contract?","No long term contracts. We ask for a fair 3 month minimum so campaigns have time to build momentum, then it is month to month with 1 month notice before canceling."],["Who owns my Google Ads account and website?","You do. Your Google Ads account, call tracking data, and website stay in your name from day one. We never hold client accounts hostage."],["How fast can we launch after kickoff?","Google Ads campaigns go live within 5 to 7 business days after kickoff, with call tracking and conversion tracking already set up."],["Do you work outside North Carolina and in Spanish?","Yes. We are home based in Clayton, North Carolina and serve local service businesses nationwide by phone and video. Se habla español: our founder is a native Spanish speaker."]];

export const home = {
  path: '/',
  es: '/es/',
  title: 'Onstra Marketing | Local Service Marketing That Gets You Booked',
  desc: 'Onstra helps local service businesses nationwide get found and get booked with Google Ads, Google Business Profile, local SEO, and fast websites. 30 day guarantee. Se habla español.',
  ogTitle: 'Onstra Marketing | Local Service Marketing That Gets You Booked',
  ogAlt: 'Onstra Marketing for local service businesses nationwide',
  schema: [faqSchema(homeFaqItems)],
  body: `<!-- Section 1: Red Shark Architectural Hero (Onstra Cobalt Glow + Deep Slate) -->
<section class="hero hero-rs" aria-labelledby="h1">
<div class="wrap">
<span class="eyebrow">Local Service Marketing · Nationwide</span>
<h1 id="h1">A Marketing Agency Built to Get Local Service Businesses Booked</h1>
<p class="lead">Honest Google Ads, Google Business Profile optimization, local SEO, and fast websites for local service companies nationwide. Built to bring in real calls and booked jobs, with zero hype and clear reporting.</p>
<div class="btn-row">
${book('Schedule Your First Call', 'btn btn-solid')}
<a class="btn btn-ghost" href="#work">View Our Work</a>
</div>
<ul class="hero-checks">
<li>Google Ads and local SEO</li>
<li>30 day booked job guarantee</li>
<li><a href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">5.0 on Google (5 reviews)</a></li>
<li>Se habla español</li>
</ul>
<div class="hero-strip" aria-label="Key Onstra standards">
<div class="strip-card"><span class="k">01 · Guarantee</span><strong>1 Booked Job in 30 Days</strong><span>Or your second month of management is free.</span></div>
<div class="strip-card"><span class="k">02 · Ownership</span><strong>100% Client Owned</strong><span>Your Google Ads account and data stay in your name.</span></div>
<div class="strip-card"><span class="k">03 · Speed</span><strong>Live in 5 to 7 Days</strong><span>Call tracking included from day one after kickoff.</span></div>
<div class="strip-card"><span class="k">04 · Bilingual</span><strong>English and Spanish</strong><span>Native Spanish support for calls, sites, and ads.</span></div>
</div>
</div>
</section>

<!-- Section 2: Pain Point Overview (mirroring Red Shark's dark rotating pain section) -->
<section class="dark overview-band" id="overview" aria-labelledby="ov-h">
<div class="wrap">
<div class="overview-wrap">
<h2 class="overview-title" id="ov-h">Frustrated with your current marketing because your
<span class="pain-rotator" id="pain-rotator">Google Ads are burning budget without booked jobs?</span></h2>
<p class="lead">Most local service owners are tired of agencies that hide behind click reports, lock up ad accounts, and overpromise. We are a faith based, serve first team based in Clayton, NC, partnering with local service businesses across the country to build steady inbound calls and booked work.</p>
<p class="lead" style="margin-top:12px">If now is not the right time to spend on ads, we will tell you honestly on our first call.</p>
<ul class="pain-pills">
<li>30 day booked job guarantee</li>
<li>No long term contracts</li>
<li>Call tracking included</li>
</ul>
<div class="btn-row">
<a class="btn btn-solid" href="#lead-form">Get Your Free Plan</a>
</div>
</div>
</div>
</section>

<!-- Section 3: Filterable Work & Industries Index (mirroring Red Shark's iconic interactive dark list) -->
<section class="dark work-band" id="work" aria-labelledby="work-h">
<div class="wrap">
<span class="eyebrow">Our Work and Proof Industry</span>
<h2 id="work-h">HVAC Proof and Local Trades We Serve</h2>
<div class="filter-bar" role="group" aria-label="Filter projects and industries">
<button type="button" class="filter-btn" data-filter="all" aria-pressed="true">ALL [6]</button>
<button type="button" class="filter-btn" data-filter="hvac" aria-pressed="false">HVAC PROOF [2]</button>
<button type="button" class="filter-btn" data-filter="trades" aria-pressed="false">LOCAL TRADES [4]</button>
</div>
<div class="work-list" id="work-list">
<div class="work-row" data-cat="hvac">
<details open>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Top Air HVAC</span></span><span class="w-meta">Smithfield, NC · Live Site &amp; GBP</span></summary>
<div class="work-detail">
<p>Full rebuild of topairllc.com into a fast, multi page bilingual English and Spanish website with GA4 call and form tracking, paired with a complete Google Business Profile optimization in December 2026.</p>
<a href="https://topairllc.com/" target="_blank" rel="noopener">Visit topairllc.com</a>
</div>
</details>
</div>
<div class="work-row" data-cat="hvac">
<details>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Mars Heating and Air</span></span><span class="w-meta">Clayton, NC · 19 Page Custom Build</span></summary>
<div class="work-detail">
<p>Ground up 19 page custom HVAC website featuring real crew and Bryant equipment photography, verified 5 out of 5 customer reviews, local service area pages, and full WCAG 2.1 AA accessibility, currently in final pre launch review.</p>
</div>
</details>
</div>
<div class="work-row" data-cat="trades">
<details>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Heating and Air Conditioning</span></span><span class="w-meta">Proof Industry · Nationwide</span></summary>
<div class="work-detail">
<p>Google Ads, Local Services Ads, Google Business Profile, and fast conversion websites tailored for residential repair calls and high ticket system replacements.</p>
<a href="/google-ads-for-hvac-companies-north-carolina/">Explore HVAC Marketing</a>
</div>
</details>
</div>
<div class="work-row" data-cat="trades">
<details>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Plumbing and Electrical</span></span><span class="w-meta">Home Services · Nationwide</span></summary>
<div class="work-detail">
<p>High intent Google Search campaigns and clean Map Pack positioning that capture urgent local service calls when homeowners need a licensed technician today.</p>
<a href="#lead-form">Request a Market Audit</a>
</div>
</details>
</div>
<div class="work-row" data-cat="trades">
<details>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Roofing and Exterior Trades</span></span><span class="w-meta">Home Services · Nationwide</span></summary>
<div class="work-detail">
<p>Exclusive inbound search leads and fast quote websites so your team books inspections directly without competing on shared lead lists.</p>
<a href="#lead-form">Request a Market Audit</a>
</div>
</details>
</div>
<div class="work-row" data-cat="trades">
<details>
<summary><span class="w-left"><span class="w-plus" aria-hidden="true">+</span><span class="w-title">Local Service Businesses</span></span><span class="w-meta">English &amp; Spanish · Nationwide</span></summary>
<div class="work-detail">
<p>Home based in Clayton, NC and working nationwide by phone and video with honest local service owners who want a clear, accountable marketing partner.</p>
<a href="/hvac-marketing-services-north-carolina/">See All Services</a>
</div>
</details>
</div>
</div>
<div class="btn-row">
<a class="btn btn-ghost" href="/google-ads-for-hvac-companies-north-carolina/">Explore Our HVAC Proof Page</a>
</div>
</div>
</section>

<!-- Section 4: Dark Trust Bar (mirroring Red Shark's [ OUR CLIENTS ] strip, adapted honestly) -->
<section class="dark trust-bar" aria-labelledby="trust-h">
<div class="wrap">
<span class="eyebrow">Plain Terms</span>
<h2 id="trust-h" style="font-size:clamp(1.4rem,2.6vw,1.9rem)">Built on Transparency, Zero Hostage Accounts</h2>
<div class="trust-grid">
<div class="trust-item"><strong>5.0 on Google</strong><span>5 verified 5 star client reviews on our Business Profile.</span></div>
<div class="trust-item"><strong>3 Month Minimum</strong><span>No long term contracts. Just 1 month notice to cancel.</span></div>
<div class="trust-item"><strong>You Own Everything</strong><span>Ad accounts, call data, and websites stay in your name.</span></div>
<div class="trust-item"><strong>Se Habla Español</strong><span>Native Spanish support from our founder and team.</span></div>
</div>
</div>
</section>

<!-- Section 5: Verified Google Reviews (mirroring Red Shark's "A Reputation Driven by Results") -->
<section id="reviews" aria-labelledby="rev-h">
<div class="wrap">
<div class="center">
<span class="eyebrow">Verified Google Reviews</span>
<h2 id="rev-h">A Reputation Built on Serving First</h2>
<p class="lead">5.0 on Google from 5 verified reviews. Read what business owners have shared on our Google Business Profile.</p>
</div>
<div class="quotes">
<figure>
${FIVE_STARS}
<blockquote><p>Onstra helped us grow our business in a huge way.</p></blockquote>
<figcaption><span>Alex</span><span>Google Review</span></figcaption>
</figure>
<figure>
${FIVE_STARS}
<blockquote><p>Onstra helped setup my small coffee business in clayton i didn’t know where to start and they were so patient and knowledgeable, cant recommend them enough!</p></blockquote>
<figcaption><span>Blake</span><span>Google Review</span></figcaption>
</figure>
<figure>
${FIVE_STARS}
<blockquote><p>I HIGHLY RECOMMEND this company to anyone starting a business!</p></blockquote>
<figcaption><span>Connie</span><span>Google Review</span></figcaption>
</figure>
</div>
<div class="center" style="margin-top:34px">
<a class="btn btn-primary" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Read All Reviews on Google</a>
</div>
<div class="es-callout">
<p><strong>Se habla español.</strong> Our founder is a native Spanish speaker, so your strategy call, website, and ads can be handled in English or Spanish.</p>
<a href="/es/">Ver sitio en español</a>
</div>
</div>
</section>

<!-- Section 6: 3-Column Tinted Services Grid (mirroring Red Shark's Services section) -->
<section id="services" aria-labelledby="svc-h" style="padding-top:24px">
<div class="wrap">
<div class="center">
<span class="eyebrow">What We Do</span>
<h2 id="svc-h">Marketing Services That Bring In Real Calls and Booked Jobs</h2>
<p class="lead">We focus on the core local search channels that put your business in front of customers ready to hire today.</p>
</div>
<div class="rs-services">
<article class="rs-svc">
<h3>Google Ads Management</h3>
<p>High intent search campaigns built around booked jobs, not wasted clicks. Call tracking is included, you own your ad account, and campaigns launch within 5 to 7 business days.</p>
<a class="svc-more" href="/hvac-marketing-services-north-carolina/#google-ads">[ Learn More About Google Ads ]</a>
</article>
<article class="rs-svc">
<h3>Google Business Profile and Local SEO</h3>
<p>Accurate categories, service areas, weekly updates, and local pages structured to help your business rank in the Google Map Pack across the towns you serve.</p>
<a class="svc-more" href="/hvac-marketing-services-north-carolina/#google-business-profile">[ Learn More About Local SEO ]</a>
</article>
<article class="rs-svc">
<h3>Fast, Accessible Websites</h3>
<p>Mobile first websites built cleanly to WCAG 2.1 AA standards that load fast on a phone and turn local search visitors into phone calls and quote requests.</p>
<a class="svc-more" href="/hvac-marketing-services-north-carolina/#websites">[ Learn More About Websites ]</a>
</article>
</div>
</div>
</section>

<!-- Section 7: Split FAQ Section (mirroring Red Shark's exact 2-column FAQ layout) -->
<section id="faqs" aria-labelledby="faq-h">
<div class="wrap faq-split">
<div>
<span class="eyebrow">FAQs</span>
<h2 id="faq-h">Local Marketing FAQs</h2>
<p class="lead">Straight answers about our guarantee, plain terms, launch timeline, and how we work with service companies nationwide.</p>
<div class="btn-row">
${book('Schedule a 15 Minute Call', 'btn btn-primary')}
</div>
</div>
<div class="faq-list">
${homeFaqItems.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')}
</div>
</div>
</section>

<!-- Section 8: Service Area & Clayton NC Map -->
<section class="bg-mist" id="service-area" aria-labelledby="area-h">
<div class="wrap map-split">
<div>
<span class="eyebrow">Where We Work</span>
<h2 id="area-h">Home Based in Clayton, NC. Serving Local Service Businesses Nationwide.</h2>
<p class="lead">We are rooted in Clayton and Johnston County, North Carolina, and we partner with local service businesses across the United States by phone and video.</p>
<p>Whether you run a crew down the road in Eastern North Carolina or a home service company across the country, you work directly with a team that answers the phone, speaks plain English or Spanish, and stands behind its work.</p>
<p style="font-family:var(--mono);font-size:.9rem;font-weight:600;margin-top:18px">Se habla español · <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></p>
</div>
<div class="location-map">
<div class="location-map-frame">
<iframe src="https://www.google.com/maps?q=Clayton%2C%20NC&amp;z=11&amp;hl=en&amp;output=embed" title="Map of Onstra Marketing service area around Clayton, North Carolina" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>
<div class="location-map-bar">
<span>Clayton, NC · Serving Nationwide</span>
<a class="location-map-link" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Open in Maps</a>
</div>
</div>
</div>
</section>

<!-- Section 9: Bottom Conversion & Short Lead Form -->
<section class="dark" id="lead-form" aria-labelledby="lead-h">
<div class="wrap lead-split">
<div>
<span class="eyebrow">Start the Conversation</span>
<h2 id="lead-h">Ready for an Honest Look at Your Marketing?</h2>
<p class="lead">Tell us a little about your business and what you want more of. We will review your market, your Google Business Profile, and your website, then call you back with clear next steps.</p>
<div class="contact-direct">
<a class="phone-link" href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a>
<p style="margin:0;color:#CBD5E1">Or <a href="${SITE.calendly}" target="_blank" rel="noopener" data-calendly>schedule a free 15 minute call on Calendly</a>.</p>
<p style="margin:0;color:#CBD5E1"><strong>Se habla español:</strong> We are happy to take your call in English or Spanish.</p>
</div>
</div>
${leadForm({ location: 'home_bottom', page: '/', heading: 'Request Your Free Plan', sub: 'Short form, takes under a minute. No pressure and no pitch deck.', h: 'h3' })}
</div>
</section>

<script>
(function(){
  var btns = document.querySelectorAll('.filter-btn');
  var rows = document.querySelectorAll('.work-row');
  btns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var f = btn.getAttribute('data-filter');
      btns.forEach(function(b){ b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      rows.forEach(function(r){
        var match = f === 'all' || r.getAttribute('data-cat') === f;
        r.hidden = !match;
      });
    });
  });
  var rot = document.getElementById('pain-rotator');
  if (rot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var lines = [
      'Google Ads are burning budget without booked jobs?',
      'Google Business Profile is invisible in the Map Pack?',
      'website feels outdated and loses calls on mobile?'
    ];
    var idx = 0;
    setInterval(function(){
      idx = (idx + 1) % lines.length;
      rot.textContent = lines[idx];
    }, 3600);
  }
})();
</script>`,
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
