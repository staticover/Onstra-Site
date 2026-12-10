# Onstra site, rebuild v1 (internal notes, not linked from the site)

## How it is built
Plain static HTML. Shared header, footer, CSS, and tracking live in `src/`. Run `node tools/build.mjs`
(Node 18+, no npm install) and commit the generated pages. Netlify publishes the repo root as is and has nothing to build.

Checks: `node tools/check-dashes.mjs` (no dashes or hyphens in visible copy), `node tools/check-links.mjs`.

## Pages
/ , /hvac-marketing-services-north-carolina/ , /packages/ , /how-it-works/ , /about/ , /contact/ , /google-ads-for-hvac-companies-north-carolina/ ,
/hvac-marketing-north-carolina/ , /hvac-marketing-clayton-nc/ , /hvac-marketing-raleigh-nc/ , /hvac-marketing-charlotte-nc/ , /hvac-marketing-durham-nc/ , /hvac-marketing-greensboro-nc/ , /hvac-marketing-fayetteville-nc/ , /hvac-marketing-wilmington-nc/ , /hvac-marketing-greenville-nc/ , /privacy/ , /thanks/ (noindex) , /404.html (noindex).
`_redirects` sends the old /thanks.html to /thanks/.

## Palette
Black #0A0A0A, white, soft grey #F5F5F5, hairline #E5E5E5, text grey #525252. One accent, blue #2563EB (#6C9BFF on black),
used only for small squares by section labels, check marks, icons, links underlines, the form submit button, and the guarantee rule.
Black and white wordmark and asterisk logo kept. Inter font kept. No other colors.

## Terms used in copy
No long term contracts beyond a 3 month minimum (the 90 day results window), then month to month. You give 1 month (30 days) notice before you cancel.
30 day booked job guarantee unchanged. The site never lists prices and never says fees are shared or quoted on a call.

## Mobile call and book bar
Fixed, full width, flush to the bottom, equal buttons, 68px plus env(safe-area-inset-bottom). Footer gets matching bottom padding so nothing is covered. Hidden at 900px and wider.

## Tracking
Every page installs Google Tag Manager container `GTM-59C754F4` (head snippet plus a noscript iframe) and loads Google Analytics 4 directly with gtag.js for `G-M8KEMXMR2K`.
Do not add a GA4 or Google tag for `G-M8KEMXMR2K` inside GTM, or pageviews will double count.
Lead events fire on form submit, tel clicks, and booking link clicks: `gtag('event','generate_lead',{method:'form'|'call'|'booking'})` and `dataLayer.push({event:'generate_lead', lead_method, page_path})`.
Calendly confirmation also fires `booking_scheduled`. Mark `generate_lead` as a key event in GA4.

## Netlify Forms
Every form is `name="hvac-lead"`, `data-netlify="true"`, hidden `form-name`, honeypot `company-website`, `action="/thanks/"`.
Hidden fields `form_location` and `page` say which form and page sent it.
1. Netlify > the onstramarketing.com site > Forms. If asked, click Enable form detection.
2. After the deploy, the form `hvac-lead` should be listed.
3. Forms > Form notifications > Add notification > Email notification > form hvac-lead > Onstrahq@gmail.com.
4. Send one test entry on the live site after deploy and confirm it shows in Netlify and arrives by email.

## Results page
Removed for now. When results are ready, add a page object in src/pages-b.mjs, add it to tools/build.mjs and NAV in src/layout.mjs.

## Spanish
Live paths: /es/ (home), /es/anuncios-en-google-hvac-carolina-del-norte/ (HVAC landing), /es/gracias/ (thanks, noindex). Source: `src/pages-es.mjs`; Spanish header, footer, sticky bar, form, and reviews block live in `src/layout.mjs`.
Needs a fluent review before launch: each Spanish page has an HTML comment at the top (no visible banner). The phrases to check are in plans/spanish-review-notes.md (kept outside the repo).
The English home and /google-ads-for-hvac-companies-north-carolina/ have `es` set, and the Spanish pages have `en` set, so hreflang (en, es, x-default), the sitemap alternates, and the language switch use them. Other English pages show a footer Español link to /es/.
The Spanish form is the same Netlify form `hvac-lead` with the same field names, action /es/gracias/. `form_location` starts with `es_`.

## Google reviews
Verified December 7, 2026 from the public Maps listing:
https://www.google.com/maps/place/Onstra+Marketing/data=!4m2!3m1!1s0xa90dbcd80116fb91:0x7ec5f27d519be15e
Rating 5.0 from 5 reviews. Site quotes Alex, Blake, and Connie only (first names). The listing also has a review from Chris Nieves (the founder, about TechRevive) and one from Top Air HVAC; those are not quoted on the site. No aggregateRating schema is used.


## Area pages
Old /hvac-marketing-triangle-nc/ and /hvac-marketing-eastern-nc/ 301 to /hvac-marketing-north-carolina/.
Home base is /hvac-marketing-clayton-nc/. Statewide is /hvac-marketing-north-carolina/. City pages exist for Raleigh, Charlotte, Durham, Greensboro, Fayetteville, Wilmington, and Greenville.

## Keyword placement (local SEO)
One primary keyword per target page, placed once each in the H1, the first paragraph, one H2, the URL slug, and an image alt (og:image:alt where the page has no content image). `node tools/check-keywords.mjs` checks it.
| Page | Keyword |
| --- | --- |
| /hvac-marketing-services-north-carolina/ (was /services/) | HVAC marketing services in North Carolina |
| /google-ads-for-hvac-companies-north-carolina/ (was /hvac-marketing/) | Google Ads for HVAC companies in North Carolina |
| /es/anuncios-en-google-hvac-carolina-del-norte/ (was /es/marketing-hvac/) | anuncios en Google para empresas de HVAC en Carolina del Norte |
| /hvac-marketing-north-carolina/ | HVAC marketing for North Carolina contractors |
| /hvac-marketing-{city}-nc/ | HVAC marketing in {City}, NC |
Old URLs 301 in `_redirects`. The home page, /es/, /areas/, packages, how it works, about, contact and privacy are not keyword target pages.
