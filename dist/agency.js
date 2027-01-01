'use strict';
const page = $('.agency'), arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const themes = {
  default: ['#2E1232', '#F9F7FC', '#C7AEE2', '#C7AEE2', '#2E1232', '#F9F7FC', '#2E1232'],
  light: ['#F9F7FC', '#2E1232', '#674D70', '#7135E5', '#F9F7FC', '#2E1232', '#F9F7FC'],
  mist: ['#EDE4F6', '#2E1232', '#674D70', '#7135E5', '#EDE4F6', '#2E1232', '#F9F7FC']
};
const link = (path, label) => `<a class="line" href="${path}">${label} ${arrow}</a>`;
const tag = (text) => `<span class="eyebrow">${text}</span>`;
const picture = (src, alt = '', fast = false) => `<img loading="${fast ? 'eager' : 'lazy'}" src="images/${src}.webp" alt="${alt}">`;
const routeFor = p => '/work/' + p.slug;
const sample = 'Concept portfolio · Sample brands and illustrative results';

function cover(p, fast = false) {
  return `<div class="artwork ${p.slug}" style="view-transition-name:art-${p.slug}">${picture(p.photo, p.alt, fast)}<div class="word" aria-hidden="true">${p.word}</div><span class="edition">${p.line}</span></div>`;
}

function card(p, mode = '') {
  return `<a class="card ${mode}" href="${routeFor(p)}" data-project="${p.slug}" aria-label="View ${p.name} case study">
    ${cover(p, mode === 'prime')}
    <div class="cardcopy"><div><h3>${p.name}</h3><p>${services[p.category].name} &nbsp; / &nbsp; ${p.sector}</p></div><span class="round">${arrow}</span></div>
  </a>`;
}

const workShowcase = [
  { slug: 'offday', name: 'OFFDAY', cat: 'Influencer Marketing', year: '2026', headline: 'The weekend starts on Friday.', desc: 'A creator-led streetwear campaign exploring how personal style changes when the working week ends.', photo: 'fashion', alt: 'Offday streetwear campaign' },
  { slug: 'sonar', name: 'SONAR', cat: 'Brand Film', year: '2026', headline: 'A gig for one.', desc: 'A sound-led campaign translating the intensity of a live performance into a personal listening experience.', photo: 'audio', alt: 'Sonar audio campaign' },
  { slug: 'tide-house', name: 'TIDE HOUSE', cat: 'Website Development', year: '2026', headline: 'From daydream to reservation.', desc: 'A hospitality website designed to take visitors from discovering a destination to booking their stay.', photo: 'sea', alt: 'Tide House coastal hospitality' },
  { slug: 'peel', name: 'PEEL', cat: 'Social Media and Advertising', year: '2026', headline: 'A brighter three o’clock.', desc: 'A social campaign built around the familiar afternoon energy dip and a refreshing citrus alternative.', photo: 'citrus', alt: 'Peel beverage campaign' },
  { slug: 'relay', name: 'RELAY', cat: 'Integrated Campaign', year: '2026', headline: 'No one runs alone.', desc: 'A community-led campaign connecting runners, creators and everyday movement through shared experiences.', photo: 'run', alt: 'Relay running club campaign' }
];

const markerSvg = `<svg class="ff-marker-svg" viewBox="0 0 18 12" aria-hidden="true"><polygon points="5,0 18,0 13,12 0,12" fill="#7135E5"/></svg>`;

