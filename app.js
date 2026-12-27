const ICONS = {
  bookOpen: {
    paths: [
      "M12 7v14",
      "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
    ]
  },
  columns: {
    paths: ["M9 3v18", "M15 3v18"],
    rect: true
  },
  penLine: {
    paths: [
      "M12 20h9",
      "M16.376 3.622a1 1 0 0 1 3.002 3.002L8.366 17.636a2 2 0 0 1-.855.506l-3.5 1.02a.5.5 0 0 1-.625-.625l1.02-3.5a2 2 0 0 1 .506-.855z"
    ]
  },
  compass: {
    paths: ["m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"],
    circle: { cx: 12, cy: 12, r: 10 }
  },
  layers: {
    paths: [
      "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",
      "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"
    ]
  },
  bookmark: {
    paths: ["m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"]
  },
  scanText: {
    paths: ["M3 7V5a2 2 0 0 1 2-2h2", "M17 3h2a2 2 0 0 1 2 2v2", "M21 17v2a2 2 0 0 1-2 2h-2", "M7 21H5a2 2 0 0 1-2-2v-2", "M7 8h8", "M7 12h10", "M7 16h6"]
  },
  sparkles: {
    paths: [
      "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      "M20 2v4",
      "M22 4h-4"
    ]
  },
  arrowLeftRight: {
    paths: ["M8 3 4 7l4 4", "M4 7h16", "m16 21 4-4-4-4", "M20 17H4"]
  },
  printer: {
    paths: [
      "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      "M6 9V3h12v6",
      "M6 14h12v7H6z"
    ]
  },
  search: {
    paths: ["m21 21-4.34-4.34"],
    circle: { cx: 11, cy: 11, r: 8 }
  },
  copy: {
    paths: [],
    rect: true,
    extra: ["M8 8h12v12H8z", "M4 16V4h12"]
  },
  check: {
    paths: ["M20 6 9 17l-5-5"]
  },
  clock: {
    paths: ["M12 6v6l4 2"],
    circle: { cx: 12, cy: 12, r: 10 }
  },
  target: {
    paths: [],
    circle: { cx: 12, cy: 12, r: 10 },
    extra: ["M12 2v4", "M12 18v4", "M2 12h4", "M18 12h4"],
    circle2: { cx: 12, cy: 12, r: 6 },
    circle3: { cx: 12, cy: 12, r: 2 }
  },
  listChecks: {
    paths: ["m3 17 2 2 4-4", "m3 7 2 2 4-4", "M13 6h8", "M13 12h8", "M13 18h8"]
  },
  quote: {
    paths: [
      "M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z",
      "M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
    ]
  },
  sliders: {
    paths: ["M4 21v-7", "M4 10V3", "M12 21v-9", "M12 8V3", "M20 21v-5", "M20 12V3", "M1 14h6", "M9 8h6", "M17 16h6"]
  },
  repeat: {
    paths: ["m17 2 4 4-4 4", "M3 11v-1a4 4 0 0 1 4-4h14", "m7 22-4-4 4-4", "M21 13v1a4 4 0 0 1-4 4H3"]
  },
  users: {
    paths: [
      "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
      "M16 3.128a4 4 0 0 1 0 7.744",
      "M22 21v-2a4 4 0 0 0-3-3.87"
    ],
    circle: { cx: 9, cy: 7, r: 4 }
  }
};

