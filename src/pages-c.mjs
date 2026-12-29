import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book } from './layout.mjs';
import { smallPhoto, guaranteeSection } from './pages-a.mjs';
import { reviewsBlock, GOOGLE_REVIEWS_URL } from './layout.mjs';

const lpFaq = [
  ['What is in the free audit?', 'We look at your Google Business Profile, your website, any ads you run now, and how missed calls and open estimates get followed up. You get a short, plain English list of what we would fix first, whether or not you hire us.'],
  ['How much does it cost?', 'Monthly plans start at $750 per month for Launch. Pillar is $2,000 per month plus ad spend, and Summit starts at $5,000 per month plus ad spend. Local Website Setup is a separate one time option for $1,500. Ad spend is paid separately, directly to Google and Meta. Our fee is never a percentage of ad spend.'],
  ['Do you have reviews or HVAC work I can see?', 'Yes. We hold a 5.0 rating from 5 reviews on our Google Business Profile, and our recent HVAC work includes rebuilding topairllc.com and optimizing Top Air HVAC on Google Maps, plus a 19 page custom website build for Mars Heating and Air in Clayton, NC.'],
  ['Do I have to sign a long contract?', 'No long term contracts beyond a 3 month minimum, which gives us a fair 90 day results window. After that it is month to month. You give 1 month (30 days) notice before you cancel.'],
  ['Do you only work in North Carolina?', 'No. We are based in Clayton, in Johnston County, and we work with HVAC companies across North Carolina and nationwide. If you are close by we can meet in person. Everywhere else we work by phone and video.'],
];
export const landing = {
  path: '/google-ads-for-hvac-companies-north-carolina/', es: '/es/anuncios-en-google-hvac-carolina-del-norte/', title: 'Google Ads for HVAC Companies in North Carolina | Free Audit | Onstra',
  desc: 'HVAC marketing built around booked jobs: Google Ads, Local Services Ads, SEO, and follow up. Free consultation and free audit. 1 call in 30 days or the second month is free.',
  crumbs: [['HVAC marketing', '/google-ads-for-hvac-companies-north-carolina/']], schema: [faqSchema(lpFaq), { '@type': 'Service', name: 'HVAC marketing', serviceType: 'HVAC marketing', provider: { '@id': `${SITE.origin}/#business` }, areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'Country', name: 'United States' }] }],
  body: `<section class="hero" aria-labelledby="lp-h"><div class="wrap hero-grid">
<div>{{crumbs}}<span class="eyebrow">For HVAC owners</span>
<h1 id="lp-h">Google Ads for HVAC companies in North Carolina that book jobs, <span class="hl">not just clicks.</span></h1>
<p class="lead">We manage Google Ads for HVAC companies in North Carolina and across the country. Book a free consultation and a free audit of your ads and follow up. We show you where calls and estimates are slipping away, and what we would do about it.</p>
<ul class="facts"><li>1 call in 30 days or the second month is free</li><li>You own your ad accounts</li><li>Call tracking included</li><li>Live in 5 to 7 business days</li></ul>
<div class="btn-row">${book('Book a free consultation')}${tel()}</div></div>
${leadForm({ location: 'lp_hero', page: '/google-ads-for-hvac-companies-north-carolina/', heading: 'Get your free audit', sub: 'Takes about a minute. We look at your ads, Google profile, and follow up, then call you with what we found.' })}
</div></section>

<section aria-labelledby="au-h"><div class="wrap split">
<div><span class="eyebrow">The free audit</span><h2 id="au-h">What we look at, for free</h2>
<p class="lead">You keep the findings whether or not you work with us.</p></div>
<ul class="check"><li><strong>Your ads:</strong> what you are paying for, which searches trigger them, and where money is wasted.</li><li><strong>Your Google Business Profile:</strong> categories, service area, photos, and reviews.</li><li><strong>Your website:</strong> speed on a phone, click to call, and whether visitors can ask for a quote in seconds.</li><li><strong>Your follow up:</strong> what happens to a missed call, an open estimate, and last year's customers.</li></ul>
</div></section>

<section aria-labelledby="hw-work-h"><div class="wrap">
<span class="eyebrow">Recent HVAC work</span>
<h2 id="hw-work-h">Real projects for real HVAC shops.</h2>
<p class="lead">We share the actual work we have built without inflated numbers or made up claims.</p>
<div class="proof-grid">
<article class="proof-card">
<div class="proof-meta"><span>Smithfield and Johnston County, NC</span><span class="proof-tag">Live site and GBP</span></div>
<h3>Top Air HVAC</h3>
<p>Rebuilt topairllc.com into a fast, multi page bilingual English and Spanish website with GA4 call and form tracking, and overhauled their Google Business Profile in December 2026.</p>
<a class="more" href="https://topairllc.com/" target="_blank" rel="noopener">Visit topairllc.com</a>
</article>
<article class="proof-card">
<div class="proof-meta"><span>Clayton, NC</span><span class="proof-tag">19 page custom build</span></div>
<h3>Mars Heating and Air</h3>
<p>Built a custom 19 page HVAC website featuring real crew and Bryant equipment photography, verified 5 out of 5 customer reviews, service and town pages, and WCAG 2.1 AA accessibility.</p>
</article>
</div>
</div></section>

<section class="bg-grey" aria-labelledby="pr-h"><div class="wrap">
<div class="center"><span class="eyebrow">Why owners trust us</span><h2 id="pr-h">Proof we can stand behind</h2>
<p class="lead">No fake reviews or borrowed logos. Here is what we can promise and show today.</p></div>
<div class="grid g3">
<div class="card warm">${icon('shield')}<h3>A real guarantee</h3><p>1 call in 30 days or the second month is free. This applies to all monthly plans: Launch, Pillar, and Summit.</p></div>
<div class="card accent">${icon('key')}<h3>You own everything</h3><p>Ad accounts, Google profile, tracking numbers, and data stay in your name. If you ever leave, you keep all of it.</p></div>
<div class="card accent">${icon('phone')}<h3>Every call counted</h3><p>Call tracking is included, so you see how many calls came in, from where, and which were missed.</p></div>
<div class="card accent">${icon('chart')}<h3>Booked jobs, not clicks</h3><p>A booked job is on your calendar, your tech goes out, and the job gets done. That is what we report.</p></div>
<div class="card accent">${icon('clock')}<h3>Fast start</h3><p>Ads go live within 5 to 7 business days of kickoff, with follow up turned on from day one.</p></div>
<div class="card accent">${icon('hand')}<h3>Honest by conviction</h3><p>We are a faith based company. If a service will not help your business, we will tell you, even when it costs us the sale.</p></div>
</div></div></section>

<section aria-labelledby="fx-h"><div class="wrap">
<span class="eyebrow">What we fix</span><h2 id="fx-h">Google Ads for HVAC companies in North Carolina: more calls in, fewer jobs lost</h2>
<div class="grid g2">
<div class="card"><h3>Get found</h3><ul class="check"><li>Google Ads for repair, emergency, and replacement searches</li><li>Local Services Ads at the top of Google</li><li>Google Business Profile and local SEO</li><li>Meta ads for tune ups and seasonal offers</li></ul></div>
<div class="card"><h3>Keep the work</h3><ul class="check"><li>Missed call text back</li><li>Estimate follow up by text and email</li><li>Review requests after every job</li><li>Seasonal reminders to past customers</li></ul></div>
</div>
<p style="margin-top:20px"><a class="btn btn-ghost" href="/hvac-marketing-services-north-carolina/">All services</a> <a class="btn btn-ghost" href="/packages/">Packages</a></p></div></section>

<section class="dark" aria-labelledby="hw-h"><div class="wrap"><span class="eyebrow">How it works</span><h2 id="hw-h">Four steps, no surprises</h2>
<ol class="steps four"><li><h3>Free consultation</h3><p>We talk through your towns, jobs, and budget.</p></li><li><h3>Free audit</h3><p>An honest look at your ads, profile, site, and follow up.</p></li><li><h3>Launch</h3><p>Accounts in your name, tracking set, live in 5 to 7 business days.</p></li><li><h3>Report</h3><p>Monthly: spend, calls, booked jobs, and next steps.</p></li></ol></div></section>

<section aria-labelledby="ck-h"><div class="wrap split">
<div><span class="eyebrow">Checking us out?</span><h2 id="ck-h">Good. You should.</h2>
<p class="lead">Before you hire anyone to spend your money, look them up. Here is where to start with us.</p>
<div class="mini-founder">${smallPhoto.replace('alt="Christopher Nieves, founder of Onstra"', 'alt="Christopher Nieves, founder of Onstra, which manages Google Ads for HVAC companies in North Carolina"')}<div><strong>Christopher Nieves</strong><br>Founder and CEO. <a href="/about/">Read our story</a></div></div>
<p style="margin-top:18px"><a href="/about/">Read about us</a> or <a href="/how-it-works/">see exactly how we work</a>.</p></div>
<div class="card accent"><h3>What you can hold us to</h3><ul class="check"><li>A written guarantee on monthly plans: 1 call in 30 days or the second month is free</li><li>Ad accounts and call tracking numbers in your name</li><li>A monthly report with spend, calls, missed calls, and booked jobs</li><li>No long term contracts beyond a 3 month minimum. You give 1 month (30 days) notice before you cancel</li><li>Someone you can call: <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></li></ul></div>
</div></section>

<section class="bg-grey" aria-labelledby="rev-h"><div class="wrap">
<span class="eyebrow">Google reviews</span><h2 id="rev-h">5.0 on Google, from 5 reviews.</h2>
${reviewsBlock()}
</div></section>
${guaranteeSection(false)}

<section aria-labelledby="lf-h"><div class="wrap"><div class="center"><h2 id="lf-h">Questions owners ask us</h2></div>
${faq(lpFaq)}</div></section>

<section class="dark" aria-labelledby="lc-h"><div class="wrap hero-grid">
<div><span class="eyebrow">Free audit</span><h2 id="lc-h">Find out where your calls are slipping away.</h2>
<p class="lead">Fifteen minutes, no pressure. If we are not a fit, we will tell you and point you in a better direction.</p>
<div class="btn-row">${book('Book a free consultation')}${tel()}</div></div>
${leadForm({ location: 'lp_bottom', page: '/google-ads-for-hvac-companies-north-carolina/', heading: 'Send your details for a free audit', sub: 'We call you back with what we found.' })}
</div></section>`,
};