function home() {
  return `
  <section data-theme="light" class="panel top ff-hp-wrap" id="ff-hero-preview">
    <div class="ff-hp-media">
      <video id="ff-idle-vid" playsinline muted loop preload="metadata" poster="cover.webp" src="drift.mp4"></video>
      <div class="ff-hp-scrim" aria-hidden="true"></div>
      <div class="ff-hp-label">
        <strong>The Celestial Court</strong>
        <span>A FOUR FAME Original</span>
      </div>
      <div class="ff-hp-controls">
        <button type="button" class="ff-hp-play" id="ff-hp-play" aria-label="Play full Celestial Court film">▶</button>
        <button type="button" class="ff-hp-pause" id="ff-hp-pause" aria-label="Pause idle motion">Pause</button>
      </div>
      <div class="ff-hp-progress" aria-hidden="true"><i></i></div>
    </div>
  </section>

  <section data-theme="light" class="panel ff-brand-intro" id="ff-brand-intro">
    <div class="ff-bi-col-main">
      <h1 class="ff-bi-statement ff-reveal" style="--d:0ms">We make brands <em>worth watching.</em></h1>
    </div>
    <div class="ff-bi-col-sub">
      <p class="ff-bi-body ff-reveal" style="--d:120ms">FOUR FAME is a creative digital agency connecting brands with people through creators, films and technology.</p>
      <a class="line ff-bi-more ff-reveal" style="--d:200ms" href="/about">More about us ${arrow}</a>
    </div>
  </section>

  <section data-theme="light" class="ff-ow-wrap" id="ff-our-work">
    <div class="ff-ow-stage" id="ff-ow-stage">
      <div class="ff-ow-bg">
        ${workShowcase.map((p, i) => `
          <div class="ff-ow-slide${i === 0 ? ' is-active' : ''}" data-slide="${i}">
            ${picture(p.photo, p.alt, i < 2)}
            <div class="ff-ow-scrim" aria-hidden="true"></div>
          </div>
        `).join('')}
      </div>

      <div class="ff-ow-overlay">
        <div class="ff-ow-top">
          <h2 class="ff-ow-heading">Our <em>Work</em></h2>
          <div class="ff-ow-right-group">
            <a class="line ff-ow-all-link" href="/work">View all work ${arrow}</a>
            <div class="ff-ow-nav" id="ff-ow-nav" role="list">
              ${workShowcase.map((p, i) => `
                <button type="button" class="ff-ow-nav-item${i === 0 ? ' is-active' : ''}" data-ow-target="${i}">
                  <span class="ff-ow-nav-name">${p.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="ff-ow-bot">
          <div class="ff-ow-info" id="ff-ow-info">
            <span class="eyebrow ff-ow-cat" id="ff-ow-cat">${workShowcase[0].cat}</span>
            <p class="ff-ow-desc" id="ff-ow-desc">${workShowcase[0].headline} ${workShowcase[0].desc}</p>
            <a class="line ff-ow-link" id="ff-ow-link" href="/work/${workShowcase[0].slug}">View project ${arrow}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="panel ff-dc-section" data-theme="light" id="ff-worth-watching">
    <h2 class="ff-dc-title">Good luck scrolling past this.</h2>

    <div class="ff-dc-windows" id="ff-dc-windows" role="group" aria-label="Featured campaigns">
      ${worthWatchingFilms.slice(0, 3).map((f, i) => `
        <button type="button" class="ff-dc-win${i === 0 ? ' is-active' : ''}" data-dc-idx="${i}" aria-label="Select ${f.brand}: ${f.title}">
          <img src="${f.poster}" alt="${f.brand} — ${f.desc}" style="object-position:${f.focal}" loading="${i === 0 ? 'eager' : 'lazy'}" draggable="false">
        </button>
      `).join('')}
    </div>

    <div class="ff-dc-strip" id="ff-dc-strip" tabindex="0" aria-label="Campaign timeline preview. Drag horizontally to scrub.">
      <div class="ff-dc-strip-track" id="ff-dc-strip-track">
        ${Array.from({ length: 12 }, (_, k) => `<div class="ff-dc-frame" style="background-image:url('${worthWatchingFilms[0].poster}');background-position:${(k * 9)}% 30%"></div>`).join('')}
      </div>
      <div class="ff-dc-playhead" aria-hidden="true"></div>
      <span class="ff-dc-time" id="ff-dc-time" aria-hidden="true">00:00</span>
    </div>

    <div class="ff-dc-bar">
      <div class="ff-dc-info" id="ff-dc-info">
        <strong id="ff-dc-brand">${worthWatchingFilms[0].brand}</strong>
        <p id="ff-dc-desc">${worthWatchingFilms[0].desc}</p>
      </div>
      <button type="button" class="line ff-dc-play" id="ff-dc-play">Play Film ▶</button>
      <div class="ff-dc-right">
        <div class="ff-dc-filter-wrap">
          <button type="button" class="line ff-dc-filter-btn" id="ff-dc-filter-btn" aria-expanded="false" aria-controls="ff-dc-menu">Filter</button>
          <div class="ff-dc-menu" id="ff-dc-menu" hidden>
            ${['All', 'Creator Campaigns', 'Brand Films', 'Reels', 'AI Commercials'].map((cat, i) => `
              <button type="button" class="ff-dc-cat${i === 0 ? ' is-active' : ''}" data-dc-cat="${cat}">${cat}</button>
            `).join('')}
          </div>
        </div>
        <a class="line" href="/work">Explore all films ${arrow}</a>
      </div>
    </div>
    <p class="ff-dc-disclosure">Stock-footage concept demos · Not real client work</p>
  </section>

  <section class="panel brands-section" data-theme="light" id="brands-section">
    <div class="brands-head">
      <h2 class="brands-title">Brands we’ve <em>worked with</em><span class="dot">.</span></h2>
      <span class="eyebrow brands-note">Includes illustrative concept brands.</span>
    </div>
    <div class="brands-row">
      ${conceptBrands.map((b, i) => `<a class="brand-logo" href="/work/${b.slug}" style="--brand-color:${b.color};--stagger:${i * 55}ms" aria-label="${b.name} (${b.concept ? 'Concept brand' : 'Client'}) — View project">${b.svg}</a>`).join('')}
    </div>
  </section>

  <section class="panel wwd-section" data-theme="light" id="wwd-section">
    <div class="wwd-head">
      <h2 class="wwd-title">What we <em>do</em><span class="dot">.</span></h2>
      <a class="line wwd-all" href="/services">All services ${arrow}</a>
    </div>
    <div class="wwd-brief-bar">
      <p class="wwd-brief">One jacket. From desk to dance floor.</p>
      <span class="eyebrow wwd-label">OFFDAY / CONCEPT CAMPAIGN</span>
    </div>

    <div class="wwd-layout">
      <div class="wwd-list" role="list">
        <a class="wwd-row is-active" href="/services/influencer-marketing" data-wwd="0">
          <span class="wwd-num">01</span>
          <div class="wwd-copy"><h3>Influencer marketing</h3><p>We find creators who can make the jacket part of their own Friday plans.</p></div>
          <span class="wwd-arrow">${arrow}</span>
        </a>
        <a class="wwd-row" href="/services/films-and-reels" data-wwd="1">
          <span class="wwd-num">02</span>
          <div class="wwd-copy"><h3>Films &amp; reels</h3><p>We turn the moment work ends into a six-second film.</p></div>
          <span class="wwd-arrow">${arrow}</span>
        </a>
        <a class="wwd-row" href="/services/websites-and-apps" data-wwd="2">
          <span class="wwd-num">03</span>
          <div class="wwd-copy"><h3>Websites &amp; apps</h3><p>We build the journey from discovering the jacket to choosing a size and checking out.</p></div>
          <span class="wwd-arrow">${arrow}</span>
        </a>
        <a class="wwd-row" href="/services/social-and-paid-media" data-wwd="3">
          <span class="wwd-num">04</span>
          <div class="wwd-copy"><h3>Social &amp; paid media</h3><p>We test different openings and invest in the creative that performs best.</p></div>
          <span class="wwd-arrow">${arrow}</span>
        </a>
      </div>

      <div class="wwd-stage" aria-live="polite">
        <div class="wwd-pane is-active" data-pane="0">
          <div class="wwd-creator-brief">
            <div class="wwd-pane-top"><span class="eyebrow">OFFDAY</span><span class="eyebrow">CREATOR BRIEF / 01</span></div>
            <div class="wwd-creator-mid">
              <img src="images/head.webp" alt="Offday creator brief moodboard" loading="lazy">
              <blockquote>“Show us where you go the minute you clock out.”</blockquote>
            </div>
            <div class="wwd-creator-foot">
              <p>One jacket. Three creators. Three different Friday nights.</p>
              <small>Keep the jacket in every transition. Make the night your own.</small>
            </div>
          </div>
        </div>

        <div class="wwd-pane" data-pane="1">
          <div class="wwd-storyboard">
            <div class="wwd-pane-top"><span class="eyebrow">OFFDAY</span><span class="eyebrow">STORYBOARD / 06s</span></div>
            <div class="wwd-frames">
              <div class="wwd-frame"><span>FRAME 01</span><strong>05:59 PM</strong><p>The laptop closes.</p></div>
              <div class="wwd-frame"><span>FRAME 02</span><strong>06:00 PM</strong><p>The music starts.</p></div>
            </div>
            <small class="wwd-note">Match cut connecting the same jacket between desk and venue.</small>
          </div>
        </div>

        <div class="wwd-pane" data-pane="2">
          <div class="wwd-ecom">
            <div class="wwd-pane-top"><span class="eyebrow">OFFDAY</span><span class="eyebrow">PRODUCT PREVIEW</span></div>
            <div class="wwd-ecom-body">
              <div class="wwd-garment" aria-hidden="true">
                <svg viewBox="0 0 120 120"><path d="M36 22 48 16h24l12 6 16 18-12 14-8-8v54H40V46l-8 8-12-14Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="60" y1="22" x2="60" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/></svg>
              </div>
              <div class="wwd-ecom-info">
                <h3>The Friday Jacket</h3>
                <div class="wwd-sizes" aria-label="Illustrative sizes"><span>S</span><span class="sel">M</span><span>L</span><span>XL</span></div>
                <span class="wwd-bag-btn">Add to bag</span>
              </div>
            </div>
            <small class="wwd-note">Illustrative product interface preview.</small>
          </div>
        </div>

        <div class="wwd-pane" data-pane="3">
          <div class="wwd-ab">
            <div class="wwd-pane-top"><span class="eyebrow">OFFDAY</span><span class="eyebrow">TESTING THE OPENING HOOK</span></div>
            <div class="wwd-ab-grid">
              <div class="wwd-ab-card"><span>VERSION A</span><strong>“Your 9-to-5 jacket has plans after 6.”</strong></div>
              <div class="wwd-ab-card alt"><span>VERSION B</span><strong>“One jacket. Two sides of Friday.”</strong></div>
            </div>
            <small class="wwd-note">Comparing two opening hooks before scaling media spend.</small>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="panel imp-wrap" data-theme="light" id="imp-section">
    <div class="imp-panel">
      <div class="imp-head">
        <h2 class="imp-title">What changed <em>after us</em><span class="dot">.</span></h2>
        <span class="eyebrow imp-note">Illustrative results · Concept campaigns</span>
      </div>
      <div class="imp-grid">
        <a class="imp-item imp-1" href="/work/offday" aria-label="2.4M Video views — OFFDAY Influencer marketing case study">
          <div class="imp-top">
            <strong class="imp-num" data-prefix="" data-target="2.4" data-decimals="1" data-suffix="M" aria-label="2.4M">2.4M</strong>
            <div class="imp-photo"><img src="images/fashion.webp" alt="Offday streetwear campaign" loading="lazy"></div>
          </div>
          <div class="imp-meta">
            <span class="imp-desc">Video views</span>
            <span class="imp-proj">OFFDAY ${arrow}</span>
            <small class="imp-svc">Influencer marketing</small>
          </div>
        </a>

        <a class="imp-item imp-2" href="/work/tide-house" aria-label="+31% Direct bookings — Tide House Websites & apps case study">
          <div class="imp-top">
            <strong class="imp-num" data-prefix="+" data-target="31" data-decimals="0" data-suffix="%" aria-label="+31%">+31%</strong>
            <div class="imp-photo"><img src="images/sea.webp" alt="Tide House coastal hospitality" loading="lazy"></div>
          </div>
          <div class="imp-meta">
            <span class="imp-desc">Direct bookings</span>
            <span class="imp-proj">Tide House ${arrow}</span>
            <small class="imp-svc">Websites &amp; apps</small>
          </div>
        </a>

        <a class="imp-item imp-3" href="/work/peel" aria-label="3.2× Return on ad spend — Peel! Social & paid media case study">
          <div class="imp-top">
            <strong class="imp-num" data-prefix="" data-target="3.2" data-decimals="1" data-suffix="×" aria-label="3.2×">3.2×</strong>
            <div class="imp-photo"><img src="images/citrus.webp" alt="Peel! cold-pressed citrus campaign" loading="lazy"></div>
          </div>
          <div class="imp-meta">
            <span class="imp-desc">Return on ad spend</span>
            <span class="imp-proj">Peel! ${arrow}</span>
            <small class="imp-svc">Social &amp; paid media</small>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="panel ff-about-preview" data-theme="light">
    <div class="ff-about-top">
      <h2 class="ff-about-title">Who’s behind<br><em>the wall</em><span class="dot">?</span></h2>
      <div class="ff-about-copy">
        <p class="ff-about-lead">We’re four founders working across creator partnerships, film, technology and media.</p>
        <p class="ff-about-sub">The raised U in FOUR FAME is for <em class="ff-about-you">you</em>.</p>
        <a class="line ff-about-link" href="/about">About FOUR FAME ${arrow}</a>
      </div>
    </div>
    <figure class="ff-about-figure">
      <div class="ff-about-media">
        <img src="images/team2.webp" alt="Light-filled creative studio" loading="lazy">
      </div>
      <figcaption class="ff-about-caption">Studio placeholder · Founder portrait pending</figcaption>
    </figure>
  </section>

  <section class="panel ff-remix" data-theme="light" id="ff-remix">
    <div class="ff-remix-head">
      <h2 class="ff-remix-title">Your <em>turn</em><span class="dot">.</span></h2>
      <a class="line ff-remix-open" href="/playground">Open Playground ${arrow}</a>
    </div>

    <div class="ff-remix-poster" data-comp="0" aria-label="Interactive typographic poster: Made you look.">
      <div class="ff-remix-comp ff-remix-c1 is-active" aria-hidden="false">
        <span class="ff-c1-top">Made you</span>
        <span class="ff-c1-bot"><em>look</em><span class="dot">.</span></span>
      </div>

      <div class="ff-remix-comp ff-remix-c2" aria-hidden="true">
        <span class="ff-c2-top">MADE YOU</span>
        <span class="ff-c2-look">
          <span>L</span>
          <span class="ff-eye-o" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="14"/><circle class="ff-pupil" cx="50" cy="50" r="10" fill="#C7AEE2"/></svg></span>
          <span class="ff-eye-o" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="14"/><circle class="ff-pupil" cx="50" cy="50" r="10" fill="#C7AEE2"/></svg></span>
          <span>K<span class="ff-c2-dot">.</span></span>
        </span>
      </div>

      <div class="ff-remix-comp ff-remix-c3" aria-hidden="true">
        <span class="ff-c3-l1">MADE</span>
        <span class="ff-c3-l2">YOU</span>
        <span class="ff-c3-l3">LOOK<span class="ff-c3-dot">.</span></span>
      </div>
    </div>

    <div class="ff-remix-controls">
      <div class="ff-remix-left">
        <button type="button" class="ff-remix-btn" id="ff-remix-btn">Remix poster ↻</button>
        <span class="ff-remix-count" id="ff-remix-count">01 / 03</span>
      </div>
      <span class="ff-remix-note">Play with type, colour and layout.</span>
      <span class="sr-only" id="ff-remix-status" aria-live="polite"></span>
    </div>
  </section>`;
}

function work(idx) {
  return `<section class="panel top" data-theme="light">
    <div class="headline"><h1>All <em>work.</em></h1>${tag(sample)}</div>
    <div class="filters" role="navigation" aria-label="Filter projects">
      ${['All', ...services.map(s => s.short)].map((s, i) => `<a href="/work${i ? '/filter/' + i : ''}" aria-pressed="${idx === i}">${s}</a>`).join('')}
    </div>
    <div class="grid">${projects.filter(p => !idx || p.category === idx - 1).map(p => card(p)).join('')}</div>
  </section>`;
}

function caseSpecific(p) {
  const ex = p.caseExtra;
  if (!ex) return '';
  if (p.type === 'influencer') {
    return `<div class="case-extra">
      ${tag('Influencer campaign architecture')}
      <div class="split story">
        <div class="copyblock"><h3>Objective &amp; Audience</h3><p>${ex.objective}</p><p>${ex.audience}</p><h3>Creator strategy</h3><p>${ex.creatorStrategy}</p><p><strong>Timeline:</strong> ${ex.timeline}<br><strong>Platforms:</strong> ${ex.platforms}</p></div>
        <div class="copyblock"><h3>Sample creator profiles</h3><div class="creator-list">${ex.creators.map(c => `<div class="creator-item"><strong>${c[0]}</strong><span>${c[1]}</span><small>${c[2]}</small></div>`).join('')}</div></div>
      </div>
    </div>`;
  }
  if (p.type === 'video') {
    return `<div class="case-extra">
      ${tag('Film & production breakdown')}
      <div class="split story">
        <div class="copyblock"><h3>Production approach</h3><p>${ex.productionApproach}</p><p>${ex.btsNote}</p></div>
        <div class="copyblock"><h3>Storyboard beats</h3><div class="creator-list">${ex.storyboard.map(s => `<div class="creator-item"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}</div></div>
      </div>
    </div>`;
  }
  if (p.type === 'web') {
    return `<div class="case-extra">
      ${tag('UX & engineering details')}
      <div class="split story">
        <div class="copyblock"><h3>UX strategy</h3><p>${ex.uxStrategy}</p></div>
        <div class="copyblock"><h3>Interface &amp; stack</h3><p>${ex.interfaceDetails}</p><p><strong>Technology:</strong> ${ex.techStack}</p></div>
      </div>
    </div>`;
  }
  return `<div class="case-extra">
    ${tag('Social & paid media strategy')}
    <div class="split story">
      <div class="copyblock"><h3>Campaign strategy</h3><p>${ex.campaignStrategy}</p><p><strong>Targeting:</strong> ${ex.targeting}</p></div>
      <div class="copyblock"><h3>Creative variations</h3><p>${ex.creativeVariations}</p></div>
    </div>
  </div>`;
}

function caseStudy(p) {
  return `<section class="panel top" data-theme="${p.slug}">
    <div class="between">${link('/work', 'Back to Work')}${tag('Concept case study · ' + p.year)}</div>
    <div class="headline"><h1>${p.name}<em>.</em></h1>${tag(p.client + ' / ' + p.sector + ' / ' + services[p.category].name)}</div>
    <div class="wide">${cover(p, true)}</div>

    <div class="split story">
      <div><h2>${p.title}</h2></div>
      <div class="copyblock">
        <h3>Overview</h3><p>${p.overview}</p>
        <h3>The challenge</h3><p>${p.challenge}</p>
        <h3>The insight</h3><p>${p.insight}</p>
        <h3>The big idea</h3><p><strong>${p.bigIdea}</strong></p>
        <h3>Creative execution</h3><p>${p.execution}</p>
      </div>
    </div>

    <div class="casephoto">${picture(p.other, 'Campaign mood photography for ' + p.name)}</div>

    ${caseSpecific(p)}

    <div class="split story">
      <div class="copyblock"><h3>Deliverables</h3><ul class="clean-list">${p.deliverables.map(d => `<li>${d}</li>`).join('')}</ul></div>
      <div class="copyblock"><h3>Have a similar challenge?</h3><p>Tell us what you’re launching and we’ll share how we’d approach it.</p><a class="pill" href="/contact/${services[p.category].slug}">Start a project ${arrow}</a></div>
    </div>

    <div class="numbers">${tag('Illustrative results · Sample data')}<div>${p.stats.map(s => `<div><strong>${s[0]}</strong>${s[1]}</div>`).join('')}</div></div>
    <div class="between">${link('/work', 'Back to Work')}${link('/services/' + services[p.category].slug, 'Explore ' + services[p.category].name.toLowerCase())}</div>
  </section>`;
}

function expertise() {
  return `<section class="panel top" data-theme="light">
    <div class="headline"><h1>Our <em>services.</em></h1>${tag('Creative / Media / Technology')}</div>
    ${services.map((s, i) => `<a class="offer" href="/services/${s.slug}">${picture(projects[i].photo)}<div>${tag('0' + (i + 1))}<h3>${s.name}</h3><p>${s.positioning}</p></div><span class="round">${arrow}</span></a>`).join('')}
  </section>`;
}

function service(s) {
  const p = projects.find(pr => pr.slug === s.featuredSlug) || projects[0];
  return `<section class="panel top" data-theme="${p.slug}">
    ${link('/services', 'All services')}
    <div class="headline"><h1>${s.name}<em>.</em></h1>${tag('Service')}</div>
    <div class="split">
      <div class="copyblock">
        <h3>${s.positioning}</h3>
        <p>${s.text}</p>
        ${tag('Problems we solve')}
        <ul class="clean-list">${s.problemsSolved.map(item => `<li>${item}</li>`).join('')}</ul>
        ${tag('Deliverables')}
        <p>${s.out.join(' · ')}</p>
        <a class="pill" href="/contact/${s.slug}">Request a proposal ${arrow}</a>
      </div>
      <div>${tag('Relevant concept project')}${card(p)}</div>
    </div>
    <div class="story">
      ${tag('Working process')}
      <div class="process-grid">${s.process.map(step => `<div class="process-card"><small>${step[0]}</small><h3>${step[1]}</h3><p>${step[2]}</p></div>`).join('')}</div>
    </div>
    <div class="story">
      ${tag('Frequently asked questions')}
      <div class="list">${s.faqs.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>
    </div>
  </section>`;
}

function about() {
  return `<section class="panel top" data-theme="default">
    <div class="headline"><h1>About <em>us.</em></h1>${tag('FOUR FAME / Creative digital agency')}</div>
    <div class="casephoto">${picture('studio', 'Creative studio interior', true)}</div>
    <div class="story split">
      <h2>The fourth <em>wall.</em></h2>
      <div class="copyblock">
        <p>In a film, the fourth wall separates the people on screen from the people watching. Our favourite moment is when someone looks straight through it.</p>
        <p>That’s the idea behind FOUR FAME. The little raised U turns “for fame” into our name and makes room for you, the audience.</p>
        <p>We bring four disciplines together—creators, film, technology and social—to invite a response, from a creator’s first question to a customer’s first order.</p>
        ${link('/', 'Replay the opening')}
      </div>
    </div>
  </section>
  <section class="panel" data-theme="light">
    <div class="headline"><h2>The <em>founders.</em></h2>${tag('Sample names and biographies')}</div>
    <div class="split">${picture('team', 'Illustrative studio team photo')}<div class="list">${founders.map(f => `<details><summary>${f[0]}</summary><p>${f[2]}</p><small>${f[1]}</small></details>`).join('')}</div></div>
  </section>`;
}

function playground() {
  return `<section class="panel top" data-theme="default">
    <div class="headline"><h1>Play<em>ground.</em></h1>${tag('Interactive experiments · Internal review')}</div>
    <p class="lead">A lightweight space for interactive typography, colour composition and layout studies built with CSS, Canvas and vanilla JavaScript.</p>

    <div class="pg-grid">
      <div class="pg-card" data-theme="default">
        <div class="between">${tag('01 · Kinetic Typography')}<button class="line" id="pg-type-reset">Reset</button></div>
        <div class="pg-stage pg-type-stage" id="pg-type-stage" tabindex="0" aria-label="Interactive typography stage. Move pointer or use arrow keys.">
          <span class="pg-kinetic" id="pg-kinetic">FOUR FAME</span>
        </div>
        <p>Move your pointer (or use Arrow keys) to shift weight, slant and tracking.</p>
      </div>

      <div class="pg-card" data-theme="default">
        <div class="between">${tag('02 · Brand Colour Composer')}<span class="eyebrow" id="pg-palette-name">Deep Aubergine</span></div>
        <div class="pg-stage pg-composer" id="pg-composer">
          <h3>Made for <em>attention.</em></h3>
          <p>Test how FOUR FAME’s palette pairs with project tones.</p>
          <div class="pg-swatches">
            <button class="swatch" data-bg="#2E1232" data-ink="#F9F7FC" data-acc="#C7AEE2" data-name="Deep Aubergine">Aubergine</button>
            <button class="swatch" data-bg="#003E49" data-ink="#F8F0DD" data-acc="#FF5B48" data-name="Offday Teal">Offday</button>
            <button class="swatch" data-bg="#FFCD36" data-ink="#1D140E" data-acc="#833000" data-name="Sonar Yellow">Sonar</button>
            <button class="swatch" data-bg="#F9F7FC" data-ink="#2E1232" data-acc="#7135E5" data-name="Pearl & Violet">Pearl</button>
          </div>
        </div>
      </div>

      <div class="pg-card" data-theme="default">
        <div class="between">${tag('03 · Rearrangeable Poster')}<button class="line" id="pg-poster-shuffle">Shuffle</button></div>
        <div class="pg-stage pg-poster" id="pg-poster">
          <button class="pg-tile" draggable="true" data-idx="0">4F</button>
          <button class="pg-tile" draggable="true" data-idx="1">CREATORS</button>
          <button class="pg-tile" draggable="true" data-idx="2">FILM</button>
          <button class="pg-tile" draggable="true" data-idx="3">TECH</button>
        </div>
        <p>Drag tiles or click two tiles to swap their positions.</p>
      </div>
    </div>
  </section>`;
}

const formState = { step: 1, services: [], company: '', budget: 'Not decided yet', timeline: 'Within 1 month', person: '', email: '', description: '' };

function contact(s) {
  if (s && !formState.services.includes(s.name)) formState.services = [s.name];
  return `<section class="panel top" data-theme="light">
    <div class="headline"><h1>Start a <em>project.</em></h1>${tag('Demo mode · Nothing is sent')}</div>
    <div class="split">
      <div class="copyblock">
        <h3>Guided project brief</h3>
        <p>Step through six quick questions to build a downloadable brief. In this preview, nothing is sent to a server.</p>
        <p>hello@fourfame.example<br>Mumbai, India · Sample contact</p>
        <button class="line" id="fill">Fill sample brief ${arrow}</button>
      </div>
      <div class="wizard" id="wizard">
        <div class="wizard-progress"><span id="wiz-step-label">Step 1 of 6</span><div class="wizard-bar"><i id="wiz-bar"></i></div></div>
        <form id="brief" novalidate></form>
        <div id="wiz-err" class="eyebrow" role="alert"></div>
      </div>
    </div>
  </section>`;
}

function privacy() {
  return `<section class="panel top" data-theme="light">
    <div class="headline"><h1>Privacy <em>policy.</em></h1>${tag('Preview · Internal review')}</div>
    <div class="copyblock">
      <p>This internal review prototype does not collect, transmit or store personal data on any external server.</p>
      <p>Review notes and guided contact brief drafts remain in your browser’s local memory until you clear them or close the session.</p>
      <p>Before public launch, this page will be replaced with FOUR FAME’s formal privacy notice and data-processing contact details.</p>
      ${link('/home', 'Return to homepage')}
    </div>
  </section>`;
}

function notFound() {
  return `<section class="panel top" data-theme="default">
    <div class="headline"><h1>Page not <em>found.</em></h1>${tag('404')}</div>
    <p class="lead">That route doesn’t exist in this preview. Let’s get you back to the work.</p>
    <div class="filters" style="margin-top:32px">${link('/home', 'Homepage')}${link('/work', 'View all work')}</div>
  </section>`;
}

function homeFooter() {
  const yr = new Date().getFullYear();
  return `<footer class="ff-home-footer" data-theme="light">
    <div class="ff-hf-closing">
      <h2 class="ff-hf-headline">Whose <em>attention</em><br>do you want<span class="dot">?</span></h2>
      <div class="ff-hf-cta-col">
        <a class="ff-hf-cta" href="/contact">Build a project brief ${arrow}</a>
        <p class="ff-hf-disclosure">Preview only. Download your brief in six steps. Nothing is sent to FOUR FAME.</p>
      </div>
    </div>

    <div class="ff-hf-divider" aria-hidden="true"></div>

    <div class="ff-hf-cols">
      <div class="ff-hf-brand">
        <span class="ff-hf-wordmark">FOUR FAME</span>
        <p>Creative, media and technology.</p>
      </div>
      <div class="ff-hf-col">
        <span class="eyebrow">Explore</span>
        <a href="/work">Work</a>
        <a href="/services">Services</a>
        <a href="/about">About</a>
        <a href="/playground">Playground</a>
      </div>
      <div class="ff-hf-col">
        <span class="eyebrow">Connect</span>
        <span class="ff-hf-placeholder">Instagram (pending)</span>
        <span class="ff-hf-placeholder">LinkedIn (pending)</span>
        <span class="ff-hf-placeholder">Email (pending)</span>
      </div>
      <div class="ff-hf-col">
        <span class="eyebrow">More</span>
        <a href="/">Replay intro ↻</a>
        <a href="/privacy">Privacy</a>
        <button type="button" class="ff-back-top">Back to top ↑</button>
      </div>
    </div>

    <div class="ff-hf-bottom">
      <span>© ${yr} FOUR FAME</span>
      <div class="ff-hf-bottom-right">
        <span>Internal review · Sample content</span>
        <button class="notes">Review notes ＋</button>
      </div>
    </div>
  </footer>`;
}

function footer(isContact) {
  return `<footer data-theme="default">
    ${isContact ? '' : `<a class="big" href="/contact">Let’s <em>talk.</em> ${arrow}</a>`}
    <div class="between">
      <a href="/">Replay intro ↻</a>
      <a href="/work">Work</a>
      <a href="/services">Services</a>
      <a href="/about">About</a>
      <a href="/playground">Playground</a>
      <a href="/privacy">Privacy</a>
      <a href="/contact">Contact</a>
    </div>
    <div class="between lower">
      <span>FOUR FAME &nbsp; / &nbsp; Internal review · Sample content</span>
      <button class="notes">Review notes ＋</button>
    </div>
  </footer>`;
}

function download(name, value) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

function setupWizard() {
  const form = $('#brief'), err = $('#wiz-err'), bar = $('#wiz-bar'), label = $('#wiz-step-label');
  if (!form) return;

  function renderStep() {
    err.textContent = '';
    const st = formState.step;
    label.textContent = `Step ${st} of 6`;
    bar.style.transform = `scaleX(${st / 6})`;

    if (st === 1) {
      form.innerHTML = `<h3>What are you looking for?</h3>
        <div class="check-grid">${services.map(s => `<label class="check-pill"><input type="checkbox" name="svc" value="${s.name}" ${formState.services.includes(s.name) ? 'checked' : ''}><span>${s.name}</span></label>`).join('')}</div>
        <div class="wiz-actions"><button type="button" class="pill" id="wiz-next">Next ${arrow}</button></div>`;
    } else if (st === 2) {
      form.innerHTML = `<h3>Tell us about your brand.</h3>
        <label>Brand or company name<input name="company" required maxlength="100" value="${formState.company}" placeholder="e.g. Offday Apparel"></label>
        <div class="wiz-actions"><button type="button" class="line" id="wiz-prev">Back</button><button type="button" class="pill" id="wiz-next">Next ${arrow}</button></div>`;
    } else if (st === 3) {
      const opts = ['Not decided yet', 'Under ₹1 lakh', '₹1–5 lakh', '₹5–15 lakh', 'Above ₹15 lakh'];
      form.innerHTML = `<h3>What is your approximate budget?</h3>
        <label>Budget range<select name="budget">${opts.map(o => `<option ${formState.budget === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
        <div class="wiz-actions"><button type="button" class="line" id="wiz-prev">Back</button><button type="button" class="pill" id="wiz-next">Next ${arrow}</button></div>`;
    } else if (st === 4) {
      const opts = ['Immediately', 'Within 1 month', '1–3 months', 'Flexible'];
      form.innerHTML = `<h3>When would you like to begin?</h3>
        <label>Target timeline<select name="timeline">${opts.map(o => `<option ${formState.timeline === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
        <div class="wiz-actions"><button type="button" class="line" id="wiz-prev">Back</button><button type="button" class="pill" id="wiz-next">Next ${arrow}</button></div>`;
    } else if (st === 5) {
      form.innerHTML = `<h3>Project details &amp; contact</h3>
        <label>Your name<input name="person" required maxlength="80" value="${formState.person}" placeholder="Your full name"></label>
        <label>Work email<input name="email" type="email" required value="${formState.email}" placeholder="you@company.com"></label>
        <label>Project goals<textarea name="description" required rows="3" maxlength="1800" placeholder="Goals, audience and deliverables">${formState.description}</textarea></label>
        <div class="wiz-actions"><button type="button" class="line" id="wiz-prev">Back</button><button type="button" class="pill" id="wiz-next">Review brief ${arrow}</button></div>`;
    } else {
      const summary = `Services: ${formState.services.join(', ') || 'General'}\nBrand: ${formState.company}\nBudget: ${formState.budget}\nTimeline: ${formState.timeline}\nName: ${formState.person}\nEmail: ${formState.email}\nBrief: ${formState.description}`;
      form.innerHTML = `<h3>Review your brief</h3>
        <pre class="wiz-preview">${summary}</pre>
        <small>Demo mode only. Nothing has been sent.</small>
        <div class="wiz-actions"><button type="button" class="line" id="wiz-prev">Edit</button><button type="button" class="pill" id="wiz-dl">Download brief ↓</button></div>`;
      $('#wiz-dl').onclick = () => download('FourFame-brief.txt', 'FOUR FAME · Project Brief Preview\n\n' + summary);
    }

    const prev = $('#wiz-prev'), next = $('#wiz-next');
    if (prev) prev.onclick = () => { formState.step--; renderStep(); };
    if (next) next.onclick = () => {
      if (st === 1) {
        formState.services = [...form.querySelectorAll('input[name="svc"]:checked')].map(i => i.value);
        if (!formState.services.length) { err.textContent = 'Select at least one service.'; return; }
      } else if (st === 2) {
        const v = form.elements.company.value.trim();
        if (!v) { err.textContent = 'Please enter your brand name.'; return; }
        formState.company = v;
      } else if (st === 3) {
        formState.budget = form.elements.budget.value;
      } else if (st === 4) {
        formState.timeline = form.elements.timeline.value;
      } else if (st === 5) {
        const p = form.elements.person.value.trim(), em = form.elements.email.value.trim(), d = form.elements.description.value.trim();
        if (!p || !em.includes('@') || !d) { err.textContent = 'Please complete your name, valid email and project goals.'; return; }
        formState.person = p; formState.email = em; formState.description = d;
      }
      formState.step++; renderStep();
    };
  }

  $('#fill').onclick = () => {
    Object.assign(formState, {
      step: 6,
      services: ['Influencer marketing', 'Films & reels'],
      company: 'Offday Apparel',
      budget: '₹5–15 lakh',
      timeline: 'Within 1 month',
      person: 'Riya Mehta',
      email: 'riya@offday.example',
      description: 'Launching a streetwear capsule in Mumbai. Looking for 12 creator reels and a launch page.'
    });
    renderStep();
  };
  renderStep();
}

function setupPlayground() {
  const stage = $('#pg-type-stage'), kin = $('#pg-kinetic'), resetBtn = $('#pg-type-reset');
  if (stage && kin) {
    let x = 0, y = 0;
    const apply = (nx, ny) => {
      x = Math.max(-1, Math.min(1, nx)); y = Math.max(-1, Math.min(1, ny));
      kin.style.transform = `skewX(${(-x * 14).toFixed(1)}deg) translateY(${(y * 10).toFixed(1)}px)`;
      kin.style.letterSpacing = `${(-0.04 + Math.abs(x) * 0.06).toFixed(3)}em`;
    };
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      apply(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') apply(x + 0.25, y);
      if (e.key === 'ArrowLeft') apply(x - 0.25, y);
      if (e.key === 'ArrowUp') apply(x, y - 0.25);
      if (e.key === 'ArrowDown') apply(x, y + 0.25);
    });
    if (resetBtn) resetBtn.onclick = () => apply(0, 0);
  }

  const comp = $('#pg-composer'), pname = $('#pg-palette-name');
  if (comp) {
    comp.querySelectorAll('.swatch').forEach(btn => {
      btn.onclick = () => {
        comp.style.background = btn.dataset.bg;
        comp.style.color = btn.dataset.ink;
        comp.querySelector('em').style.color = btn.dataset.acc;
        if (pname) pname.textContent = btn.dataset.name;
      };
    });
  }

  const poster = $('#pg-poster'), shuf = $('#pg-poster-shuffle');
  if (poster) {
    let picked = null;
    const swap = (a, b) => {
      if (!a || !b || a === b) return;
      const t = a.textContent; a.textContent = b.textContent; b.textContent = t;
    };
    poster.querySelectorAll('.pg-tile').forEach(tile => {
      tile.onclick = () => {
        if (!picked) { picked = tile; tile.classList.add('picked'); }
        else { picked.classList.remove('picked'); swap(picked, tile); picked = null; }
      };
      tile.ondragstart = () => { picked = tile; };
      tile.ondragover = e => e.preventDefault();
      tile.ondrop = e => { e.preventDefault(); swap(picked, tile); picked = null; };
    });
    if (shuf) shuf.onclick = () => {
      const tiles = [...poster.querySelectorAll('.pg-tile')];
      for (let i = tiles.length - 1; i > 0; i--) swap(tiles[i], tiles[Math.floor(Math.random() * (i + 1))]);
    };
  }
}

// Review Notes (preserved from V3)
const noteBox = $('#review'), pick = $('#review-page'), field = $('#feedback');
const pages = ['Intro', 'Homepage', 'Work', ...projects.map(p => p.name), 'Services', ...services.map(s => s.name), 'About', 'Playground', 'Contact'];
pages.forEach(p => pick.add(new Option(p, p)));
let notes = {};
try { notes = JSON.parse(localStorage.getItem('ff-review-3')) || {}; } catch {}
pick.onchange = () => { field.value = notes[pick.value] || ''; $('#saved').textContent = ''; };
field.oninput = () => {
  notes[pick.value] = field.value;
  try { localStorage.setItem('ff-review-3', JSON.stringify(notes)); $('#saved').textContent = 'Saved on this device'; }
  catch { $('#saved').textContent = 'Download before leaving to keep your notes.'; }
};
$('#export').onclick = () => {
  const data = Object.entries(notes).filter(([k, v]) => v.trim()).map(([k, v]) => k + '\n' + v).join('\n\n');
  if (data) download('FourFame-review.txt', 'FOUR FAME · Review\n\n' + data);
  else $('#saved').textContent = 'Write a note first.';
};
function review(p) { pick.value = p; pick.onchange(); noteBox.showModal(); field.focus(); }

// Adaptive colour system
let panels = [], lastTheme = '', scrollPending = false;
function tone() {
  scrollPending = false;
  if (!body.classList.contains('inside') || !panels.length) return;
  const isHome = current === '/home';
  const siteTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'default';
  const section = panels.find(p => p.getBoundingClientRect().bottom > innerHeight * 0.48) || panels.at(-1);
  const name = isHome ? siteTheme : (section.dataset.theme || siteTheme);
  if (lastTheme === name) return;
  lastTheme = name;
  const p = projects.find(pr => pr.slug === name);
  const theme = p
    ? [p.bg, p.ink, p.secondaryInk, p.accent, p.navBg, p.ctaBg, p.ctaInk]
    : (themes[name] || themes.default);
  ['--paper', '--type', '--secondary', '--accent', '--nav-bg', '--cta-bg', '--cta-ink'].forEach((k, i) => body.style.setProperty(k, theme[i]));
  body.classList.toggle('pale', p ? Boolean(p.pale) : (name === 'light' || name === 'mist'));
}
let lastY = 0, downAccum = 0, upAccum = 0;
window.addEventListener('scroll', () => {
  if (!scrollPending) { scrollPending = true; requestAnimationFrame(tone); }
  const hdr = $('header');
  if (!hdr) return;
  if (!body.classList.contains('inside') || body.classList.contains('open') || body.classList.contains('fs-open')) {
    hdr.classList.remove('nav-hidden');
    lastY = scrollY; downAccum = 0; upAccum = 0;
    return;
  }
  const y = scrollY, dy = y - lastY;
  lastY = y;
  if (y <= 60) {
    hdr.classList.remove('nav-hidden');
    downAccum = 0; upAccum = 0;
    return;
  }
  if (dy > 0) {
    downAccum += dy; upAccum = 0;
    if (downAccum >= 70) hdr.classList.add('nav-hidden');
  } else if (dy < 0) {
    upAccum += -dy; downAccum = 0;
    if (upAccum >= 30) hdr.classList.remove('nav-hidden');
  }
}, { passive: true });
window.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && e.clientY <= 40 && body.classList.contains('inside')) {
    const hdr = $('header');
    if (hdr) hdr.classList.remove('nav-hidden');
  }
}, { passive: true });
window.addEventListener('resize', tone);

// Clean History API Router + Legacy Hash Redirects
let current = '', positions = {};
function normalizePath(raw) {
  if (raw && raw.startsWith('#')) {
    const h = raw.slice(1);
    if (!h || h === 'court') return '/';
    return '/' + h.replace(/^work\/tide$/, 'work/tide-house').replace(/^work\/grounds$/, 'work/common-grounds');
  }
  return raw || '/';
}

function go(rawPath) {
  const target = normalizePath(rawPath);
  const doRender = () => {
    if (location.pathname === target && !location.hash) render();
    else { history.pushState(null, '', target); render(); }
  };
  if (document.startViewTransition && !reduced && target.startsWith('/work/') && !target.includes('/filter/')) {
    document.startViewTransition(doRender);
  } else {
    doRender();
  }
}

function render(back = false) {
  if (location.hash && location.pathname === '/') {
    const migrated = normalizePath(location.hash);
    history.replaceState(null, '', migrated);
  }
  if (current) positions[current] = scrollY;
  const parts = location.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const [path, slug, num] = parts;
  current = location.pathname;
  lastTheme = '';
  menu(false);
  if (noteBox.open) noteBox.close();

  if (!path || path === 'court') {
    body.classList.remove('pale');
    page.innerHTML = '';
    court.hidden = false;
    page.hidden = true;
    document.title = 'FOUR FAME — Creative Digital Agency';
    reset();
    return;
  }

  clear();
  body.classList.add('free', 'inside');
  body.classList.remove('tools', 'cinema');
  court.hidden = true; court.inert = true;
  page.hidden = false; page.inert = false;

  const p = projects.find(pr => pr.slug === slug || pr.legacySlug === slug);
  const s = services.find(sv => sv.slug === slug);
  let title = 'Homepage', content = '';

  if (path === 'home') { title = 'Homepage'; content = home(); }
  else if (path === 'work') {
    if (slug && slug !== 'filter') {
      if (p) { title = p.name; content = caseStudy(p); }
      else { title = 'Not Found'; content = notFound(); }
    } else {
      title = 'Work';
      content = work(slug === 'filter' && num >= 1 && num <= 4 ? Number(num) : 0);
    }
  } else if (path === 'services') {
    if (slug) {
      if (s) { title = s.name; content = service(s); }
      else { title = 'Not Found'; content = notFound(); }
    } else { title = 'Services'; content = expertise(); }
  } else if (path === 'about') { title = 'About'; content = about(); }
  else if (path === 'playground') { title = 'Playground'; content = playground(); }
  else if (path === 'contact') { title = 'Contact'; content = contact(s); }
  else if (path === 'privacy') { title = 'Privacy'; content = privacy(); }
  else { title = 'Not Found'; content = notFound(); }

  page.innerHTML = content + (path === 'home' ? homeFooter() : footer(path === 'contact'));
  const backTop = $('.ff-back-top');
  if (backTop) backTop.onclick = () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  document.title = title + ' — FOUR FAME';
  $$('header nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === '/' + path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  panels = $$('[data-theme]');
  if (path === 'home') { setupHeroPreview(); setupOurWork(); setupWorthWatching(); setupBrandsShowcase(); setupWhatWeDo(); setupImpact(); setupHomepageRemix(); }
  if (path === 'contact') setupWizard();
  if (path === 'playground') setupPlayground();
  $('.notes').onclick = () => review(title);
  page.focus({ preventScroll: true });
  window.scrollTo(0, back ? (positions[current] || 0) : 0);
  tone();
  if (!reduced && !back && !document.startViewTransition) {
    page.animate([{ opacity: .32, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' });
  }
}

document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  const href = a.getAttribute('href');
  if (href.startsWith('/') || href.startsWith('#')) {
    e.preventDefault();
    go(href);
  }
});

window.addEventListener('popstate', () => render(true));
window.addEventListener('keydown', e => {
  if (e.altKey && e.key.toLowerCase() === 'n' && !noteBox.open) {
    e.preventDefault();
    review(court.hidden ? document.title.split(' — ')[0] : 'Intro');
  }
  if (e.altKey && e.key === '4') {
    const toast = $('.status');
    if (toast) { toast.textContent = 'The fourth wall is already broken.'; setTimeout(() => { toast.textContent = ''; }, 2400); }
  }
});

// Subtle magnetic pill buttons on fine pointers
if (matchMedia('(pointer:fine)').matches && !reduced) {
  document.addEventListener('pointermove', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    const r = pill.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
    pill.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
  });
  document.addEventListener('pointerout', e => {
    const pill = e.target.closest('.pill');
    if (pill) pill.style.transform = '';
  });
}

function setupHomepageRemix() {
  const sec = $('#ff-remix');
  if (!sec) return;
  const poster = sec.querySelector('.ff-remix-poster');
  const comps = [...sec.querySelectorAll('.ff-remix-comp')];
  const btn = $('#ff-remix-btn');
  const count = $('#ff-remix-count');
  const status = $('#ff-remix-status');
  if (!poster || !btn || comps.length < 3) return;

  let idx = 0;
  const names = ['The Editorial', 'The Fourth Wall', 'The Experiment'];
  btn.onclick = () => {
    idx = (idx + 1) % 3;
    poster.dataset.comp = String(idx);
    comps.forEach((c, i) => {
      const active = i === idx;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-hidden', String(!active));
    });
    if (count) count.textContent = `0${idx + 1} / 03`;
    if (status) status.textContent = `Composition 0${idx + 1} of 03: ${names[idx]}. Made you look.`;
    if (idx === 1 && !reduced) {
      sec.classList.remove('glance');
      void sec.offsetWidth;
      sec.classList.add('glance');
    }
  };
}

function setupImpact() {
  const sec = $('#imp-section');
  if (!sec) return;
  const nums = [...sec.querySelectorAll('.imp-num')];

  const animateCounters = () => {
    if (reduced || !('requestAnimationFrame' in window)) return;
    const dur = 1350;
    nums.forEach((el, i) => {
      const target = parseFloat(el.dataset.target);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const pre = el.dataset.prefix || '';
      const suf = el.dataset.suffix || '';
      const start = performance.now() + i * 100;
      const tick = now => {
        if (now < start) { requestAnimationFrame(tick); return; }
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(dec);
        el.textContent = pre + val + suf;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = pre + target.toFixed(dec) + suf;
      };
      requestAnimationFrame(tick);
    });
  };

  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          sec.classList.add('in-view');
          animateCounters();
          io.disconnect();
        }
      }
    }, { threshold: 0.25 });
    io.observe(sec);
  } else {
    sec.classList.add('in-view');
  }

  const items = [...sec.querySelectorAll('.imp-item')];
  if (!items.length || !matchMedia('(pointer:fine)').matches || reduced) return;
  let iCursor = $('.imp-cursor');
  if (!iCursor) {
    iCursor = document.createElement('div');
    iCursor.className = 'imp-cursor';
    iCursor.setAttribute('aria-hidden', 'true');
    iCursor.innerHTML = 'View case<br>study ↗';
    document.body.appendChild(iCursor);
  }
  items.forEach(el => {
    el.addEventListener('pointerenter', () => iCursor.classList.add('active'));
    el.addEventListener('pointerleave', () => iCursor.classList.remove('active'));
    el.addEventListener('pointermove', e => {
      const x = Math.min(innerWidth - 116, Math.max(12, e.clientX + 18));
      const y = Math.min(innerHeight - 116, Math.max(12, e.clientY - 18));
      iCursor.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

function setupWhatWeDo() {
  const sec = $('#wwd-section');
  if (!sec) return;
  const rows = [...sec.querySelectorAll('.wwd-row')];
  const panes = [...sec.querySelectorAll('.wwd-pane')];
  const activate = idx => {
    rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    panes.forEach((p, i) => p.classList.toggle('is-active', i === idx));
  };
  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', () => activate(i));
    row.addEventListener('focus', () => activate(i));
  });
}

function setupWorthWatching() {
  const sec = $('#ff-worth-watching');
  if (!sec) return;
  const winWrap = $('#ff-dc-windows'), strip = $('#ff-dc-strip'), track = $('#ff-dc-strip-track');
  const brandEl = $('#ff-dc-brand'), descEl = $('#ff-dc-desc'), timeEl = $('#ff-dc-time');
  const playBtn = $('#ff-dc-play'), filterBtn = $('#ff-dc-filter-btn'), menu = $('#ff-dc-menu');
  if (!winWrap || !strip || !track) return;

  let pool = worthWatchingFilms.slice(0, 3);
  let active = 0;
  let hoverTimer = 0;

  const updateInfo = f => {
    if (brandEl) brandEl.textContent = f.brand;
    if (descEl) descEl.textContent = f.desc;
    [...track.children].forEach((fr, k) => {
      fr.style.backgroundImage = `url('${f.poster}')`;
      fr.style.backgroundPosition = `${k * 9}% 30%`;
    });
    track.style.transform = 'translateX(0px)';
    if (timeEl) timeEl.textContent = '00:00';
  };

  const renderWindows = () => {
    winWrap.innerHTML = pool.map((f, i) => `
      <button type="button" class="ff-dc-win${i === active ? ' is-active' : ''}" data-dc-idx="${i}" aria-label="Select ${f.brand}: ${f.title}">
        ${f.previewVideo
          ? `<video muted loop playsinline preload="metadata" poster="${f.poster}" src="${f.previewVideo}" style="width:100%;height:100%;object-fit:cover;object-position:${f.focal};display:block"></video>`
          : `<img src="${f.poster}" alt="${f.brand} — ${f.desc}" style="object-position:${f.focal}" draggable="false">`}
      </button>
    `).join('');
    const wins = [...winWrap.querySelectorAll('.ff-dc-win')];
    const syncPlayback = () => {
      wins.forEach((w, k) => {
        const v = w.querySelector('video');
        if (!v) return;
        if (k === active && !reduced) v.play().catch(() => {});
        else v.pause();
      });
    };
    wins.forEach((w, i) => {
      w.addEventListener('pointerenter', () => {
        if (matchMedia('(pointer:coarse)').matches) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => {
          active = i;
          wins.forEach((el, k) => el.classList.toggle('is-active', k === i));
          updateInfo(pool[i]);
          syncPlayback();
        }, 180);
      });
      w.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
      w.addEventListener('click', () => {
        if (active !== i) {
          active = i;
          wins.forEach((el, k) => el.classList.toggle('is-active', k === i));
          updateInfo(pool[i]);
          syncPlayback();
        } else {
          openCinema(pool[i]);
        }
      });
    });
    if (pool[active]) updateInfo(pool[active]);
    syncPlayback();
  };

  const openCinema = f => {
    if (!f) return;
    let modal = $('#ff-cinema-modal');
    if (!modal) {
      modal = document.createElement('dialog');
      modal.id = 'ff-cinema-modal';
      modal.className = 'ff-cinema-modal';
      modal.setAttribute('aria-label', 'Film viewer');
      modal.innerHTML = `<button type="button" class="ff-cm-close round" aria-label="Close viewer"><svg><use href="#x"/></svg></button><div class="ff-cm-stage" id="ff-cm-stage"></div><div class="ff-cm-bar"><div class="ff-cm-meta"><strong id="ff-cm-brand"></strong><p id="ff-cm-desc"></p><a class="line" id="ff-cm-link" href="/work" hidden>View campaign ${arrow}</a></div></div>`;
      document.body.appendChild(modal);
      modal.querySelector('.ff-cm-close').onclick = () => modal.close();
    }
    $('#ff-cm-stage').innerHTML = f.fullVideo
      ? `<video controls playsinline autoplay src="${f.fullVideo}" poster="${f.poster}" style="aspect-ratio:${f.aspect}"></video>`
      : `<div class="ff-cm-poster" style="aspect-ratio:${f.aspect}"><img src="${f.poster}" alt="${f.brand} — ${f.desc}" style="object-position:${f.focal}"><span class="ff-cm-note">Preview poster · Full video pending</span></div>`;
    $('#ff-cm-brand').textContent = f.brand;
    $('#ff-cm-desc').textContent = f.desc;
    const linkEl = $('#ff-cm-link');
    if (f.projectUrl) { linkEl.hidden = false; linkEl.setAttribute('href', f.projectUrl); linkEl.onclick = () => modal.close(); }
    else linkEl.hidden = true;
    modal.showModal();
  };

  if (playBtn) playBtn.onclick = () => openCinema(pool[active]);

  // Filmstrip scrubbing
  let scrubbing = false, startX = 0, curShift = 0;
  const setShift = x => {
    const maxShift = Math.max(1, strip.clientWidth * 0.45);
    curShift = Math.max(-maxShift, Math.min(maxShift, x));
    track.style.transform = `translateX(${curShift.toFixed(1)}px)`;
    const pct = Math.max(0, Math.min(1, 0.5 - curShift / (maxShift * 2)));
    const activeVid = winWrap.querySelector('.ff-dc-win.is-active video');
    const dur = (activeVid && Number.isFinite(activeVid.duration) && activeVid.duration > 0) ? activeVid.duration : 45;
    const targetSec = pct * dur;
    if (activeVid && Number.isFinite(activeVid.duration)) activeVid.currentTime = targetSec;
    const secs = Math.round(targetSec);
    if (timeEl) timeEl.textContent = '00:' + String(secs).padStart(2, '0');
  };
  strip.addEventListener('pointerdown', e => { scrubbing = true; startX = e.clientX - curShift; strip.classList.add('is-scrubbing'); });
  window.addEventListener('pointermove', e => { if (scrubbing) setShift(e.clientX - startX); });
  window.addEventListener('pointerup', () => { scrubbing = false; strip.classList.remove('is-scrubbing'); });

  // Filter dropdown
  if (filterBtn && menu) {
    filterBtn.onclick = () => {
      const open = menu.hidden;
      menu.hidden = !open;
      filterBtn.setAttribute('aria-expanded', String(open));
    };
    menu.querySelectorAll('.ff-dc-cat').forEach(btn => {
      btn.onclick = () => {
        const cat = btn.dataset.dcCat;
        menu.querySelectorAll('.ff-dc-cat').forEach(b => b.classList.toggle('is-active', b === btn));
        const filtered = cat === 'All' ? worthWatchingFilms.slice(0, 3) : worthWatchingFilms.filter(f => f.category === cat).slice(0, 3);
        pool = filtered.length ? filtered : worthWatchingFilms.slice(0, 3);
        active = 0;
        renderWindows();
        menu.hidden = true;
        filterBtn.setAttribute('aria-expanded', 'false');
      };
    });
  }

  renderWindows();
}

function setupBrandsShowcase() {
  const sec = $('#brands-section');
  if (!sec) return;
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { sec.classList.add('in-view'); io.disconnect(); }
      }
    }, { threshold: 0.2 });
    io.observe(sec);
  } else {
    sec.classList.add('in-view');
  }

  const logos = $$('.brand-logo');
  if (!logos.length || !matchMedia('(pointer:fine)').matches || reduced) return;
  let bCursor = $('.brand-cursor');
  if (!bCursor) {
    bCursor = document.createElement('div');
    bCursor.className = 'brand-cursor';
    bCursor.setAttribute('aria-hidden', 'true');
    bCursor.textContent = 'View project ↗';
    document.body.appendChild(bCursor);
  }
  logos.forEach(el => {
    el.addEventListener('pointerenter', () => bCursor.classList.add('active'));
    el.addEventListener('pointerleave', () => bCursor.classList.remove('active'));
    el.addEventListener('pointermove', e => {
      const x = Math.min(innerWidth - 110, Math.max(12, e.clientX + 16));
      const y = Math.min(innerHeight - 110, Math.max(12, e.clientY - 16));
      bCursor.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

function setupHeroPreview() {
  const wrap = $('#ff-hero-preview'), vid = $('#ff-idle-vid'), playBtn = $('#ff-hp-play'), pauseBtn = $('#ff-hp-pause');
  if (!wrap || !vid) return;

  let userPaused = reduced;
  const syncPauseUI = () => {
    if (!pauseBtn) return;
    pauseBtn.textContent = userPaused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-label', userPaused ? 'Resume idle motion' : 'Pause idle motion');
  };
  syncPauseUI();

  if (!userPaused) vid.play().catch(() => {});

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting && !userPaused) vid.play().catch(() => {});
        else vid.pause();
      }
    }, { threshold: 0.15 });
    io.observe(wrap);
  }

  if (pauseBtn) {
    pauseBtn.onclick = () => {
      userPaused = !userPaused;
      if (userPaused) vid.pause(); else vid.play().catch(() => {});
      syncPauseUI();
    };
  }

  if (playBtn) {
    playBtn.onclick = () => {
      const savedY = scrollY;
      let modal = $('#ff-film-modal');
      if (!modal) {
        modal = document.createElement('dialog');
        modal.id = 'ff-film-modal';
        modal.className = 'ff-film-modal';
        modal.setAttribute('aria-label', 'FOUR FAME Celestial Court film');
        modal.innerHTML = `<button type="button" class="ff-fm-close round" aria-label="Close film"><svg><use href="#x"/></svg></button><video controls playsinline src="film.mp4" poster="cover.webp"></video>`;
        document.body.appendChild(modal);
        modal.querySelector('.ff-fm-close').onclick = () => modal.close();
        modal.addEventListener('close', () => {
          const v = modal.querySelector('video');
          if (v) v.pause();
          window.scrollTo(0, savedY);
        });
      }
      modal.showModal();
      const v = modal.querySelector('video');
      if (v) { v.currentTime = 0; v.play().catch(() => {}); }
    };
  }
}

