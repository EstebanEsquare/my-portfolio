// ─── APPLICATION RENDERERS, SPA ROUTER & UI ENGINE ───

function translateUI() {
  document.documentElement.lang = currentLanguage;
  const dictionary = translations[currentLanguage];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dictionary[key]) {
      el.innerHTML = dictionary[key];
    }
  });

  const langBtn = document.getElementById("langSwitcherBtn");
  if (langBtn) langBtn.textContent = currentLanguage === "tr" ? "EN" : "TR";
  const mobileLangLabel = document.getElementById("mobileLangLabel");
  if (mobileLangLabel) mobileLangLabel.textContent = currentLanguage === "tr" ? "Türkçe" : "English";

  renderJourney();
  renderPortfolio();
  renderTubitak();
  renderBlogList();
  renderDecisions();
  renderCaseStudies();
  renderPhilosophy();
  updateArchitectureDetail(archSelectedNode);

  if (window.location.hash.startsWith("#/blog")) {
    const list = articles[currentLanguage];
    const currentId = new URLSearchParams(window.location.hash.split("?")[1] || "").get("id") || list[0].id;
    loadArticle(currentId, null, true);
  }

  if (typeof renderTolRows === "function") renderTolRows();
  if (typeof calcVc === "function") calcVc();
  if (typeof calcPiston === "function") calcPiston();
  if (typeof calcHelis === "function") calcHelis();
  if (typeof calcTork === "function") calcTork();
  if (typeof calcVidali === "function") calcVidali();
  if (typeof calcTimingBelt === "function") calcTimingBelt();
  if (typeof calcBeam === "function") calcBeam();
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "tr" ? "en" : "tr";
  document.documentElement.lang = currentLanguage;
  translateUI();
}

// ─── JOURNEY TIMELINE ───
function renderJourney() {
  const container = document.getElementById("journey-timeline-container");
  if (!container) return;
  const list = journeyData[currentLanguage];
  container.innerHTML = "";

  list.forEach((item, idx) => {
    const isEven = idx % 2 === 0;
    const highlightClass = item.highlight ? "highlight" : "";
    const activeClass = item.active ? "active" : "";

    container.innerHTML += `
      <div class="tl-item">
        <div class="${isEven ? 'tl-left reveal-right d1' : 'tl-left'}">
          ${isEven ? `
            <div class="tl-year ${highlightClass}">${item.year}</div>
            <div class="tl-heading">${item.heading}</div>
            <div class="tl-desc">${item.desc}</div>
            <span class="tl-tag">${item.tag}</span>
          ` : ''}
        </div>
        <div class="tl-center"><div class="tl-dot ${activeClass}"></div></div>
        <div class="${!isEven ? 'tl-right reveal-left d1' : 'tl-right'}">
          ${!isEven ? `
            <div class="tl-year ${highlightClass}">${item.year}</div>
            <div class="tl-heading">${item.heading}</div>
            <div class="tl-desc">${item.desc}</div>
            <span class="tl-tag">${item.tag}</span>
          ` : ''}
        </div>
      </div>
    `;
  });
  reObserve();
}

// ─── PORTFOLIO (KONSEPT B HARDWARE NAMEPLATE CARDS) ───
function renderPortfolio() {
  const container = document.getElementById("portfolio-grid-container");
  if (!container) return;
  const list = portfolioData[currentLanguage];
  container.innerHTML = "";

  list.forEach((item, idx) => {
    const delay = `d${(idx % 3) + 1}`;
    const badgeHTML = item.badge ? `<span class="machine-badge">${item.badge}</span>` : "";
    const cardClass = item.featured ? "machine-card featured reveal d3" : `machine-card reveal ${delay}`;
    const startParam = item.start ? `, ${item.start}` : "";

    container.innerHTML += `
      <article class="${cardClass}" onclick="openModal('${item.id}'${startParam})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openModal('${item.id}'${startParam});}" tabindex="0" role="button" aria-label="${item.title}">
        <div class="machine-media">
          <img src="https://img.youtube.com/vi/${item.id}/hqdefault.jpg" alt="${item.title}" loading="lazy" class="machine-thumb" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="machine-thumb-fallback" style="display:none;"><i class="fa-solid fa-industry" aria-hidden="true"></i><span>${item.title}</span></div>
          <span class="machine-num">${item.num}</span>
          ${badgeHTML}
          <span class="machine-play-pill" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
        </div>
        <div class="machine-body">
          <h3 class="machine-title">${item.title}</h3>
          <p class="machine-desc">${item.desc}</p>
        </div>
      </article>
    `;
  });
  reObserve();
}

