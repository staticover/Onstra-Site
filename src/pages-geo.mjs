import { SITE } from './config.mjs';
import { leadForm, band, faq, faqSchema, icon, tel, book } from './layout.mjs';

const towns = (list) => `<ul class="towns">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const counties = (list) => `<ul class="towns counties">${list.map((c) => `<li>${c} County</li>`).join('')}</ul>`;
const served = (cityList, countyList = []) =>
  countyList.map((n) => ({ '@type': 'AdministrativeArea', name: `${n} County, NC` }))
    .concat(cityList.map((n) => ({ '@type': 'City', name: `${n}, NC` })));

const link = (href, label) => `<a class="more" href="${href}">${label}</a>`;

export const northCarolina = {
  path: '/hvac-marketing-north-carolina/',
  title: 'HVAC Marketing for North Carolina Contractors | Onstra',
  ogAlt: 'Onstra: HVAC marketing for North Carolina contractors',
  desc: 'HVAC marketing for North Carolina contractors. We are based in Clayton and plan Google Ads, Local Services Ads, SEO, and follow up for shops across the state.',
  crumbs: [['Areas we serve', '/areas/'], ['North Carolina', '/hvac-marketing-north-carolina/']],
  schema: [faqSchema([
    ['Do you only work in the Triangle?', 'No. We are based in Clayton, in Johnston County, and we work with HVAC companies across North Carolina, from Charlotte to Wilmington and from the coast to the mountains. We also work with shops in other states by phone and video.'],
    ['Do you plan the same way in every NC market?', 'No. A shop in Charlotte or Raleigh is bidding in a crowded metro. A shop in Greenville or Wilmington is often covering more ground with less search competition. We match Google Ads, Local Services Ads, and SEO to the towns you actually want to drive to.'],
    ['Can we meet in person?', 'If you are close to Clayton or Johnston County, yes. For the rest of the state we work by phone and video, and your campaigns still target your towns.'],
  ]), { '@type': 'Service', name: 'HVAC marketing in North Carolina', serviceType: 'HVAC marketing', provider: { '@id': `${SITE.origin}/#business` }, areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'AdministrativeArea', name: 'Johnston County, NC' }, { '@type': 'City', name: 'Clayton, NC' }] }],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">North Carolina</span>
<h1>HVAC marketing for North Carolina contractors.</h1>
<p class="lead">HVAC marketing for North Carolina contractors starts with one fact: North Carolina is not one HVAC market. The coast, the Piedmont, and the mountains have different weather, different housing, and different levels of competition. We are based in Clayton, and we plan your ads, Google profile, and follow up around the towns you serve.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>

<section aria-labelledby="cl-h"><div class="wrap split">
<div><span class="eyebrow">Climate</span><h2 id="cl-h">Coast, Piedmont, and mountains call for different plans.</h2>
<p class="lead">The same "AC repair" campaign does not fit a shop in Wilmington the same way it fits a shop in Asheville. We plan for the season you actually live in.</p></div>
<div class="grid" style="margin-top:0">
<div class="card">${icon('snow')}<h3>The coast</h3><p>Long, humid summers keep air conditioning busy. Heat pumps are common, and winters are usually mild. Salt air is hard on outdoor units near the water. Hurricane season can bring power outages and storm damage. After a storm we use honest checkup offers to past customers, never scare tactics.</p></div>
<div class="card">${icon('chart')}<h3>The Piedmont</h3><p>This is where most of the state's people live, including Charlotte, the Triangle, and the Triad. Summers are hot and humid, so repair and replacement work piles up from late spring into September. Winters are milder than the mountains, with cold snaps that bring a rush of heat pump and furnace calls. Spring and fall are the slower stretches, when tune ups and follow up matter most.</p></div>
<div class="card">${icon('pin')}<h3>The mountains</h3><p>Summers are cooler and the air conditioning season is shorter. Winters are colder, so heating work, heat pumps, and furnaces carry more of the year. Ice and snow can drive no heat calls. Campaigns should not spend the year talking only about AC.</p></div>
</div></div></section>

<section class="bg-grey" aria-labelledby="mt-h"><div class="wrap">
<span class="eyebrow">Metro markets</span><h2 id="mt-h">How we handle Google Ads, Local Services Ads, and SEO by market.</h2>
<p class="lead">We do not draw one giant circle on a map and hope. Your budget goes to the towns you want to work, and the mix of services changes with the market.</p>
<div class="grid g2">
<div class="card accent"><h3>Charlotte and the Triangle</h3><p>These are the most crowded markets in the state. Clicks cost more, and homeowners often compare a few companies before they call. We keep Google Ads tight by town and job type, lean on Local Services Ads at the top of results, and treat reviews and missed call text back as part of the plan, not extras. ${link('/hvac-marketing-charlotte-nc/', 'Charlotte')} · ${link('/hvac-marketing-raleigh-nc/', 'Raleigh')} · ${link('/hvac-marketing-durham-nc/', 'Durham')}</p></div>
<div class="card accent"><h3>The Triad</h3><p>Greensboro, Winston Salem, and High Point have real local competition, but the market is usually less saturated than Charlotte or Raleigh. Google Business Profile work and clear town pages can stand out sooner, alongside Local Services Ads and carefully targeted search ads. ${link('/hvac-marketing-greensboro-nc/', 'Greensboro')}</p></div>
<div class="card accent"><h3>Fayetteville, Wilmington, and Greenville</h3><p>These markets cover more ground, with their own rhythms: a large military community around Fayetteville, coastal weather and storm seasons around Wilmington, and a university and medical community in Greenville. We often group nearby towns, put the Google profile in good shape, and build pages for the cities you actually serve. ${link('/hvac-marketing-fayetteville-nc/', 'Fayetteville')} · ${link('/hvac-marketing-wilmington-nc/', 'Wilmington')} · ${link('/hvac-marketing-greenville-nc/', 'Greenville')}</p></div>
<div class="card accent"><h3>Asheville and the mountains</h3><p>Search volume is lower than in the big metros, and the seasonal mix tilts toward heating. We keep budgets honest, target the towns worth the drive, and write pages that match how mountain homeowners actually search.</p></div>
</div></div></section>