function setupThemeAndMenu() {
  const toggle = $('#theme-toggle');
  if (toggle && !toggle.dataset.bound) {
    toggle.dataset.bound = '1';
    toggle.onclick = () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      const apply = () => {
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem('ff-theme', next); } catch {}
        lastTheme = '';
        tone();
      };
      if (document.startViewTransition && !reduced) {
        const r = toggle.getBoundingClientRect();
        document.documentElement.style.setProperty('--tx', (r.left + r.width / 2) + 'px');
        document.documentElement.style.setProperty('--ty', (r.top + r.height / 2) + 'px');
        document.startViewTransition(apply);
      } else {
        apply();
      }
    };
  }

  const trig = $('#ff-menu-trigger'), fsMenu = $('#ff-fs-menu'), fsImg = $('#ff-fs-img');
  if (trig && fsMenu && !trig.dataset.bound) {
    trig.dataset.bound = '1';
    const setOpen = open => {
      body.classList.toggle('fs-open', open);
      trig.setAttribute('aria-expanded', String(open));
      fsMenu.hidden = !open;
      fsMenu.setAttribute('aria-hidden', String(!open));
      if (!open) trig.focus();
    };
    trig.onclick = () => setOpen(fsMenu.hidden);
    fsMenu.querySelectorAll('a[data-preview]').forEach(a => {
      a.addEventListener('pointerenter', () => { if (fsImg) fsImg.src = a.dataset.preview; });
      a.addEventListener('click', () => setOpen(false));
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !fsMenu.hidden) setOpen(false);
    });
  }
}
setupThemeAndMenu();

