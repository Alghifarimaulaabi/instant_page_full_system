const productData = {
  overviewCards: [
    {
      title: "Outcome over activity",
      copy: "Every sprint needs a business outcome, not only a completed task list.",
    },
    {
      title: "Validate before scale",
      copy: "Sales evidence and customer learning decide what should be built next.",
    },
    {
      title: "System creates consistency",
      copy: "Reusable process keeps product, design, build, QA, and marketing aligned.",
    },
  ],
  coreCards: [
    {
      label: "One-liner Product",
      title: "Fast professional landing pages",
      copy: "Instan Page helps small businesses launch a professional landing page quickly, clearly, and affordably.",
    },
    {
      label: "Target First User",
      title: "One niche before generic UMKM",
      copy: "Start with a narrow customer segment so offer, template, and outreach can be validated clearly.",
    },
    {
      label: "Core Problem",
      title: "Online presence is still hard",
      copy: "Business owners need online presence but lack time, design skill, and a clear brief process.",
    },
    {
      label: "Value Proposition",
      title: "Ready-to-use and conversion-ready",
      copy: "Ready-to-use page, premium design, conversion structure, and fast publishing.",
    },
    {
      label: "Positioning",
      title: "Between agency and marketplace",
      copy: "Faster than agency, more tailored than generic template marketplace.",
    },
    {
      label: "North Star Metric",
      title: "Customer websites go live",
      copy: "Number of customer websites that go live and are used for selling.",
    },
  ],
  timeline: [
    {
      week: "Week 1",
      title: "Product Clarity",
      completed: true,
      tasks: [
        "Define first niche and buyer persona.",
        "Clarify offer, price range, and promise.",
        "Write landing page brief standard.",
      ],
    },
    {
      week: "Week 2",
      title: "MVP Demo",
      completed: true,
      tasks: [
        "Build demo page and product narrative.",
        "Prepare before-after sales material.",
        "Create simple QA and publish checklist.",
      ],
    },
    {
      week: "Week 3",
      title: "Sales Outreach",
      completed: false,
      tasks: [
        "Contact 20 qualified leads.",
        "Run five demo conversations.",
        "Record pain, objections, and price reactions.",
      ],
    },
    {
      week: "Week 4",
      title: "Improve & Decide",
      completed: false,
      tasks: [
        "Improve offer based on sales insight.",
        "Decide what to build, delay, or drop.",
        "Plan the next repeatable production sprint.",
      ],
    },
  ],
  successCriteria: [
    "20 valid leads",
    "5 demo conversations",
    "1–3 buyer/pre-order signals",
    "10+ market insights",
  ],
  avoidList: [
    "Complex login",
    "Marketplace",
    "Payment system",
    "Admin dashboard",
    "AI builder",
    "Enterprise features",
  ],
  pipeline: [
    {
      step: "Research",
      owner: "PM",
      output: "Customer pain and niche insight",
      checklist: ["Interview notes", "Competitor scan", "Evidence summary"],
      gate: "Problem is specific and repeated.",
    },
    {
      step: "Offer",
      owner: "PM",
      output: "Clear promise and package",
      checklist: ["One-liner", "Price anchor", "CTA"],
      gate: "Offer can be pitched in one minute.",
    },
    {
      step: "Wireframe",
      owner: "PM + Developer",
      output: "Conversion section structure",
      checklist: ["Hero", "Proof", "Benefits", "CTA"],
      gate: "Every section answers a buyer question.",
    },
    {
      step: "UI Design",
      owner: "Design / PM",
      output: "Production visual direction",
      checklist: ["Responsive states", "Components", "Asset rules"],
      gate: "Premium but still fast to build.",
    },
    {
      step: "Build",
      owner: "Developer",
      output: "Working HTML, CSS, and JS",
      checklist: ["Semantic HTML", "Responsive CSS", "Clean JS"],
      gate: "Code is maintainable by a junior dev.",
    },
    {
      step: "QA",
      owner: "Developer + PM",
      output: "Validated page",
      checklist: ["Mobile", "Copy", "Links", "Forms"],
      gate: "No blocker before customer preview.",
    },
    {
      step: "Publish",
      owner: "Developer",
      output: "Live customer website",
      checklist: ["Domain", "Meta", "Tracking", "Backup"],
      gate: "Customer can share and sell with it.",
    },
    {
      step: "Marketing",
      owner: "PM",
      output: "Sales and distribution material",
      checklist: ["Demo link", "Case note", "Outreach script"],
      gate: "Learning is fed back into backlog.",
    },
  ],
  validationFunnel: [
    {
      title: "Lead Source",
      copy: "Identify where qualified businesses can be found repeatedly.",
    },
    {
      title: "Conversation",
      copy: "Ask about current selling flow, online presence, and urgency.",
    },
    {
      title: "Demo",
      copy: "Show a concrete landing page outcome instead of abstract features.",
    },
    {
      title: "Close Signal",
      copy: "Track payment intent, pre-order interest, or strong follow-up request.",
    },
    {
      title: "Learning",
      copy: "Convert objections and repeated pains into product decisions.",
    },
  ],
  salesRows: [
    {
      niche: "Klinik gigi",
      business: "SmileCare",
      pain: "Butuh halaman promo treatment cepat.",
      interest: "High",
      objection: "Belum punya foto bagus.",
      price: "Accepts starter range",
      action: "Send demo clinic page",
      status: "Demo",
    },
    {
      niche: "Kelas online",
      business: "SkillSprint",
      pain: "Link bio terlalu ramai dan tidak menjual.",
      interest: "Medium",
      objection: "Butuh proof dari campaign lain.",
      price: "Needs comparison",
      action: "Share example funnel",
      status: "Follow-up",
    },
    {
      niche: "Cafe lokal",
      business: "Kopi Sore",
      pain: "Promo event sulit dijelaskan di Instagram.",
      interest: "High",
      objection: "Ingin publish minggu ini.",
      price: "Positive",
      action: "Collect brief",
      status: "Hot lead",
    },
  ],
  roles: [
    {
      title: "PM / Product Owner",
      items: [
        "Own product clarity and priority.",
        "Run customer validation and decision log.",
        "Define quality gate before build starts.",
      ],
    },
    {
      title: "Developer",
      items: [
        "Build clean and maintainable static pages.",
        "Protect responsive and accessibility standards.",
        "Surface technical risks early.",
      ],
    },
    {
      title: "Senior Dev Advisor",
      items: [
        "Review architecture and delivery risk.",
        "Improve maintainability standards.",
        "Guide production system decisions.",
      ],
    },
  ],
  metrics: [
    {
      label: "Acquisition",
      value: "20 leads",
      examples: ["Lead source volume", "Reply rate", "Qualified niche count"],
    },
    {
      label: "Activation",
      value: "5 demos",
      examples: ["Demo booked", "Brief completed", "Preview opened"],
    },
    {
      label: "Revenue",
      value: "1–3 signals",
      examples: ["Pre-order", "Paid project", "Deposit intent"],
    },
    {
      label: "Production",
      value: "< 3 days",
      examples: ["Brief to preview", "Revision count", "Publish time"],
    },
    {
      label: "Learning",
      value: "10 insights",
      examples: ["Repeated pain", "Objection pattern", "Price feedback"],
    },
    {
      label: "Quality",
      value: "0 blockers",
      examples: ["Mobile QA", "Broken links", "Customer readiness"],
    },
  ],
  backlog: [
    {
      idea: "AI Builder",
      reason: "Could increase speed later, but current evidence is weak.",
      impact: "High",
      effort: "High",
      decision: "Later",
      owner: "PM",
      reviewDate: "2026-07-31",
    },
    {
      idea: "Customer Dashboard",
      reason: "Useful after repeat customers need self-service updates.",
      impact: "Medium",
      effort: "High",
      decision: "Next",
      owner: "Developer",
      reviewDate: "2026-07-19",
    },
    {
      idea: "Payment Gateway",
      reason: "Needed only when checkout friction blocks paid conversion.",
      impact: "Medium",
      effort: "Medium",
      decision: "Later",
      owner: "Developer",
      reviewDate: "2026-08-02",
    },
    {
      idea: "Template Klinik",
      reason: "Matches first niche validation and demo need.",
      impact: "High",
      effort: "Medium",
      decision: "Do Now",
      owner: "PM + Developer",
      reviewDate: "2026-07-05",
    },
    {
      idea: "Cold Outreach Script",
      reason: "Directly supports sales validation this month.",
      impact: "High",
      effort: "Low",
      decision: "Do Now",
      owner: "PM",
      reviewDate: "2026-07-01",
    },
  ],
  roadmap: [
    {
      phase: "Now",
      title: "Validate Market",
      goal: "Find repeated pain and buying signal in one niche.",
      focus: ["Demo page", "Sales conversations", "Offer refinement"],
    },
    {
      phase: "Next",
      title: "Repeatable Production",
      goal: "Turn successful delivery into a reusable production system.",
      focus: ["Brief system", "QA checklist", "Template variants"],
    },
    {
      phase: "Later",
      title: "Scale Platform",
      goal: "Add platform features only after repeatable revenue exists.",
      focus: ["Dashboard", "Payment", "Automation"],
    },
  ],
  rhythm: [
    {
      day: "Monday",
      copy: "Planning, sales data review, and priority decision.",
    },
    {
      day: "Tuesday–Thursday",
      copy: "Execution, build, outreach, demo, and customer learning.",
    },
    {
      day: "Friday",
      copy: "Review demo, data, sales feedback, and decision log.",
    },
    {
      day: "Weekend",
      copy: "PM reflection and next week preparation.",
    },
  ],
  principles: [
    "Start with one niche.",
    "Sell before overbuilding.",
    "Templates must solve business problems, not just look beautiful.",
    "Speed matters, but quality gate stays mandatory.",
    "Every feature needs evidence.",
    "Revenue is validation.",
    "Backlog is not commitment.",
    "System beats motivation.",
  ],
};

