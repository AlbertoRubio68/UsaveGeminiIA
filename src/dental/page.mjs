import { content } from './content.mjs';

const origin = 'https://usaveformacio.es';
const shareImage = origin + '/assets/images/social/usave-dental-share.jpg';
const phone = '+34616131411';
const instagram = 'https://www.instagram.com/usave.community/';
const nivia = 'https://www.instagram.com/p/DfhprzKkdWb/';
const prices = [790, 990];
const formatPrice = n => new Intl.NumberFormat('es-ES').format(n) + ' €';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const wa = message => 'https://wa.me/34616131411?text=' + encodeURIComponent(message);

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8';
const section = 'py-14 sm:py-20';
const title = 'text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl';
const copy = 'mt-4 max-w-3xl text-lg leading-relaxed text-gray-700';
const accessibleRole = (role, lang) => role.split(' · ').map(s => s.charAt(0).toLocaleLowerCase(lang) + s.slice(1)).join(', ');
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600';
const link = 'font-semibold underline underline-offset-4 hover:text-red-700 ' + focus;
const primary = 'inline-flex min-h-11 items-center justify-center rounded-full bg-red-600 px-6 py-3 text-center font-bold text-white shadow-sm hover:bg-red-700 ' + focus;
const outline = 'inline-flex min-h-11 items-center justify-center rounded-full border border-blue-950 px-6 py-3 text-center font-bold text-blue-950 hover:bg-blue-50 ' + focus;
const card = 'min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6';
const ticks = (items) => `<ul class="mt-5 grid gap-3 text-gray-700">
  ${items.map(s => `<li class="flex items-start gap-3"><span aria-hidden="true" class="font-bold text-red-700">✓</span><span>${escape(s)}</span></li>`).join('\n  ')}
</ul>`;
const logo = `<img src="/assets/images/logo.png" width="132" height="118" alt="" class="h-auto w-10 shrink-0">
            <span class="text-2xl font-extrabold tracking-tight text-[#172554]">USAVE</span>`;
const navIds = ['casos', 'paquetes', 'equipo', 'faq'];
const portraits = [
  {file:'Xavi', width:3613, height:5419, masked:true},
  {file:'Marc', width:4000, height:6000},
  {file:'Albert', width:932, height:1491},
];

export function renderPage(lang) {
  const d = content[lang];
  const otherLang = lang === 'es' ? 'ca' : 'es';
  const other = content[otherLang];
  const canonical = `${origin}/${d.slug}`;
  const planOffer = d.plans.slice(0, 2).map(([name], i) => ({
    '@type': 'Offer',
    name,
    url: `${canonical}#${['preparado', 'simulacro'][i]}`,
    priceSpecification: {'@type': 'PriceSpecification', minPrice: prices[i], priceCurrency: 'EUR'},
  }));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': canonical + '#service',
    name: d.heading,
    description: d.description,
    url: canonical,
    serviceType: d.eyebrow,
    provider: {
      '@type': 'Organization',
      name: 'USAVE',
      url: origin + '/',
      telephone: phone,
      logo: origin + '/assets/images/logo.png',
      sameAs: [instagram],
    },
    areaServed: [
      {'@type': 'City', name: 'Barcelona'},
      {'@type': 'AdministrativeArea', name: lang === 'es' ? 'Cataluña' : 'Catalunya'},
    ],
    offers: planOffer,
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(d.title)}</title>
  <meta name="description" content="${escape(d.description)}">
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/assets/dental.css">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="es" href="${origin}/${content.es.slug}">
  <link rel="alternate" hreflang="ca" href="${origin}/${content.ca.slug}">
  <link rel="alternate" hreflang="x-default" href="${origin}/${content.es.slug}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(d.title)}">
  <meta property="og:description" content="${escape(d.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="USAVE">
  <meta property="og:locale" content="${d.locale}">
  <meta property="og:locale:alternate" content="${other.locale}">
  <meta property="og:image" content="${shareImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(d.shareAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(d.title)}">
  <meta name="twitter:description" content="${escape(d.description)}">
  <meta name="twitter:image" content="${shareImage}">
  <meta name="twitter:image:alt" content="${escape(d.shareAlt)}">
  <script type="application/ld+json">${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}</script>