<section aria-labelledby="cov-h"><div class="wrap">
<span class="eyebrow">Coverage</span><h2 id="cov-h">HVAC marketing for North Carolina contractors, by area of the state.</h2>
<p class="lead">This is a planning map, not a promise that we already run ads in every town. Your plan is built around the towns you want to drive to.</p>

<h3>Our home base</h3>
<p>Clayton and Johnston County, including Smithfield, Selma, Benson, Four Oaks, and the edge toward Garner and southeast Raleigh. ${link('/hvac-marketing-clayton-nc/', 'HVAC marketing in Clayton and Johnston County')}</p>

<h3 style="margin-top:28px">The Triangle</h3>
<p>Wake, Durham, Orange, Johnston, Chatham, Harnett, and Franklin counties.</p>
${towns(['Raleigh', 'Durham', 'Chapel Hill', 'Cary', 'Apex', 'Holly Springs', 'Fuquay Varina', 'Garner', 'Knightdale', 'Wake Forest', 'Wendell', 'Zebulon', 'Morrisville', 'Rolesville', 'Clayton', 'Smithfield', 'Hillsborough', 'Pittsboro', 'Angier', 'Lillington', 'Louisburg'])}
<p>${link('/hvac-marketing-raleigh-nc/', 'Raleigh')} · ${link('/hvac-marketing-durham-nc/', 'Durham')} · ${link('/hvac-marketing-clayton-nc/', 'Clayton')}</p>

<h3 style="margin-top:28px">The Charlotte area</h3>
<p>Mecklenburg, Cabarrus, Union, Gaston, Iredell, and Rowan counties.</p>
${towns(['Charlotte', 'Concord', 'Kannapolis', 'Matthews', 'Mint Hill', 'Huntersville', 'Cornelius', 'Davidson', 'Monroe', 'Indian Trail', 'Gastonia', 'Belmont', 'Mooresville', 'Salisbury', 'Statesville'])}
<p>${link('/hvac-marketing-charlotte-nc/', 'Charlotte')}</p>

<h3 style="margin-top:28px">The Triad</h3>
<p>Guilford, Forsyth, Alamance, Randolph, and Rockingham counties.</p>
${towns(['Greensboro', 'Winston Salem', 'High Point', 'Burlington', 'Kernersville', 'Asheboro', 'Thomasville', 'Lexington', 'Reidsville', 'Summerfield'])}
<p>${link('/hvac-marketing-greensboro-nc/', 'Greensboro')}</p>

<h3 style="margin-top:28px">Eastern North Carolina</h3>
<p>Inland counties of the coastal plain, including Johnston, Wayne, Wilson, Nash, Edgecombe, Pitt, Lenoir, Greene, Sampson, Duplin, Cumberland, and Harnett.</p>
${towns(['Smithfield', 'Selma', 'Goldsboro', 'Wilson', 'Rocky Mount', 'Tarboro', 'Greenville', 'Winterville', 'Kinston', 'Fayetteville', 'Dunn', 'Clinton'])}
<p>${link('/hvac-marketing-greenville-nc/', 'Greenville')} · ${link('/hvac-marketing-fayetteville-nc/', 'Fayetteville')} · ${link('/hvac-marketing-clayton-nc/', 'Clayton')}</p>

<h3 style="margin-top:28px">The coast</h3>
<p>New Hanover, Pender, Brunswick, Onslow, Craven, Carteret, and Beaufort counties.</p>
${towns(['Wilmington', 'Leland', 'Hampstead', 'Jacksonville', 'New Bern', 'Morehead City', 'Washington', 'Havelock', 'Southport', 'Carolina Beach'])}
<p>${link('/hvac-marketing-wilmington-nc/', 'Wilmington')}</p>

<h3 style="margin-top:28px">The mountains</h3>
<p>Buncombe, Henderson, Haywood, Watauga, and nearby mountain counties.</p>
${towns(['Asheville', 'Hendersonville', 'Boone', 'Waynesville', 'Brevard', 'Black Mountain'])}
</div></section>

<section class="bg-grey" aria-labelledby="nat-h"><div class="wrap split">
<div><span class="eyebrow">Nationwide too</span><h2 id="nat-h">North Carolina is home. It is not the only place we work.</h2>
<p class="lead">If your shop is in another state, we can still run ads, Local Services Ads, follow up, and reporting by phone and video. Your campaigns target your towns.</p></div>
<p><a class="btn btn-ghost" href="/areas/">See all areas we serve</a></p>
</div></section>
${band({ title: 'Running an HVAC shop in North Carolina?', text: 'Book a free consultation. We will look at your towns and tell you honestly how we would plan the work.' })}`,
};

const claytonTowns = ['Clayton', 'Smithfield', 'Selma', 'Benson', 'Four Oaks', 'Kenly', 'Princeton', 'Pine Level', 'Archer Lodge', "Wilson's Mills", 'Cleveland', 'Garner'];
export const clayton = {
  path: '/hvac-marketing-clayton-nc/',
  title: 'HVAC Marketing in Clayton, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Clayton, NC',
  desc: 'HVAC marketing for Clayton, Smithfield, Selma, Benson, and the rest of Johnston County. We are based here, know the market, and can meet in person.',
  crumbs: [['Areas we serve', '/areas/'], ['Clayton, NC', '/hvac-marketing-clayton-nc/']],
  schema: [faqSchema([
    ['Where is Onstra based?', 'In Clayton, in Johnston County, North Carolina. We do not list a storefront street address. If you are nearby, we can meet in person. For everyone else we work by phone and video.'],
    ['Do you only work in Johnston County?', 'No. This is our home market, and it is the one we know best. We also work with HVAC companies across North Carolina and nationwide.'],
    ['Can you help a shop that also runs into Garner or southeast Raleigh?', 'Yes, if those are towns you actually want to drive to. A lot of Johnston County shops pull some work toward the Wake County line, and we plan for that on purpose instead of treating it as an afterthought.'],
  ]), { '@type': 'Service', name: 'HVAC marketing in Clayton and Johnston County, NC', serviceType: 'HVAC marketing', provider: { '@id': `${SITE.origin}/#business` }, areaServed: served(claytonTowns, ['Johnston', 'Wake']) }],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Clayton and Johnston County</span>