const state = {
  activeBacklogFilter: "All",
  backlogSearch: "",
};

const elements = {
  pageProgress: document.querySelector("#page-progress"),
  sidebar: document.querySelector("#product-sidebar"),
  mobileNavToggle: document.querySelector("#mobile-nav-toggle"),
  themeToggle: document.querySelector("#theme-toggle"),
  navLinks: [...document.querySelectorAll(".sidebar-nav a")],
  backlogSearch: document.querySelector("#backlog-search"),
  backlogFilters: document.querySelector("#backlog-filters"),
};

function createList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderCards(targetId, cards, options = {}) {
  const target = document.querySelector(targetId);
  const highlightFirst = options.highlightFirst ?? false;

  target.innerHTML = cards
    .map((card, index) => {
      const highlightClass = highlightFirst && index === 0 ? " highlight" : "";
      const label = card.label
        ? `<span class="card-label">${card.label}</span>`
        : "";

      return `
        <article class="doc-card${highlightClass}">
          ${label}
          <h3>${card.title}</h3>
          <p>${card.copy}</p>
        </article>
      `;
    })
    .join("");
}

function renderTimeline() {
  const target = document.querySelector("#timeline");
  const completedCount = productData.timeline.filter((week) => week.completed).length;
  const completion = Math.round((completedCount / productData.timeline.length) * 100);

  document.querySelector("#map-progress-label").textContent = `${completion}% complete`;
  document.querySelector("#map-progress-bar").style.width = `${completion}%`;

  target.innerHTML = productData.timeline
    .map((week, index) => {
      const activeClass = index === 0 ? " active" : "";
      const expanded = index === 0 ? "true" : "false";

      return `
        <article class="timeline-card${activeClass}">
          <button
            class="timeline-button"
            type="button"
            aria-expanded="${expanded}"
          >
            <span>${week.week}</span>
            <h3>${week.title}</h3>
          </button>
          <div class="timeline-panel">
            <ul>${createList(week.tasks)}</ul>
          </div>
        </article>
      `;
    })
    .join("");

  target.querySelectorAll(".timeline-button").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".timeline-card");
      const isActive = card.classList.toggle("active");

      button.setAttribute("aria-expanded", String(isActive));
    });
  });
}