// ─── TÜBİTAK R&D CASES ───
function renderTubitak() {
  const container = document.getElementById("tubitak-section-inner");
  if (!container) return;
  const data = tubitakData[currentLanguage];

  const cardMarkup = (code, title, probT, prob, solT, sol, resT, res, delayClass) => `
    <article class="tubitak-card reveal ${delayClass}">
      <div class="tubitak-logo-wrap">
        <div class="tubitak-brand">
          <svg width="28" height="28" viewBox="0 0 100 100" class="tubitak-logo-img" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="8"/>
            <path d="M30 35 L50 65 L70 35" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="t-logo-text">TÜBİTAK</span>
        </div>
        <div class="t-badge success">
          <i class="fa-solid fa-check" aria-hidden="true"></i> ${data.badge_status}
        </div>
      </div>

      <div class="t-badge-group">
        <span class="t-badge program">${data.badge_program}</span>
        <span class="t-badge program">${code}</span>
        <span class="t-badge role">${data.badge_leader}</span>
      </div>

      <h3 class="t-project-name">${title}</h3>

      <div class="t-case">
        <p><strong>${probT}</strong>${prob}</p>
        <p><strong>${solT}</strong>${sol}</p>
        <p><strong>${resT}</strong>${res}</p>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="reveal">
      <div class="section-label">${data.badge_leader}</div>
      <h2 class="section-title">${currentLanguage === "tr" ? "TÜBİTAK Ar-Ge<br><span>SİSTEM VAKALARI</span>" : "TÜBİTAK R&D<br><span>SYSTEM CASES</span>"}</h2>
      <p class="section-sub">${currentLanguage === "tr" ? "Proje Yürütücüsü olarak yönetilen; teknik belirsizliği CNC ürün ailesine, standart tasarım kılavuzlarına ve pazarda karşılığı olan makine platformlarına dönüştüren Ar-Ge programları." : "R&D programs managed as Project Leader, transforming technical uncertainty into CNC product families, standard design guides, and market-proven machine platforms."}</p>
    </div>

    <div class="tubitak-grid">
      ${cardMarkup(data.case1_code, data.case1_title, data.case1_prob_title, data.case1_prob, data.case1_sol_title, data.case1_sol, data.case1_res_title, data.case1_res, "d1")}
      ${cardMarkup(data.case2_code, data.case2_title, data.case2_prob_title, data.case2_prob, data.case2_sol_title, data.case2_sol, data.case2_res_title, data.case2_res, "d2")}
    </div>
  `;
  reObserve();
}

// ─── CASE STUDIES ───
let activeCaseId = 'zc3050';
let activeCaseStep = 0;
let activeCaseFilter = 'all';