<h1>HVAC marketing in Clayton, NC and Johnston County.</h1>
<p class="lead">This is home for us. We provide HVAC marketing in Clayton, NC, and we work with HVAC shops in Smithfield, Selma, Benson, and the rest of Johnston County. If you are close by, we can meet in person.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>

<section aria-labelledby="hm-h"><div class="wrap split">
<div><span class="eyebrow">Home base</span><h2 id="hm-h">We live in this market, so we do not have to guess at it.</h2>
<p class="lead">Clayton sits on the line between the growing edge of the Triangle and the rest of Johnston County. A shop here might run calls toward Garner and southeast Raleigh one day, and toward Smithfield or Benson the next. That mix is normal here, and your marketing should be built for it.</p>
<p>We do not publish a street address. Onstra is based in Clayton, NC. If you want to sit down in person, we will find a time and a place that works.</p></div>
<ul class="check"><li>Campaigns aimed at the Johnston County towns you actually serve</li><li>Room in the plan for Garner and the southeast Raleigh edge, if you want that work</li><li>A face to face meeting when you are nearby</li><li>The same guarantee on every monthly plan: 1 call in 30 days or the second month is free</li></ul>
</div></section>

<section class="bg-grey" aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The local market</span><h2 id="mk-h">What makes Johnston County different</h2>
<div class="grid g3">
<div class="card accent">${icon('pin')}<h3>A county that is growing fast</h3><p>Clayton has grown quickly as families move out from Raleigh and Garner. New subdivisions along the Wake County line sit a few minutes from older streets in Smithfield, Selma, and Benson. Some homeowners just moved in and have no HVAC company yet. Others have used the same local shop for years. Your Google profile, reviews, and follow up have to work for both.</p></div>
<div class="card accent">${icon('chart')}<h3>Work that pulls in two directions</h3><p>Plenty of Johnston County techs already spend the week on Interstate 40, Highway 70, and the roads into Garner. If you want those jobs, we target them on purpose. If you would rather stay closer to Smithfield or Benson, we keep the map tight so you are not paying for calls you would rather skip.</p></div>
<div class="card accent">${icon('star')}<h3>Reputation still matters</h3><p>Word of mouth is strong in a county this size. A missed call or a quiet estimate still costs you a job, because the next company is often only a short drive away. Missed call text back, estimate follow up, and review requests after the job are part of how we work here.</p></div>
</div></div></section>

<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Piedmont weather, with a growing town on top of it</h2>
<p class="lead">Johnston County sits in the Piedmont. Summers are long and humid, so air conditioning repair stays busy from late spring into September. Winters are milder than the mountains, with cold snaps that bring heat pump and furnace calls. Spring and fall are when past customers should hear about tune ups, before the first heat wave or the first freeze.</p></div>
<ul class="check"><li>Late spring: AC tune up reminders to past customers</li><li>Summer: Google Ads and Local Services Ads aimed at repair and emergency calls in your towns</li><li>Fall: heat pump and furnace checkups, plus replacement follow up</li><li>Cold snaps: budgets ready for no heat calls</li></ul>
</div></section>

<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns we plan for in and around Johnston County</h2>
<p class="lead">Clayton, Smithfield, Selma, Benson, Four Oaks, Kenly, Princeton, Pine Level, Archer Lodge, Wilson's Mills, and the Cleveland area, plus nearby Garner and the southeast Raleigh edge when it fits the shop.</p>
${towns(claytonTowns)}
<p>For the rest of the state, see our <a href="/hvac-marketing-north-carolina/">North Carolina HVAC marketing</a> page, or start at <a href="/areas/">areas we serve</a>.</p>
</div></section>

<section aria-labelledby="pl-h"><div class="wrap split">
<div><span class="eyebrow">What we prioritize here</span><h2 id="pl-h">HVAC marketing in Clayton, NC: a local plan, not a generic metro plan.</h2></div>
<ul class="check"><li>Google Business Profile cleanup so Clayton and Johnston County homeowners can find you and trust you</li><li>Local Services Ads for the towns you want, not a map that sends you across the whole Triangle</li><li>Google Ads split by repair, emergency, and replacement, limited to your drive time</li><li>Missed call text back and estimate follow up, because a lead in Clayton will not wait long</li><li>Review requests after every job, which matter in a county where people still ask their neighbors</li></ul>
</div></section>
${band({ title: 'Running an HVAC shop in Clayton or Johnston County?', text: 'Book a free consultation. If you are close by, we are happy to meet in person.' })}`,
};

function cityPage({ path, title, ogAlt, desc, crumb, h1, eyebrow, lead, schemaCities, schemaCounties, faqItems, bodyMain }) {
  return {
    path, title, ogAlt, desc,
    crumbs: [['Areas we serve', '/areas/'], ['North Carolina', '/hvac-marketing-north-carolina/'], [crumb, path]],
    schema: [faqSchema(faqItems), { '@type': 'Service', name: title.replace(' | Onstra', ''), serviceType: 'HVAC marketing', provider: { '@id': `${SITE.origin}/#business` }, areaServed: served(schemaCities, schemaCounties) }],
    body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">${eyebrow}</span>