function renderSimpleList(targetId, items) {
  document.querySelector(targetId).innerHTML = createList(items);
}

function renderPipeline() {
  document.querySelector("#pipeline").innerHTML = productData.pipeline
    .map((item) => {
      return `
        <article class="pipeline-card">
          <b>${item.step}</b>
          <h3>${item.output}</h3>
          <p><strong>Owner:</strong> ${item.owner}</p>
          <ul>${createList(item.checklist)}</ul>
          <p><strong>Quality Gate:</strong> ${item.gate}</p>
        </article>
      `;
    })
    .join("");
}

function renderValidation() {
  document.querySelector("#validation-funnel").innerHTML = productData.validationFunnel
    .map((item) => {
      return `
        <article class="funnel-card">
          <b>${item.title}</b>
          <p>${item.copy}</p>
        </article>
      `;
    })
    .join("");

  document.querySelector("#sales-table").innerHTML = productData.salesRows
    .map((row) => {
      return `
        <tr>
          <td>${row.niche}</td>
          <td>${row.business}</td>
          <td>${row.pain}</td>
          <td>${row.interest}</td>
          <td>${row.objection}</td>
          <td>${row.price}</td>
          <td>${row.action}</td>
          <td><span class="status-pill">${row.status}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderRoles() {
  document.querySelector("#role-cards").innerHTML = productData.roles
    .map((role) => {
      return `
        <article class="role-card">
          <h3>${role.title}</h3>
          <ul>${createList(role.items)}</ul>
        </article>
      `;
    })
    .join("");
}

function renderMetrics() {
  document.querySelector("#metric-cards").innerHTML = productData.metrics
    .map((metric) => {
      return `
        <article class="metric-card">
          <span class="metric-label">${metric.label}</span>
          <strong>${metric.value}</strong>
          <ul>${createList(metric.examples)}</ul>
        </article>
      `;
    })
    .join("");
}

function getFilteredBacklog() {
  const query = state.backlogSearch.trim().toLowerCase();

  return productData.backlog.filter((item) => {
    const matchesFilter =
      state.activeBacklogFilter === "All" ||
      item.decision === state.activeBacklogFilter;

    const searchableText = Object.values(item).join(" ").toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);

    return matchesFilter && matchesSearch;
  });
}

function renderBacklog() {
  const rows = getFilteredBacklog();
  const target = document.querySelector("#backlog-table");

  if (!rows.length) {
    target.innerHTML = `
      <tr>
        <td class="empty-state" colspan="7">Tidak ada backlog yang cocok.</td>
      </tr>
    `;
    return;
  }

  target.innerHTML = rows
    .map((row) => {
      const dropClass = row.decision === "Drop" ? " drop" : "";

      return `
        <tr>
          <td><strong>${row.idea}</strong></td>
          <td>${row.reason}</td>
          <td>${row.impact}</td>
          <td>${row.effort}</td>
          <td><span class="status-pill${dropClass}">${row.decision}</span></td>
          <td>${row.owner}</td>
          <td>${row.reviewDate}</td>
        </tr>
      `;
    })
    .join("");
}

function renderRoadmap() {
  document.querySelector("#roadmap-grid").innerHTML = productData.roadmap
    .map((item) => {
      return `
        <article class="roadmap-card">
          <h3>${item.phase} — ${item.title}</h3>
          <p>${item.goal}</p>
          <ul>${createList(item.focus)}</ul>
        </article>
      `;
    })
    .join("");
}

function renderRhythm() {
  document.querySelector("#rhythm-list").innerHTML = productData.rhythm
    .map((item) => {
      return `
        <article class="rhythm-card">
          <strong>${item.day}</strong>
          <p>${item.copy}</p>
        </article>
      `;
    })
    .join("");
}

function renderPrinciples() {
  document.querySelector("#principle-grid").innerHTML = productData.principles
    .map((principle, index) => {
      return `
        <article class="principle-card">
          <span class="card-label">Principle ${index + 1}</span>
          <p>${principle}</p>
        </article>
      `;
    })
    .join("");
}

function updatePageProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  elements.pageProgress.style.width = `${progress}%`;
}

function setActiveNavigation() {
  const sections = elements.navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const activeSection = sections
    .slice()
    .reverse()
    .find((section) => section.getBoundingClientRect().top <= 120);

  if (!activeSection) {
    return;
  }

  elements.navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${activeSection.id}`,
    );
  });
}

