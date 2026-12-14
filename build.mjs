import { catalogue, offers, specialistPlans, store } from './catalogue.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { contactUrl, vendors, observedAt } from './site-data.mjs';
import { products } from './product-data.mjs';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const arrow = '<span aria-hidden="true">↗</span>';
const logo = '<img src="/assets/brio-black.svg" width="102" height="56" alt="Brio">';

function pageHead(title, description, page, product = false) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${escape(description)}">
  <title>${escape(title)} | Brio</title>
  <link rel="stylesheet" href="/styles.css">
  ${!product ? '<link rel="stylesheet" href="/vendor.css">' : ''}
  ${product ? '<link rel="preload" href="/assets/montserrat.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/product.css">' : ''}
  <link rel="stylesheet" href="/controls.css">
  <script src="/app.js" defer></script>
</head>
<body class="page-${page}">
  <a class="skip-link" href="#main">Skip to Content</a>`;
}

function navigationLinks(active, product) {
  const links = [
    ['home', 'Home', '/'],
    ['google', 'Google', '/google'],
    ['microsoft', 'Microsoft', '/microsoft'],
    ['contact', 'Contact us', contactUrl]
  ];
  return links.map(([key, label, href]) => `<a href="${href}"${active === key ? (product ? ' aria-current="location"' : ' aria-current="page"') : ''}>${label}</a>`).join('');
}

function header(active, product = false) {
  return `<header class="site-header" id="top"><div class="wrap bar"><a href="/">${logo}</a>
<nav aria-label="Primary navigation">${navigationLinks(active, product)}</nav><button class="lookup" aria-haspopup="dialog" aria-label="Search products"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg></button>
<a class="gold" href="https://store.briotech.com/login">Log in</a>
<button class="menu-toggle" aria-controls="mobile-nav" aria-expanded="false" aria-label="Open navigation"><span></span><span></span><span></span></button></div>
<nav aria-label="Mobile navigation" class="mobile-nav" id="mobile-nav" hidden>${navigationLinks(active, product)}</nav></header>
<dialog aria-label="Search products"><div class="search-head"><label>Search products<input type="search" autofocus placeholder="Search by plan or app"></label><button aria-label="Close search">×</button></div><p role="status"></p><div class="search-results">
${offers.map(p=>`<a href="/product/${p.slug}" data-apps="${escape([p.vendor, p.keywords, p.icon, ...p.highlights].join(' '))}">${escape(p.fullName)}</a>`).join('')}</div></dialog>`;
}

function footer() {
  return `<footer id="contact"><div class="wrap foot"><div><a href="/" aria-label="Brio home">${logo}</a><p>Technology is a wondrous tool. We help you use it with enthusiasm and joy, so that each person feels more capable, happy and is able to add significant value at work.</p></div>