<h1>${h1}</h1>
<p class="lead">${lead}</p>
<div class="btn-row">${book()}${tel()}</div></div></section>
${bodyMain}
${band({ title: 'Running an HVAC shop in this market?', text: 'Book a free consultation. We will look at your towns and tell you honestly how we would start.' })}`,
  };
}

export const raleigh = cityPage({
  path: '/hvac-marketing-raleigh-nc/',
  title: 'HVAC Marketing in Raleigh, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Raleigh, NC',
  desc: 'HVAC marketing for Raleigh and Wake County. Google Ads, Local Services Ads, reviews, and follow up for a crowded Triangle market. Based in Clayton, NC.',
  crumb: 'Raleigh, NC', h1: 'HVAC marketing in Raleigh, NC.', eyebrow: 'Raleigh and Wake County',
  lead: 'We provide HVAC marketing in Raleigh, NC, one of the most competitive HVAC markets in North Carolina. Homeowners often compare companies on their phone before they call, and a loose campaign wastes money fast. We plan tight targeting, strong reviews, and follow up that does not let a lead go cold.',
  schemaCities: ['Raleigh', 'Cary', 'Apex', 'Holly Springs', 'Fuquay Varina', 'Garner', 'Knightdale', 'Wake Forest', 'Morrisville', 'Rolesville', 'Wendell', 'Zebulon'],
  schemaCounties: ['Wake'],
  faqItems: [
    ['Do you have an office in Raleigh?', 'No. We are based in Clayton, in Johnston County, a short drive from southeast Raleigh and Garner. If you are close by, we can meet in person. We do not claim a Raleigh office.'],
    ['Should a Raleigh shop advertise across all of Wake County?', 'Usually not. Wake County is large, and traffic can turn a "nearby" lead into a long drive. We target the parts of Raleigh and the suburbs you actually want to work.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Raleigh, NC: a crowded capital city, with suburbs that keep growing</h2>
<p class="lead">Raleigh sits at the center of Wake County and the Triangle. Established companies and national brands bid on the same searches, so every wasted click hurts more here than it does in a smaller market. New neighborhoods in places like Apex, Holly Springs, Fuquay Varina, Knightdale, and Wake Forest also mean a steady stream of homeowners who do not have an HVAC company yet. They search Google and read reviews before they call.</p>
<div class="grid g2">
<div class="card accent">${icon('chart')}<h3>Competition and search costs</h3><p>We will not invent a cost per click for you. What we can say is qualitative and consistent: Raleigh search costs are among the highest in the state, and bidding on all of Wake County as one blob is a fast way to spend money on jobs you will not take. We split campaigns by job type and by town, and we cut waste quickly.</p></div>
<div class="card accent">${icon('screen')}<h3>Homeowners who compare before they call</h3><p>A lot of Raleigh area homeowners look at three or four companies on their phone, then call the one that looks clear, fast, and well reviewed. A slow site, a weak Google profile, or a missed call in the afternoon can send that job to someone else.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Raleigh we often plan for</h2>
<p class="lead">Cary, Apex, Holly Springs, Fuquay Varina, Garner, Knightdale, Wake Forest, Morrisville, Rolesville, Wendell, and Zebulon, plus the southeast edge toward Clayton.</p>
${towns(['Raleigh', 'Cary', 'Apex', 'Holly Springs', 'Fuquay Varina', 'Garner', 'Knightdale', 'Wake Forest', 'Morrisville', 'Rolesville', 'Wendell', 'Zebulon', 'Clayton'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Piedmont summers, with quiet stretches in spring and fall</h2>
<p class="lead">Raleigh's long, humid summers keep AC repair busy from late spring into September. Winters are mild, with cold snaps that create a short, sharp run of heat pump and furnace calls. Spring and fall are when past customers should hear from you about tune ups.</p></div>
<ul class="check"><li>Local Services Ads, because the top of Google is where a lot of crowded market calls start</li><li>Google Ads limited to your best parts of Raleigh and the suburbs you will actually drive to</li><li>Google Business Profile and review requests, so you hold up when someone compares you to two other companies</li><li>Missed call text back and estimate follow up, so a lead you paid for does not go to the next shop on the list</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We are based in nearby <a href="/hvac-marketing-clayton-nc/">Clayton</a>. For the rest of the state, see <a href="/hvac-marketing-north-carolina/">HVAC marketing for North Carolina</a>.</p></div></section>`,
});