function icon(name, size = 18) {
  const spec = ICONS[name] || ICONS.bookOpen;
  const rect = spec.rect ? `<rect width="18" height="18" x="3" y="3" rx="2"></rect>` : "";
  const extras = (spec.extra || []).map((path) => `<path d="${path}"></path>`).join("");
  const circle = spec.circle ? `<circle cx="${spec.circle.cx}" cy="${spec.circle.cy}" r="${spec.circle.r}"></circle>` : "";
  const circle2 = spec.circle2 ? `<circle cx="${spec.circle2.cx}" cy="${spec.circle2.cy}" r="${spec.circle2.r}"></circle>` : "";
  const circle3 = spec.circle3 ? `<circle cx="${spec.circle3.cx}" cy="${spec.circle3.cy}" r="${spec.circle3.r}"></circle>` : "";
  const paths = spec.paths.map((path) => `<path d="${path}"></path>`).join("");
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${rect}${extras}${paths}${circle}${circle2}${circle3}</svg>`;
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const SECTION_MAP = {
  home: [
    { id: "home-start", label: "Start", icon: "house" }
  ],
  compare: [
    { id: "compare-map", label: "Overview", icon: "compass" },
    { id: "relationship-graph", label: "Relationship graph", icon: "arrowLeftRight" },
    { id: "comparison-lenses", label: "Comparisons", icon: "layers" },
    { id: "technique-crosswalk", label: "Technique links", icon: "scanText" },
    { id: "pair-routes", label: "Pairings", icon: "arrowLeftRight" }
  ],
  book: [
    { id: "overview", label: "Overview", icon: "compass" },
    { id: "evidence", label: "Plot & evidence", icon: "layers" },
    { id: "characters", label: "Characters", icon: "users" },
    { id: "quotes", label: "Quotes", icon: "quote" },
    { id: "motifs", label: "Motifs", icon: "bookmark" },
    { id: "techniques", label: "Techniques", icon: "scanText" },
    { id: "themes", label: "Themes", icon: "sparkles" },
    { id: "compare-next", label: "Connections", icon: "arrowLeftRight" }
  ],
  paper2: [
    { id: "paper2-frame", label: "Requirements", icon: "target" },
    { id: "question-decoder", label: "Question", icon: "search" },
    { id: "question-adaptation", label: "Adaptation", icon: "repeat" },
    { id: "planning-sheet", label: "Planning", icon: "layers" },
    { id: "thesis-lab", label: "Thesis", icon: "quote" },
    { id: "paragraph-engine", label: "Paragraph", icon: "repeat" },
    { id: "phrasebank", label: "Vocabulary", icon: "sparkles" },
    { id: "question-bank", label: "Questions", icon: "listChecks" },
    { id: "checklist", label: "Checklist", icon: "check" }
  ]
};

const BOOK_PAIRS = {
  persepolis: ["pg", "pk"],
  godot: ["pg", "gk"],
  kitchen: ["pk", "gk"]
};

const PAIR_BOOK_IDS = {
  pg: ["persepolis", "godot"],
  pk: ["persepolis", "kitchen"],
  gk: ["godot", "kitchen"]
};

const SAMPLE_DECODE = {
  question: "How and to what effect do two writers use ordinary objects to explore larger conflicts?",
  command: "Compare and analyse how effects are created",
  focus: "Ordinary objects and larger conflicts",
  qualifier: "Use two works, and explain effects",
  relation: "Similar function, different consequences"
};

const state = {
  view: "home",
  section: "home-start",
  lensPair: "all",
  pair: "pg",
  adaptCase: "",
  adaptAngle: 0,
  quotesHidden: false,
  revealedQuotes: [],
  expandedQuoteLinks: [],
  phraseCategory: "All",
  phraseSearch: ""
};

const navRoot = document.getElementById("primaryNav");
const mobileNav = document.getElementById("mobileNav");
const mobileSectionNav = document.getElementById("mobileSectionNav");
const viewRoot = document.getElementById("view");

function sectionListForView(view) {
  if (view === "home") return SECTION_MAP.home;
  if (view === "compare") return SECTION_MAP.compare;
  if (view === "paper2") return SECTION_MAP.paper2;
  return SECTION_MAP.book;
}

function isActiveSection(view, section) {
  return state.view === view && state.section === section;
}

function navSubButton(view, section, label, iconName) {
  return `
    <button class="nav-sub ${isActiveSection(view, section) ? "active" : ""}" type="button" data-view="${view}" data-section="${section}">
      ${icon(iconName, 15)}
      <span>${esc(label)}</span>
    </button>
  `;
}

function renderNavigation() {
  const dashboardGroup = `
    <div class="nav-cluster dashboard-cluster">
      <button class="nav-main ${state.view === "home" ? "active" : ""}" type="button" data-view="home" data-section="home-start">
        <span class="nav-icon">${icon("house", 20)}</span>
        <span>
          <strong>Study dashboard</strong>
          <small>Text review and connection review</small>
        </span>
      </button>
    </div>
  `;

  const compareGroup = `
    <div class="nav-cluster">
      <button class="nav-main ${state.view === "compare" ? "active" : ""}" type="button" data-view="compare" data-section="compare-map">
        <span class="nav-icon">${icon("columns", 20)}</span>
        <span>
          <strong>Connection review</strong>
          <small>Graph, topics, and evidence links</small>
        </span>
      </button>
      <div class="nav-children">
        ${SECTION_MAP.compare.map((item) => navSubButton("compare", item.id, item.label, item.icon)).join("")}
      </div>
    </div>
  `;

  const bookGroups = BOOK_ORDER.map((id) => {
    const book = BOOKS[id];
    return `
      <div class="nav-cluster">
        <button class="nav-main book-main ${state.view === id ? "active" : ""}" type="button" data-view="${id}" data-section="overview">
          <img src="${book.cover}" alt="" />
          <span>
            <strong>${esc(book.short)}</strong>
            <small>${esc(book.genre)}</small>
          </span>
        </button>
        <div class="nav-children">
          ${SECTION_MAP.book.map((item) => navSubButton(id, item.id, item.label, item.icon)).join("")}
        </div>
      </div>
    `;
  }).join("");

  const paperGroup = `
    <div class="nav-cluster">
      <button class="nav-main ${state.view === "paper2" ? "active" : ""}" type="button" data-view="paper2" data-section="paper2-frame">
        <span class="nav-icon">${icon("penLine", 20)}</span>
        <span>
          <strong>Paper 2 essay</strong>
          <small>Structure, thesis, vocabulary</small>
        </span>
      </button>
      <div class="nav-children">
        ${SECTION_MAP.paper2.map((item) => navSubButton("paper2", item.id, item.label, item.icon)).join("")}
      </div>
    </div>
  `;

  navRoot.innerHTML = `
    ${dashboardGroup}
    <div class="nav-section-label">Review connections</div>
    ${compareGroup}
    <div class="nav-section-label">Review each text</div>
    ${bookGroups}
    <div class="nav-section-label">Write and adapt</div>
    ${paperGroup}
  `;

  const tabItems = [
    { id: "home", label: "Home", icon: "house" },
    { id: "compare", label: "Connections", icon: "columns" },
    ...BOOK_ORDER.map((id) => ({ id, label: BOOKS[id].short, icon: "bookOpen" })),
    { id: "paper2", label: "Paper 2", icon: "penLine" }
  ];

  mobileNav.innerHTML = tabItems
    .map(
      (item) => `
        <button class="mobile-tab ${state.view === item.id ? "active" : ""}" type="button" data-view="${item.id}" data-section="${sectionListForView(item.id)[0].id}">
          ${icon(item.icon, 16)}
          ${esc(item.label)}
        </button>
      `
    )
    .join("");

  mobileSectionNav.innerHTML = sectionListForView(state.view)
    .map(
      (item) => `
        <button class="mobile-section-button ${state.section === item.id ? "active" : ""}" type="button" data-view="${state.view}" data-section="${item.id}">
          ${esc(item.label)}
        </button>
      `
    )
    .join("");
}

function pageIntro(eyebrow, title, description, iconName, meta = []) {
  return `
    <header class="page-intro">
      <div class="page-intro-copy">
        <div class="eyebrow">${icon(iconName, 16)} ${esc(eyebrow)}</div>
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
      ${
        meta.length
          ? `<dl class="intro-meta">${meta
              .map(
                (item) => {
                  const [term, value, view, section] = Array.isArray(item)
                    ? item
                    : [item.term, item.value, item.view || "", item.section || ""];
                  if (view) {
                    return `
                      <button class="intro-meta-item clickable" type="button" data-view="${view}" data-section="${section}">
                        <dt>${esc(term)}</dt>
                        <dd>${esc(value)}</dd>
                      </button>
                    `;
                  }
                  return `
                    <div class="intro-meta-item">
                      <dt>${esc(term)}</dt>
                      <dd>${esc(value)}</dd>
                    </div>
                  `;
                }
              )
              .join("")}</dl>`
          : ""
      }
    </header>
  `;
}

function renderHome() {
  const totalQuotes = BOOK_ORDER.reduce((sum, id) => sum + QUOTE_BANKS[id].length, 0);
  return `
    ${pageIntro(
      "Study dashboard",
      "Review the texts. Review the connections.",
      "Use one track to learn content, evidence, characters, and quotations. Use the other to compare methods, evidence, and arguments across works.",
      "house",
      [
        ["Text guides", "3"],
        ["Quotation cards", String(totalQuotes)],
        ["Comparison pairings", "3"],
        ["Paper 2 tools", "9"]
      ]
    )}
    <div class="content-shell home-shell" id="home-start">
      <section class="home-track">
        <div class="home-track-heading">
          <span class="home-track-number">01</span>
          <div>
            <span class="section-kicker">${icon("bookOpen", 15)} Text review</span>
            <h2>Learn each text in detail</h2>
            <p>Plot sequence, characters, themes, motifs, techniques, and original-text quotations.</p>
          </div>
        </div>
        <div class="home-book-grid">
          ${BOOK_ORDER.map((id) => {
            const book = BOOKS[id];
            return `
              <article class="home-book-card" style="--book-accent:${book.accent};--book-tint:${book.tint}">
                <div class="home-book-head">
                  <img src="${book.cover}" alt="${esc(book.title)} cover" />
                  <div>
                    <span class="micro-label">${esc(book.genre)}</span>
                    <h3>${esc(book.short)}</h3>
                    <p>${esc(book.author)}</p>
                  </div>
                </div>
                <p class="home-book-claim">${esc(book.overview.thesis)}</p>
                <div class="home-book-stats">
                  <span><b>${book.evidence.length}</b> key scenes</span>
                  <span><b>${book.planning.characters.length}</b> characters</span>
                  <span><b>${book.themes.length}</b> themes</span>
                  <span><b>${QUOTE_BANKS[id].length}</b> quotations</span>
                </div>
                <div class="home-book-actions">
                  <button class="solid-button" type="button" data-view="${id}" data-section="overview">Overview</button>
                  <button class="ghost-button" type="button" data-view="${id}" data-section="evidence">Plot & evidence</button>
                  <button class="ghost-button" type="button" data-view="${id}" data-section="characters">Characters</button>
                  <button class="ghost-button" type="button" data-view="${id}" data-section="quotes">Quotes</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>

      <section class="home-track home-connections-track">
        <div class="home-track-heading">
          <span class="home-track-number">02</span>
          <div>
            <span class="section-kicker">${icon("columns", 15)} Connection review</span>
            <h2>Compare evidence and build arguments</h2>
            <p>Start with a pairing, inspect the relationship graph, open topic comparisons, or adapt the same evidence to a new question.</p>
          </div>
        </div>
        <div class="home-connection-grid">
          ${PAIRS.map(
            (pair) => {
              const relation = RELATIONSHIP_PAIRS[pair.id];
              return `
                <article class="home-connection-card">
                  <span class="micro-label">${esc(pair.short)}</span>
                  <h3>${esc(pair.headline)}</h3>
                  <p class="home-fit">${esc(relation.fit)}</p>
                  <p>${esc(relation.shared)}</p>
                  <div class="home-topic-list">
                    ${relation.bestFor.slice(0, 4).map((topic) => `<span>${esc(topic)}</span>`).join("")}
                  </div>
                  <div class="home-connection-actions">
                    <button class="solid-button" type="button" data-open-graph="${pair.id}">Graph & evidence</button>
                    <button class="ghost-button" type="button" data-open-comparisons="${pair.id}">Topic comparisons</button>
                    <button class="ghost-button" type="button" data-open-adapt="${pair.id}">Adapt to questions</button>
                  </div>
                </article>
              `;
            }
          ).join("")}
        </div>
      </section>

      <section class="home-paper-strip">
        <div>
          <span class="section-kicker">${icon("penLine", 15)} Paper 2</span>
          <h2>Turn review into an essay</h2>
          <p>Plan the two texts, shape the question, and check the argument.</p>
        </div>
        <div class="home-paper-actions">
          <button class="ghost-button" type="button" data-view="paper2" data-section="planning-sheet">Text planning</button>
          <button class="ghost-button" type="button" data-view="paper2" data-section="question-adaptation">Question adaptation</button>
          <button class="ghost-button" type="button" data-view="paper2" data-section="thesis-lab">Thesis statements</button>
          <button class="ghost-button" type="button" data-view="paper2" data-section="checklist">Essay checklist</button>
        </div>
      </section>
    </div>
  `;
}

function sectionHeading(kicker, title, description, iconName) {
  return `
    <div class="section-heading">
      <div>
        <span class="section-kicker">${icon(iconName, 15)} ${esc(kicker)}</span>
        <h2>${esc(title)}</h2>
        <p>${esc(description)}</p>
      </div>
    </div>
  `;
}

function copyButton(text, label = "Copy sentence") {
  return `
    <button class="copy-button" type="button" data-copy="${esc(text)}">
      ${icon("copy", 15)}
      <span>${esc(label)}</span>
    </button>
  `;
}

function bookCell(bookId, move, extraClass = "") {
  const book = BOOKS[bookId];
  return `
    <article class="lens-book ${extraClass}" style="--book-accent:${book.accent};--book-tint:${book.tint}">
      <div class="book-cell-heading">
        <span class="book-dot" style="background:${book.accent}"></span>
        <strong>${esc(book.short)}</strong>
      </div>
      <dl class="move-detail">
        <div>
          <dt>Choice</dt>
          <dd>${esc(move.choice)}</dd>
        </div>
        <div>
          <dt>Evidence</dt>
          <dd>${esc(move.evidence)}</dd>
        </div>
        <div>
          <dt>Effect</dt>
          <dd>${esc(move.effect)}</dd>
        </div>
      </dl>
    </article>
  `;
}

function renderCompareMap() {
  const glanceRows = [
    {
      label: "Form",
      section: "overview",
      compareSection: "comparison-lenses",
      values: ["Graphic memoir", "Two-act tragicomedy", "Two-part lyrical novella"]
    },
    {
      label: "Narrator",
      section: "techniques",
      compareSection: "technique-crosswalk",
      values: ["Adult Marjane frames the child", "No narrator, so dialogue and action carry perspective", "Mikage's shaped first-person voice"]
    },
    {
      label: "Structure",
      section: "overview",
      compareSection: "technique-crosswalk",
      values: ["Episodic chapters and framing returns", "Acts repeat with unstable difference", "'Full Moon' repeats loss with new agency"]
    },
    {
      label: "Power",
      section: "themes",
      compareSection: "comparison-lenses",
      values: ["State regulation and class", "Relational mastery and dependence", "Gender scripts, violence, and dependence"]
    },
    {
      label: "Memory",
      section: "themes",
      compareSection: "comparison-lenses",
      values: ["Counter-history and retrospective irony", "Forgetting and recursive time", "Sensory recall and shared dream"]
    },
    {
      label: "Ritual",
      section: "themes",
      compareSection: "comparison-lenses",
      values: ["Framing returns expose patterns", "Habit fills time and deadens action", "Domestic rhythm can become care"]
    }
  ];

  return `
    <section class="page-section" id="compare-map">
      ${sectionHeading("Texts", "Text overview and comparison table", "Publication context, narrative form, central concerns, and points of comparison.", "compass")}

      <div class="book-overview-grid">
        ${BOOK_ORDER.map((id) => {
          const book = BOOKS[id];
          return `
            <article class="book-overview clickable-card" style="--book-accent:${book.accent};--book-tint:${book.tint}" role="button" tabindex="0" data-view="${id}" data-section="overview" aria-label="Open ${esc(book.short)} text guide" data-search>
              <div class="book-overview-top">
                <img src="${book.cover}" alt="${esc(book.title)} cover" />
                <div>
                  <span class="micro-label">${esc(book.genre)}</span>
                  <h3>${esc(book.short)}</h3>
                  <p>${esc(book.author)}</p>
                </div>
              </div>
              <p class="overview-thesis">${esc(book.overview.thesis)}</p>
              <span class="text-link">
                Open text guide ${icon("arrowLeftRight", 15)}
              </span>
            </article>
          `;
        }).join("")}
      </div>

      <div class="table-shell">
        <table class="comparison-table">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              ${BOOK_ORDER
                .map(
                  (id) => `
                    <th class="table-book-head" scope="col">
                      <button class="table-head-button" type="button" data-view="${id}" data-section="overview">
                        <span class="book-dot" style="background:${BOOKS[id].accent}"></span>
                        ${esc(BOOKS[id].short)}
                      </button>
                    </th>
                  `
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${glanceRows
              .map(
                (row) => `
                  <tr>
                    <th scope="row">
                      <button class="table-row-button" type="button" data-view="compare" data-section="${row.compareSection}">
                        ${esc(row.label)}
                      </button>
                    </th>
                    ${row.values
                      .map(
                        (value, index) => {
                          const bookId = BOOK_ORDER[index];
                          return `
                            <td class="table-link-cell">
                              <button class="table-cell-button" type="button" data-view="${bookId}" data-section="${row.section}" aria-label="Open ${esc(BOOKS[bookId].short)} ${esc(row.label)}">
                                <span>${esc(value)}</span>
                                ${icon("arrowLeftRight", 14)}
                              </button>
                            </td>
                          `;
                        }
                      )
                      .join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderRelationshipGraph() {
  const pairId = RELATIONSHIP_PAIRS[state.pair] ? state.pair : "pg";
  const pair = RELATIONSHIP_PAIRS[pairId];
  const pairBooks = PAIR_BOOK_IDS[pairId];
  const ratingLabel = (score) => {
    if (score >= 5) return "Very strong";
    if (score === 4) return "Strong";
    if (score === 3) return "Workable";
    return "Limited";
  };
  const ratingDots = (score) =>
    [1, 2, 3, 4, 5].map((value) => `<span class="${value <= score ? "on" : ""}"></span>`).join("");

  return `
    <section class="page-section" id="relationship-graph">
      ${sectionHeading("Relationship graph", "How the three texts connect", "Edge labels identify the strongest shared concerns. Select an edge to see the pairing's main similarity, difference, and essay range.", "arrowLeftRight")}

      <div class="relationship-graph-shell">
        <svg class="relationship-graph" viewBox="0 0 1000 640" role="img" aria-label="Relationship graph connecting Persepolis, Waiting for Godot, and Kitchen">
          <defs>
            <clipPath id="graphClipPersepolis"><rect x="145" y="70" width="92" height="124" rx="5"></rect></clipPath>
            <clipPath id="graphClipGodot"><rect x="763" y="70" width="92" height="124" rx="5"></rect></clipPath>
            <clipPath id="graphClipKitchen"><rect x="454" y="430" width="92" height="124" rx="5"></rect></clipPath>
          </defs>

          <g class="graph-edge ${pairId === "pg" ? "active" : ""}" data-graph-pair="pg" role="button" tabindex="0" aria-label="Compare Persepolis and Waiting for Godot">
            <line class="graph-line pg" x1="248" y1="132" x2="752" y2="132"></line>
            <rect class="graph-label-bg" x="365" y="106" width="270" height="48" rx="24"></rect>
            <text class="graph-label" x="500" y="135">Power / memory / form</text>
          </g>

          <g class="graph-edge ${pairId === "pk" ? "active" : ""}" data-graph-pair="pk" role="button" tabindex="0" aria-label="Compare Persepolis and Kitchen">
            <line class="graph-line pk" x1="225" y1="188" x2="452" y2="432"></line>
            <rect class="graph-label-bg" x="112" y="310" width="280" height="48" rx="24"></rect>
            <text class="graph-label" x="252" y="339">Memory / objects / home</text>
          </g>

          <g class="graph-edge ${pairId === "gk" ? "active" : ""}" data-graph-pair="gk" role="button" tabindex="0" aria-label="Compare Waiting for Godot and Kitchen">
            <line class="graph-line gk" x1="775" y1="188" x2="548" y2="432"></line>
            <rect class="graph-label-bg" x="608" y="310" width="304" height="48" rx="24"></rect>
            <text class="graph-label" x="760" y="339">Trauma / companionship / ritual</text>
          </g>

          <g class="graph-center">
            <circle cx="500" cy="292" r="66"></circle>
            <text x="500" y="283">All three</text>
            <text class="graph-center-sub" x="500" y="303">identity / suffering</text>
            <text class="graph-center-sub" x="500" y="319">time / form</text>
          </g>

          <g class="graph-node persepolis" data-view="persepolis" data-section="overview" role="button" tabindex="0" aria-label="Open Persepolis text guide">
            <rect x="137" y="62" width="108" height="140" rx="8"></rect>
            <image href="${BOOKS.persepolis.cover}" x="145" y="70" width="92" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#graphClipPersepolis)"></image>
            <text class="graph-node-title" x="191" y="222">Persepolis</text>
            <text class="graph-node-sub" x="191" y="240">Graphic memoir</text>
          </g>

          <g class="graph-node godot" data-view="godot" data-section="overview" role="button" tabindex="0" aria-label="Open Waiting for Godot text guide">
            <rect x="755" y="62" width="108" height="140" rx="8"></rect>
            <image href="${BOOKS.godot.cover}" x="763" y="70" width="92" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#graphClipGodot)"></image>
            <text class="graph-node-title" x="809" y="222">Waiting for Godot</text>
            <text class="graph-node-sub" x="809" y="240">Tragicomedy</text>
          </g>

          <g class="graph-node kitchen" data-view="kitchen" data-section="overview" role="button" tabindex="0" aria-label="Open Kitchen text guide">
            <rect x="446" y="422" width="108" height="140" rx="8"></rect>
            <image href="${BOOKS.kitchen.cover}" x="454" y="430" width="92" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#graphClipKitchen)"></image>
            <text class="graph-node-title" x="500" y="592">Kitchen</text>
            <text class="graph-node-sub" x="500" y="610">Lyrical novella</text>
          </g>
        </svg>
      </div>

      <article class="relationship-detail">
        <div class="relationship-detail-head">
          <div>
            <span class="micro-label">Selected pairing</span>
            <h3>${esc(pair.label)}</h3>
            <p class="relationship-fit">${esc(pair.fit)}</p>
          </div>
          <div class="relationship-head-actions">
            <button class="solid-button" type="button" data-open-pair="${pairId}">
              ${icon("arrowLeftRight", 16)} Open pairing
            </button>
            <button class="ghost-button" type="button" data-open-comparisons="${pairId}">
              ${icon("layers", 16)} Topic comparisons
            </button>
            <button class="ghost-button" type="button" data-open-adapt="${pairId}">
              ${icon("repeat", 16)} Adapt to questions
            </button>
          </div>
        </div>

        <div class="relationship-detail-grid">
          <div>
            <span class="micro-label">Shared ground</span>
            <p>${esc(pair.shared)}</p>
          </div>
          <div>
            <span class="micro-label">Main difference</span>
            <p>${esc(pair.difference)}</p>
          </div>
          <div>
            <span class="micro-label">Strongest question areas</span>
            <ul class="relationship-topic-list">
              ${pair.bestFor.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="relationship-thesis">
          <span class="micro-label">Thesis direction</span>
          <blockquote>${esc(pair.thesis)}</blockquote>
          ${copyButton(pair.thesis, "Copy thesis")}
        </div>
      </article>

      <div class="relationship-coverage">
        <div class="relationship-subheading">
          <div>
            <span class="micro-label">Question fit</span>
            <h3>Pair coverage by topic</h3>
          </div>
          <p>Five markers indicate the strongest preparation route. Select any score or column heading to change the pairing.</p>
        </div>
        <div class="coverage-matrix" role="table" aria-label="Comparison of pairing strength by topic">
          <div class="coverage-row coverage-head" role="row">
            <div role="columnheader">Question area</div>
            ${PAIRS.map(
              (item) => `
                <button class="coverage-pair-head ${item.id === pairId ? "active" : ""}" type="button" role="columnheader" data-graph-pair="${item.id}">
                  ${esc(item.short)}
                </button>
              `
            ).join("")}
          </div>
          ${RELATIONSHIP_DIMENSIONS.map(
            ([dimension, label]) => `
              <div class="coverage-row" role="row">
                <div class="coverage-topic" role="rowheader">${esc(label)}</div>
                ${PAIRS.map((item) => {
                  const score = RELATIONSHIP_PAIRS[item.id].coverage[dimension];
                  return `
                    <button class="coverage-cell ${item.id === pairId ? "active" : ""}" type="button" role="cell" data-graph-pair="${item.id}" aria-label="${esc(item.short)}, ${esc(label)}: ${score} out of 5, ${ratingLabel(score)}">
                      <span class="coverage-dots" aria-hidden="true">${ratingDots(score)}</span>
                      <span class="coverage-word">${ratingLabel(score)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            `
          ).join("")}
        </div>
      </div>

      <div class="relationship-connections">
        <div class="relationship-subheading">
          <div>
            <span class="micro-label">Evidence map</span>
            <h3>Four textual connections in ${esc(pair.label)}</h3>
          </div>
          <p>Each connection pairs specific evidence with an explicit analytical bridge that can be developed into a body paragraph.</p>
        </div>
        <div class="connection-list">
          ${pair.connections
            .map(
              (connection, index) => `
                <article class="connection-card">
                  <div class="connection-head">
                    <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                    <h4>${esc(connection.label)}</h4>
                  </div>
                  <div class="connection-evidence-grid">
                    <div class="connection-source" style="--book-accent:${BOOKS[pairBooks[0]].accent}">
                      <span class="micro-label">${esc(BOOKS[pairBooks[0]].short)}</span>
                      <p>${esc(connection.a)}</p>
                      <button class="text-link" type="button" data-view="${pairBooks[0]}" data-section="quotes">
                        Open quotation bank ${icon("arrowLeftRight", 14)}
                      </button>
                    </div>
                    <div class="connection-source" style="--book-accent:${BOOKS[pairBooks[1]].accent}">
                      <span class="micro-label">${esc(BOOKS[pairBooks[1]].short)}</span>
                      <p>${esc(connection.b)}</p>
                      <button class="text-link" type="button" data-view="${pairBooks[1]}" data-section="quotes">
                        Open quotation bank ${icon("arrowLeftRight", 14)}
                      </button>
                    </div>
                  </div>
                  <div class="connection-bridge">
                    <strong>Analytical bridge:</strong> ${esc(connection.bridge)}
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function selectedLensBooks() {
  if (state.lensPair === "all") return BOOK_ORDER;
  return PAIR_BOOK_IDS[state.lensPair];
}

function lensThesis(lens) {
  if (state.lensPair === "all") return lens.thesis;
  return PAIRS.find((pair) => pair.id === state.lensPair)?.claim || lens.thesis;
}

function renderComparisonLenses() {
  const visibleBooks = selectedLensBooks();
  const filters = [
    ["all", "All three"],
    ["pg", "Persepolis + Godot"],
    ["pk", "Persepolis + Kitchen"],
    ["gk", "Godot + Kitchen"]
  ];

  return `
    <section class="page-section" id="comparison-lenses">
      ${sectionHeading("Comparison", "Thematic and formal comparisons", "Shared concerns, textual evidence, authorial methods, and key differences across the works.", "layers")}

      <div class="filter-row" aria-label="Filter comparison lenses">
        <span class="filter-label">${icon("sliders", 15)} Pairing</span>
        ${filters
          .map(
            ([id, label]) => `
              <button class="filter-button ${state.lensPair === id ? "active" : ""}" type="button" data-lens-pair="${id}" aria-pressed="${state.lensPair === id}">
                ${esc(label)}
              </button>
            `
          )
          .join("")}
      </div>

      <div class="lens-list">
        ${LENSES.map(
          (lens, index) => `
            <article class="lens-card" id="lens-${lens.id}" data-search>
              <div class="lens-card-top">
                <div>
                  <span class="index-label">Comparison ${String(index + 1).padStart(2, "0")}</span>
                  <h3>${esc(lens.label)}</h3>
                </div>
                <span class="lens-count">${visibleBooks.length === 3 ? "Three texts" : "Two texts"}</span>
              </div>

              <div class="shared-ground">
                <span class="micro-label">Shared concern</span>
                <p>${esc(lens.shared)}</p>
              </div>

              <div class="lens-books cols-${visibleBooks.length}">
                ${visibleBooks.map((bookId) => bookCell(bookId, lens.moves[bookId])).join("")}
              </div>

              <div class="lens-synthesis">
                <div>
                  <span class="micro-label">Main difference</span>
                  <p>${esc(lens.difference)}</p>
                </div>
                <blockquote>
                  <span class="micro-label">Comparative thesis</span>
                  <p>${esc(lensThesis(lens))}</p>
                </blockquote>
                ${copyButton(lensThesis(lens), "Copy thesis")}
              </div>

              <div class="caution-line">
                <strong>Qualification:</strong> ${esc(lens.caution)}
              </div>
            </article>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function renderTechniqueCrosswalk() {
  return `
    <section class="page-section" id="technique-crosswalk">
      ${sectionHeading("Methods", "Technique comparison", "How the same formal technique functions differently in each text.", "scanText")}

      <div class="crosswalk-list">
        ${CROSSWALK.map(
          (row, index) => `
            <article class="crosswalk-row" data-search>
              <div class="crosswalk-heading">
                <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>${esc(row.technique)}</h3>
                  <p>${esc(row.function)}</p>
                </div>
              </div>
              <div class="crosswalk-books">
                ${["persepolis", "godot", "kitchen"]
                  .map((id) => {
                    const book = BOOKS[id];
                    return `
                      <div class="crosswalk-cell" style="--book-accent:${book.accent}">
                        <span>${esc(book.short)}</span>
                        <p>${esc(row[id])}</p>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </article>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function renderPairRoutes() {
  const pair = PAIRS.find((item) => item.id === state.pair) || PAIRS[0];
  return `
    <section class="page-section" id="pair-routes">
      ${sectionHeading("Pairings", "Text pairings", "Common ground, differences, and thesis directions for each Paper 2 pairing.", "arrowLeftRight")}

      <div class="pair-tabs" role="tablist" aria-label="Choose a text pairing">
        ${PAIRS.map(
          (item) => `
            <button class="pair-tab ${item.id === pair.id ? "active" : ""}" type="button" role="tab" aria-selected="${item.id === pair.id}" data-pair-route="${item.id}">
              <span>${esc(item.short)}</span>
              <small>${esc(item.label)}</small>
            </button>
          `
        ).join("")}
      </div>

      <article class="pair-panel">
        <div class="pair-panel-intro">
          <span class="micro-label">${esc(pair.short)}</span>
          <h3>${esc(pair.headline)}</h3>
          <p>${esc(pair.chooseWhen)}</p>
        </div>

        <div class="pair-thesis-block">
          <span class="micro-label">Comparative thesis</span>
          <blockquote>${esc(pair.claim)}</blockquote>
          ${copyButton(pair.claim, "Copy thesis")}
        </div>

        <div class="pair-contrast">
          <span class="micro-label">Main contrast</span>
          <p>${esc(pair.contrast)}</p>
        </div>

        <div class="pair-moves-grid">
          ${pair.moves
            .map(
              (move, index) => `
                <article class="pair-move">
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                  <h4>${esc(move.point)}</h4>
                  <p>${esc(move.relation)}</p>
                </article>
              `
            )
            .join("")}
        </div>

        <div class="pitfall-panel">
          <strong>${icon("target", 17)} Limitations</strong>
          <ul>
            ${pair.pitfalls.map((pitfall) => `<li>${esc(pitfall)}</li>`).join("")}
          </ul>
        </div>
      </article>
    </section>
  `;
}

function renderCompare() {
  viewRoot.innerHTML = `
    ${pageIntro(
      "Comparative overview",
      "Persepolis, Waiting for Godot, and Kitchen",
      "Comparative study of form, narrative voice, power, memory, identity, and ritual in three IB English A HL texts.",
      "columns",
      [
        { term: "Texts", value: "3", view: "compare", section: "compare-map" },
        { term: "Comparative themes", value: "8", view: "compare", section: "comparison-lenses" },
        { term: "Technique links", value: "8", view: "compare", section: "technique-crosswalk" },
        { term: "Text pairings", value: "3", view: "compare", section: "pair-routes" }
      ]
    )}
    <div class="content-shell">
      ${renderCompareMap()}
      ${renderRelationshipGraph()}
      ${renderComparisonLenses()}
      ${renderTechniqueCrosswalk()}
      ${renderPairRoutes()}
      <p class="source-note">Sources: class notes, LitCharts guides, ManageBac Paper 2 handouts, and the comparative study guide. Page references follow class editions where confirmed.</p>
    </div>
  `;
}

function renderBookBanner(book) {
  return `
    <header class="book-banner" style="--book-accent:${book.accent};--book-tint:${book.tint}">
      <div class="book-banner-inner">
        <div class="book-cover-wrap">
          <img src="${book.cover}" alt="${esc(book.title)} cover" />
        </div>
        <div class="book-banner-copy">
          <div class="eyebrow">${icon("bookOpen", 16)} Text guide / ${esc(book.genre)}</div>
          <h1>${esc(book.title)}</h1>
          <p class="book-author">${esc(book.author)}</p>
          <p class="book-tagline">${esc(book.tagline)}</p>
          <div class="banner-actions">
            <button class="solid-button" type="button" data-view="compare" data-section="comparison-lenses">
              ${icon("layers", 16)} Comparative connections
            </button>
            <button class="ghost-button" type="button" data-view="paper2" data-section="thesis-lab">
              ${icon("penLine", 16)} Thesis statements
            </button>
          </div>
        </div>
      </div>
      <dl class="identity-grid">
        ${book.identity
          .map(
            ([term, value]) => `
              <div>
                <dt>${esc(term)}</dt>
                <dd>${esc(value)}</dd>
              </div>
            `
          )
          .join("")}
      </dl>
    </header>
  `;
}

function renderBookOverview(book) {
  return `
    <section class="page-section" id="overview">
      ${sectionHeading("Interpretation", "Critical overview", "Central argument, formal method, and principal features of the text.", "compass")}
      <div class="overview-layout">
        <article class="argument-card" data-search>
          <span class="micro-label">Central argument</span>
          <p>${esc(book.overview.thesis)}</p>
          <div class="form-claim">
            <strong>Form</strong>
            <p>${esc(book.overview.formClaim)}</p>
          </div>
          <div class="caution-line">
            <strong>Paper 2 relevance:</strong> ${esc(book.overview.examFrame)}
          </div>
        </article>
        <article class="method-card" data-search>
          <span class="micro-label">How to read the text</span>
          <ol>
            ${book.overview.method.map((step) => `<li>${esc(step)}</li>`).join("")}
          </ol>
        </article>
      </div>
      <div class="signature-grid">
        ${book.overview.signatureMoves
          .map(
            (move, index) => `
              <article class="signature-card" data-search>
                <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                <h3>${esc(move.title)}</h3>
                <p>${esc(move.text)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderEvidence(book) {
  return `
    <section class="page-section" id="evidence">
      ${sectionHeading("Scenes", "Key scenes and evidence", "Narrative context, authorial choices, effects, and comparison links for twelve key moments.", "layers")}
      <div class="search-row">
        <label class="search-box">
          ${icon("search", 17)}
          <input id="bookSearch" type="search" autocomplete="off" placeholder="Filter ${esc(book.short)}: power, memory, food, form..." />
        </label>
        <span class="search-helper">${book.evidence.length} entries</span>
      </div>
      <div class="no-results" id="bookNoResults">No matching evidence, motif, technique, or theme. Try a broader term such as power, memory, ritual, identity, or form.</div>
      <div class="evidence-grid">
        ${book.evidence
          .map(
            (item, index) => `
              <article class="evidence-card" data-search>
                <div class="evidence-head">
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>${esc(item.title)}</h3>
                    <span class="anchor-label">${esc(item.anchor)}</span>
                  </div>
                </div>
                <p class="evidence-what">${esc(item.what)}</p>
                <dl class="analysis-stack">
                  <div>
                    <dt>Authorial choice</dt>
                    <dd>${esc(item.choice)}</dd>
                  </div>
                  <div>
                    <dt>Effect</dt>
                    <dd>${esc(item.effect)}</dd>
                  </div>
                  <div>
                    <dt>Comparative link</dt>
                    <dd>${esc(item.compare)}</dd>
                  </div>
                </dl>
                <div class="tag-row">${item.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function characterSearchKey(name) {
  const cleaned = name
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z' ]/g, "")
    .trim();
  const words = cleaned.split(/\s+/).filter((word) => !["the", "mrs", "uncle"].includes(word));
  if (cleaned.includes("parents")) return "parents";
  if (cleaned.includes("grandmother")) return "grandmother";
  return words.find((word) => word.length > 2) || words[0] || cleaned;
}

function characterQuote(bookId, name) {
  const key = characterSearchKey(name);
  return (QUOTE_BANKS[bookId] || []).find((quote) => {
    const haystack = `${quote.speaker} ${quote.context}`.toLowerCase();
    return haystack.includes(key);
  });
}

function renderCharacters(book) {
  return `
    <section class="page-section" id="characters">
      ${sectionHeading("Character analysis", "Characters, evidence, and function", "Each profile connects role and development to a key quotation, reader effect, theme, and comparison link.", "users")}
      <div class="character-grid">
        ${book.planning.characters
          .map(([name, role], index) => {
            const quote = characterQuote(book.id, name);
            const tags = quote ? quoteTopicTags(quote) : [];
            return `
              <article class="character-card" data-search>
                <div class="character-head">
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>${esc(name)}</h3>
                    <span class="micro-label">Role and development</span>
                  </div>
                </div>
                <p class="character-role">${esc(role)}</p>
                ${
                  quote
                    ? `
                      <div class="character-evidence">
                        <span class="quote-anchor">${esc(quote.anchor)}</span>
                        <blockquote>${esc(quote.quote)}</blockquote>
                        <div class="character-effect">
                          <strong>What the quotation shows</strong>
                          <p>${esc(quote.effect)}</p>
                        </div>
                        <div class="topic-link-row">${tags.map(topicLinkHtml).join("")}</div>
                        <p class="character-compare"><strong>Comparative use:</strong> ${esc(quote.compare)}</p>
                      </div>
                    `
                    : `<p class="character-compare"><strong>Comparative use:</strong> Connect this figure's role and development to another text using the Connections section below.</p>`
                }
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

const TOPIC_LENS_MAP = {
  memory: "memory",
  testimony: "memory",
  nostalgia: "memory",
  forgetting: "memory",
  time: "memory",
  power: "power",
  control: "power",
  surveillance: "power",
  state: "power",
  authority: "power",
  resistance: "power",
  rebellion: "power",
  revolution: "power",
  class: "power",
  inequality: "power",
  bureaucracy: "power",
  politics: "power",
  martyrdom: "power",
  propaganda: "power",
  grief: "grief",
  suffering: "grief",
  trauma: "grief",
  loss: "grief",
  hope: "grief",
  survival: "grief",
  death: "grief",
  religion: "grief",
  faith: "grief",
  identity: "identity",
  gender: "identity",
  childhood: "identity",
  adolescence: "identity",
  masculinity: "identity",
  vulnerability: "identity",
  appearance: "identity",
  costume: "identity",
  recognition: "identity",
  home: "home",
  exile: "home",
  belonging: "home",
  family: "home",
  domesticity: "home",
  kitchen: "home",
  objects: "objects",
  food: "objects",
  props: "objects",
  symbolism: "objects",
  consumerism: "objects",
  form: "form",
  language: "form",
  irony: "form",
  framing: "form",
  endings: "form",
  circularity: "form",
  humour: "form",
  tragicomedy: "form",
  "stage directions": "form",
  openings: "form",
  interiority: "form",
  tone: "form",
  rhetoric: "form",
  silence: "form",
  theatre: "form"
};

function quoteTopicTags(item) {
  return item.use
    .split(";")
    .map((tag) => tag.trim().replace(/\.$/, ""))
    .filter(Boolean);
}

function topicLensId(tag) {
  const normalized = tag.toLowerCase().replace(/[^a-z ]/g, "").trim();
  if (TOPIC_LENS_MAP[normalized]) return TOPIC_LENS_MAP[normalized];
  const match = Object.entries(TOPIC_LENS_MAP).find(([keyword]) => normalized.includes(keyword));
  return match?.[1] || "";
}

function topicLinkHtml(tag) {
  const lensId = topicLensId(tag);
  if (!lensId) return `<span class="topic-static">${esc(tag)}</span>`;
  return `
    <button class="topic-link" type="button" data-topic-link="${lensId}">
      ${esc(tag)}
      ${icon("arrowLeftRight", 12)}
    </button>
  `;
}

function themeForQuote(bookId, tags) {
  const tokenList = tags
    .flatMap((tag) => tag.toLowerCase().split(/[^a-z]+/))
    .filter((token) => token.length >= 4);
  let best = null;
  BOOKS[bookId].themes.forEach((theme) => {
    const haystack = `${theme.name} ${theme.claim} ${theme.evidence}`.toLowerCase();
    const score = tokenList.filter((token) => haystack.includes(token)).length;
    if (score > 0 && (!best || score > best.score)) best = { theme, score };
  });
  return best?.theme || null;
}

function comparisonPairIdsForQuote(bookId, compareText) {
  const lower = compareText.toLowerCase();
  const cues = {
    persepolis: ["persepolis", "satrapi", "marjane"],
    godot: ["godot", "beckett", "vladimir", "estragon"],
    kitchen: ["kitchen", "yoshimoto", "mikage", "yuichi"]
  };
  return BOOK_PAIRS[bookId].filter((pairId) => {
    const otherBook = PAIR_BOOK_IDS[pairId].find((id) => id !== bookId);
    return cues[otherBook].some((cue) => lower.includes(cue));
  });
}

function renderQuoteBank(book) {
  const quotes = QUOTE_BANKS[book.id] || [];
  return `
    <section class="page-section" id="quotes">
      ${sectionHeading("Quotations", "Quote and evidence trainer", "Short quotations from the original text with page, panel, act, speaker, context, technique, effect, and comparison links.", "quote")}
      <div class="quote-toolbar">
        <label class="search-box">
          ${icon("search", 17)}
          <input id="quoteSearch" type="search" autocomplete="off" placeholder="Search ${esc(book.short)} quotations: veil, God, habit, katsudon..." />
        </label>
        <span class="search-helper">${quotes.length} quotations</span>
        <button class="ghost-button ${state.quotesHidden ? "active" : ""}" id="toggleQuoteTrainer" type="button">
          ${icon(state.quotesHidden ? "eye" : "bookmark", 16)}
          ${state.quotesHidden ? "Show quotations" : "Hide for recall"}
        </button>
      </div>
      <div class="no-results" id="quoteNoResults">No quotation matches that search. Try a speaker, object, technique, theme, or locator.</div>
      <div class="quote-grid">
        ${quotes
          .map((item, index) => {
            const revealed = state.revealedQuotes.includes(item.id);
            const masked = state.quotesHidden && !revealed;
            const tags = quoteTopicTags(item);
            const theme = themeForQuote(book.id, tags);
            const pairIds = comparisonPairIdsForQuote(book.id, item.compare);
            const compareExpanded = state.expandedQuoteLinks.includes(item.id);
            const lensIds = Array.from(new Set(tags.map(topicLensId).filter(Boolean)));
            return `
              <article class="quote-card" data-quote-card data-search>
                <div class="quote-card-head">
                  <div>
                    <span class="index-label">Quotation ${String(index + 1).padStart(2, "0")}</span>
                    <span class="quote-anchor">${esc(item.anchor)}</span>
                  </div>
                  <span class="quote-speaker">${esc(item.speaker)}</span>
                </div>
                <div class="quote-box">
                  <blockquote class="${masked ? "quote-masked" : ""}">${esc(item.quote)}</blockquote>
                  ${
                    masked
                      ? `<button class="quote-reveal" type="button" data-reveal-quote="${esc(item.id)}">${icon("eye", 16)} Reveal quotation</button>`
                      : ""
                  }
                </div>
                <ol class="logic-chain" aria-label="Quotation analysis chain">
                  <li>
                    <span class="logic-number">1</span>
                    <div>
                      <strong>Evidence in context</strong>
                      <p>${esc(item.context)}</p>
                    </div>
                  </li>
                  <li>
                    <span class="logic-number">2</span>
                    <div>
                      <strong>Authorial choice</strong>
                      <p>${esc(item.device)}</p>
                    </div>
                  </li>
                  <li>
                    <span class="logic-number">3</span>
                    <div>
                      <strong>Effect on the reader or audience</strong>
                      <p>${esc(item.effect)}</p>
                    </div>
                  </li>
                  <li>
                    <span class="logic-number">4</span>
                    <div>
                      <strong>Theme / topic connection</strong>
                      <div class="topic-link-row">${tags.map(topicLinkHtml).join("")}</div>
                      ${
                        theme
                          ? `<p class="logic-theme-claim"><b>${esc(theme.name)}:</b> ${esc(theme.claim)}</p>`
                          : ""
                      }
                    </div>
                  </li>
                  <li class="logic-comparison">
                    <span class="logic-number">5</span>
                    <div>
                      <strong>Comparative conclusion</strong>
                      <p>${esc(item.compare)}</p>
                      <button class="quote-compare-trigger" type="button" data-quote-compare="${esc(item.id)}">
                        ${compareExpanded ? "Hide comparison links" : "Open comparison links"}
                        ${icon("arrowLeftRight", 13)}
                      </button>
                      ${
                        compareExpanded
                          ? `
                            <div class="quote-compare-detail">
                              <div class="quote-compare-actions">
                                ${pairIds
                                  .map((pairId) => {
                                    const pair = PAIRS.find((entry) => entry.id === pairId);
                                    return `<button class="solid-button" type="button" data-open-pair="${pairId}">${esc(pair.short)} pairing</button>`;
                                  })
                                  .join("")}
                                ${lensIds
                                  .slice(0, 4)
                                  .map(
                                    (lensId) => `
                                      <button class="ghost-button" type="button" data-topic-link="${lensId}">
                                        ${esc(LENSES.find((lens) => lens.id === lensId)?.label || lensId)}
                                        ${icon("arrowLeftRight", 13)}
                                      </button>
                                    `
                                  )
                                  .join("")}
                                <button class="ghost-button" type="button" data-view="compare" data-section="relationship-graph">
                                  Relationship graph
                                </button>
                              </div>
                              <p>The comparison link opens the focused pairing for thesis direction, body-paragraph routes, and topic coverage.</p>
                            </div>
                          `
                          : ""
                      }
                    </div>
                  </li>
                </ol>
                <div class="quote-card-footer">
                  ${copyButton(item.quote, "Copy quotation")}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderMotifs(book) {
  return `
    <section class="page-section" id="motifs">
      ${sectionHeading("Symbolism", "Symbols and motifs", "Literal role, development, analytical significance, and comparison link.", "bookmark")}
      <div class="motif-grid">
        ${book.motifs
          .map(
            (motif, index) => `
              <article class="motif-card" data-search>
                <div class="motif-head">
                  <span class="motif-number">${String(index + 1).padStart(2, "0")}</span>
                  <h3>${esc(motif.name)}</h3>
                </div>
                <p class="motif-literal">${esc(motif.literal)}</p>
                <div class="motif-layers">
                  <div>
                    <span class="micro-label">Development</span>
                    <p>${esc(motif.development)}</p>
                  </div>
                  <div>
                    <span class="micro-label">Significance</span>
                    <p>${esc(motif.move)}</p>
                  </div>
                </div>
                <div class="compare-pivot"><strong>Compare:</strong> ${esc(motif.compare)}</div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTechniques(book) {
  return `
    <section class="page-section" id="techniques">
      ${sectionHeading("Form and language", "Literary techniques", "Definition, examples, effects, and model sentences for nine techniques.", "scanText")}
      <div class="technique-grid">
        ${book.techniques
          .map(
            (item, index) => `
              <article class="technique-card" data-search>
                <div class="technique-head">
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                  <h3>${esc(item.name)}</h3>
                </div>
                <p class="definition">${esc(item.definition)}</p>
                <dl class="analysis-stack">
                  <div>
                    <dt>Anchor</dt>
                    <dd>${esc(item.evidence)}</dd>
                  </div>
                  <div>
                    <dt>Effect</dt>
                    <dd>${esc(item.effect)}</dd>
                  </div>
                </dl>
                <blockquote class="model-sentence">${esc(item.model)}</blockquote>
                <div class="technique-footer">
                  <span><strong>Use for:</strong> ${esc(item.useFor)}</span>
                  ${copyButton(item.model)}
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderThemes(book) {
  return `
    <section class="page-section" id="themes">
      ${sectionHeading("Themes", "Thematic analysis", "Claims, evidence, counterpoints, and comparison links.", "sparkles")}
      <div class="theme-grid">
        ${book.themes
          .map(
            (theme, index) => `
              <article class="theme-card" data-search>
                <div class="theme-head">
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                  <h3>${esc(theme.name)}</h3>
                </div>
                <p class="theme-claim">${esc(theme.claim)}</p>
                <dl class="analysis-stack">
                  <div>
                    <dt>Evidence</dt>
                    <dd>${esc(theme.evidence)}</dd>
                  </div>
                  <div>
                    <dt>Counterpoint</dt>
                    <dd>${esc(theme.counterpoint)}</dd>
                  </div>
                  <div>
                    <dt>Comparative link</dt>
                    <dd>${esc(theme.compare)}</dd>
                  </div>
                </dl>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderCompareNext(book) {
  const pairs = BOOK_PAIRS[book.id].map((id) => PAIRS.find((pair) => pair.id === id));
  return `
    <section class="page-section" id="compare-next">
      ${sectionHeading("Connections", "Comparative connections", "Relevant text pairings and shared technique routes.", "arrowLeftRight")}
      <div class="next-grid">
        ${pairs
          .map(
            (pair) => `
              <article class="next-pair-card" data-search>
                <span class="micro-label">${esc(pair.label)}</span>
                <h3>${esc(pair.headline)}</h3>
                <p>${esc(pair.claim)}</p>
                <button class="solid-button" type="button" data-open-pair="${pair.id}">
                  ${icon("arrowLeftRight", 16)} Open pairing
                </button>
              </article>
            `
          )
          .join("")}
        <article class="next-pair-card all-three-card" data-search>
          <span class="micro-label">Three texts</span>
          <h3>Shared technique comparison</h3>
          <p>Compare power, ritual, memory, identity, home, objects, and form across all three works.</p>
          <button class="ghost-button" type="button" data-view="compare" data-section="comparison-lenses">
            ${icon("layers", 16)} Open comparisons
          </button>
        </article>
      </div>
    </section>
  `;
}

function renderBook(bookId) {
  const book = BOOKS[bookId];
  viewRoot.innerHTML = `
    ${renderBookBanner(book)}
    <div class="content-shell">
      ${renderBookOverview(book)}
      ${renderEvidence(book)}
      ${renderCharacters(book)}
      ${renderQuoteBank(book)}
      ${renderMotifs(book)}
      ${renderTechniques(book)}
      ${renderThemes(book)}
      ${renderCompareNext(book)}
      <p class="source-note">Sources: class notes and study guides in the EA folder. Page references follow class editions where confirmed, and chapter, act, and scene anchors remain edition-independent.</p>
    </div>
  `;
}

function renderPaper2Frame() {
  return `
    <section class="page-section" id="paper2-frame">
      ${sectionHeading("Assessment", "Paper 2 requirements", "Task conditions, assessment criteria, and recommended timings.", "target")}

      <div class="fact-grid">
        ${PAPER2.facts
          .map(
            ([term, value]) => `
              <article class="fact-card">
                <span class="micro-label">${esc(term)}</span>
                <p>${esc(value)}</p>
              </article>
            `
          )
          .join("")}
      </div>

      <div class="criteria-panel">
        <div class="subsection-heading">
          <span class="micro-label">Where the marks sit</span>
          <h3>Criteria translated into actions</h3>
        </div>
        <div class="criteria-grid">
          ${PAPER2.criteria
            .map(
              (criterion) => `
                <article class="criterion-card">
                  <span class="criterion-code">${esc(criterion.code)}</span>
                  <h4>${esc(criterion.title)}</h4>
                  <p>${esc(criterion.text)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="timing-panel">
        <div class="subsection-heading">
          <span class="micro-label">${icon("clock", 15)} 1 hour 45 minutes</span>
          <h3>Exam rhythm</h3>
        </div>
        <ol class="timing-list">
          ${PAPER2.timing
            .map(
              ([time, task]) => `
                <li>
                  <strong>${esc(time)}</strong>
                  <span>${esc(task)}</span>
                </li>
              `
            )
            .join("")}
        </ol>
      </div>
    </section>
  `;
}

function savedDecode() {
  try {
    return JSON.parse(localStorage.getItem("comparativeLabDecode") || "{}");
  } catch {
    return {};
  }
}

function decodedBrief(parts) {
  if (!parts.question.trim() && !parts.command.trim() && !parts.focus.trim()) {
    return "Complete the four fields, then prepare the thesis brief.";
  }
  return `Command: ${parts.command || "[command]"}. Governing focus: ${parts.focus || "[focus]"}. Qualifier or scope: ${parts.qualifier || "[qualifier]"}. The comparison should therefore reveal ${parts.relation || "[required relation]"}. Next, choose the pair with three exact points of evidence and draft a thesis that includes both the shared claim and the decisive difference.`;
}

function renderQuestionDecoder() {
  const saved = savedDecode();
  const initial = { ...SAMPLE_DECODE, ...saved };
  return `
    <section class="page-section" id="question-decoder">
      ${sectionHeading("Question analysis", "Question breakdown", "Identify the command, focus, qualifier, and required relation.", "search")}

      <div class="decoder-grid">
        ${PAPER2.decoder
          .map(
            (item, index) => `
              <article class="decoder-card">
                <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                <h3>${esc(item.label)}</h3>
                <p class="decoder-prompt">${esc(item.prompt)}</p>
                <span class="decoder-examples">${esc(item.examples)}</span>
                <p>${esc(item.instruction)}</p>
              </article>
            `
          )
          .join("")}
      </div>

      <div class="decoder-tool">
        <div class="decoder-tool-head">
          <div>
            <span class="micro-label">Interactive</span>
            <h3>Question decoder</h3>
          </div>
          <button class="ghost-button" id="loadSampleDecode" type="button">${icon("repeat", 16)} Use sample</button>
        </div>
        <label class="full-field">
          <span>Question</span>
          <textarea id="decodeQuestion" rows="3" placeholder="Paste a Paper 2 question here">${esc(initial.question)}</textarea>
        </label>
        <div class="decoder-fields">
          <label>
            <span>Command</span>
            <input id="decodeCommand" type="text" value="${esc(initial.command)}" />
          </label>
          <label>
            <span>Focus word or concept</span>
            <input id="decodeFocus" type="text" value="${esc(initial.focus)}" />
          </label>
          <label>
            <span>Qualifier or scope</span>
            <input id="decodeQualifier" type="text" value="${esc(initial.qualifier)}" />
          </label>
          <label>
            <span>Required relation or effect</span>
            <input id="decodeRelation" type="text" value="${esc(initial.relation)}" />
          </label>
        </div>
        <div class="decoder-actions">
          <button class="solid-button" id="buildDecode" type="button">${icon("penLine", 16)} Prepare thesis brief</button>
          <span>Saved locally in this browser only.</span>
        </div>
        <div class="decoded-brief" id="decodedBrief" aria-live="polite">${esc(decodedBrief(initial))}</div>
      </div>
    </section>
  `;
}

function renderQuestionAdaptation() {
  const pairCases = ADAPTATION_CASES.filter((item) => item.pair === state.pair);
  const selectedCase = pairCases.find((item) => item.id === state.adaptCase) || pairCases[0];
  const selectedAngle = selectedCase.angles[state.adaptAngle] || selectedCase.angles[0];
  const pairBooks = PAIR_BOOK_IDS[selectedCase.pair];

  return `
    <section class="page-section" id="question-adaptation">
      ${sectionHeading("Question shaping", "Same evidence, different question", "Theme-based and concept-based prompts use the same textual knowledge. The question changes the thesis, emphasis, and link to the author's message.", "repeat")}

      <div class="adaptation-method">
        <div>
          <span class="micro-label">1 / Stable preparation</span>
          <strong>Characters, plot, themes, symbols, devices, context, quotations</strong>
        </div>
        <span class="adaptation-arrow">${icon("arrowLeftRight", 17)}</span>
        <div>
          <span class="micro-label">2 / Question focus</span>
          <strong>Theme wording or abstract concept</strong>
        </div>
        <span class="adaptation-arrow">${icon("arrowLeftRight", 17)}</span>
        <div>
          <span class="micro-label">3 / Analytical chain</span>
          <strong>Device to reader effect to author's message</strong>
        </div>
      </div>

      <div class="adaptation-principles">
        <article>
          <strong>Theme-based question</strong>
          <p>The theme supplies the focus, but literary devices still provide the evidence and analysis.</p>
        </article>
        <article>
          <strong>Concept-based question</strong>
          <p>The concept supplies the focus, but its significance still has to be connected to the author's message.</p>
        </article>
      </div>

      <div class="filter-row adaptation-pair-row" aria-label="Choose a pairing">
        <span class="filter-label">${icon("sliders", 15)} Pairing</span>
        ${PAIRS.map(
          (item) => `
            <button class="filter-button ${item.id === state.pair ? "active" : ""}" type="button" data-adapt-pair="${item.id}" aria-pressed="${item.id === state.pair}">
              ${esc(item.short)}
            </button>
          `
        ).join("")}
      </div>

      <div class="adaptation-case-tabs" aria-label="Choose an evidence pair">
        ${pairCases.map(
          (item, index) => `
            <button class="adaptation-case-tab ${item.id === selectedCase.id ? "active" : ""}" type="button" data-adapt-case="${item.id}">
              <span>${String(index + 1).padStart(2, "0")}</span>
              <strong>${esc(item.title)}</strong>
            </button>
          `
        ).join("")}
      </div>

      <article class="adaptation-anchor">
        <div class="adaptation-anchor-head">
          <div>
            <span class="micro-label">Evidence pair</span>
            <h3>${esc(selectedCase.title)}</h3>
            <p>${esc(selectedCase.anchor)}</p>
          </div>
        </div>
        <div class="adaptation-evidence-grid">
          <div style="--book-accent:${BOOKS[pairBooks[0]].accent}">
            <span class="micro-label">${esc(BOOKS[pairBooks[0]].short)}</span>
            <p>${esc(selectedCase.evidenceA)}</p>
          </div>
          <div style="--book-accent:${BOOKS[pairBooks[1]].accent}">
            <span class="micro-label">${esc(BOOKS[pairBooks[1]].short)}</span>
            <p>${esc(selectedCase.evidenceB)}</p>
          </div>
        </div>
      </article>

      <div class="adaptation-angle-tabs" aria-label="Choose a question angle">
        ${selectedCase.angles.map(
          (angle, index) => `
            <button class="adaptation-angle-tab ${index === (state.adaptAngle % selectedCase.angles.length) ? "active" : ""}" type="button" data-adapt-angle="${index}">
              <span class="tag">${esc(angle.type)}</span>
              <strong>${esc(angle.focus)}</strong>
              <small>${esc(angle.question)}</small>
            </button>
          `
        ).join("")}
      </div>

      <article class="adaptation-result">
        <div class="adaptation-question">
          <span class="tag">${esc(selectedAngle.type)}</span>
          <span class="micro-label">${esc(selectedAngle.focus)}</span>
          <h3>${esc(selectedAngle.question)}</h3>
        </div>

        <div class="adaptation-thesis">
          <span class="micro-label">Question-specific thesis</span>
          <blockquote>${esc(selectedAngle.thesis)}</blockquote>
          ${copyButton(selectedAngle.thesis, "Copy thesis")}
        </div>

        <div class="adaptation-analysis-grid">
          <div class="adaptation-text-analysis" style="--book-accent:${BOOKS[pairBooks[0]].accent}">
            <span class="micro-label">${esc(BOOKS[pairBooks[0]].short)}</span>
            <dl>
              <div><dt>Authorial choice</dt><dd>${esc(selectedAngle.deviceA)}</dd></div>
              <div><dt>Effect on reader or audience</dt><dd>${esc(selectedAngle.effectA)}</dd></div>
            </dl>
          </div>
          <div class="adaptation-text-analysis" style="--book-accent:${BOOKS[pairBooks[1]].accent}">
            <span class="micro-label">${esc(BOOKS[pairBooks[1]].short)}</span>
            <dl>
              <div><dt>Authorial choice</dt><dd>${esc(selectedAngle.deviceB)}</dd></div>
              <div><dt>Effect on reader or audience</dt><dd>${esc(selectedAngle.effectB)}</dd></div>
            </dl>
          </div>
        </div>

        <div class="adaptation-message">
          <span class="micro-label">Connection to author's message</span>
          <p>${esc(selectedAngle.message)}</p>
        </div>

        <div class="adaptation-topic">
          <div>
            <span class="micro-label">Comparative topic sentence</span>
            <p>${esc(selectedAngle.topic)}</p>
          </div>
          ${copyButton(selectedAngle.topic, "Copy topic sentence")}
        </div>

        <div class="adaptation-change-grid">
          <div>
            <span class="micro-label">What stays fixed</span>
            <ul>
              <li>The evidence pair and textual context</li>
              <li>Characters, plot facts, symbols, and devices</li>
              <li>The works' broader concerns and authorial methods</li>
            </ul>
          </div>
          <div>
            <span class="micro-label">What the question changes</span>
            <ul>
              <li>The thesis and comparative relation</li>
              <li>Which device or effect receives emphasis</li>
              <li>The final link to the author's message</li>
            </ul>
          </div>
        </div>
      </article>
    </section>
  `;
}

function planStorageKey(pairId) {
  return `comparativeLabPlan_${pairId}`;
}

function readPlan(pairId) {
  try {
    return JSON.parse(localStorage.getItem(planStorageKey(pairId)) || "{}");
  } catch {
    return {};
  }
}

function writePlan(pairId, plan) {
  try {
    localStorage.setItem(planStorageKey(pairId), JSON.stringify(plan));
  } catch {
    // The planner still works for the current session if storage is unavailable.
  }
}

function collectPlanFromForm() {
  const plan = {};
  viewRoot.querySelectorAll("[data-plan-field]").forEach((field) => {
    plan[field.dataset.planField] = field.value;
  });
  return plan;
}

function planCompletion(plan) {
  const fields = [
    "thesis",
    ...[1, 2, 3].flatMap((number) => [`p${number}-point`, `p${number}-a`, `p${number}-b`, `p${number}-link`])
  ];
  const complete = fields.filter((field) => String(plan[field] || "").trim()).length;
  return { complete, total: fields.length };
}

function planProgressLabel(plan) {
  const { complete, total } = planCompletion(plan);
  return `${complete} / ${total} fields complete`;
}

function applyPlanToForm(plan) {
  viewRoot.querySelectorAll("[data-plan-field]").forEach((field) => {
    field.value = plan[field.dataset.planField] || "";
  });
  const progress = document.getElementById("planProgress");
  if (progress) progress.textContent = planProgressLabel(plan);
}

function formatPlanText(pairId, plan) {
  const pair = PAIRS.find((item) => item.id === pairId);
  const lines = [`${pair.short}: Paper 2 planning sheet`, "", "THESIS", plan.thesis || "[not yet written]", ""];
  [1, 2, 3].forEach((number) => {
    lines.push(
      `PARAGRAPH ${number}`,
      `Point: ${plan[`p${number}-point`] || "[not yet written]"}`,
      `Text A: ${plan[`p${number}-a`] || "[not yet written]"}`,
      `Text B: ${plan[`p${number}-b`] || "[not yet written]"}`,
      `Comparison: ${plan[`p${number}-link`] || "[not yet written]"}`,
      ""
    );
  });
  return lines.join("\n").trim();
}

function plannerDetail(title, content, open = false) {
  return `
    <details class="planner-detail" ${open ? "open" : ""}>
      <summary>${esc(title)}</summary>
      <div class="planner-content">${content}</div>
    </details>
  `;
}

function renderPlannerSheet(bookId) {
  const book = BOOKS[bookId];
  const planning = book.planning;
  const details = [
    plannerDetail("Author and Biographical Information", `<p>${esc(planning.author)}</p>`),
    plannerDetail("Context and Setting", `<p>${esc(planning.context)}</p>`, true),
    plannerDetail("Narrative POV", `<p>${esc(planning.pov)}</p>`),
    plannerDetail(
      "Plot Review (10 bullets)",
      `<ol class="planner-plot-list">${book.evidence
        .slice(0, 10)
        .map((item) => `<li><strong>${esc(item.title)}:</strong> ${esc(item.what)}</li>`)
        .join("")}</ol>`
    ),
    plannerDetail("Narrative Structure", `<p>${esc(planning.structure)}</p>`),
    plannerDetail(
      "Characters",
      `<dl class="planner-character-list">${planning.characters
        .map(([name, role]) => `<div><dt>${esc(name)}</dt><dd>${esc(role)}</dd></div>`)
        .join("")}</dl>`
    ),
    plannerDetail(
      "Conflicts",
      `<ul class="planner-list">${planning.conflicts.map((conflict) => `<li>${esc(conflict)}</li>`).join("")}</ul>`
    ),
    plannerDetail(
      "Themes",
      `<ul class="planner-list">${book.themes
        .map((theme) => `<li><strong>${esc(theme.name)}:</strong> ${esc(theme.claim)}</li>`)
        .join("")}</ul>`
    ),
    plannerDetail(
      "Symbols",
      `<ul class="planner-list">${book.motifs
        .map((motif) => `<li><strong>${esc(motif.name)}:</strong> ${esc(motif.move)}</li>`)
        .join("")}</ul>`
    ),
    plannerDetail(
      "Notable Craft",
      `<ul class="planner-list">${planning.notableCraft
        .map((craft) => `<li>${esc(craft)}</li>`)
        .join("")}</ul>`
    ),
    plannerDetail(
      "Notable Nuggets",
      `<div class="nugget-list">${planning.nuggets
        .map(
          ([quote, source]) => `
            <div class="nugget-item">
              <div>
                <blockquote>${esc(quote)}</blockquote>
                <span>${esc(source)}</span>
              </div>
              ${copyButton(quote, "Copy")}
            </div>
          `
        )
        .join("")}</div>`
    )
  ].join("");

  return `
    <article class="planning-sheet" style="--book-accent:${book.accent};--book-tint:${book.tint}">
      <header class="planning-sheet-head">
        <img src="${book.cover}" alt="" />
        <div>
          <span class="micro-label">${esc(book.genre)}</span>
          <h3>${esc(book.short)}</h3>
          <p>${esc(book.author)}</p>
        </div>
      </header>
      <div class="planner-detail-list">${details}</div>
    </article>
  `;
}

function renderParagraphPlan(pairId) {
  const plan = readPlan(pairId);
  const placeholders = {
    point: "State the shared point of comparison",
    a: "Scene, technique, effect, and interpretation",
    b: "Scene, technique, effect, and difference",
    link: "State what the similarity or difference reveals"
  };
  return `
    <div class="plan-builder">
      <div class="plan-builder-head">
        <div>
          <span class="micro-label">Interactive plan</span>
          <h3>Three-paragraph comparative plan</h3>
        </div>
        <span class="plan-progress" id="planProgress">${esc(planProgressLabel(plan))}</span>
      </div>
      <label class="plan-field plan-field-wide">
        <span>Working thesis</span>
        <textarea id="planThesis" data-plan-field="thesis" rows="3" placeholder="Both works... but whereas...">${esc(plan.thesis || "")}</textarea>
      </label>
      <div class="plan-paragraph-list">
        ${[1, 2, 3]
          .map(
            (number) => `
              <article class="plan-paragraph">
                <div class="plan-paragraph-head">
                  <span class="index-number">${String(number).padStart(2, "0")}</span>
                  <h4>Paragraph ${number}</h4>
                </div>
                <label class="plan-field plan-field-wide">
                  <span>Comparative topic sentence</span>
                  <textarea class="plan-input" data-plan-field="p${number}-point" rows="2" placeholder="${placeholders.point}">${esc(plan[`p${number}-point`] || "")}</textarea>
                </label>
                <div class="plan-field-grid">
                  <label class="plan-field">
                    <span>Text A evidence and analysis</span>
                    <textarea class="plan-input" data-plan-field="p${number}-a" rows="4" placeholder="${placeholders.a}">${esc(plan[`p${number}-a`] || "")}</textarea>
                  </label>
                  <label class="plan-field">
                    <span>Text B evidence and analysis</span>
                    <textarea class="plan-input" data-plan-field="p${number}-b" rows="4" placeholder="${placeholders.b}">${esc(plan[`p${number}-b`] || "")}</textarea>
                  </label>
                </div>
                <label class="plan-field plan-field-wide">
                  <span>Comparative synthesis</span>
                  <textarea class="plan-input" data-plan-field="p${number}-link" rows="2" placeholder="${placeholders.link}">${esc(plan[`p${number}-link`] || "")}</textarea>
                </label>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="plan-actions">
        <button class="ghost-button" id="fillPlan" type="button">${icon("sparkles", 15)} Use model plan</button>
        <button class="ghost-button" id="clearPlan" type="button">Clear plan</button>
        <button class="solid-button" id="copyPlan" type="button">${icon("copy", 15)}<span>Copy full plan</span></button>
      </div>
    </div>
  `;
}

function renderPlanningSheet() {
  const pair = PAIRS.find((item) => item.id === state.pair) || PAIRS[0];
  const pairBooks = PAIR_BOOK_IDS[pair.id];
  return `
    <section class="page-section" id="planning-sheet">
      ${sectionHeading("Planning", "Text preparation and essay plan", "Two-text revision sheets, ten-point plot reviews, key quotations, and an autosaving plan for three body paragraphs.", "layers")}

      <div class="filter-row plan-pair-row" aria-label="Choose texts for the planning sheet">
        <span class="filter-label">${icon("sliders", 15)} Pairing</span>
        ${PAIRS.map(
          (item) => `
            <button class="filter-button ${item.id === pair.id ? "active" : ""}" type="button" data-plan-pair="${item.id}" aria-pressed="${item.id === pair.id}">
              ${esc(item.short)}
            </button>
          `
        ).join("")}
      </div>

      <div class="planning-sheet-toolbar">
        <span class="micro-label">${esc(pair.short)} preparation sheets</span>
        <div>
          <button class="ghost-button" id="expandPlanDetails" type="button">Expand all</button>
          <button class="ghost-button" id="collapsePlanDetails" type="button">Collapse all</button>
        </div>
      </div>

      <div class="planning-sheets-grid">
        ${pairBooks.map((bookId) => renderPlannerSheet(bookId)).join("")}
      </div>

      ${renderParagraphPlan(pair.id)}
    </section>
  `;
}

function renderThesisLab() {
  return `
    <section class="page-section" id="thesis-lab">
      ${sectionHeading("Argument", "Thesis statements", "Models for six common comparative questions.", "quote")}

      <div class="thesis-formula">
        <span>Shared claim</span>
        <strong>+</strong>
        <span>Specific mechanism in Text A</span>
        <strong>+</strong>
        <span>Decisive difference in Text B</span>
        <strong>+</strong>
        <span>Why the relation matters</span>
      </div>

      <div class="thesis-routes">
        ${PAPER2.thesisRoutes
          .map(
            (route, index) => `
              <article class="thesis-card">
                <div class="thesis-card-head">
                  <div>
                    <span class="micro-label">${esc(route.pair)}</span>
                    <h3>${esc(route.focus)}</h3>
                  </div>
                  <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                </div>
                <blockquote>${esc(route.thesis)}</blockquote>
                <div class="thesis-actions">${copyButton(route.thesis, "Copy thesis")}</div>
                <ol class="mini-plan">
                  ${route.plan.map((point) => `<li>${esc(point)}</li>`).join("")}
                </ol>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderParagraphEngine() {
  return `
    <section class="page-section" id="paragraph-engine">
      ${sectionHeading("Structure", "Comparative paragraph structure", "Alternating method with a labelled model paragraph.", "repeat")}

      <div class="engine-layout">
        <aside class="engine-guide">
          <span class="micro-label">Paragraph sequence</span>
          <ol>
            <li>
              <strong>Point for both texts</strong>
              <span>Open with a claim that names the shared analytical territory.</span>
            </li>
            <li>
              <strong>Text A evidence and effect</strong>
              <span>Anchor a concrete moment and explain the authorial choice.</span>
            </li>
            <li>
              <strong>Explicit bridge</strong>
              <span>Use a relation word: while, whereas, likewise, reverses, redirects, qualifies.</span>
            </li>
            <li>
              <strong>Text B evidence and effect</strong>
              <span>Give equal depth and make the difference visible.</span>
            </li>
            <li>
              <strong>Synthesis</strong>
              <span>State what the comparison reveals that neither reading alone could show.</span>
            </li>
          </ol>
          <div class="engine-warning">
            <strong>Block structure</strong>
            <p>When the first text is discussed in full before the second, explicit comparison must still be built into the second half.</p>
          </div>
        </aside>

        <article class="model-paragraph">
          <div class="model-heading">
            <div>
              <span class="micro-label">Model paragraph</span>
              <h3>Objects, power, and care</h3>
            </div>
            ${copyButton(PAPER2.paragraphModel.map((part) => part.text).join(" "), "Copy paragraph")}
          </div>
          <div class="paragraph-segments">
            ${PAPER2.paragraphModel
              .map(
                (part, index) => `
                  <div class="paragraph-segment">
                    <span class="segment-label">${String(index + 1).padStart(2, "0")} / ${esc(part.label)}</span>
                    <p>${esc(part.text)}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      </div>

      <div class="structure-grid">
        ${PAPER2.blueprints
          .map(
            (item) => `
              <article class="structure-card">
                <span class="index-number">${esc(item.step)}</span>
                <h3>${esc(item.title)}</h3>
                <ul>
                  ${item.parts.map((part) => `<li>${esc(part)}</li>`).join("")}
                </ul>
                <div class="pitfall-inline"><strong>Avoid:</strong> ${esc(item.avoid)}</div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function phraseRows(category, search) {
  const query = search.trim().toLowerCase();
  const groups = category === "All" ? PAPER2.phrasebank : PAPER2.phrasebank.filter((group) => group.category === category);
  const rows = [];
  groups.forEach((group) => {
    group.phrases.forEach(([phrase, model]) => {
      if (!query || `${group.category} ${phrase} ${model}`.toLowerCase().includes(query)) {
        rows.push({ category: group.category, phrase, model });
      }
    });
  });
  return rows;
}

function phraseListHtml() {
  const rows = phraseRows(state.phraseCategory, state.phraseSearch);
  if (!rows.length) {
    return `<div class="empty-state">No phrases match that search. Try choice, comparison, qualify, evidence, or synthesis.</div>`;
  }
  return rows
    .map(
      (row) => `
        <article class="phrase-row">
          <div>
            <span class="phrase-category">${esc(row.category)}</span>
            <strong>${esc(row.phrase)}</strong>
          </div>
          <p>${esc(row.model)}</p>
          ${copyButton(row.model, "Copy")}
        </article>
      `
    )
    .join("");
}

function renderPhrasebank() {
  const categories = ["All", ...PAPER2.phrasebank.map((group) => group.category)];
  return `
    <section class="page-section" id="phrasebank">
      ${sectionHeading("Vocabulary", "Analytical vocabulary", "Model sentences grouped by function.", "sparkles")}

      <div class="phrase-toolbar">
        <div class="filter-row" aria-label="Filter phrasebank categories">
          <span class="filter-label">${icon("sliders", 15)} Function</span>
          ${categories
            .map(
              (category) => `
                <button class="filter-button ${state.phraseCategory === category ? "active" : ""}" type="button" data-phrase-category="${esc(category)}">
                  ${esc(category)}
                </button>
              `
            )
            .join("")}
        </div>
        <label class="search-box compact-search">
          ${icon("search", 17)}
          <input id="phraseSearch" type="search" autocomplete="off" value="${esc(state.phraseSearch)}" placeholder="Search phrases" />
        </label>
      </div>
      <div class="phrase-list" id="phraseList">${phraseListHtml()}</div>
    </section>
  `;
}

function renderQuestionBank() {
  return `
    <section class="page-section" id="question-bank">
      ${sectionHeading("Practice", "Comparative essay questions", "Twelve questions with suggested pairings and comparison routes.", "listChecks")}
      <div class="question-grid">
        ${QUESTION_BANK.map(
          (item, index) => `
            <article class="question-card">
              <div class="question-card-head">
                <span class="index-number">${String(index + 1).padStart(2, "0")}</span>
                <span class="tag">${esc(item.focus)}</span>
              </div>
              <h3>${esc(item.question)}</h3>
              <p class="recommended-pair"><strong>Best starting pair:</strong> ${esc(item.pair)}</p>
              <p>${esc(item.route)}</p>
              <button class="ghost-button" type="button" data-copy="${esc(item.question)}">
                ${icon("copy", 15)} Copy question
              </button>
            </article>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function savedChecklist() {
  try {
    return JSON.parse(localStorage.getItem("comparativeLabChecklist") || "[]");
  } catch {
    return [];
  }
}

function checklistProgressText(checked) {
  const count = checked.filter(Boolean).length;
  return `${count} / ${PAPER2.checklist.length} checks complete`;
}

function renderChecklist() {
  const checked = savedChecklist();
  return `
    <section class="page-section" id="checklist">
      ${sectionHeading("Revision", "Essay checklist", "Criterion-based checks for a completed comparative essay.", "check")}
      <div class="checklist-panel">
        <div class="checklist-head">
          <div>
            <span class="micro-label">Draft check</span>
            <h3 id="checklistProgress">${esc(checklistProgressText(checked))}</h3>
          </div>
          <button class="ghost-button" id="resetChecklist" type="button">Reset</button>
        </div>
        <div class="checklist-items">
          ${PAPER2.checklist
            .map(
              (item, index) => `
                <label class="check-item">
                  <input type="checkbox" data-check-index="${index}" ${checked[index] ? "checked" : ""} />
                  <span class="custom-check">${icon("check", 15)}</span>
                  <span>${esc(item)}</span>
                </label>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderPaper2() {
  viewRoot.innerHTML = `
    ${pageIntro(
      "Comparative essay",
      "Paper 2 comparative essay",
      "Essay structure, thesis statements, analytical vocabulary, and comparative paragraph models.",
      "penLine",
      [
        ["Time", "1h 45m"],
        ["Works compared", "2"],
        ["Central criterion", "B2 comparison"],
        ["Paragraph method", "Alternating"]
      ]
    )}
    <div class="content-shell">
      ${renderPaper2Frame()}
      ${renderQuestionDecoder()}
      ${renderQuestionAdaptation()}
      ${renderPlanningSheet()}
      ${renderThesisLab()}
      ${renderParagraphEngine()}
      ${renderPhrasebank()}
      ${renderQuestionBank()}
      ${renderChecklist()}
      <p class="source-note">Sources: the Paper 2 in-class planning sheet and ManageBac guides on question analysis, thesis writing, essay organisation, academic style, and the Academic Phrasebank.</p>
    </div>
  `;
}

function renderCurrentView() {
  if (state.view === "home") {
    viewRoot.innerHTML = renderHome();
  } else if (state.view === "compare") {
    renderCompare();
  } else if (state.view === "paper2") {
    renderPaper2();
  } else {
    renderBook(state.view);
  }
}

function updateNavigationState() {
  renderNavigation();
}

function scrollToSection(sectionId, behavior = "smooth") {
  if (!sectionId) return;
  requestAnimationFrame(() => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior, block: "start" });
  });
}

function renderApp(options = {}) {
  renderCurrentView();
  updateNavigationState();
  if (options.section) {
    scrollToSection(options.section, options.instant ? "auto" : "smooth");
  }
}

function setView(view, section, options = {}) {
  if (!VIEW_ORDER.includes(view)) return;
  const validSections = sectionListForView(view).map((item) => item.id);
  state.view = view;
  state.section = validSections.includes(section) ? section : validSections[0];
  renderApp({ section: state.section, instant: options.instant ?? true });
  if (!options.keepScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function applyBookSearch(query) {
  const q = query.trim().toLowerCase();
  let count = 0;
  const items = Array.from(viewRoot.querySelectorAll("[data-search]"));
  items.forEach((item) => {
    const matches = !q || item.textContent.toLowerCase().includes(q);
    item.classList.toggle("hidden-by-search", !matches);
    if (matches) count += 1;
  });
  document.getElementById("bookNoResults")?.classList.toggle("visible", Boolean(q) && count === 0);
}

function applyQuoteSearch(query) {
  const q = query.trim().toLowerCase();
  let count = 0;
  const items = Array.from(viewRoot.querySelectorAll("[data-quote-card]"));
  items.forEach((item) => {
    const matches = !q || item.textContent.toLowerCase().includes(q);
    item.classList.toggle("hidden-by-search", !matches);
    if (matches) count += 1;
  });
  document.getElementById("quoteNoResults")?.classList.toggle("visible", Boolean(q) && count === 0);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

function setCopyFeedback(button) {
  const label = button.querySelector("span");
  if (!label) return;
  const original = label.textContent;
  button.classList.add("copied");
  label.textContent = "Copied";
  window.setTimeout(() => {
    button.classList.remove("copied");
    label.textContent = original;
  }, 1400);
}

function renderPhraseList() {
  const list = document.getElementById("phraseList");
  if (list) list.innerHTML = phraseListHtml();
}

function updateChecklistProgress() {
  const boxes = Array.from(viewRoot.querySelectorAll("[data-check-index]"));
  if (!boxes.length) return;
  const checked = boxes.map((box) => box.checked);
  localStorage.setItem("comparativeLabChecklist", JSON.stringify(checked));
  const progress = document.getElementById("checklistProgress");
  if (progress) progress.textContent = checklistProgressText(checked);
}

function saveDecodedBrief() {
  const parts = {
    question: document.getElementById("decodeQuestion")?.value || "",
    command: document.getElementById("decodeCommand")?.value || "",
    focus: document.getElementById("decodeFocus")?.value || "",
    qualifier: document.getElementById("decodeQualifier")?.value || "",
    relation: document.getElementById("decodeRelation")?.value || ""
  };
  localStorage.setItem("comparativeLabDecode", JSON.stringify(parts));
  const output = document.getElementById("decodedBrief");
  if (output) output.textContent = decodedBrief(parts);
}

document.addEventListener("click", async (event) => {
  const copy = event.target.closest("[data-copy]");
  if (copy) {
    try {
      await copyText(copy.dataset.copy || "");
      setCopyFeedback(copy);
    } catch {
      setCopyFeedback(copy);
    }
    return;
  }

  const revealQuote = event.target.closest("[data-reveal-quote]");
  if (revealQuote) {
    state.revealedQuotes = Array.from(new Set([...state.revealedQuotes, revealQuote.dataset.revealQuote]));
    state.section = "quotes";
    renderApp({ section: "quotes", instant: true });
    return;
  }

  if (event.target.closest("#toggleQuoteTrainer")) {
    state.quotesHidden = !state.quotesHidden;
    state.revealedQuotes = [];
    state.section = "quotes";
    renderApp({ section: "quotes", instant: true });
    return;
  }

  const quoteCompare = event.target.closest("[data-quote-compare]");
  if (quoteCompare) {
    const quoteId = quoteCompare.dataset.quoteCompare;
    state.expandedQuoteLinks = state.expandedQuoteLinks.includes(quoteId)
      ? state.expandedQuoteLinks.filter((id) => id !== quoteId)
      : [...state.expandedQuoteLinks, quoteId];
    state.section = "quotes";
    renderApp({ section: "quotes", instant: true });
    return;
  }

  const topicLink = event.target.closest("[data-topic-link]");
  if (topicLink) {
    state.lensPair = "all";
    setView("compare", "comparison-lenses");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(`lens-${topicLink.dataset.topicLink}`)?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });
    return;
  }

  const viewTrigger = event.target.closest("[data-view]");
  if (viewTrigger) {
    setView(viewTrigger.dataset.view, viewTrigger.dataset.section);
    return;
  }

  const lensFilter = event.target.closest("[data-lens-pair]");
  if (lensFilter) {
    state.lensPair = lensFilter.dataset.lensPair;
    state.section = "comparison-lenses";
    renderApp({ section: "comparison-lenses" });
    return;
  }

  const pairTrigger = event.target.closest("[data-pair-route]");
  if (pairTrigger) {
    state.pair = pairTrigger.dataset.pairRoute;
    state.section = "pair-routes";
    renderApp({ section: "pair-routes" });
    return;
  }

  const openGraph = event.target.closest("[data-open-graph]");
  if (openGraph) {
    state.pair = openGraph.dataset.openGraph;
    state.lensPair = openGraph.dataset.openGraph;
    setView("compare", "relationship-graph");
    return;
  }

  const openComparisons = event.target.closest("[data-open-comparisons]");
  if (openComparisons) {
    state.pair = openComparisons.dataset.openComparisons;
    state.lensPair = openComparisons.dataset.openComparisons;
    setView("compare", "comparison-lenses");
    return;
  }

  const openAdaptation = event.target.closest("[data-open-adapt]");
  if (openAdaptation) {
    state.pair = openAdaptation.dataset.openAdapt;
    state.adaptCase = ADAPTATION_CASES.find((item) => item.pair === state.pair)?.id || "";
    state.adaptAngle = 0;
    setView("paper2", "question-adaptation");
    return;
  }

  const openPair = event.target.closest("[data-open-pair]");
  if (openPair) {
    state.pair = openPair.dataset.openPair;
    state.lensPair = openPair.dataset.openPair;
    setView("compare", "pair-routes");
    return;
  }

  const graphPair = event.target.closest("[data-graph-pair]");
  if (graphPair) {
    state.pair = graphPair.dataset.graphPair;
    state.lensPair = graphPair.dataset.graphPair;
    state.section = "relationship-graph";
    renderApp({ section: "relationship-graph", instant: true });
    return;
  }

  const adaptPair = event.target.closest("[data-adapt-pair]");
  if (adaptPair) {
    state.pair = adaptPair.dataset.adaptPair;
    state.adaptCase = ADAPTATION_CASES.find((item) => item.pair === state.pair)?.id || "";
    state.adaptAngle = 0;
    state.section = "question-adaptation";
    renderApp({ section: "question-adaptation", instant: true });
    return;
  }

  const adaptCase = event.target.closest("[data-adapt-case]");
  if (adaptCase) {
    state.adaptCase = adaptCase.dataset.adaptCase;
    state.adaptAngle = 0;
    state.section = "question-adaptation";
    renderApp({ section: "question-adaptation", instant: true });
    return;
  }

  const adaptAngle = event.target.closest("[data-adapt-angle]");
  if (adaptAngle) {
    state.adaptAngle = Number(adaptAngle.dataset.adaptAngle);
    state.section = "question-adaptation";
    renderApp({ section: "question-adaptation", instant: true });
    return;
  }

  const planPair = event.target.closest("[data-plan-pair]");
  if (planPair) {
    state.pair = planPair.dataset.planPair;
    state.section = "planning-sheet";
    renderApp({ section: "planning-sheet", instant: true });
    return;
  }

  if (event.target.closest("#expandPlanDetails")) {
    viewRoot.querySelectorAll(".planner-detail").forEach((detail) => {
      detail.open = true;
    });
    return;
  }

  if (event.target.closest("#collapsePlanDetails")) {
    viewRoot.querySelectorAll(".planner-detail").forEach((detail) => {
      detail.open = false;
    });
    return;
  }

  if (event.target.closest("#fillPlan")) {
    const model = PAPER2.planningModels[state.pair];
    const plan = { thesis: model.thesis };
    model.paragraphs.forEach((paragraph, index) => {
      const number = index + 1;
      plan[`p${number}-point`] = paragraph.point;
      plan[`p${number}-a`] = paragraph.a;
      plan[`p${number}-b`] = paragraph.b;
      plan[`p${number}-link`] = paragraph.link;
    });
    writePlan(state.pair, plan);
    applyPlanToForm(plan);
    return;
  }

  if (event.target.closest("#clearPlan")) {
    writePlan(state.pair, {});
    applyPlanToForm({});
    return;
  }

  const copyPlan = event.target.closest("#copyPlan");
  if (copyPlan) {
    const plan = collectPlanFromForm();
    writePlan(state.pair, plan);
    try {
      await copyText(formatPlanText(state.pair, plan));
      setCopyFeedback(copyPlan);
    } catch {
      setCopyFeedback(copyPlan);
    }
    return;
  }

  const phraseCategory = event.target.closest("[data-phrase-category]");
  if (phraseCategory) {
    state.phraseCategory = phraseCategory.dataset.phraseCategory;
    renderApp({ section: "phrasebank", instant: true });
    return;
  }

  if (event.target.closest("#buildDecode")) {
    saveDecodedBrief();
    return;
  }

  if (event.target.closest("#loadSampleDecode")) {
    const values = {
      decodeQuestion: SAMPLE_DECODE.question,
      decodeCommand: SAMPLE_DECODE.command,
      decodeFocus: SAMPLE_DECODE.focus,
      decodeQualifier: SAMPLE_DECODE.qualifier,
      decodeRelation: SAMPLE_DECODE.relation
    };
    Object.entries(values).forEach(([id, value]) => {
      const field = document.getElementById(id);
      if (field) field.value = value;
    });
    saveDecodedBrief();
    return;
  }

  if (event.target.closest("#resetChecklist")) {
    localStorage.removeItem("comparativeLabChecklist");
    renderApp({ section: "checklist", instant: true });
    return;
  }

  if (event.target.closest("#printButton") || event.target.closest("#mobilePrintButton")) {
    window.print();
  }
});

viewRoot.addEventListener("input", (event) => {
  if (event.target.id === "bookSearch") {
    applyBookSearch(event.target.value);
  }
  if (event.target.id === "phraseSearch") {
    state.phraseSearch = event.target.value;
    renderPhraseList();
  }
  if (event.target.id === "quoteSearch") {
    applyQuoteSearch(event.target.value);
  }
  if (event.target.matches("[data-plan-field]")) {
    const plan = collectPlanFromForm();
    writePlan(state.pair, plan);
    const progress = document.getElementById("planProgress");
    if (progress) progress.textContent = planProgressLabel(plan);
  }
});

viewRoot.addEventListener("change", (event) => {
  if (event.target.matches("[data-check-index]")) {
    updateChecklistProgress();
  }
});

document.addEventListener("keydown", (event) => {
  const clickableCard = event.target.closest('.clickable-card[role="button"]');
  if (clickableCard && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    clickableCard.click();
    return;
  }

  const graphEdge = event.target.closest("[data-graph-pair]");
  if (graphEdge && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    graphEdge.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    return;
  }

  if (!event.target.closest(".pair-tabs")) return;
  const tabs = Array.from(document.querySelectorAll("[data-pair-route]"));
  if (!tabs.includes(event.target)) return;
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const current = tabs.indexOf(event.target);
  const next = event.key === "ArrowRight" ? (current + 1) % tabs.length : (current - 1 + tabs.length) % tabs.length;
  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
});

document.getElementById("brandIcon").innerHTML = icon("bookOpen", 22);
document.getElementById("mobileBrandIcon").innerHTML = icon("bookOpen", 20);
document.getElementById("printIcon").innerHTML = icon("printer", 18);
document.getElementById("mobilePrintIcon").innerHTML = icon("printer", 18);
document.getElementById("mobileHomeButton")?.addEventListener("click", () => setView("compare", "compare-map"));

renderApp({ section: state.section, instant: true });
