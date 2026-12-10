import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book, reviewsBlock } from './layout.mjs';

const photo = (w, h, sizes, cls = '') => `<picture><source type="image/avif" srcset="/assets/img/christopher-nieves-320.avif 320w, /assets/img/christopher-nieves-640.avif 640w" sizes="${sizes}"><source type="image/webp" srcset="/assets/img/christopher-nieves-320.webp 320w, /assets/img/christopher-nieves-640.webp 640w" sizes="${sizes}"><img${cls} src="/assets/img/christopher-nieves-640.webp" width="${w}" height="${h}" alt="Christopher Nieves, founder of Onstra" loading="lazy" decoding="async"></picture>`;
const smallPhoto = `<picture><source type="image/avif" srcset="/assets/img/christopher-nieves-160.avif"><img src="/assets/img/christopher-nieves-160.webp" width="80" height="84" alt="Christopher Nieves, founder of Onstra" loading="lazy" decoding="async"></picture>`;
export { photo, smallPhoto };

export const guaranteeSection = (dark = true) => `<section class="${dark ? 'dark' : 'bg-grey'}" id="guarantee" aria-labelledby="g-h"><div class="wrap split">
<div><span class="eyebrow">Our guarantee</span><h2 id="g-h">We put our fee on the line, not yours.</h2>
<p class="promise">At least one booked job in your first 30 days, or month two management is free.</p>
<p class="lead">For plans that include paid ads (Google Ads, Local Services Ads, or Meta ads) with at least $1,000 a month in ad spend. We think it is fair for an agency to share the risk when you are trying something new.</p></div>
<ul class="terms">
<li><strong>When the clock starts:</strong> the day your ads go live, not the day you sign.</li>
<li><strong>What counts as a booked job:</strong> the job is on your calendar, your tech goes out, and the job gets done. A call or a form fill alone does not count.</li>
<li><strong>What it covers:</strong> our management fee for month two. Ad spend goes straight to the ad platforms, so it is not something we can refund.</li>
<li><strong>What we need from you:</strong> at least $1,000 a month in ad spend running for the full 30 days, and someone answering (or quickly returning) the calls.</li>
</ul></div></section>`;

const homeFaq = [
  ['How fast do calls start coming in?', 'Paid ads can start bringing in calls soon after they go live, which is usually 5 to 7 business days after kickoff. SEO and Google Business Profile work take longer to build. We set honest expectations for your market on the first call.'],
  ['How much does it cost?', 'Each plan is one flat monthly fee, never a percentage of ad spend. When paid ads are part of the plan, ad spend (at least $1,000 a month) goes straight to Google or Meta in your own account.'],
  ['Is there a contract?', 'No long term contracts beyond a 3 month minimum, which gives us a fair 90 day results window. After that it is month to month. You give 1 month (30 days) notice before you cancel.'],
  ['Who owns the ad accounts?', 'You do. Your Google Ads, Local Services Ads, and Meta ad accounts are in your name. If you ever leave, the accounts, the campaigns, and the data stay with you.'],
  ['Are the leads shared with other contractors?', 'No. The ads run under your company name and calls go straight to your phone. Nobody else gets them.'],
  ['Where do you work?', 'We are based in Clayton, in Johnston County, North Carolina. This is our home market, and we work with HVAC companies across the state and nationwide. If you are close by we can meet in person. Everywhere else we work by phone and video.'],
];

