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

function home() {
  return `
  <section data-theme="light" class="panel top home-intro">
    <div class="intro-hero">
      <h1 class="intro-h1">
        <span class="intro-line1">You have our</span>
        <span class="intro-line2">
          <span class="intro-capsule" id="intro-capsule">
            <img src="images/fashion.webp" alt="Editorial portrait of a woman in red sunglasses" loading="eager">
          </span>
          <span class="intro-word"><em>attention</em><span class="dot">.</span></span>
        </span>
      </h1>
      <p class="intro-sub">Let’s earn theirs.</p>
    </div>
  </section>

  <section data-theme="light" class="panel sw-section">
    <div class="sw-head">
      <h2 class="sw-title">Selected <em>work.</em></h2>
      <a class="line sw-all" href="/work">View all work ${arrow}</a>
    </div>

    <div class="sw-grid">
      <a class="sw-card sw-offday" href="/work/offday" data-project="offday" data-idx="01 / 04" aria-label="View Offday case study">
        <div class="sw-media sw-ratio-wide" style="view-transition-name:art-offday">
          ${picture('fashion', projects[0].alt, true)}
        </div>
        <div class="sw-meta">
          <div><h3>Offday</h3><p>Influencer marketing &nbsp; / &nbsp; Streetwear &nbsp; · &nbsp; Concept sample</p></div>
          <span class="round">${arrow}</span>
        </div>
      </a>

      <a class="sw-card sw-sonar" href="/work/sonar" data-project="sonar" data-idx="02 / 04" aria-label="View Sonar case study">
        <div class="sw-media sw-ratio-port" style="view-transition-name:art-sonar">
          ${picture('audio', projects[1].alt, true)}
        </div>
        <div class="sw-meta">
          <div><h3>Sonar</h3><p>Films &amp; reels &nbsp; / &nbsp; Audio</p></div>
          <span class="round">${arrow}</span>
        </div>
      </a>

      <a class="sw-card sw-tide" href="/work/tide-house" data-project="tide-house" data-idx="03 / 04" aria-label="View Tide House case study">
        <div class="sw-media sw-ratio-web sw-web-frame" style="view-transition-name:art-tide-house">
          <div class="sw-browser-bar"><i></i><i></i><i></i><span>tidehouse.example/book</span></div>
          <div class="sw-browser-body">
            ${picture('sea', projects[2].alt, false)}
            <div class="sw-ui-pill"><span>Check-in: 14–17 Oct</span><strong>Compare 3 sea-view suites →</strong></div>
          </div>
        </div>
        <div class="sw-meta">
          <div><h3>Tide House</h3><p>Websites &amp; apps &nbsp; / &nbsp; Hospitality</p></div>
          <span class="round">${arrow}</span>
        </div>
      </a>

      <a class="sw-card sw-peel" href="/work/peel" data-project="peel" data-idx="04 / 04" aria-label="View Peel case study">
        <div class="sw-media sw-ratio-social sw-social-comp" style="view-transition-name:art-peel">
          ${picture('citrus', projects[3].alt, false)}
          <div class="sw-social-card" aria-hidden="true">
            <span class="eyebrow">3:00 PM · Paid Social</span>
            <strong>Freshly squeezed</strong>
            <small>18K saves · 3.2× ROAS (sample)</small>
          </div>
        </div>
        <div class="sw-meta">
          <div><h3>Peel</h3><p>Social &amp; paid media &nbsp; / &nbsp; Beverages</p></div>
          <span class="round">${arrow}</span>
        </div>
      </a>
    </div>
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

  <section class="panel split" data-theme="light">
    <div>
      ${tag('Capabilities')}
      <h2>What we <em>do.</em></h2>
      <p>Four integrated disciplines built to work together from the first creator brief to the final conversion.</p>
      ${link('/services', 'All services')}
    </div>
    <div class="cap-explorer">
      ${services.map((s, i) => `
        <a class="cap-row" href="/services/${s.slug}">
          <small>0${i + 1}</small>
          <div><h3>${s.name}</h3><p>${s.intro}</p></div>
          <span class="round">${arrow}</span>
        </a>`).join('')}
    </div>
  </section>

  <section class="panel" data-theme="light">
    <div class="headline"><h2>Illustrative <em>impact.</em></h2>${tag('Sample metrics · Subject to verified data')}</div>
    <div class="numbers"><div>
      <div><strong>2.4M</strong>Video views (Offday sample)</div>
      <div><strong>31%</strong>Direct bookings lift (Tide House sample)</div>
      <div><strong>3.2×</strong>Ad spend return (Peel sample)</div>
    </div></div>
  </section>

  <section class="panel split" data-theme="light">
    <div>${picture('team2', 'Light-filled creative studio')}</div>
    <div class="copyblock">
      ${tag('About Four Fame')}
      <h2>Who’s behind <em>the wall?</em></h2>
      <p>Our producers, designers and developers work as one unit. The raised U in FOUR FAME turns “for fame” into our name and makes room for you—the audience.</p>
      ${link('/about', 'Meet the team')}
    </div>
  </section>

  <section class="panel split" data-theme="light">
    <div class="copyblock">
      ${tag('Playground')}
      <h2>Independent <em>experiments.</em></h2>
      <p>Interactive typography, colour composition and rearrangeable poster studies built in-house.</p>
      ${link('/playground', 'Open Playground')}
    </div>
    <div class="pg-teaser">
      <div class="pg-teaser-box"><span>01</span><strong>Kinetic Type</strong></div>
      <div class="pg-teaser-box"><span>02</span><strong>Colour Composer</strong></div>
      <div class="pg-teaser-box"><span>03</span><strong>Poster Grid</strong></div>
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
  const section = panels.find(p => p.getBoundingClientRect().bottom > innerHeight * 0.48) || panels.at(-1);
  const name = isHome ? 'light' : (section.dataset.theme || 'default');
  if (lastTheme === name) return;
  lastTheme = name;
  const p = projects.find(pr => pr.slug === name);
  const theme = p
    ? [p.bg, p.ink, p.secondaryInk, p.accent, p.navBg, p.ctaBg, p.ctaInk]
    : (themes[name] || themes.default);
  ['--paper', '--type', '--secondary', '--accent', '--nav-bg', '--cta-bg', '--cta-ink'].forEach((k, i) => body.style.setProperty(k, theme[i]));
  body.classList.toggle('pale', p ? Boolean(p.pale) : (name === 'light' || name === 'mist'));
}
window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(tone); } }, { passive: true });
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

  page.innerHTML = content + footer(path === 'contact');
  document.title = title + ' — FOUR FAME';
  $$('header nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === '/' + path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  panels = $$('[data-theme]');
  if (path === 'home') { setupLivingGallery(); setupBrandsShowcase(); }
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
  const cap = $('#intro-capsule');
  if (cap && matchMedia('(pointer:fine)').matches && !reduced) {
    const img = cap.querySelector('img');
    cap.addEventListener('pointermove', e => {
      const r = cap.getBoundingClientRect();
      const dx = (((e.clientX - r.left) / r.width) - 0.5) * -14;
      const dy = (((e.clientY - r.top) / r.height) - 0.5) * -10;
      img.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(1.06)`;
    });
    cap.addEventListener('pointerleave', () => {
      img.style.transform = '';
    });
  }

  const idxEl = $('#sw-index');
  const cards = $$('.sw-card');
  if (!cards.length) return;

  if (idxEl && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.dataset.idx) {
          idxEl.textContent = entry.target.dataset.idx;
        }
      }
    }, { threshold: 0.45 });
    cards.forEach(c => io.observe(c));
  }

  if (!matchMedia('(pointer:fine)').matches || reduced) return;
  let cursor = $('.sw-cursor');
  if (!cursor) {
    cursor = document.createElement('div');
    cursor.className = 'sw-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.textContent = 'View ↗';
    document.body.appendChild(cursor);
  }
  cards.forEach(c => {
    c.addEventListener('pointerenter', () => {
      cursor.classList.add('active');
      if (idxEl && c.dataset.idx) idxEl.textContent = c.dataset.idx;
    });
    c.addEventListener('pointerleave', () => cursor.classList.remove('active'));
    c.addEventListener('pointermove', e => {
      cursor.style.transform = `translate(${e.clientX + 14}px, ${e.clientY - 14}px)`;
    });
  });
}

render();
watch();