export const charlotte = cityPage({
  path: '/hvac-marketing-charlotte-nc/',
  title: 'HVAC Marketing in Charlotte, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Charlotte, NC',
  desc: 'HVAC marketing for Charlotte and the surrounding towns. Tight Google Ads and Local Services Ads, reviews, and follow up in a competitive metro. Based in Clayton, NC.',
  crumb: 'Charlotte, NC', h1: 'HVAC marketing in Charlotte, NC.', eyebrow: 'Charlotte and Mecklenburg County',
  lead: 'We provide HVAC marketing in Charlotte, NC, the largest city in the state and one of the hardest HVAC markets to waste money in. Big brands and long standing local companies show up on the same searches. We keep your targeting tight, your profile strong, and your follow up fast.',
  schemaCities: ['Charlotte', 'Concord', 'Matthews', 'Mint Hill', 'Huntersville', 'Cornelius', 'Davidson', 'Monroe', 'Indian Trail', 'Gastonia', 'Belmont', 'Mooresville'],
  schemaCounties: ['Mecklenburg', 'Cabarrus', 'Union', 'Gaston'],
  faqItems: [
    ['Do you have a Charlotte office?', 'No. We are based in Clayton, NC, and we work with Charlotte area shops by phone and video. We do not claim a Charlotte office or local staff we do not have.'],
    ['Can you cover the whole Charlotte metro with one campaign?', 'We would not recommend it. The metro sprawls into several counties. A lead in Gastonia or Concord is not the same as a lead in south Charlotte. We target the towns you want.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Charlotte, NC: a big metro, with long drives if the map is sloppy</h2>
<p class="lead">Charlotte sits in Mecklenburg County and pulls work from Cabarrus, Union, Gaston, and Iredell. National brands and large local companies bid heavily here. Homeowners on the south side, the University area, or north toward Huntersville are not interchangeable, and a single wide radius will send you across town for jobs you may not want.</p>
<div class="grid g2">
<div class="card accent">${icon('chart')}<h3>A competitive auction for attention</h3><p>Search costs in Charlotte are high compared with most of the state. We will not invent a number. We will keep campaigns split by repair, emergency, and replacement, limited to the towns and sides of the city you serve, and we will cut search terms that attract job seekers or do it yourself traffic.</p></div>
<div class="card accent">${icon('star')}<h3>Reviews have to compete with bigger names</h3><p>A homeowner in Charlotte can find plenty of companies with a long review history. You do not win that comparison with a thin Google profile. Review requests after every job, and a profile that is complete and active, are part of the work.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Charlotte we often plan for</h2>
<p class="lead">Concord, Kannapolis, Matthews, Mint Hill, Huntersville, Cornelius, Davidson, Monroe, Indian Trail, Gastonia, Belmont, Mooresville, and Salisbury, depending on your drive time.</p>
${towns(['Charlotte', 'Concord', 'Kannapolis', 'Matthews', 'Mint Hill', 'Huntersville', 'Cornelius', 'Davidson', 'Monroe', 'Indian Trail', 'Gastonia', 'Belmont', 'Mooresville', 'Salisbury'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Hot Piedmont summers, and winters that still surprise people</h2>
<p class="lead">Charlotte summers are long and humid, so cooling work dominates the busy months. Winters are milder than the mountains, but cold snaps and occasional ice storms still create no heat calls. Spring and fall are the windows for tune up reminders and replacement follow up.</p></div>
<ul class="check"><li>Local Services Ads at the top of results in a crowded metro</li><li>Google Ads aimed at your side of town and the suburbs you will actually serve</li><li>Google Business Profile and review requests, so you can stand next to larger competitors</li><li>Missed call text back, because a Charlotte lead has other companies ready to answer</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We are based in <a href="/hvac-marketing-clayton-nc/">Clayton, NC</a>, and we work with Charlotte shops by phone and video. See all of <a href="/hvac-marketing-north-carolina/">North Carolina</a>.</p></div></section>`,
});

export const durham = cityPage({
  path: '/hvac-marketing-durham-nc/',
  title: 'HVAC Marketing in Durham, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Durham, NC',
  desc: 'HVAC marketing for Durham, Chapel Hill, and nearby Triangle towns. Reviews, Local Services Ads, and follow up for a university and medical market. Based in Clayton, NC.',
  crumb: 'Durham, NC', h1: 'HVAC marketing in Durham, NC.', eyebrow: 'Durham and nearby Triangle towns',
  lead: 'We provide HVAC marketing in Durham, NC, a research and medical city, with university and hospital communities alongside long time neighborhoods and new builds. Many homeowners here read carefully before they call. Your marketing has to hold up to that kind of inspection.',
  schemaCities: ['Durham', 'Chapel Hill', 'Hillsborough', 'Morrisville', 'Creedmoor'],
  schemaCounties: ['Durham', 'Orange'],
  faqItems: [
    ['Do you have a Durham office?', 'No. We are based in Clayton, NC. Durham is a drive we know, and we can meet in person when it makes sense. We do not claim a Durham office.'],
    ['Do you also cover Chapel Hill?', 'If that is part of your service area, yes. Durham and Chapel Hill are close, and many shops serve both. We only add a town if you actually want the drive.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Durham, NC: a university and medical market, not just another Triangle suburb</h2>
<p class="lead">Durham is home to Duke University and a large medical community, and Chapel Hill sits next door. That shapes the audience. Faculty, hospital staff, students' families, and people who moved here for work often research a company before they pick up the phone. Older neighborhoods and newer builds around the city also mean different kinds of systems and different kinds of jobs.</p>
<div class="grid g2">
<div class="card accent">${icon('screen')}<h3>People who read the listing first</h3><p>In a market like this, a complete Google Business Profile, recent reviews, and a clear website do more than look nice. They are often the reason you get the call instead of the next company. We will not pretend that ads alone cover for a weak listing.</p></div>
<div class="card accent">${icon('pin')}<h3>Close to the rest of the Triangle</h3><p>Durham shops may also run into Chapel Hill, Hillsborough, Morrisville, or the edge of Raleigh and Cary. Those are different drives and different levels of competition. We map them with you instead of treating "the Triangle" as one place.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Durham we often plan for</h2>
<p class="lead">Chapel Hill, Hillsborough, Morrisville, Creedmoor, and the edges toward Raleigh and Cary, when they fit your service area.</p>
${towns(['Durham', 'Chapel Hill', 'Hillsborough', 'Morrisville', 'Creedmoor', 'Raleigh', 'Cary'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">The same Piedmont seasons, with a careful audience year round</h2>
<p class="lead">Durham summers are hot and humid, and AC work leads the busy season. Winters bring milder cold, with snaps that hit heat pumps and furnaces. Because so many homeowners here research first, your reviews and follow up have to stay solid in every season, not only in July.</p></div>
<ul class="check"><li>Google Business Profile and review requests, built for people who inspect you before they call</li><li>Local Services Ads in Durham and the nearby towns you serve</li><li>Google Ads for repair, emergency, and replacement, without treating Raleigh and Durham as one campaign unless that is truly how you work</li><li>Estimate follow up, because a careful buyer often does not decide on the first visit</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>See also <a href="/hvac-marketing-raleigh-nc/">Raleigh</a>, <a href="/hvac-marketing-clayton-nc/">Clayton</a>, and <a href="/hvac-marketing-north-carolina/">North Carolina</a>.</p></div></section>`,
});

export const greensboro = cityPage({
  path: '/hvac-marketing-greensboro-nc/',
  title: 'HVAC Marketing in Greensboro, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Greensboro, NC',
  desc: 'HVAC marketing for Greensboro and the Triad, including High Point and Winston Salem. Google profile work, Local Services Ads, and follow up. Based in Clayton, NC.',
  crumb: 'Greensboro, NC', h1: 'HVAC marketing in Greensboro, NC.', eyebrow: 'Greensboro and the Triad',
  lead: 'We provide HVAC marketing in Greensboro, NC, which sits at the center of the Triad, with High Point and Winston Salem close by. The market has real local competition, but it is usually less saturated than Charlotte or Raleigh. The shops that show up clearly, answer the phone, and follow up tend to win more than the ones that only spend more on ads.',
  schemaCities: ['Greensboro', 'High Point', 'Winston Salem', 'Kernersville', 'Burlington', 'Summerfield', 'Jamestown'],
  schemaCounties: ['Guilford', 'Forsyth', 'Alamance'],
  faqItems: [
    ['Do you have a Greensboro office?', 'No. We are based in Clayton, NC, and we work with Triad shops by phone and video. We do not claim a Greensboro office.'],
    ['Should a Greensboro shop also advertise in Winston Salem or High Point?', 'Only if you want those drives. The three cities are close on a map and far enough in traffic that we treat them as a choice, not a default.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Greensboro, NC: the Triad is its own market, not a smaller Charlotte</h2>
<p class="lead">Greensboro is the largest city in Guilford County and a hub for the Triad. High Point is next door, and Winston Salem is a short drive west. Established local companies already have their names out there. What is often weaker is the online side: thin websites, quiet Google profiles, and ads that cover too much ground. That is where a careful plan can help, without pretending the market is empty.</p>
<div class="grid g2">
<div class="card accent">${icon('search')}<h3>Room to stand out online</h3><p>Search is competitive here, but not always as crowded as Raleigh or Charlotte. A complete Google Business Profile, clear service pages, and honest reviews can move the needle sooner. We still keep paid ads tight, because a loose Triad radius can send you from Burlington to Winston Salem in the same afternoon.</p></div>
<div class="card accent">${icon('pin')}<h3>Three cities, one region</h3><p>Some shops stay in Greensboro. Others also run to High Point, Kernersville, Burlington, or Winston Salem. Those are different days on the road. We will ask you which towns are worth it, and we will not spend your budget on the rest.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Greensboro we often plan for</h2>
<p class="lead">High Point, Winston Salem, Kernersville, Burlington, Summerfield, Jamestown, Oak Ridge, and Pleasant Garden, depending on your service area.</p>
${towns(['Greensboro', 'High Point', 'Winston Salem', 'Kernersville', 'Burlington', 'Summerfield', 'Jamestown', 'Oak Ridge', 'Pleasant Garden'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Piedmont heat in summer, and heating calls when the temperature drops</h2>
<p class="lead">Greensboro has the Piedmont pattern: humid summers that keep AC techs busy, milder winters with cold snaps, and slower springs and falls that are made for tune up reminders. The Triad also gets occasional ice, which can create a short burst of no heat work.</p></div>
<ul class="check"><li>Google Business Profile and town pages, which can stand out more here than in a bigger metro</li><li>Local Services Ads for Greensboro and only the nearby cities you want</li><li>Google Ads grouped by town and job type, not one campaign for the whole Triad</li><li>Review requests and missed call text back, so you keep the work you already paid to attract</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We work with Triad shops from our base in <a href="/hvac-marketing-clayton-nc/">Clayton</a>. See the full <a href="/hvac-marketing-north-carolina/">North Carolina</a> page for other regions.</p></div></section>`,
});

export const fayetteville = cityPage({
  path: '/hvac-marketing-fayetteville-nc/',
  title: 'HVAC Marketing in Fayetteville, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Fayetteville, NC',
  desc: 'HVAC marketing for Fayetteville and Cumberland County, including shops that serve the Fort Liberty area. Google profile, Local Services Ads, and follow up. Based in Clayton, NC.',
  crumb: 'Fayetteville, NC', h1: 'HVAC marketing in Fayetteville, NC.', eyebrow: 'Fayetteville and Cumberland County',
  lead: 'We provide HVAC marketing in Fayetteville, NC, a city shaped by Cumberland County and by the large military community at Fort Liberty, west of the city. Families move in and out through the year, and many of them need an HVAC company quickly. Being easy to find on Google, and fast to answer, matters here.',
  schemaCities: ['Fayetteville', 'Hope Mills', 'Spring Lake', 'Raeford', 'Eastover', 'Stedman'],
  schemaCounties: ['Cumberland', 'Hoke'],
  faqItems: [
    ['Do you have a Fayetteville office?', 'No. We are based in Clayton, NC, and we work with Fayetteville shops by phone and video. We do not claim a local office or military contract work we do not have.'],
    ['Do you advertise on the base?', 'No. We help your company show up on Google and in ads for the towns you serve, including areas near Fort Liberty when that is part of your service area. We do not sell on base advertising.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Fayetteville, NC: a city with a steady flow of new households</h2>
<p class="lead">Fayetteville is the heart of Cumberland County. Fort Liberty sits just west of the city, and the surrounding towns include Hope Mills, Spring Lake, and Raeford in nearby Hoke County. Permanent residents and military families share the same search results. People who just arrived often do not have a trusted HVAC company yet, so they look on Google, read reviews, and call the shop that looks ready.</p>
<div class="grid g2">
<div class="card accent">${icon('pin')}<h3>The Fort Liberty area</h3><p>We are not a military contractor, and we will not claim work on the post. What is true is simpler: when families move to the area, they search for local service the same way everyone else does. A complete Google profile, clear service pages, and fast follow up help you be the company they find.</p></div>
<div class="card accent">${icon('clock')}<h3>Speed matters when someone is new in town</h3><p>A household that just moved in does not have time to wait on a quote that never gets a second call. Missed call text back and estimate follow up are especially useful here. So are seasonal reminders, once you have earned the first job.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Fayetteville we often plan for</h2>
<p class="lead">Hope Mills, Spring Lake, Eastover, Stedman, Wade, and Raeford, with Dunn or Lumberton only if those drives are truly part of your area.</p>
${towns(['Fayetteville', 'Hope Mills', 'Spring Lake', 'Raeford', 'Eastover', 'Stedman', 'Wade', 'Dunn'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Coastal plain heat, and a long cooling season</h2>
<p class="lead">Fayetteville sits on the coastal plain. Summers are long and humid, so AC repair and replacement lead the busy months. Winters are milder than the Piedmont and the mountains. The area can also feel remnants of tropical storms, which is a time for honest checkups, not pressure.</p></div>
<ul class="check"><li>Google Business Profile first, because so many new arrivals start with a Maps search</li><li>Local Services Ads and Google Ads for Fayetteville and the nearby towns you serve</li><li>Review requests after every job, so the next family that moves in can see recent, real feedback</li><li>Missed call text back and estimate follow up, so a new customer does not have to wait</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We are based in <a href="/hvac-marketing-clayton-nc/">Clayton</a> and work with Fayetteville shops by phone and video. See <a href="/hvac-marketing-north-carolina/">North Carolina HVAC marketing</a>.</p></div></section>`,
});

export const wilmington = cityPage({
  path: '/hvac-marketing-wilmington-nc/',
  title: 'HVAC Marketing in Wilmington, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Wilmington, NC',
  desc: 'HVAC marketing for Wilmington and the NC coast. Plans that account for humidity, salt air, and storm season, plus Google Ads, Local Services Ads, and follow up. Based in Clayton, NC.',
  crumb: 'Wilmington, NC', h1: 'HVAC marketing in Wilmington, NC.', eyebrow: 'Wilmington and the coast',
  lead: 'We provide HVAC marketing in Wilmington, NC, a coastal market. Humidity, salt air, and hurricane season shape the work, and the calendar is not the same as Charlotte or the mountains. We plan your ads, Google profile, and follow up for a beach city and the towns around it, not for a generic metro.',
  schemaCities: ['Wilmington', 'Leland', 'Hampstead', 'Carolina Beach', 'Wrightsville Beach', 'Southport', 'Ogden'],
  schemaCounties: ['New Hanover', 'Brunswick', 'Pender'],
  faqItems: [
    ['Do you have a Wilmington office?', 'No. We are based in Clayton, NC, and we work with Wilmington shops by phone and video. We do not claim a coastal office.'],
    ['Do you serve the beach towns and Brunswick County too?', 'If those towns are in your service area, yes. Wrightsville Beach, Carolina Beach, Leland, Hampstead, and Southport are common additions. We only include the drives you want.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Wilmington, NC: a port city, beach towns, and a long cooling season</h2>
<p class="lead">Wilmington sits in New Hanover County, with Wrightsville Beach and Carolina Beach nearby, Leland just over the line in Brunswick County, and Hampstead in Pender County. Year round residents, new movers, and visitors all use Google when something breaks. A shop here is often covering a mix of in town jobs and coastal drives, and the marketing should respect that map.</p>
<div class="grid g2">
<div class="card accent">${icon('snow')}<h3>Humidity, salt air, and storm season</h3><p>Coastal humidity keeps air conditioning in demand for a long season. Salt air is hard on outdoor units, especially closer to the water, which can mean more service and earlier replacements. Hurricane season can bring outages and storm wear. If we help you follow up after a storm, it is with honest checkup offers to people you already serve, never scare tactics.</p></div>
<div class="card accent">${icon('pin')}<h3>Residents and short term visitors share the same search</h3><p>Someone at the beach with no AC in July is not the same customer as a homeowner in Leland planning a replacement. We can still use the same tools, Google Ads, Local Services Ads, and your profile, but the offers and the service area have to stay honest.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Wilmington we often plan for</h2>
<p class="lead">Leland, Hampstead, Ogden, Myrtle Grove, Castle Hayne, Carolina Beach, Wrightsville Beach, Kure Beach, and Southport, when they fit your service area.</p>
${towns(['Wilmington', 'Leland', 'Hampstead', 'Ogden', 'Myrtle Grove', 'Castle Hayne', 'Carolina Beach', 'Wrightsville Beach', 'Kure Beach', 'Southport'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">A longer AC season, and a storm calendar you cannot ignore</h2>
<p class="lead">Cooling work starts earlier and runs later than it does in the mountains. Winters are mild. Late summer and fall bring the storm risk that other parts of the state feel less often. Your off season plan should still include heat pump checkups and follow up on open replacements.</p></div>
<ul class="check"><li>Google Business Profile that makes it clear where you serve, including beach towns if you actually take those calls</li><li>Local Services Ads and Google Ads for Wilmington and the nearby towns you want</li><li>Review requests, which help both year round residents and people who are new to the area</li><li>Seasonal reminders and, when storms hit, honest follow up with past customers</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We are based in <a href="/hvac-marketing-clayton-nc/">Clayton, NC</a>, not Wilmington. See the <a href="/hvac-marketing-north-carolina/">statewide page</a> for the rest of the coast and North Carolina.</p></div></section>`,
});

export const greenville = cityPage({
  path: '/hvac-marketing-greenville-nc/',
  title: 'HVAC Marketing in Greenville, NC | Onstra',
  ogAlt: 'Onstra: HVAC marketing in Greenville, NC',
  desc: 'HVAC marketing for Greenville and Pitt County, including the university and medical community. Google profile work, Local Services Ads, and follow up. Based in Clayton, NC.',
  crumb: 'Greenville, NC', h1: 'HVAC marketing in Greenville, NC.', eyebrow: 'Greenville and Pitt County',
  lead: 'We provide HVAC marketing in Greenville, NC, the hub of Pitt County and a university and medical city, anchored by East Carolina University and a large health system. The market is smaller than the Triangle, and a shop that is easy to find, well reviewed, and quick to follow up can stand out.',
  schemaCities: ['Greenville', 'Winterville', 'Ayden', 'Farmville', 'Grifton', 'Washington'],
  schemaCounties: ['Pitt', 'Beaufort'],
  faqItems: [
    ['Do you have a Greenville office?', 'No. We are based in Clayton, NC, and we work with Greenville shops by phone and video. We can meet in person when a trip makes sense. We do not claim a Greenville office.'],
    ['Is Greenville big enough for paid ads?', 'Often yes, especially when we group nearby towns you already serve, like Winterville, Ayden, or Farmville. We will tell you if the search volume in your towns is too thin for the budget you have in mind.'],
  ],
  bodyMain: `<section aria-labelledby="mk-h"><div class="wrap">
<span class="eyebrow">The market</span><h2 id="mk-h">HVAC marketing in Greenville, NC: a smaller metro with a university and medical core</h2>
<p class="lead">Greenville is not Raleigh, and it should not be treated like it. East Carolina University and the medical community bring students, staff, and families into the city, alongside long time residents in Pitt County. Many of those households still search Google the same way a Triangle homeowner does, and they read reviews. Around the city, work often spreads to Winterville, Ayden, Farmville, and sometimes Washington or Kinston.</p>
<div class="grid g2">
<div class="card accent">${icon('screen')}<h3>A careful audience, on a smaller stage</h3><p>University and hospital communities tend to look a company up before they call. That makes your Google Business Profile, reviews, and a clear website especially useful. You do not need Charlotte level ad spend to look like the obvious choice in Greenville, but you do need the basics done well.</p></div>
<div class="card accent">${icon('search')}<h3>Lower volume, and often less wasted competition</h3><p>There are fewer searches in Pitt County than in Wake or Mecklenburg. There is also often less professional competition online. We group nearby towns when that is how you already dispatch, so the numbers can work, and we will be honest if paid ads are not the first lever to pull.</p></div>
</div></div></section>
<section class="bg-grey" aria-labelledby="tw-h"><div class="wrap">
<h2 id="tw-h">Towns around Greenville we often plan for</h2>
<p class="lead">Winterville, Ayden, Farmville, Grifton, Bethel, and Washington, with Kinston when that drive is part of your area.</p>
${towns(['Greenville', 'Winterville', 'Ayden', 'Farmville', 'Grifton', 'Bethel', 'Washington', 'Kinston'])}
</div></section>
<section aria-labelledby="sn-h"><div class="wrap split">
<div><span class="eyebrow">Seasons</span><h2 id="sn-h">Coastal plain humidity, with storm remnants some years</h2>
<p class="lead">Greenville has a long, humid cooling season and milder winters. Heat pumps are common. The area can also catch remnants of tropical storms, which is a time for useful follow up with past customers, not alarm.</p></div>
<ul class="check"><li>Google Business Profile and town pages first, because they often pay off well in a smaller market</li><li>Local Services Ads and Google Ads grouped across the Pitt County towns you serve</li><li>Review requests, which help with both long time residents and people who are new to the university or hospital</li><li>Seasonal reminders and estimate follow up, so the work you already earned comes back around</li></ul>
</div></section>
<section class="bg-grey"><div class="wrap"><p>We are based in <a href="/hvac-marketing-clayton-nc/">Clayton</a>, in Johnston County. See <a href="/hvac-marketing-north-carolina/">HVAC marketing for North Carolina</a> for the rest of the east and the state.</p></div></section>`,
});

export const areas = {
  path: '/areas/',
  title: 'Areas We Serve: Clayton, North Carolina, and Nationwide | Onstra',
  desc: 'Onstra is based in Clayton, in Johnston County, and works with HVAC companies across North Carolina and nationwide. See our home market and statewide coverage.',
  crumbs: [['Areas we serve', '/areas/']],
  schema: [{ '@type': 'Service', name: 'HVAC marketing areas served', serviceType: 'HVAC marketing', provider: { '@id': `${SITE.origin}/#business` }, areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'AdministrativeArea', name: 'Johnston County, NC' }, { '@type': 'City', name: 'Clayton, NC' }, { '@type': 'Country', name: 'United States' }] }],
  body: `<section class="page-hero"><div class="wrap">{{crumbs}}<span class="eyebrow">Areas we serve</span>
<h1>Based in Clayton, working across North Carolina and nationwide.</h1>
<p class="lead">Our home market is Clayton and Johnston County. We also plan HVAC marketing for contractors across North Carolina, and we work with shops in other states by phone and video.</p>
<div class="btn-row">${book()}${tel()}</div></div></section>

<section aria-labelledby="hb-h"><div class="wrap">
<span class="eyebrow">Home base</span><h2 id="hb-h">Clayton and Johnston County</h2>
<p class="lead">This is where we are based, and where we can meet in person. Clayton, Smithfield, Selma, Benson, Four Oaks, and the rest of Johnston County, plus the edge toward Garner and southeast Raleigh when it fits the shop.</p>
<p>${link('/hvac-marketing-clayton-nc/', 'HVAC marketing in Clayton and Johnston County')}</p>
</div></section>

<section class="bg-grey" aria-labelledby="st-h"><div class="wrap">
<span class="eyebrow">Statewide</span><h2 id="st-h">North Carolina, by area</h2>
<p class="lead">The coast, the Piedmont, and the mountains are different HVAC markets. Start with the statewide page, or go straight to a city we have written about.</p>
<p>${link('/hvac-marketing-north-carolina/', 'HVAC marketing for North Carolina contractors')}</p>
<div class="grid g2" style="margin-top:28px">
<div class="card"><h3>The Triangle</h3><p>Raleigh, Durham, Chapel Hill, Cary, and Johnston County.</p><p>${link('/hvac-marketing-raleigh-nc/', 'Raleigh')} · ${link('/hvac-marketing-durham-nc/', 'Durham')} · ${link('/hvac-marketing-clayton-nc/', 'Clayton')}</p></div>
<div class="card"><h3>Charlotte area</h3><p>Charlotte and the surrounding towns in Mecklenburg and nearby counties.</p><p>${link('/hvac-marketing-charlotte-nc/', 'Charlotte')}</p></div>
<div class="card"><h3>The Triad</h3><p>Greensboro, High Point, and Winston Salem.</p><p>${link('/hvac-marketing-greensboro-nc/', 'Greensboro')}</p></div>
<div class="card"><h3>Fayetteville, the coast, and the east</h3><p>Fayetteville and the Fort Liberty area, Wilmington and the coast, and Greenville in Pitt County.</p><p>${link('/hvac-marketing-fayetteville-nc/', 'Fayetteville')} · ${link('/hvac-marketing-wilmington-nc/', 'Wilmington')} · ${link('/hvac-marketing-greenville-nc/', 'Greenville')}</p></div>
</div>
</div></section>

<section aria-labelledby="nat-h"><div class="wrap split">
<div><span class="eyebrow">Nationwide</span><h2 id="nat-h">We also work outside North Carolina.</h2>
<p class="lead">If your HVAC shop is in another state, we can still run your ads, Local Services Ads, follow up, and reporting by phone and video. Your campaigns target the towns you serve. The same guarantee applies to all monthly plans: 1 call in 30 days or the second month is free.</p></div>
<div class="btn-row">${book()}${tel()}</div>
</div></section>
${band({ title: 'Not sure which page fits your towns?', text: 'Book a free consultation. We will look at your service area and tell you honestly how we would plan it.' })}`,
};