export const home = {
  path: '/', file: 'index.html', es: '/es/',
  title: 'HVAC Marketing Agency in North Carolina | Onstra',
  desc: 'We get HVAC shops more booked jobs from Google, ads, and their own customer list. Based in NC, serving HVAC companies nationwide. Free 15 minute call.',
  preload: '',
  schema: [faqSchema(homeFaq)],
  body: `<section class="hero" aria-labelledby="hero-h"><div class="wrap hero-grid">
<div><span class="eyebrow">HVAC marketing in North Carolina and nationwide</span>
<h1 id="hero-h">More booked jobs for your HVAC shop. <span class="hl">Guaranteed in your first 30 days.</span></h1>
<p class="lead">We get HVAC shops more booked jobs from Google, ads, and their own customer list. We are a growth partner, not a "scale your brand" ad guru.</p>
<div class="btn-row">${book()}${tel()}</div>
<ul class="facts"><li>One flat monthly fee, never a percentage of ad spend</li><li>You own your ad accounts</li><li>Call tracking included</li><li>Ads live in 5 to 7 business days</li></ul></div>
${leadForm({ location: 'home_hero', page: '/' })}
</div></section>

<section aria-labelledby="src-h"><div class="wrap">
<span class="eyebrow">Where booked jobs come from</span>
<h2 id="src-h">Three places your next jobs come from.</h2>
<p class="lead">Most HVAC marketing stops at getting the phone to ring. We work on all three sources of work, then make sure the calls turn into jobs on your calendar.</p>
<div class="grid g3">
<div class="card accent">${icon('search')}<h3>Google</h3><p>Show up when homeowners search for AC repair, furnace repair, or a new system. That means your Google Business Profile, Local Services Ads, and SEO for the towns you serve.</p><a class="more" href="/hvac-marketing-services-north-carolina/#seo">SEO and Google profile</a></div>
<div class="card accent">${icon('chart')}<h3>Ads</h3><p>Google Ads and Meta ads aimed at the jobs you want most, like repairs, emergency calls, and replacements, in the towns you want to work.</p><a class="more" href="/hvac-marketing-services-north-carolina/#google-ads">Google Ads and Meta ads</a></div>
<div class="card warm">${icon('chat')}<h3>Your own customer list</h3><p>The customers you already served are the cheapest jobs you will ever book. Seasonal reminders, review requests, and estimate follow up bring them back.</p><a class="more" href="/hvac-marketing-services-north-carolina/#follow-up">The follow up system</a></div>
</div></div></section>

<section class="bg-grey" aria-labelledby="leak-h"><div class="wrap split">
<div><span class="eyebrow">The part most agencies skip</span>
<h2 id="leak-h">More leads will not help if the follow up leaks.</h2>
<p class="lead">A lot of HVAC shops pay for calls and then lose them after the phone rings. A missed call on a busy afternoon. An estimate that never got a second call. A customer from three summers ago who forgot your name.</p>
<p>We set up simple follow up that runs in the background, so more of the work you already paid for ends up on the schedule.</p>
<a class="btn btn-solid" href="/hvac-marketing-services-north-carolina/#follow-up">See the follow up system</a></div>
<div class="grid g2" style="margin-top:0">
<div class="card">${icon('phone')}<h3>Missed call text back</h3><p>When you cannot pick up, the caller gets a text from your business right away, so they wait for you instead of calling the next company.</p></div>
<div class="card">${icon('clock')}<h3>Estimate follow up</h3><p>Open estimates get a polite follow up by text and email, so a replacement quote does not just go quiet.</p></div>
<div class="card">${icon('star')}<h3>Review requests</h3><p>After a job is done, the customer gets a simple link to leave a Google review. More honest reviews help you win the next call.</p></div>
<div class="card">${icon('cal')}<h3>Seasonal reminders</h3><p>Past customers hear from you before summer and winter about tune ups, so slow weeks fill with work from people who already trust you.</p></div>
</div></div></section>

<section aria-labelledby="partner-h"><div class="wrap split">
<div><span class="eyebrow">A growth partner</span>
<h2 id="partner-h">No guru talk. Just booked jobs and straight answers.</h2>
<p class="lead">We are not here to "scale your brand." We are here to help you fill the schedule, and to tell you plainly what is working and what is not.</p></div>
<ul class="check">
<li>Reports in plain English: what you spent, how many calls came in, how many became booked jobs.</li>
<li>Call tracking included, so every lead is counted and you can hear what happened.</li>
<li>Your accounts stay in your name, always.</li>
<li>One flat monthly fee, never a percentage of your ad spend, and no markup on your ads.</li>
<li>If a service will not help your business, we tell you, even when it costs us the sale.</li>
</ul></div></section>

<section class="bg-grey" aria-labelledby="how-h"><div class="wrap">
<span class="eyebrow">How it works</span><h2 id="how-h">Simple, and you always know what is happening.</h2>
<ol class="steps four">
<li><h3>Free 15 minute call</h3><p>We talk through your towns, the jobs you want more of, and your budget. If we are not a fit, we will say so.</p></li>
<li><h3>Free audit and plan</h3><p>We look at your ads, your Google profile, your site, and how calls get followed up, then recommend the right mix.</p></li>
<li><h3>Live in 5 to 7 business days</h3><p>Accounts in your name, call tracking in place, follow up turned on, and campaigns live within 5 to 7 business days of kickoff.</p></li>
<li><h3>Monthly report and tuning</h3><p>Every month you see spend, calls, and booked jobs, plus what we are changing next.</p></li>
</ol>
<p style="margin-top:24px"><a class="btn btn-ghost" href="/how-it-works/">See the full process</a></p></div></section>

${guaranteeSection(true)}

<section aria-labelledby="pk-h"><div class="wrap">
<div class="center"><span class="eyebrow">Packages</span><h2 id="pk-h">Starter, Growth, and Summit.</h2>
<p class="lead">Three plans, each one flat monthly fee, never a percentage of your ad spend.</p></div>
<div class="grid g3">
<div class="card"><h3>Starter</h3><p>Get found on Google and stop losing the calls you already get. Google Business Profile, Local Services Ads, missed call text back, and review requests.</p></div>
<div class="card accent"><h3>Growth</h3><p>Everything in Starter, plus Google Ads and the full follow up system, built to add booked jobs every month.</p></div>
<div class="card"><h3>Summit</h3><p>Everything in Growth, plus Meta ads, local SEO pages, and website work for shops ready to grow in more towns.</p></div>
</div>
<p class="center" style="margin-top:24px"><a class="btn btn-solid" href="/packages/">Compare packages</a></p></div></section>

<section class="bg-grey" aria-labelledby="rev-h"><div class="wrap">
<span class="eyebrow">Google reviews</span><h2 id="rev-h">5.0 on Google, from real clients.</h2>
${reviewsBlock()}
</div></section>

<section aria-labelledby="nc-h"><div class="wrap">
<span class="eyebrow">Local roots</span><h2 id="nc-h">HVAC marketing in North Carolina.</h2>
<p class="lead">We are based in Clayton, in Johnston County, and work with HVAC companies across North Carolina and nationwide. This is our home market, and we plan for the whole state, from Charlotte to Wilmington and from the coast to the mountains.</p>
<div class="grid g2">
<div class="card accent"><h3>Clayton and Johnston County</h3><p>Our home base. Clayton, Smithfield, Selma, Benson, and the rest of Johnston County, plus the edge toward Garner and southeast Raleigh. If you are close by, we can meet in person.</p><a class="more" href="/hvac-marketing-clayton-nc/">HVAC marketing in Clayton</a></div>
<div class="card accent"><h3>North Carolina</h3><p>Statewide plans that account for the coast, the Piedmont, and the mountains, including Charlotte, the Triangle, the Triad, Fayetteville, Wilmington, Greenville, and Asheville.</p><a class="more" href="/hvac-marketing-north-carolina/">HVAC marketing for North Carolina</a></div>
</div>
<p style="margin-top:22px"><a class="btn btn-ghost" href="/areas/">See all areas we serve</a></p></div></section>

<section class="bg-grey" aria-labelledby="ab-h"><div class="wrap split">
<div><span class="eyebrow">About Onstra</span><h2 id="ab-h">A faith based company that treats your business like its own.</h2>
<p class="lead">Onstra was started by Christopher Nieves, who has been building businesses since he was 13. We are honest even when it costs us the sale.</p>
<ul class="values"><li>Serve first</li><li>Honest numbers</li><li>No long contracts</li><li>Built for home service</li><li>You own your accounts</li></ul>
<p style="margin-top:22px"><a class="btn btn-ghost" href="/about/">Read our story</a></p></div>
<figure class="portrait sm" style="margin:0">${photo(640, 678, '(min-width: 900px) 360px, 92vw')}<figcaption>Christopher Nieves, founder and CEO</figcaption></figure>
</div></section>

<section aria-labelledby="faq-h"><div class="wrap"><div class="center"><span class="eyebrow">FAQ</span><h2 id="faq-h">Straight answers</h2></div>${faq(homeFaq)}</div></section>

<section class="dark" id="get-started" aria-labelledby="cta-h"><div class="wrap hero-grid">
<div><span class="eyebrow">Get started</span><h2 id="cta-h">Let's see what it takes to fill your schedule.</h2>
<p class="lead">Tell us a little about your company. We come back with an honest look at your market: what homeowners are searching, what it would take, and whether it makes sense for you right now.</p>
<ul class="facts"><li>No long term contracts</li><li>Free 15 minute call</li><li>Ads live in 5 to 7 business days</li><li>Call tracking included</li></ul>
<div class="btn-row">${book()}${tel()}</div></div>
${leadForm({ location: 'home_bottom', page: '/', heading: 'Send us a few details' })}
</div></section>`,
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
