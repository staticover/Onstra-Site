import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book } from './layout.mjs';
import { photo, guaranteeSection, packageCards, oneTimeSetup } from './pages-a.mjs';
import { reviewsBlock } from './layout.mjs';

const fee = `<p class="fee">One flat monthly fee<span>Never a percentage of ad spend</span></p>`;
const pkgFaq = [
  ['How much do the packages cost?', 'Launch is $750 per month, with no ad spend needed. Pillar is $2,000 per month plus ad spend. Summit starts at $5,000 per month plus ad spend. Local Website Setup is a separate one time option for $1,500, paid 50% to start and 50% on delivery. Our fee is never a percentage of ad spend.'],
  ['How does the guarantee work?', 'All monthly plans (Launch, Pillar, and Summit) have a 3 month minimum and our guarantee: 1 call in 30 days or the second month is free.'],
  ['Is ad spend included?', 'No. Launch needs no ad spend. With Pillar and Summit, you pay ad spend separately, directly to Google and Meta, in your own account. We never mark up your ads.'],
  ['Is there a contract?', 'No long term contracts beyond a 3 month minimum, which gives us a fair 90 day results window. After that it is month to month. You give 1 month (30 days) notice before you cancel.'],
  ['Can I switch plans later?', 'Yes. Many shops start smaller and add services once the first ones are working. We will tell you when an upgrade makes sense and when it does not.'],
];
export const packages = {
  path: '/packages/', title: 'Marketing Packages and Pricing for Local Service Businesses | Onstra',
  desc: 'Onstra monthly plans: Launch $750 per month, Pillar $2,000 per month plus ad spend, and Summit starting at $5,000 per month plus ad spend. Local Website Setup is $1,500 one time. 1 call in 30 days or the second month is free.',
  crumbs: [['Packages', '/packages/']], schema: [faqSchema(pkgFaq)],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Packages</span>
<h1>Packages with upfront pricing.</h1>
<p class="lead">Pick the starting point that fits your business. We tell you honestly which one makes sense, even if the answer is "not yet."</p>
<div class="btn-row">${book('Book a free consultation')}${tel('Call now')}</div></div></section>
<section class="dark pkg-sec" aria-labelledby="pk-h"><div class="wrap">
<h2 id="pk-h" class="center">Three monthly plans</h2>
<div class="ptiers">
${packageCards()}
</div>
${oneTimeSetup()}
<p class="center pkg-fine">All monthly plans (Launch, Pillar, and Summit) have a 3 month minimum and our guarantee: 1 call in 30 days or the second month is free. Ad spend is paid separately, directly to Google and Meta.</p>
</div></section>

<section class="bg-grey" aria-labelledby="cmp-h"><div class="wrap"><h2 id="cmp-h">Compare packages</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="Compare packages"><table class="wide-table"><thead><tr><th scope="col">Included</th><th scope="col">Launch</th><th scope="col">Pillar</th><th scope="col">Summit</th></tr></thead><tbody>
<tr><td>Price</td><td>$750 per month</td><td>$2,000 per month plus ad spend</td><td>Starting at $5,000 per month plus ad spend</td></tr>
<tr><td>Billing</td><td>3 month minimum</td><td>3 month minimum</td><td>3 month minimum</td></tr>
<tr><td>Ad spend</td><td>No ad spend needed</td><td>Paid separately, directly to Google and Meta</td><td>Paid separately, directly to Google and Meta</td></tr>
<tr><td>Website</td><td>No</td><td>No</td><td>No</td></tr>
<tr><td>Google Business Profile</td><td>Management and weekly Google posts</td><td>No</td><td>Management and weekly Google posts</td></tr>
<tr><td>Local SEO pages</td><td>Yes</td><td>No</td><td>Yes</td></tr>
<tr><td>SEO</td><td>Local SEO pages</td><td>No</td><td>Yes</td></tr>
<tr><td>Google and Meta ads</td><td>No</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Tracking and reviews</td><td>Review requests</td><td>Call tracking</td><td>Review requests and call tracking</td></tr>
<tr><td>Social media</td><td>No</td><td>No</td><td>Social posting</td></tr>
<tr><td>Monthly report</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Guarantee</td><td>1 call in 30 days or the second month is free</td><td>1 call in 30 days or the second month is free</td><td>1 call in 30 days or the second month is free</td></tr>
</tbody></table></div></div>
<div class="wrap"><p class="compare-onetime"><strong>Separate one time option: Local Website Setup, $1,500.</strong> Pay 50% to start and 50% on delivery. Includes a new 5 to 7 page website, Google Business Profile setup, Facebook and social profiles setup, and call and form tracking.</p></div>
</section>
${guaranteeSection(true)}
<section aria-labelledby="pf"><div class="wrap"><div class="center"><h2 id="pf">Pricing questions</h2></div>
${faq(pkgFaq)}</div></section>
${band({ title: 'Not sure which package fits?', text: 'That is what the free consultation is for. We look at your market and tell you honestly where to start, even if the answer is "not yet."' })}`,
};

export const howItWorks = {
  path: '/how-it-works/', title: 'How Our Marketing Works | Onstra',
  desc: 'From a free consultation to campaigns live in 5 to 7 business days. See how Onstra sets up, tracks, and reports your marketing in plain English.',
  crumbs: [['How it works', '/how-it-works/']],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">How it works</span>
<h1>How we get you more booked jobs.</h1>
<p class="lead">No mystery and no jargon. Here is exactly what happens from the first call to your monthly report.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>
<section aria-labelledby="st-h"><div class="wrap"><h2 id="st-h">The process, step by step</h2>
<ol class="steps">
<li><h3>Free consultation</h3><p>We learn your service area, the jobs you want more of, your crew size, and your budget. If we are not the right fit, we tell you on the call.</p></li>
<li><h3>Free audit of your ads and follow up</h3><p>We look at your Google Business Profile, your website, any ads you run now, and what happens when a call is missed or an estimate goes out. You get a short, honest plan.</p></li>
<li><h3>Setup in your name</h3><p>We set up or clean up your Google Ads, Local Services Ads, Meta, and Google Business Profile accounts, all owned by you. Call tracking and the follow up system go in at the same time.</p></li>
<li><h3>Live in 5 to 7 business days</h3><p>Campaigns go live within 5 to 7 business days of kickoff. Our guarantee on monthly plans: 1 call in 30 days or the second month is free.</p></li>
<li><h3>Weekly tuning</h3><p>The first weeks are about learning which searches, towns, and offers bring in real jobs. We cut what wastes money and push what works.</p></li>
<li><h3>Monthly report in plain English</h3><p>What you spent, how many calls came in, how many became booked jobs, which calls were missed, and what we are changing next.</p></li>
</ol></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap split">
<div><span class="eyebrow">Timeline</span><h2 id="tw-h">A 3 month minimum, then month to month.</h2>
<p class="lead">Paid ads can bring calls quickly. SEO, reviews, and follow up build over a few months. We ask for a 3 month minimum, which gives us a fair 90 day results window to tune things properly. There are no long term contracts beyond that. After the first 3 months it is month to month, you give 1 month (30 days) notice before you cancel, and we earn your business every month.</p></div>
<ul class="terms"><li><strong>Days 1 to 7:</strong> audit, setup, call tracking, and launch.</li><li><strong>First 30 days:</strong> on monthly plans, 1 call in 30 days or the second month is free.</li><li><strong>Days 30 to 90:</strong> tuning ads, building reviews, and turning on seasonal follow up.</li><li><strong>After 3 months:</strong> month to month. You give 1 month (30 days) notice before you cancel.</li></ul>
</div></section>
<section aria-labelledby="ne-h"><div class="wrap split">
<div><span class="eyebrow">Your part</span><h2 id="ne-h">What we need from you</h2><p class="lead">Marketing only works when the phone gets answered. Here is what makes it work.</p></div>
<ul class="check"><li>Access to (or help creating) your ad and Google accounts</li><li>The towns you serve and the jobs you want most</li><li>Someone answering the phone, or calling back fast</li><li>A quick note from your team when a job is booked and done, so we count it right</li></ul>
</div></section>
<section class="bg-grey" aria-labelledby="bk-h"><div class="wrap split">
<div><span class="eyebrow">What we count</span><h2 id="bk-h">What is a booked job?</h2><p class="lead">A booked job is on your calendar, your tech goes out, and the job gets done. We report on booked jobs, and our guarantee for monthly plans is based on calls: 1 call in 30 days or the second month is free. Clicks and impressions are not the goal.</p></div>
<div class="card warm">${icon('key')}<h3>You own everything</h3><p>Your ad accounts, your Google profile, your call tracking numbers, and your data stay in your name. If you ever leave, you keep all of it.</p></div>
</div></section>
${band()}`,
};