<div><b>Useful links</b>${navigationLinks()}</div><div><b>What we do</b><a href="/google">Google Workspace</a><a href="/microsoft">Microsoft 365</a><a href="${contactUrl}">Cloud services</a><a href="https://store.briotech.com/">Brio store</a><a href="https://www.briotech.com/about-us/">About us</a></div>
<div><b>Contact us</b><a href="tel:+918125002746">IND · +91 81250 02746</a></div></div>
<div class="legal"><div class="wrap">© Copyright ${new Date().getFullYear()} Brio Technologies. All rights reserved.<br><a href="https://www.briotech.com/privacy-policy/">Privacy Policy</a> | <a href="https://www.briotech.com/terms-conditions/">Terms &amp; Conditions</a></div></div></footer></body></html>`;
}

function appImage(key, name) {
  const file = key === 'google' ? name.toLowerCase()+'.png' : 'ms'+name+'.svg';
  return `<img src="/assets/apps/${file}" alt="" width="48" height="48">`;
}

function appRibbon(entries) {
  const row = entries.map(([key,name]) => `<span>${appImage(key,name)}${name}</span>`).join('');
  return `<div class="ribbon">
    <div class="reel"><div class="track">${row}</div><div class="track" aria-hidden="true">${row}</div></div>
    <button type="button" aria-label="Pause app scrolling" hidden><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M4 3h3v12H4zM11 3h3v12h-3z"/></svg></button>
  </div>`;
}

function homePage() {
  const google = ['Gmail','Drive','Meet','Docs','Calendar','Sheets','Slides','Gemini'];
  const microsoft = ['Outlook','OneDrive','Teams','Word','OneNote','Excel','PowerPoint','Copilot'];
  const apps = google.flatMap((name,i) => [['google',name],['microsoft',microsoft[i]]]);
  const services = [
    ['Digital Workplace','digital-workplace','Connect your workplace','We help you choose Google Workspace or Microsoft 365, move your email and files, and set up team access.', ['Business email and calendars','File sharing and collaboration','Migration and user training']],
    ['AI','ai','Automate routine tasks','We help you identify repetitive work, choose a model and build an assistant that fits your existing processes.', ['AI strategy and consulting','Custom AI applications','Monitoring and security']],
    ['Cloud','cloud','Move to the cloud','We plan how to move your applications to the cloud and help manage costs and performance after the switch.', ['Cloud migration','Hybrid and multi-cloud services','Managed infrastructure']],
    ['Data','data','Bring your data together','We connect your data sources so your team can spot trends and answer questions without building reports by hand.', ['Data integration','Analytics and reporting','Business intelligence']],
    ['App Development','app-development','Build custom applications','We turn manual processes into applications and update older software to work with the systems you use today.', ['Custom applications','Application modernisation','System integration']]
  ];
  function showcase(key, icons, description) {
    const vendor = vendors[key];
    return `<article>
      <div class="mini">${icons.map(name => appImage(key,name)).join('')}</div>
      <h3>${vendor.name}</h3>
      <p>${description}</p>
      <a class="gold" href="/${key}">Explore ${vendor.name}</a>
      <div class="suite-options">${vendor.plans.map(plan => {
        const product = Object.values(products).find(p => p.vendor === key && p.name === plan.name);
        return `<a href="/product/${product.slug}"><strong>${plan.name}</strong><span>${escape(plan.fit)}</span><b aria-hidden="true">→</b></a>`;
      }).join('')}</div>
    </article>`;
  }
  return `${pageHead('Brio Technologies | Google Workspace and Microsoft 365', 'Brio helps you compare business plans, move email and files, and get your team started with Google Workspace or Microsoft 365.', 'home')}