function renderCaseStudies() {
  const feature = document.getElementById('case-feature');
  const library = document.getElementById('case-library');
  if (!feature || !library) return;
  const list = caseStudyData[currentLanguage].filter(c => activeCaseFilter === 'all' || c.category.includes(activeCaseFilter));
  if (!list.length) return;
  const selected = list.find(c => c.id === activeCaseId) || list[0];
  activeCaseId = selected.id;
  activeCaseStep = Math.min(activeCaseStep, selected.steps.length - 1);
  const st = selected.steps[activeCaseStep];

  const archBtnLabel = currentLanguage === 'tr' ? 'SİSTEM MİMARİSİ' : 'SYSTEM ARCHITECTURE';
  const valBtnLabel = currentLanguage === 'tr' ? 'DOĞRULAMA ARAÇLARI' : 'VALIDATION TOOLS';
  const libLabel = currentLanguage === 'tr' ? 'VAKA ARŞİVİ' : 'CASE LIBRARY';

  feature.innerHTML = `
    <div class="case-feature-grid">
      <article class="case-card featured reveal">
        <div class="case-no">${selected.num} / ${selected.year}</div>
        <h2 class="case-title">${selected.title}</h2>
        <p class="case-desc">${selected.summary}</p>
        <div class="case-chip-row">${selected.chips.map(x => `<span class="case-chip">${x}</span>`).join('')}</div>
        <div class="case-mini-grid">${selected.metrics.map(m => `<div class="case-metric"><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>
        <div class="case-actions">
          <a class="case-btn primary" href="#/architecture"><i class="fa-solid fa-diagram-project" aria-hidden="true"></i> ${archBtnLabel}</a>
          <a class="case-btn" href="#/tools?tool=tolerance-tool"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${valBtnLabel}</a>
        </div>
      </article>
      <div class="case-card reveal">
        <div class="case-no">${st[0]}</div>
        <h3 class="case-title case-step-heading">${st[1]}</h3>
        <div class="case-detail">
          <p>${st[2]}</p>
        </div>
        <div class="case-steps">${selected.steps.map((x, i) => `<button type="button" class="case-step ${i === activeCaseStep ? 'active' : ''}" data-case-step="${i}"><span class="case-step-no">${x[0]}</span><span class="case-step-title">${x[1]}</span></button>`).join('')}</div>
      </div>
    </div>`;

  library.innerHTML = `<div class="section-label">${libLabel}</div>
    <div class="case-library-grid">${list.map(c => `<article class="case-library-card ${c.id === activeCaseId ? 'active' : ''}" data-case-id="${c.id}" tabindex="0" role="button"><div class="small">${c.num} / ${c.year}</div><h3>${c.title}</h3><p>${c.summary}</p></article>`).join('')}</div>`;

  feature.querySelectorAll('[data-case-step]').forEach(el => el.addEventListener('click', () => {
    activeCaseStep = Number(el.dataset.caseStep);
    renderCaseStudies();
  }));
  library.querySelectorAll('[data-case-id]').forEach(el => {
    const pick = () => {
      activeCaseId = el.dataset.caseId;
      activeCaseStep = 0;
      renderCaseStudies();
    };
    el.addEventListener('click', pick);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
  });
  reObserve();
}

function initCaseStudies() {
  document.querySelectorAll('[data-case-filter]').forEach(btn => {
    btn.onclick = () => {
      activeCaseFilter = btn.dataset.caseFilter;
      activeCaseStep = 0;
      document.querySelectorAll('[data-case-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderCaseStudies();
    };
  });
  renderCaseStudies();
}

// ─── CNC ARCHITECTURE ───
let archSelectedNode = 'cnc';

function initArchitecture() {
  const canvas = document.getElementById('arch-canvas');
  if (!canvas) return;
  if (canvas.dataset.ready === '1') {
    updateArchitectureDetail(archSelectedNode);
    return;
  }
  canvas.dataset.ready = '1';
  const modes = document.querySelectorAll('.arch-mode');
  modes.forEach(btn => btn.addEventListener('click', () => {
    modes.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    canvas.classList.remove('arch-mode-3', 'arch-mode-4', 'arch-mode-5');
    canvas.classList.add('arch-mode-' + btn.dataset.mode);
  }));
  document.querySelectorAll('.arch-node').forEach(node => {
    const pick = () => {
      archSelectedNode = node.dataset.node;
      document.querySelectorAll('.arch-node').forEach(n => n.classList.remove('selected'));
      node.classList.add('selected');
      updateArchitectureDetail(archSelectedNode);
    };
    node.addEventListener('click', pick);
    node.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
  });
  const first = document.querySelector('.arch-node[data-node="cnc"]');
  if (first) first.classList.add('selected');
  updateArchitectureDetail('cnc');
}

function updateArchitectureDetail(key) {
  const data = architectureNodes[key];
  if (!data) return;
  const lang = currentLanguage === 'en' ? 'en' : 'tr';
  const item = data[lang];
  const title = document.getElementById('arch-detail-title');
  const desc = document.getElementById('arch-detail-desc');
  const specs = document.getElementById('arch-detail-specs');
  if (title) title.textContent = item.title;
  if (desc) desc.textContent = item.desc;
  if (specs) specs.innerHTML = item.specs.map(s => `<div class="arch-spec"><small>${s[0]}</small><strong>${s[1]}</strong></div>`).join('');
}

// ─── ENGINEERING DECISIONS ───
let activeDecisionId = 'axis-layout';
let activeDecisionStep = 0;
let activeDecisionFilter = 'all';

function renderDecisions() {
  const root = document.getElementById('decision-module');
  if (!root) return;
  const list = decisionData[currentLanguage].filter(d => activeDecisionFilter === 'all' || d.cat === activeDecisionFilter);
  if (!list.length) return;
  const selected = list.find(d => d.id === activeDecisionId) || list[0];
  activeDecisionId = selected.id;
  activeDecisionStep = Math.min(activeDecisionStep, selected.steps.length - 1);
  const step = selected.steps[activeDecisionStep];

  const labels = currentLanguage === 'tr'
    ? { all: 'TÜM KARARLAR', alternatives: 'ALTERNATİFLER', matrix: 'KARAR MATRİSİ', criterion: 'KRİTER', basis: 'DEĞERLENDİRME TEMELİ', score: 'SKOR / 10', note: 'KISA YORUM', advantage: 'AVANTAJ', tradeoff: 'DENGE / TAKAS', library: 'KARAR KÜTÜPHANESİ', flow: 'KARAR AKIŞI', verdict: 'MÜHENDİSLİK SONUCU' }
    : { all: 'ALL DECISIONS', alternatives: 'ALTERNATIVES', matrix: 'DECISION MATRIX', criterion: 'CRITERION', basis: 'EVALUATION BASIS', score: 'SCORE / 10', note: 'SHORT COMMENT', advantage: 'ADVANTAGE', tradeoff: 'TRADE-OFF', library: 'DECISION LIBRARY', flow: 'DECISION FLOW', verdict: 'ENGINEERING VERDICT' };

  const catLabel = {
    architecture: currentLanguage === 'tr' ? 'MİMARİ' : 'ARCHITECTURE',
    motion: currentLanguage === 'tr' ? 'HAREKET' : 'MOTION',
    manufacturing: currentLanguage === 'tr' ? 'İMALAT' : 'MANUFACTURING'
  }[selected.cat];

  const altCards = selected.alternatives.map(a => `
    <div class="decision-alt">
      <span class="decision-alt-mark">○</span>
      <div><b>${a.label}</b><span>${a.desc}</span></div>
    </div>`).join('');

  const headCells = selected.alternatives.map(a => `<th>${a.label}</th>`).join('');

  const matrixRows = selected.comparison.map(row => {
    const cells = selected.alternatives.map(a => {
      const val = row.values[a.id];
      const isBest = row.best === a.id;
      return `<td class="${isBest ? 'decision-matrix-best' : ''}">
        <strong>${val.toFixed(1)}</strong>
        ${isBest ? `<small class="decision-best-label">${labels.advantage}</small>` : `<small>${val >= 8.5 ? (currentLanguage === 'tr' ? 'GÜÇLÜ' : 'STRONG') : val >= 7.5 ? (currentLanguage === 'tr' ? 'DENGELİ' : 'BALANCED') : (currentLanguage === 'tr' ? 'TAKAS' : 'TRADE-OFF')}</small>`}
      </td>`;
    }).join('');
    return `<tr>
      <td><strong>${row.criterion}</strong><small>${row.basis}</small></td>
      ${cells}
      <td class="decision-note">${row.note}</td>
    </tr>`;
  }).join('');

  root.innerHTML = `
    <div class="decision-grid">
      <article class="decision-panel decision-main">
        <div class="decision-head">
          <div>
            <div class="decision-no">${selected.num} / ${catLabel}</div>
            <h2 class="decision-title">${selected.title}</h2>
            <p class="decision-context">${selected.summary}</p>
          </div>
          <div class="decision-year">${selected.year}</div>
        </div>

        <div class="decision-tags">${selected.tags.map(t => `<span class="decision-tag">${t}</span>`).join('')}</div>

        <div class="decision-alt-wrap">
          <div class="decision-section-label">${labels.alternatives}</div>
          <div class="decision-alt-grid">${altCards}</div>
        </div>

        <div class="decision-section-label decision-flow-label">${labels.flow}</div>
        <div class="decision-step-list">
          ${selected.steps.map((x, i) => `
            <button type="button" class="decision-step ${i === activeDecisionStep ? 'active' : ''}" data-decision-step="${i}">
              <span class="decision-step-num">${x[0]}</span>
              <span class="decision-step-title">${x[1]}</span>
              <span class="decision-step-score">${x[3]}/10</span>
            </button>`).join('')}
        </div>

        <div class="decision-detail">
          <div class="decision-detail-kicker">${step[1]}</div>
          <h3>${step[1]}</h3>
          <p>${step[2]}</p>
        </div>

        <div class="decision-verdict">
          <div class="decision-verdict-label">${labels.verdict}</div>
          <p>${selected.verdict}</p>
        </div>
      </article>

      <aside class="decision-panel decision-library">
        <div class="decision-library-head">
          <div class="section-label">${labels.library}</div>
        </div>
        <div class="decision-library-grid">
          ${list.map(d => `
            <button type="button" class="decision-card ${d.id === activeDecisionId ? 'active' : ''}" data-decision-id="${d.id}">
              <div class="decision-card-num">${d.num} / ${d.year}</div>
              <h4>${d.title}</h4>
              <p>${d.summary}</p>
              <div class="decision-card-meta"><span>${d.tags[0]}</span><span>${d.alternatives.length} ALT.</span></div>
            </button>`).join('')}
        </div>
      </aside>
    </div>

    <div class="decision-panel decision-matrix-panel">
      <div class="decision-matrix-head">
        <div>
          <div class="section-label">${labels.matrix}</div>
          <h3>${currentLanguage === 'tr' ? 'Her kriterde hangi alternatifin avantajlı olduğu açıkça gösterilir.' : 'The matrix explicitly shows which alternative has the advantage for each criterion.'}</h3>
        </div>
        <div class="decision-matrix-legend"><span class="legend-best"><i class="fa-solid fa-star" aria-hidden="true"></i> ${labels.advantage}</span><span><i class="fa-solid fa-circle" aria-hidden="true"></i> ${labels.tradeoff}</span></div>
      </div>
      <div class="decision-matrix-scroll">
        <table class="decision-table decision-table-v2">
          <thead>
            <tr>
              <th>${labels.criterion}</th>
              ${headCells}
              <th>${labels.note}</th>
            </tr>
          </thead>
          <tbody>${matrixRows}</tbody>
        </table>
      </div>
      <div class="decision-matrix-foot">
        ${currentLanguage === 'tr'
          ? 'Not: Puanlar görsel karar matrisi örneğidir; gerçek makine seçimi yük spektrumu, geometri, dinamik hedefler, üretim hacmi ve doğrulama sonuçlarıyla yeniden hesaplanmalıdır.'
          : 'Note: Scores are illustrative decision-matrix values; the real machine choice should be recalculated from load spectrum, geometry, dynamic targets, production volume and validation results.'}
      </div>
    </div>`;

  root.querySelectorAll('[data-decision-step]').forEach(el => el.onclick = () => {
    activeDecisionStep = Number(el.dataset.decisionStep);
    renderDecisions();
  });
  root.querySelectorAll('[data-decision-id]').forEach(el => el.onclick = () => {
    activeDecisionId = el.dataset.decisionId;
    activeDecisionStep = 0;
    renderDecisions();
  });
  reObserve();
}

function initDecisions() {
  document.querySelectorAll('[data-decision-filter]').forEach(btn => btn.onclick = () => {
    activeDecisionFilter = btn.dataset.decisionFilter;
    activeDecisionStep = 0;
    document.querySelectorAll('[data-decision-filter]').forEach(b => b.classList.toggle('active', b === btn));
    renderDecisions();
  });
  renderDecisions();
}

// ─── PHILOSOPHY ENGINE ───
let activePhilosophy = 0;
function renderPhilosophy() {
  const root = document.getElementById('philosophy-module');
  if (!root) return;
  const data = philosophyData[currentLanguage][activePhilosophy];
  root.innerHTML = `<div class="philosophy-tabs">${philosophyData[currentLanguage].map((d, i) => `<button class="philosophy-tab ${i === activePhilosophy ? 'active' : ''}" data-philosophy="${i}" type="button"><strong>${d.no} / ${d.kicker}</strong><span>${d.title}</span></button>`).join('')}</div><article class="philosophy-detail"><div class="philosophy-detail-top"><div class="philosophy-detail-kicker">${data.kicker}</div><h3>${data.title}</h3><p>${data.text}</p></div><div class="philosophy-stack">${data.cards.map((c, i) => `<div class="philosophy-card"><div class="n">0${i + 1}</div><h4>${c[0]}</h4><p>${c[1]}</p></div>`).join('')}</div></article>`;
  root.querySelectorAll('[data-philosophy]').forEach(btn => btn.onclick = () => {
    activePhilosophy = Number(btn.dataset.philosophy);
    renderPhilosophy();
  });
  reObserve();
}
function initProfile() { renderPhilosophy(); }

// ─── SPA ROUTING SYSTEM ───
function setActiveSuiteTab(suiteKey) {
  document.querySelectorAll('.suite-nav-link').forEach(el => {
    el.classList.toggle('active', el.dataset.suite === suiteKey);
  });
}

function router() {
  const hash = window.location.hash || '#/';

  document.querySelectorAll('.spa-view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-links a, .m-link').forEach(link => link.classList.remove('active-link'));

  if (hash.startsWith('#/lab')) {
    document.getElementById('view-lab')?.classList.add('active');
    document.getElementById('nav-tools')?.classList.add('active-link');
    document.getElementById('m-nav-lab')?.classList.add('active-link');
    setActiveSuiteTab('lab');
    reObserve();
  } else if (hash.startsWith('#/architecture')) {
    document.getElementById('view-architecture')?.classList.add('active');
    document.getElementById('nav-tools')?.classList.add('active-link');
    document.getElementById('m-nav-architecture')?.classList.add('active-link');
    setActiveSuiteTab('architecture');
    initArchitecture();
    reObserve();
  } else if (hash.startsWith('#/cases')) {
    document.getElementById('view-cases')?.classList.add('active');
    document.getElementById('nav-cases')?.classList.add('active-link');
    document.getElementById('m-nav-cases')?.classList.add('active-link');
    initCaseStudies();
    reObserve();
  } else if (hash.startsWith('#/decisions')) {
    document.getElementById('view-decisions')?.classList.add('active');
    document.getElementById('nav-decisions')?.classList.add('active-link');
    document.getElementById('m-nav-decisions')?.classList.add('active-link');
    initDecisions();
    reObserve();
  } else if (hash.startsWith('#/profile')) {
    document.getElementById('view-profile')?.classList.add('active');
    document.getElementById('nav-profile')?.classList.add('active-link');
    document.getElementById('m-nav-profile')?.classList.add('active-link');
    initProfile();
    reObserve();
  } else if (hash.startsWith('#/blog')) {
    document.getElementById('view-blog')?.classList.add('active');
    document.getElementById('nav-blog')?.classList.add('active-link');
    document.getElementById('m-nav-blog')?.classList.add('active-link');
    renderBlogList();
    const urlParams = new URLSearchParams(hash.split('?')[1] || '');
    const articleId = urlParams.get('id');
    if (articleId) {
      loadArticle(articleId, null);
    } else {
      const list = articles[currentLanguage];
      loadArticle(list[0].id, null, true);
    }
  } else if (hash.startsWith('#/tools')) {
    document.getElementById('view-tools')?.classList.add('active');
    document.getElementById('nav-tools')?.classList.add('active-link');
    document.getElementById('m-nav-tools')?.classList.add('active-link');
    setActiveSuiteTab('tools');

    const toolParam = new URLSearchParams(hash.split('?')[1] || '').get('tool');
    if (toolParam) {
      const tab = document.querySelector(`.tool-tab[data-target="t-${toolParam}"]`);
      if (tab) tab.click();
    }

    setTimeout(() => {
      const activePanel = document.querySelector('.tool-panel.active');
      if (!activePanel) {
        const firstTab = document.querySelector('.tool-tab');
        if (firstTab) firstTab.click();
      }
    }, 50);
  } else {
    document.getElementById('view-home')?.classList.add('active');
    document.getElementById('nav-home')?.classList.add('active-link');
    document.getElementById('m-nav-home')?.classList.add('active-link');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', router);
window.addEventListener('load', router);

// ─── MOBILE MENU OVERLAY ───
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

if (mobileMenuBtn && mobileMenuOverlay) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : '';

    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenuOverlay.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  document.querySelectorAll('.m-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (e.target.closest('.m-link') && e.target.closest('[onclick="toggleLanguage()"]')) return;
      mobileMenuOverlay.classList.remove('active');
      document.body.style.overflow = '';
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  });
}

// ─── KNOWLEDGE BASE (BLOG) SIDEBAR & READER ───
function renderBlogList() {
  const blogListContainer = document.getElementById('blog-list-container');
  if (!blogListContainer) return;

  blogListContainer.innerHTML = '';
  const currentHash = window.location.hash;
  const list = articles[currentLanguage];
  const currentId = new URLSearchParams(currentHash.split('?')[1] || '').get('id') || list[0].id;

  list.forEach((article) => {
    const card = document.createElement('a');
    card.href = `#/blog?id=${article.id}`;
    card.className = `blog-card ${currentId === article.id ? 'active' : ''}`;

    card.innerHTML = `
      <div class="blog-meta">
        <span>${article.date}</span>
        <div class="blog-meta-tags"><span>[</span>${article.tags[0]}<span>]</span></div>
      </div>
      <div class="blog-card-title">${article.title}</div>
    `;
    blogListContainer.appendChild(card);
  });
}