function initBacklogControls() {
  elements.backlogSearch.addEventListener("input", (event) => {
    state.backlogSearch = event.target.value;
    renderBacklog();
  });

  elements.backlogFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");

    if (!button) {
      return;
    }

    state.activeBacklogFilter = button.dataset.filter;

    elements.backlogFilters.querySelectorAll("button").forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderBacklog();
  });
}

function initNavigation() {
  elements.mobileNavToggle.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
  });

  elements.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
    });
  });

  window.addEventListener("scroll", () => {
    updatePageProgress();
    setActiveNavigation();
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem("product-os-theme");

  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
  }

  elements.themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("product-os-theme", nextTheme);
  });
}

function renderApp() {
  renderCards("#overview-cards", productData.overviewCards, {
    highlightFirst: true,
  });
  renderCards("#core-cards", productData.coreCards);
  renderTimeline();
  renderSimpleList("#success-list", productData.successCriteria);
  renderSimpleList("#avoid-list", productData.avoidList);
  renderPipeline();
  renderValidation();
  renderRoles();
  renderMetrics();
  renderBacklog();
  renderRoadmap();
  renderRhythm();
  renderPrinciples();
}

function initApp() {
  renderApp();
  initBacklogControls();
  initNavigation();
  initTheme();
  updatePageProgress();
  setActiveNavigation();
}

initApp();