${header('home')}
<main id="main" tabindex="-1">
  <section class="intro brio-welcome">
    <h1>Sharing the joy of technology</h1>
    <p>At Brio, we help you choose the right tools for your team, move your work to the cloud and get comfortable with the change.</p>
    <div class="actions"><a href="${contactUrl}">Talk to Brio</a><a class="gold" href="#platforms">Compare platforms</a></div>
    <nav class="suite-shortcuts" aria-label="Explore a platform">
      <a href="/google"><span>${['Gmail','Drive','Meet'].map(name=>appImage('google',name)).join('')}</span>Google Workspace</a>
      <a href="/microsoft"><span>${['Word','Excel','Teams'].map(name=>appImage('microsoft',name)).join('')}</span>Microsoft 365</a>
    </nav>
  </section>
  <section class="perks">
    <h2>Brio’s support for your workplace</h2>
    <p>Get help choosing a plan, moving your data and training your team.</p>
    <div class="wrap cards">
      <article><b>01</b><h3>Choose a platform</h3><p>Compare features, storage and security to find the right plan for your growing team.</p></article>
      <article><b>02</b><h3>Plan the transfer</h3><p>Map work mailboxes, files and permissions with Brio before moving to the new system.</p></article>
      <article><b>03</b><h3>Train your people</h3><p>Give your team practical training and ongoing support as they learn their new tools.</p></article>
    </div>
  </section>
  <section class="wrap brio-story" id="about">
    <h2>What we do at Brio</h2>
    <p>Explore how our consultants and engineers can help your team.</p>
    <div class="service-tabs" role="tablist" aria-label="Brio services">
      ${services.map(([label,slug],i)=>`<button role="tab" type="button" id="tab-${slug}" aria-controls="panel-${slug}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${label.includes(" ") ? `<span class="service-full">${label}</span><span class="service-short">${slug==="digital-workplace"?"Workplace":"Apps"}</span>` : label}</button>`).join('')}
    </div>
    <div class="service-panels">
    ${services.map(([label,slug,title,description,items],i)=>`<div class="service-panel" role="tabpanel" tabindex="0" id="panel-${slug}" aria-labelledby="tab-${slug}" ${i?'hidden':''}>
      <div><h3>${title}</h3><p>${description}</p><a href="https://www.briotech.com/${slug}-services/">Explore ${label} ${arrow}</a></div>
      <ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>
    </div>`).join('')}
    </div>
  </section>
  <section id="platforms">
    <h2>Which platform fits your team?</h2>
    <p>Compare the apps you use most, then explore each business plan.</p>
    ${appRibbon(apps)}
    <div class="wrap suites">
      ${showcase('google',['Gmail','Drive','Meet','Docs','Gemini'],'Work together in the browser with Gmail, Drive, Meet and Docs. Use Gemini to summarise conversations or draft your next reply.')}
      ${showcase('microsoft',['Outlook','Word','Excel','Teams','Copilot'],'Keep familiar Word and Excel workflows, manage email in Outlook and share files with OneDrive. Explore Copilot options for your team.')}
    </div>
  </section>
  <section class="brio-help"><h2>Already using Google or Microsoft?</h2>
    <p>Tell Brio what you use today and what’s changing. We’ll help you decide whether to adjust your licences or plan a move.</p>
    <div class="actions"><button type="button" disabled>Help with migration</button><a class="gold" href="${contactUrl}">Talk to Brio</a></div>
  </section>