function loadArticle(id, cardElement, isInitialLoad = false) {
  const blogReader = document.getElementById('blog-reader');
  if (!blogReader) return;

  document.querySelectorAll('.blog-card').forEach(c => {
    c.classList.remove('active');
    if (c.getAttribute('href') === `#/blog?id=${id}`) c.classList.add('active');
  });

  const list = articles[currentLanguage];
  const article = list.find(a => a.id === id);
  if (!article) return;

  blogReader.classList.add('fade-out');

  setTimeout(() => {
    blogReader.innerHTML = `
      <div class="article-header">
        <h1 class="article-title">${article.title}</h1>
        <div class="article-info">
          <span><i class="fa-solid fa-calendar" aria-hidden="true"></i> ${article.date}</span>
          <span><i class="fa-solid fa-clock" aria-hidden="true"></i> ${article.readTime}</span>
          <span><i class="fa-solid fa-tag" aria-hidden="true"></i> ${article.tags.join(', ')}</span>
        </div>
      </div>
      <div class="prose">${article.content}</div>
    `;

    blogReader.classList.remove('fade-out');

    if (!isInitialLoad && window.innerWidth <= 768) {
      document.querySelector('.blog-content-area')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 180);
}

// ─── SCROLL & INTERSECTION OBSERVER ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    if (el.classList.contains('reveal') || el.classList.contains('reveal-left') || el.classList.contains('reveal-right')) {
      el.classList.add('visible');
    }
    observer.unobserve(el);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -4px 0px' });

function reObserve() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}
window.addEventListener('hashchange', () => setTimeout(reObserve, 80));
setTimeout(reObserve, 80);

// ─── ENGINEERING CALCULATORS TAB SYSTEM ───
document.querySelectorAll('.tool-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target)?.classList.add('active');
  });
});

// ─── VIDEO MODAL ───
function openModal(videoId, startTime = 0) {
  let url = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  if (startTime > 0) url += `&start=${startTime}`;
  const frame = document.getElementById('videoFrame');
  const modal = document.getElementById('videoModal');
  if (frame && modal) {
    frame.src = url;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const frame = document.getElementById('videoFrame');
  const modal = document.getElementById('videoModal');
  if (frame) frame.src = '';
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.getElementById('videoModal')?.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

// Initialize UI & route on load
translateUI();
router();