</head>
<body class="bg-white font-sans text-gray-950">
  <a href="#main" class="sr-only z-10 rounded-lg bg-white px-4 py-3 font-semibold text-blue-950 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 ${focus}">${escape(d.skip)}</a>
  <header class="border-b border-slate-200 bg-white">
    <div class="${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3 sm:py-4">
      <a href="/" class="inline-flex min-h-11 items-center gap-2 rounded-md ${focus}">${logo}</a>
      <nav aria-label="${escape(d.navLabel)}" class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-blue-950 sm:gap-x-6">
        ${d.nav.map((label, i) => `<a href="#${navIds[i]}" class="inline-flex min-h-11 items-center px-1 hover:text-red-700 ${focus}"${i === 3 ? ` aria-label="${escape(d.faqNav)}"` : ''}>${escape(label)}</a>`).join('\n        ')}
        <a href="/${other.slug}" lang="${otherLang}" hreflang="${otherLang}" class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-red-700 ${focus}">${d.switchLabel}</a>
        <a href="tel:${phone}" class="inline-flex min-h-11 items-center rounded-full bg-red-600 px-4 py-2 text-white hover:bg-red-700 ${focus}">${d.call}</a>
      </nav>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section aria-labelledby="heading" class="bg-slate-50 py-12 sm:py-16">
      <div class="${wrap} grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
        <div class="min-w-0">
          <p class="text-sm font-bold tracking-wider text-red-700 uppercase">${escape(d.eyebrow)}</p>
          <h1 id="heading" class="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-[#172554] sm:text-5xl lg:text-6xl">${escape(d.heading)}</h1>
          <p class="${copy}">${escape(d.intro)}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="${wa(d.reviewMessage)}" class="${primary}">${escape(d.review)}</a>
            <a href="#paquetes" class="${outline}">${escape(d.packagesLink)}</a>
          </div>
          <ul class="mt-7 flex flex-wrap gap-2">
           ${d.badges.map(s=>`<li class="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-semibold text-blue-950">${escape(s)}</li>`).join('\n           ')}
          </ul>
        </div>
        <figure class="min-w-0">
          <img src="/assets/images/work.jpg" width="5566" height="3711" alt="${escape(d.heroAlt)}" fetchpriority="high" decoding="async" class="aspect-3/2 h-auto w-full rounded-2xl object-cover shadow-md">
          <figcaption class="mt-2 text-sm text-gray-600">${escape(d.heroCaption)}</figcaption>
        </figure>
      </div>
    </section>

    <section aria-labelledby="roles-title" class="${section}">
      <div class="${wrap}">
        <h2 id="roles-title" class="${title}">${escape(d.problem)}</h2>
        <p class="${copy}">${escape(d.problemText)}</p>
        <ul class="mt-8 grid gap-4 sm:grid-cols-3">
          ${d.roles.map(([q,a])=>`<li class="${card}"><h3 class="text-lg font-bold text-blue-950">${escape(q)}</h3><p class="mt-2 leading-relaxed text-gray-700">${escape(a)}</p></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section id="casos" aria-labelledby="cases-title" class="border-y border-slate-200 bg-blue-50/60 ${section}">
      <div class="${wrap}">
        <h2 id="cases-title" class="${title}">${escape(d.scenariosLabel)}</h2>
        <ul class="mt-7 flex flex-wrap gap-2.5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          ${d.scenarios.map(s=>`<li class="flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2.5 text-sm font-semibold leading-snug text-[#172554] sm:gap-3 sm:px-4 sm:text-base"><span aria-hidden="true" class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#dc2626]"></span><span class="min-w-0 wrap-anywhere">${escape(s)}</span></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section aria-labelledby="sim-title" class="bg-slate-50 ${section}">
      <div class="${wrap} grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div class="min-w-0">
          <h2 id="sim-title" class="${title}">${escape(d.simulation)}</h2>
          <p class="${copy}">${escape(d.simulationText)}</p>
          ${ticks(d.simulationPoints)}
        </div>
        <figure class="min-w-0">
          <img src="/assets/images/portada.jpg" width="6000" height="4000" alt="${escape(d.simulationAlt)}" loading="lazy" decoding="async" class="aspect-3/2 h-auto w-full rounded-2xl object-cover shadow-sm">
          <figcaption class="mt-2 text-sm text-gray-600">${escape(d.heroCaption)}</figcaption>
        </figure>
      </div>
    </section>

    <section id="paquetes" aria-labelledby="plans-title" class="${section}">
      <div class="${wrap}">
        <h2 id="plans-title" class="${title}">${escape(d.packages)}</h2>
        <p class="${copy}">${escape(d.packagesIntro)}</p>
        <div class="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
          ${d.plans.map(([name, features], i) => `<article id="${['preparado','simulacro','anual'][i]}" class="${card} flex flex-col ${i === 1 ? 'border-2 border-red-600' : ''}">
            ${i === 1 ? `<p class="mb-2 self-start rounded-full bg-red-50 px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase">${d.recommended}</p>` : ''}
            <h3 class="text-xl font-extrabold text-blue-950">${escape(name)}</h3>
            <p class="mt-2 text-2xl font-extrabold text-[#172554]">${i < prices.length ? `<span class="text-sm font-medium text-gray-600">${d.from}</span> ${formatPrice(prices[i])}` : d.custom}</p>
            ${ticks(features)}
            <div class="mt-auto pt-6">
              <a href="${wa(d.planMessage(name))}" aria-label="${escape(d.ask + ': ' + name)}" class="${i===1 ? primary : outline} w-full">${d.ask}</a>
            </div>
          </article>`).join('\n          ')}
        </div>
        <aside class="mt-8 rounded-2xl bg-blue-50 p-5 text-blue-950 sm:p-6" aria-labelledby="fundae-title">
          <h3 id="fundae-title" class="font-bold">${escape(d.fundae[0])}</h3>
          <p class="mt-2 max-w-4xl leading-relaxed">${escape(d.fundae[1])}</p>
        </aside>
      </div>
    </section>

    <section aria-labelledby="process-title" class="bg-slate-50 ${section}">
      <div class="${wrap}">
        <h2 id="process-title" class="${title}">${escape(d.process)}</h2>
        <ol class="mt-7 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
          ${d.steps.map(([name, text], i)=>`<li class="${card}"><span aria-hidden="true" class="inline-flex size-9 items-center justify-center rounded-full bg-blue-50 font-extrabold text-[#172554]">${i+1}</span><h3 class="mt-3 font-bold text-blue-950">${escape(name)}</h3><p class="mt-2 leading-relaxed text-gray-700">${escape(text)}</p></li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section id="equipo" aria-labelledby="team-title" class="${section}">
      <div class="${wrap}">
        <h2 id="team-title" class="${title}">${escape(d.team)}</h2>
        <p class="${copy}">${escape(d.teamIntro)}</p>
        <div class="mt-8 grid gap-5 md:grid-cols-3">
          ${d.people.map(([name,role,bio], i)=>{
            const {file, width, height, masked} = portraits[i];
            return `<article class="min-w-0 bg-white">
              <figure class="mx-auto max-w-xs bg-white">
                <img src="/assets/images/${file}.jpg" width="${width}" height="${height}" alt="${escape(name + ', ' + accessibleRole(role, lang) + ', ' + d.portrait)}" loading="lazy" decoding="async" class="dental-portrait${masked ? ' dental-portrait-xavier' : ''}">
              </figure>
              <h3 class="mt-4 text-lg font-bold text-blue-950">${name}</h3>
              <p class="mt-1 text-sm font-semibold text-red-700">${escape(role)}</p>
              <p class="mt-2 leading-relaxed text-gray-700">${escape(bio)}</p>
            </article>`;
          }).join('\n          ')}
        </div>
        <article class="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <p class="text-sm font-bold tracking-wider text-red-700 uppercase">${escape(d.caseLabel)}</p>
          <h3 class="mt-2 text-xl font-extrabold text-blue-950">${escape(d.caseName)}</h3>
          <p class="mt-2 max-w-3xl leading-relaxed text-gray-700">${escape(d.caseText)}</p>
          <a href="${nivia}" class="mt-3 inline-flex min-h-11 items-center gap-1 text-blue-950 ${link}">${escape(d.caseLink)} <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </section>

    <section id="faq" aria-labelledby="faq-title" class="bg-slate-50 ${section}">
      <div class="${wrap}">
        <h2 id="faq-title" class="${title}">${escape(d.faq)}</h2>
        <div class="mt-7 grid max-w-4xl gap-3">
          ${d.questions.map(([q,a])=>`<details class="rounded-xl border border-slate-200 bg-white">
            <summary class="cursor-pointer rounded-xl px-5 py-4 font-bold text-blue-950 ${focus}">${escape(q)}</summary>
            <p class="px-5 pb-5 leading-relaxed text-gray-700">${escape(a)}</p>
          </details>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section aria-labelledby="review-title" class="bg-[#172554] py-14 text-white sm:py-20">
      <div class="${wrap} text-center">
        <h2 id="review-title" class="text-3xl font-extrabold tracking-tight sm:text-4xl">${escape(d.final)}</h2>
        <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">${escape(d.finalText)}</p>
        <div class="mt-7 flex flex-wrap justify-center gap-3">
          <a href="${wa(d.reviewMessage)}" class="${primary} focus-visible:outline-white">${escape(d.whatsapp)}</a>
          <a href="tel:${phone}" aria-label="${escape(d.phoneLabel)}" class="inline-flex min-h-11 items-center justify-center rounded-full border border-white px-6 py-3 text-center text-xl font-extrabold text-white sm:text-2xl hover:bg-white hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">+34 616 13 14 11</a>
        </div>
      </div>
    </section>
  </main>
  <footer class="border-t border-blue-900 bg-blue-950 py-7 text-white">
    <div class="${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <span class="font-semibold">USAVE</span>
      <div class="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <a href="/" class="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">${escape(d.home)}</a>
        <a href="tel:${phone}" aria-label="${escape(d.phoneLabel)}" class="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">+34 616 13 14 11</a>
        <a href="${instagram}" class="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Instagram · @usave.community</a>
        <a href="/${other.slug}" lang="${otherLang}" hreflang="${otherLang}" class="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">${d.switchLabel}</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}