const ABOUT = `<p>Onstra was started by Christopher Nieves, who has been building businesses since he was 13. Some worked, some didn't, and every one taught him something. After years in blue collar jobs and sales, he learned how hard business owners work and what it takes to earn their trust.</p>
<p>That's why Onstra exists: to take marketing off a business owner's plate. We look at your whole business and pick the right mix, whether that's SEO, paid ads, or opportunities beyond digital like local advertising partners.</p>
<p>We're a faith based company, and it shapes how we work. We're honest even when it costs us the sale. If a service won't help your business, we'll tell you. We treat your business like it's our own.</p>
<p>We simplify growth for home service companies, so you can focus on running the shop.</p>`;
export const about = {
  path: '/about/', title: 'About Onstra | Faith Based Marketing Agency in NC',
  desc: 'Onstra was started by Christopher Nieves to take marketing off a business owner\'s plate. A faith based marketing agency for local service businesses, based in Clayton, NC.',
  crumbs: [['About', '/about/']],
  schema: [{ '@type': 'AboutPage', '@id': `${SITE.origin}/about/#about`, url: `${SITE.origin}/about/`, about: { '@id': `${SITE.origin}/#business` } },
    { '@type': 'Person', '@id': `${SITE.origin}/about/#christopher`, name: 'Christopher Nieves', jobTitle: 'Founder and CEO', worksFor: { '@id': `${SITE.origin}/#business` }, image: `${SITE.origin}/assets/img/christopher-nieves-640.webp` }],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">About Onstra</span>
<h1>We take marketing off your plate.</h1>
<p class="lead">A faith based marketing company for HVAC and home service shops, based in Clayton, North Carolina.</p></div></section>
<section aria-labelledby="st-h"><div class="wrap split">
<figure class="portrait" style="margin:0">${photo(640, 678, '(min-width: 900px) 460px, 92vw')}<figcaption>Christopher Nieves, founder and CEO</figcaption></figure>
<div class="prose"><span class="eyebrow">Our story</span><h2 id="st-h">About our CEO</h2>
${ABOUT}</div>
</div></section>
<section class="bg-grey" aria-labelledby="hw-h"><div class="wrap">
<span class="eyebrow">How we work</span><h2 id="hw-h">What you can expect from us</h2>
<div class="grid g3">
<div class="card">${icon('hand')}<h3>Serve first</h3><p>We would rather earn your trust than close a sale. If now is not the right time to spend on marketing, we will tell you.</p></div>
<div class="card">${icon('chart')}<h3>Honest numbers</h3><p>We report booked jobs, not vanity numbers. When something is not working, you hear it from us first, along with what we are changing.</p></div>
<div class="card">${icon('key')}<h3>Your accounts, your data</h3><p>Everything we set up is in your name. No hostage accounts and no long term contracts.</p></div>
</div></div></section>
<section aria-labelledby="fc-h"><div class="wrap split">
<div><span class="eyebrow">The basics</span><h2 id="fc-h">Onstra at a glance</h2></div>
<ul class="check"><li>Based in Clayton, Johnston County, North Carolina, working with HVAC companies nationwide</li><li>Services: Google Ads, Local Services Ads, Meta ads, SEO, websites, Google Business Profile, and follow up systems</li><li>We manage strategy and reporting, with specialist fulfillment partners helping deliver the work</li><li>Phone: <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></li><li>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></li></ul>
</div></section>
<section class="bg-grey" aria-labelledby="rev-h"><div class="wrap">
<span class="eyebrow">Google reviews</span><h2 id="rev-h">5.0 on Google, from 5 reviews.</h2>
${reviewsBlock()}
</div></section>
${band({ title: 'Want to talk it through?', text: 'Book a free consultation. No pressure and no pitch deck, just an honest conversation about your shop.' })}`,
};

export const contact = {
  path: '/contact/', title: 'Contact Onstra | Book a Free Consultation',
  desc: 'Talk to Onstra about marketing for your local service business. Book a free consultation, call (919) 295 0791, or send a short form and we will reach out.',
  crumbs: [['Contact', '/contact/']],
  schema: [{ '@type': 'ContactPage', url: `${SITE.origin}/contact/`, about: { '@id': `${SITE.origin}/#business` } }],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Contact</span>
<h1>Let's talk about your shop.</h1>
<p class="lead">Pick whatever is easiest. Book a free consultation, call us, or send the form and we will reach out.</p></div></section>
<section aria-labelledby="ct-h"><div class="wrap hero-grid">
<div><h2 id="ct-h">Three ways to reach us</h2>
<div class="grid" style="margin-top:18px">
<div class="card accent">${icon('cal')}<h3>Book a free consultation</h3><p>Pick a time that works for you. We will talk through your market, your goals, and whether we are a fit.</p>${book()}</div>
<div class="card">${icon('phone')}<h3>Call</h3><p><a href="tel:${SITE.phoneE164}" style="font-size:1.3rem;font-weight:800">${SITE.phoneDisplay}</a></p></div>
<div class="card">${icon('chat')}<h3>Email</h3><p><a href="mailto:${SITE.email}">${SITE.email}</a></p><p style="color:var(--grey)">Based in Clayton, Johnston County, North Carolina. Working with HVAC companies nationwide.</p></div>
</div></div>
${leadForm({ location: 'contact', page: '/contact/', heading: 'Send us a few details' })}
</div></section>`,
};