export const privacy = {
  path: '/privacy/', title: 'Privacy Policy | Onstra',
  desc: 'How Onstra collects and uses the information you share through our website, forms, phone calls, and booking tools.',
  crumbs: [['Privacy', '/privacy/']],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<h1>Privacy policy</h1><p class="lead">Last updated December 7, 2026</p></div></section>
<section><div class="wrap prose">
<h2>What we collect</h2><p>When you fill out a form on this site, we collect what you type in: your name, company name, phone, email, service area, ad budget, and any notes. When you book a call, our scheduling tool collects the details you enter there. If you call or email us, we keep a record of that conversation so we can follow up.</p>
<h2>How we use it</h2><p>We use your information to contact you about your marketing, prepare for your call, and provide our services if you become a client. We do not sell your information, and we do not share it with other contractors.</p>
<h2>Tools we use</h2><p>Our website is hosted by Netlify, which also receives form submissions. Calls are booked through Calendly. We use Google Tag Manager and Google Analytics to understand how visitors use the site, which uses cookies. Each of these companies has its own privacy policy.</p>
<h2 id="cookies">Cookies</h2><p>Cookies are small files saved in your browser. We use necessary cookies so the site works and remembers your cookie choice. Analytics cookies, from Google Analytics and Google Tag Manager, help us understand how visitors use the site. Marketing cookies help measure ads. Analytics and marketing cookies only run if you allow them.</p>
<p>When you first visit, a cookie notice lets you accept all, reject all, or choose by category. You can change your choice at any time with the Cookie preferences link at the bottom of every page. Your choice is saved in your browser.</p>
<h2>Your choices</h2><p>You can ask us to update or delete the information you sent us at any time. Email <a href="mailto:${SITE.email}">${SITE.email}</a> or call <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a>.</p>
<h2>Text messages</h2><p>If we text you, it is about your inquiry or your account. Reply STOP to opt out at any time.</p>
<h2>Changes</h2><p>If we change this policy, we will update the date at the top of this page.</p>
</div></section>`,
};

export const thanks = {
  path: '/thanks/', title: 'Thanks, we got it | Onstra', noindex: true,
  desc: 'Thanks for reaching out to Onstra.',
  body: `<section class="page-hero"><div class="wrap center"><h1>Thanks, we got it.</h1>
<p class="lead">Christopher or someone on our team will look over your service area and reach out soon with an honest take on what our marketing could do for you.</p>
<p class="lead">Want to talk sooner?</p>
<div class="btn-row" style="justify-content:center">${book()}${tel()}</div></div></section>
<section><div class="wrap center"><p><a class="btn btn-ghost" href="/">Back to the homepage</a></p></div></section>`,
};

export const notFound = {
  path: '/404.html', file: '404.html', title: 'Page not found | Onstra', noindex: true,
  desc: 'This page could not be found.',
  body: `<section class="page-hero"><div class="wrap center"><span class="eyebrow">404</span><h1>We could not find that page.</h1>
<p class="lead">It may have moved. Here are the most useful places to go next.</p>
<div class="btn-row" style="justify-content:center"><a class="btn btn-solid" href="/">Homepage</a><a class="btn btn-ghost" href="/hvac-marketing-services-north-carolina/">Services</a><a class="btn btn-ghost" href="/contact/">Contact</a></div></div></section>`,
};