function setupOurWork() {
  const bi = $('#ff-brand-intro');
  if (bi) {
    if ('IntersectionObserver' in window && !reduced) {
      const bio = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { bi.classList.add('in-view'); bio.disconnect(); }
      }, { threshold: 0.25 });
      bio.observe(bi);
    } else {
      bi.classList.add('in-view');
    }
  }

  const wrap = $('#ff-our-work');
  if (!wrap) return;
  const slides = [...wrap.querySelectorAll('.ff-ow-slide')];
  const navItems = [...wrap.querySelectorAll('.ff-ow-nav-item')];
  const catEl = $('#ff-ow-cat'), descEl = $('#ff-ow-desc'), linkEl = $('#ff-ow-link');
  if (!slides.length) return;

  let activeIdx = 0;
  const activate = (idx, dir = 1) => {
    if (idx === activeIdx || !workShowcase[idx]) return;
    const prev = activeIdx;
    activeIdx = idx;
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === idx);
      s.classList.toggle('is-prev', i === prev);
      s.dataset.dir = dir > 0 ? 'fwd' : 'rev';
    });
    navItems.forEach((n, i) => n.classList.toggle('is-active', i === idx));
    const p = workShowcase[idx];
    if (catEl) catEl.textContent = p.cat;
    if (descEl) descEl.textContent = `${p.headline} ${p.desc}`;
    if (linkEl) linkEl.setAttribute('href', '/work/' + p.slug);
  };

  navItems.forEach((btn, i) => {
    btn.onclick = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - innerHeight;
      const targetY = scrollY + rect.top + (total * (i / (workShowcase.length - 1)));
      window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' });
    };
  });

  const onScroll = () => {
    if (!$('#ff-our-work')) return;
    const rect = wrap.getBoundingClientRect();
    const total = Math.max(1, wrap.offsetHeight - innerHeight);
    const progress = Math.max(0, Math.min(0.999, -rect.top / total));
    const idx = Math.min(workShowcase.length - 1, Math.floor(progress * workShowcase.length));
    if (idx !== activeIdx) activate(idx, idx > activeIdx ? 1 : -1);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

render();
watch();