</main>${footer()}`;
}

function offerPrice(plan) {
  return `<div class="offer-price">From <strong>₹${plan.price.toLocaleString('en-IN')}</strong> / month</div>`;
}

function priceCard(plan) {
  const href = '/product/'+plan.slug;
  return `<article class="offer" id="${plan.slug}">
    <h4><a href="${href}">${escape(plan.name)}</a></h4>
    <p>${escape(plan.fit)}</p>
    ${offerPrice(plan)}
    <ul>${plan.highlights.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>
    <div><a href="${href}" aria-label="View details for ${escape(plan.fullName)}">View details</a>
    <a class="gold" href="${plan.order || store}" aria-label="${plan.order ? 'Buy now' : 'Brio store for'} ${escape(plan.fullName)}">${plan.order ? 'Buy now' : 'Brio store'}</a></div>
  </article>`;
}

function pricing(key) {
  const plans = catalogue[key];
  const groups = [...new Set(plans.map(plan=>plan.group))];
  const descriptions = [
    'Email, file storage and collaboration in a single subscription for teams of up to 300 people.',
    'A lighter email bundle, standalone Office apps or an AI add-on for an existing licence.',
    'Compare Office 365 editions for larger organisations. Teams and conferencing options vary by edition.',
    'Choose installed apps for enterprise deployments or collaboration tools for frontline staff.'
  ];
  return `<section id="plans" class="wrap pricing">
    <h2>${key==='google'?'Google Workspace':'Microsoft'} plans and pricing</h2>
    <p>${key==='google'?'Compare the three business plans available in Brio’s store.':'Explore all '+plans.length+' offers, grouped by what your team needs.'}</p>
    ${groups.length>1?`<nav aria-label="Plan categories">${groups.map((g,i)=>`<a href="#category-${i}">${escape(g)}</a>`).join('')}</nav>`:''}
    ${groups.map((g,i)=>`<div class="offer-group" id="category-${i}">
      <h3>${escape(g)}</h3><p>${descriptions[i]}</p>
      <div class="offer-grid">${plans.filter(plan=>plan.group===g).map(priceCard).join('')}</div>
    </div>`).join('')}
    <p class="offer-note">Starting monthly prices from <a href="https://store.briotech.com/?service=${key}">Brio’s India store</a>, checked ${observedAt}. Confirm licence quantity, billing term and taxes at checkout.</p>
    ${key==='google'?`<aside><strong>More than 300 users?</strong> <a href="${vendors.google.related[0].href}">Explore Google Workspace Enterprise ↗</a></aside>`:''}
  </section>`;
}

function vendorPage(key) {
  const google = key === 'google';
  const v = vendors[key];
  const apps = google
    ? 'Gmail Drive Meet Calendar Chat Gemini Docs Sheets Slides Vids NotebookLM Keep Sites Forms Tasks AppSheet'.split(' ')
    : 'Copilot OneNote Outlook Teams Word PowerPoint Excel OneDrive SharePoint Forms Designer'.split(' ');
  const icon = name => appImage(key,name);
  const benefits = google
    ? [
        ["Write with Gemini","Compose emails in Gmail and use Gemini to turn meeting notes into polished messages."],
        ["Edit shared files","Share files in Drive and edit documents together while you chat through Google Meet."],
        ["Set access rights","Choose who can open, edit and share sensitive company documents as your group grows."]
      ]
    : [
        ["Open Copilot Chat","Explore ideas and draft messages with Copilot Chat from an eligible account at work."],
        ["Use familiar apps","Share files with OneDrive and work together in Teams, Outlook and other Office apps."],
        ["Protect your data","Manage devices and secure work accounts with the tools you get via Business Premium."]
      ];
  const coreProducts = Object.values(products).filter(p => p.vendor === key);
  const faqs = [...v.faqs, ...coreProducts.flatMap(p => p.faqs.map(([q,a]) => ({q,a})))].slice(0,7);
  return `${pageHead(v.name, v.heroText, key)}
${header(key)}
<main id="main" tabindex="-1">
<section class="intro"><div class="mini" aria-hidden="true">${(google ? ['Gmail','Calendar','Drive','Docs','Slides','Gemini'] : ['Copilot','Outlook','Teams','Word','PowerPoint','Excel']).map(icon).join('')}</div>
<h1>${google ? 'Google Workspace with Gemini' : 'Microsoft 365 with Copilot'}</h1>
<p>${google ? 'Bring email, files and meetings together with AI help from Gemini.' : 'Work in familiar Office apps and explore AI assistance with Copilot Chat.'}</p>
<div class="actions"><a href="${contactUrl}">Contact sales</a><a class="gold" href="#plans">Explore plans</a></div></section>
${appRibbon(apps.map(name => [key,name]))}
<section class="perks" id="ai"><h2>${google ? 'Work together with Google' : 'Get more from Microsoft 365'}</h2>
<p>${google ? 'See how Workspace helps your team create, share and manage files.' : 'Compare familiar Office apps, AI tools and security across plans.'}</p>
<div class="wrap cards">${benefits.map(([title,text],i)=>`<article><b>0${i+1}</b><h3>${escape(title)}</h3><p>${escape(text)}</p></article>`).join('')}</div></section>
${pricing(key)}
${answers(v.name, faqs)}
</main>
${footer()}`;
}


function answers(name, faqs, product = false) {
  return `<section class="wrap answers${product?' product-section':''}" id="${product?'questions':'faqs'}"><h2>Find the answers that you need</h2><p>Quick answers to questions you may have regarding ${escape(name)}</p>
<div class="faq-list">${faqs.map(({q,a})=>`<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('')}</div></section>`;
}

function productPage(p, specialist = false) {
  const plan = specialist ? p : vendors[p.vendor].plans.find(item => item.name === p.name);
  if (!specialist && (!plan?.order || !p.slug || !p.fullName || !p.short || !p.apps?.length || !p.features?.length || !p.specs?.length || !p.faqs?.length)) {
    throw new Error(`Incomplete product detail data for ${p.slug || p.name || 'unknown product'}`);
  }
  const order = plan.order || store;
  const price = plan.price.toLocaleString('en-IN');
  const appIcon = (app, eager = false, high = false) => `<img src="${escape(app.icon)}" width="48" height="48" alt="" ${eager ? high ? 'fetchpriority="high"' : '' : 'loading="lazy"'}>`;
  const icon = path => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  const check = icon('m5 12 4 4L19 6');
  const ms = p.vendor === 'microsoft';
  const visualNames = ms ? ['Word','Excel','PowerPoint','Outlook','Teams','OneDrive'] : ['Gmail','Drive','Meet','Docs','Sheets','Slides'];
  const planDetails = Object.values(products).filter(item => item.vendor === p.vendor);
  const comparisonPlans = specialist ? specialistPlans.filter(item=>item.group===p.group).map(product=>({product,price:product.price})) : vendors[p.vendor].plans.map(item => ({
    ...item,
    product: planDetails.find(detail => detail.name === item.name)
  }));
  const faqs = specialist ? [
    ['How do I order this plan?', 'Open Brio’s Microsoft store and select '+p.name+'. Review the licence quantity and total before payment.'],
    ['What does the starting price cover?', 'The listed amount is a monthly starting price. Check the billing term, applicable taxes and eligibility with Brio.']
  ] : p.faqs;
  const columns = comparisonPlans.map(({product, price, order}) => {
    const spec = key => product.specs.find(([label]) => label === key)?.[1];
    const items = specialist ? [
      [product.icon, product.fit], ...product.highlights.map(text => [null, text])
    ] : ms ? [
      ['OneDrive', spec('Cloud storage')],
      ['Outlook', 'Custom business email'],
      ['Word', 'Office apps', spec('Office apps')],
      ...product.highlights.slice(2).filter(t => !t.includes('OneDrive')).map(t => [t.includes('Teams') ? 'Teams' : null, t])
    ] : [
      ['Drive', spec('Storage').split(' pooled')[0], 'Pooled storage per user'],
      ['Gmail', 'Custom business email'],
      ['Meet', 'Video meetings', spec('Video meetings')],
      ...product.highlights.filter(t => !/storage|meetings|email/i.test(t)).map(t => [t.includes('Gemini') ? 'Gemini' : null, t])
    ];
    if (!specialist) items.push([null, 'Up to 300 users']);
    const current = product.slug === p.slug;
    return `<article${current ? ' aria-current="page"' : ""}>
      <h3>${escape(product.name)}${current ? '<span>Viewing now</span>' : ""}</h3>
      <p><strong>${specialist?'From ':''}₹${price.toLocaleString('en-IN')}</strong>${specialist?'Per month':'Per user / month'}</p>
      <a class="button button-primary" href="${escape(order || store)}" aria-label="${specialist?'Open Brio store for':'Buy now'} ${escape(product.name)}">${specialist?'Open Brio store':'Buy now'}</a>
      <h4>What’s included</h4>
      <ul>${items.map(([app,title,detail])=>`<li>${app ? appImage(p.vendor,app) : check}<div>${escape(title)}${detail ? `<small>${escape(detail)}</small>` : ''}</div></li>`).join('')}</ul>
    </article>`;
  }).join('');
  return `${pageHead(p.fullName, p.short || p.fit, p.vendor, true)}
${header(p.vendor, true)}
<main id="main" tabindex="-1" class="product-page">
  <nav class="container product-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/${p.vendor}#${p.slug}">${escape(p.family || 'Microsoft')}</a><span aria-hidden="true">›</span><span aria-current="page">${escape(p.name)}</span></nav>
  <section class="container decision">
    <div class="product-visual" role="img" aria-label="${specialist ? escape(p.icon) : escape(visualNames.join(', '))} app icons">
      <div>${specialist ? appImage("microsoft",p.icon) : visualNames.map((name,i)=>appIcon(p.apps.find(app=>app.name===name),true,!i)).join('')}</div>
    </div>
    <div class="product-summary">
      <h1 translate="no"><span>${escape(p.family || 'Microsoft')}</span> ${escape(p.name)}</h1>
      <p>${escape(p.short || p.fit)}</p>
      ${specialist ? "" : `<ul class="benefits">${p.highlights.filter(x=>!['Google’s core collaboration apps'].includes(x)).slice(-3).map(x=>`<li>${check}${escape(x)}</li>`).join('')}</ul>`}
      <div class="product-purchase">
        <p class="product-price"><strong>${specialist?"From ":""}₹${price}</strong><small>${specialist?"/ month":"/ user / month"}</small></p>
        <div class="product-actions"><a class="button button-secondary contact-sales" href="${contactUrl}">Contact sales</a><a class="button button-primary" href="${escape(order)}">${specialist?"Open Brio store":"Continue purchase"}</a></div>
        <p class="price-note">Confirm billing terms, taxes and quantity at checkout.</p>
      </div>
    </div>
  </section>
  <nav class="jump container" data-product-nav aria-label="Product sections">${[['description','Description'],['features','Features'],['comparison','Price comparison'],['questions','FAQs']].map(([id,label],i)=>`<a href="#${id}"${i===0?' aria-current="location"':''}>${escape(label)}</a>`).join('')}</nav>
  <section class="product-section product-description container" id="description">
    <h2>Description</h2><p>${escape(p.overview || p.detail)}</p>
  </section>
  <section class="product-section product-features container" id="features">
    <h2>Features</h2>
    ${specialist ? `<ul class="benefits">${p.highlights.map(t=>`<li>${check}${escape(t)}</li>`).join("")}</ul>` : `<div class="feature-body">
      <dl>${p.features.map(f=>`<div><dt>${escape(f.title)}</dt><dd>${escape(f.text)}</dd></div>`).join('')}</dl>
      <div class="included-apps">
        <h3>Included apps</h3>
        <ul class="apps">${p.apps.map(a=>`<li>${appIcon(a)}${escape(a.name)}</li>`).join('')}</ul>
        <p>${ms?'Also includes Exchange Online, Bookings and Planner. Microsoft 365 Copilot Business is sold separately.':'Also includes Keep, Sites and Google Vids.'}</p>
      </div>
    </div>`}
  </section>
  <section class="product-section product-comparison container" id="comparison">
    <h2>Price comparison</h2>
    <div class="plan-frame"><div class="plan-columns">${columns}</div></div>
  </section>
  ${answers(p.fullName, faqs.map(([q,a])=>({q,a})), true)}
</main>${footer()}`;
}

await mkdir('google', { recursive: true });
await mkdir('microsoft', { recursive: true });
for (const {slug} of offers) await mkdir(`product/${slug}`, { recursive: true });
await Promise.all([
  writeFile('index.html', homePage(), 'utf8'),
  writeFile('google/index.html', vendorPage('google'), 'utf8'),
  writeFile('microsoft/index.html', vendorPage('microsoft'), 'utf8'),
  ...specialistPlans.map(p => writeFile(`product/${p.slug}/index.html`, productPage(p,true), "utf8")),
  ...Object.values(products).map(p => writeFile(`product/${p.slug}/index.html`, productPage(p), 'utf8'))
]);
console.log('Built home, vendor pages, and '+offers.length+' product detail pages.');


