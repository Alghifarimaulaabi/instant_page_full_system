const DASHBOARD_USER_STORAGE_KEY = "instanpage-user";
const DASHBOARD_SETTINGS_STORAGE_KEY = "instanpage-dashboard-settings";
const DashboardClipboard = window.Instanpage?.clipboard;
const DashboardStorage = window.Instanpage?.storage;
const DashboardText = window.Instanpage?.text;

const dashboardState = {
  context: null,
  activeView: "overview",
  pageFilter: "all",
  pageSearch: "",
  pageSort: "updated",
  leadSearch: "",
  leadPageFilter: "all",
  leadStatusFilter: "all",
  templateFilter: "all",
  projects: [],
  leads: [],
};

const mockProjects = [
  {
    id: "lp_001",
    title: "Klinik Gigi Promo",
    templateId: "klinik-gigi-promo",
    status: "live",
    slug: "klinik-gigi-promo",
    views: 2340,
    leads: 81,
    ctaClicks: 210,
    updatedLabel: "2 hari lalu",
    updatedOrder: 6,
  },
  {
    id: "lp_002",
    title: "Creative Summit Jakarta",
    templateId: "creative-summit",
    status: "live",
    slug: "creative-summit-jakarta",
    views: 4280,
    leads: 126,
    ctaClicks: 492,
    updatedLabel: "5 jam lalu",
    updatedOrder: 7,
  },
  {
    id: "lp_003",
    title: "Ebook Bisnis Praktis",
    templateId: "ebook-launch-kit",
    status: "draft",
    slug: "ebook-bisnis-praktis",
    views: 0,
    leads: 0,
    ctaClicks: 0,
    updatedLabel: "Baru dibuat",
    updatedOrder: 8,
  },
  {
    id: "lp_004",
    title: "Webinar Naikkan Konversi",
    templateId: "webinar-conversion",
    status: "live",
    slug: "webinar-naikkan-konversi",
    views: 3510,
    leads: 94,
    ctaClicks: 318,
    updatedLabel: "4 hari lalu",
    updatedOrder: 5,
  },
  {
    id: "lp_005",
    title: "Promo Menu Akhir Pekan",
    templateId: "taste-table",
    status: "expired",
    slug: "promo-menu-akhir-pekan",
    views: 1740,
    leads: 18,
    ctaClicks: 155,
    updatedLabel: "1 bulan lalu",
    updatedOrder: 2,
  },
  {
    id: "lp_006",
    title: "Summer Studio Drop",
    templateId: "studio-drop",
    status: "archived",
    slug: "summer-studio-drop",
    views: 610,
    leads: 7,
    ctaClicks: 64,
    updatedLabel: "2 bulan lalu",
    updatedOrder: 1,
  },
];

const mockLeads = [
  {
    id: "lead_001",
    name: "Andi Saputra",
    whatsapp: "6281234567890",
    email: "andi@email.com",
    projectId: "lp_001",
    status: "new",
    createdAt: "Hari ini, 10:42",
  },
  {
    id: "lead_002",
    name: "Rina Amelia",
    whatsapp: "6289876543210",
    email: "rina@email.com",
    projectId: "lp_001",
    status: "contacted",
    createdAt: "Hari ini, 09:18",
  },
  {
    id: "lead_003",
    name: "Bagus Pratama",
    whatsapp: "6285712345678",
    email: "bagus@email.com",
    projectId: "lp_002",
    status: "interested",
    createdAt: "Kemarin",
  },
  {
    id: "lead_004",
    name: "Maya Kurnia",
    whatsapp: "6281211122233",
    email: "maya@email.com",
    projectId: "lp_004",
    status: "new",
    createdAt: "Kemarin",
  },
  {
    id: "lead_005",
    name: "Yoga Ramadhan",
    whatsapp: "6282298765432",
    email: "yoga@email.com",
    projectId: "lp_002",
    status: "converted",
    createdAt: "22 Jun 2026",
  },
  {
    id: "lead_006",
    name: "Salsa Putri",
    whatsapp: "6281399988877",
    email: "salsa@email.com",
    projectId: "lp_004",
    status: "contacted",
    createdAt: "21 Jun 2026",
  },
  {
    id: "lead_007",
    name: "Dimas Anggara",
    whatsapp: "6287770011223",
    email: "dimas@email.com",
    projectId: "lp_005",
    status: "lost",
    createdAt: "18 Jun 2026",
  },
  {
    id: "lead_008",
    name: "Nadia Rahma",
    whatsapp: "6285212340099",
    email: "nadia@email.com",
    projectId: "lp_001",
    status: "interested",
    createdAt: "17 Jun 2026",
  },
];

const dashboardElements = {};

window.FLOW_PAGE = {
  title: {
    id: "Dashboard Client — Instan[page]",
    en: "Client Dashboard — Instan[page]",
  },
  meta: {
    id: "Dashboard Instan[page] untuk mengelola landing page, leads, template, performa, dan paket dalam satu tempat.",
    en: "The Instan[page] dashboard for managing landing pages, leads, templates, performance, and plans in one place.",
  },
  translations: {
    en: {
      dashboardNavLabel: "Dashboard navigation",
      menuToggle: "Open menu",
      menuDashboard: "Dashboard",
      menuPages: "Landing Pages",
      menuLeads: "Leads",
      menuTemplates: "Templates",
      menuBilling: "Billing",
      menuSettings: "Settings",
      growthPlan: "Growth Plan",
      slotRemaining: "1 slot remaining",
      upgrade: "Upgrade",
      helpCenter: "Help Center",
      preferences: "Preferences",
      themeLabel: "Appearance",
      searchPlaceholder: "Search landing pages or templates…",
      themeToggle: "Toggle color theme",
      createPage: "Create Landing Page",
      accountLabel: "My account",
      profile: "Profile",
      logout: "Log out",
      overviewEyebrow: "Marketing control center",
      hello: "Hello",
      welcomeCopy: "Manage your promotional landing pages from one place.",
      createPageNew: "Create New Landing Page",
      demoNote:
        "Performance data in this dashboard is demo data for illustrating the MVP experience.",
      summaryLabel: "Performance summary",
      yourPages: "Your landing pages",
      recentPages: "Recent projects",
      viewAll: "View all",
      activePackage: "Active plan",
      active: "Active",
      activeSlots: "Active landing pages",
      activeUntil: "Active until",
      managePlan: "Manage Plan",
      incomingLeads: "Incoming leads",
      recentLeads: "Recent leads",
      recommended: "Recommended",
      templatesForYou: "Templates for you",
      pagesTitle: "All your landing pages",
      pagesCopy: "Manage status, performance, and key actions for every page.",
      filterAll: "All",
      searchPages: "Search landing pages",
      searchPagesPlaceholder: "Search by name or template…",
      sortUpdated: "Last updated",
      sortNewest: "Newest",
      sortViews: "Most views",
      sortLeads: "Most leads",
      noPagesFound: "No landing pages found",
      changeFilter: "Try changing the search term or status filter.",
      leadsTitle: "Prospect inbox",
      leadsCopy: "Monitor and follow up leads from every landing page.",
      exportCsv: "Export CSV",
      searchLeads: "Search leads",
      searchLeadsPlaceholder: "Search name, email, or WhatsApp…",
      allPages: "All landing pages",
      allStatus: "All statuses",
      leadNew: "New",
      leadContacted: "Contacted",
      leadInterested: "Interested",
      leadConverted: "Converted",
      leadLost: "Lost",
      leadName: "Name",
      contact: "Contact",
      sourcePage: "Landing-page source",
      date: "Date",
      action: "Action",
      noLeadsFound: "No leads found",
      changeLeadFilter: "Try changing the lead search or filters.",
      templatesTitle: "Start with a ready-made structure",
      templatesCopy:
        "Choose a template based on your category and promotional goal.",
      billingTitle: "Plan and landing-page quota",
      billingCopy: "Review slot usage, plan period, and payment history.",
      currentPlan: "Current plan",
      usedSlots: "Used slots",
      remainingSlots: "Remaining slots",
      expiryDate: "Expires",
      upgradePlan: "Upgrade Plan",
      buyExtra: "Buy Additional Page",
      payment: "Payment",
      paymentHistory: "Payment history",
      invoice: "Invoice",
      settingsTitle: "Account and business settings",
      settingsCopy:
        "Save defaults to make your next landing page faster to create.",
      account: "Account",
      name: "Name",
      businessName: "Business name",
      brandDefaults: "Brand defaults",
      brandSettings: "Brand settings",
      brandColor: "Primary color",
      defaultWhatsapp: "Default WhatsApp",
      defaultCta: "Default CTA link",
      leadNotifications: "Send an email notification when a new lead arrives",
      saveSettings: "Save Settings",
    },
  },
  onReady(context) {
    dashboardState.context = context;
    cacheDashboardElements();
    initializeDashboardData(context);
    initializeDashboardInteractions();
    renderDashboardApp();
    openInitialView();
  },
  onLanguageChange() {
    if (!dashboardState.context) return;
    renderDashboardApp();
  },
};

function cacheDashboardElements() {
  Object.assign(dashboardElements, {
    sidebar: document.getElementById("nav-links"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarClose: document.getElementById("sidebar-close"),
    menuToggle: document.getElementById("menu-toggle"),
    globalSearch: document.getElementById("global-search"),
    accountToggle: document.getElementById("account-toggle"),
    accountMenu: document.getElementById("account-menu"),
    toast: document.getElementById("dashboard-toast"),
    pageGrid: document.getElementById("landing-page-grid"),
    pageEmpty: document.getElementById("page-empty"),
    pageSearch: document.getElementById("page-search"),
    pageSort: document.getElementById("page-sort"),
    leadTableBody: document.getElementById("lead-table-body"),
    leadEmpty: document.getElementById("lead-empty"),
    leadSearch: document.getElementById("lead-search"),
    leadPageFilter: document.getElementById("lead-page-filter"),
    leadStatusFilter: document.getElementById("lead-status-filter"),
    settingsForm: document.getElementById("settings-form"),
  });
}

function initializeDashboardData(context) {
  const storedProject = context.FlowStore.getProject();
  const projects = mockProjects.map((project) => ({ ...project }));

  if (storedProject) {
    const realProject = convertStoredProject(storedProject);
    const existingIndex = projects.findIndex(
      (project) => project.templateId === realProject.templateId,
    );

    if (existingIndex >= 0) projects.splice(existingIndex, 1);
    projects.unshift(realProject);
  }

  dashboardState.projects = projects;
  dashboardState.leads = mockLeads.map((lead) => ({ ...lead }));
  populateUserData();
  populateSettingsForm();
}

function convertStoredProject(project) {
  return {
    id: "active-project",
    title: project.title,
    templateId: project.templateId,
    status: project.status === "published" ? "live" : project.status,
    slug: project.slug,
    views: project.status === "published" ? 860 : 0,
    leads: project.status === "published" ? 24 : 0,
    ctaClicks: project.status === "published" ? 72 : 0,
    updatedLabel: "Project aktif",
    updatedOrder: 10,
    isReal: true,
  };
}

function initializeDashboardInteractions() {
  document.addEventListener("click", handleDashboardClick);
  document.addEventListener("keydown", handleDashboardKeydown);
  window.addEventListener("hashchange", openInitialView);

  dashboardElements.globalSearch.addEventListener("input", handleGlobalSearch);
  dashboardElements.pageSearch.addEventListener("input", handlePageSearch);
  dashboardElements.pageSort.addEventListener("change", handlePageSort);
  dashboardElements.leadSearch.addEventListener("input", handleLeadSearch);
  dashboardElements.leadPageFilter.addEventListener(
    "change",
    handleLeadFilters,
  );
  dashboardElements.leadStatusFilter.addEventListener(
    "change",
    handleLeadFilters,
  );
  dashboardElements.settingsForm.addEventListener("submit", saveSettings);
  document
    .getElementById("export-leads")
    .addEventListener("click", exportLeadsCsv);
}

function handleDashboardClick(event) {
  const viewButton = event.target.closest("[data-dashboard-view]");
  const createButton = event.target.closest("#create-page, [data-create-page]");
  const pageFilter = event.target.closest("[data-page-filter]");
  const templateFilter = event.target.closest("[data-template-filter]");
  const projectAction = event.target.closest("[data-project-action]");
  const templateAction = event.target.closest("[data-template-action]");
  const accountToggle = event.target.closest("#account-toggle");

  if (viewButton) showDashboardView(viewButton.dataset.dashboardView);
  if (createButton) createLandingPage();
  if (pageFilter) setPageFilter(pageFilter.dataset.pageFilter);
  if (templateFilter) setTemplateFilter(templateFilter.dataset.templateFilter);
  if (projectAction) handleProjectAction(projectAction);
  if (templateAction) handleTemplateAction(templateAction);
  if (accountToggle) toggleAccountMenu();
  if (event.target.closest("#menu-toggle")) {
    dashboardElements.sidebarBackdrop.classList.toggle(
      "open",
      dashboardElements.sidebar.classList.contains("open"),
    );
  }
  if (event.target.closest("#sidebar-close, #sidebar-backdrop")) closeSidebar();
  if (event.target.closest("#logout-button")) logoutUser();

  if (!event.target.closest(".client-account")) {
    dashboardElements.accountMenu.hidden = true;
    dashboardElements.accountToggle.setAttribute("aria-expanded", "false");
  }
}

function handleDashboardKeydown(event) {
  if (event.key === "Escape") {
    closeSidebar();
    dashboardElements.accountMenu.hidden = true;
  }
}

function showDashboardView(viewName) {
  const targetView = document.querySelector(`[data-view-panel="${viewName}"]`);
  if (!targetView) return;

  dashboardState.activeView = viewName;
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    const isActive = panel === targetView;
    panel.hidden = !isActive;
    panel.classList.toggle("active", isActive);
  });
  document.querySelectorAll("[data-dashboard-view]").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.dashboardView === viewName,
    );
  });

  history.replaceState(null, "", `#${viewName}`);
  dashboardElements.accountMenu.hidden = true;
  dashboardElements.accountToggle.setAttribute("aria-expanded", "false");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openInitialView() {
  const view = window.location.hash.replace("#", "") || "overview";
  showDashboardView(view);
}

function closeSidebar() {
  dashboardElements.sidebar.classList.remove("open");
  dashboardElements.sidebarBackdrop.classList.remove("open");
  document.body.classList.remove("menu-open");
  dashboardElements.menuToggle.setAttribute("aria-expanded", "false");
}

function toggleAccountMenu() {
  const willOpen = dashboardElements.accountMenu.hidden;
  dashboardElements.accountMenu.hidden = !willOpen;
  dashboardElements.accountToggle.setAttribute(
    "aria-expanded",
    String(willOpen),
  );
}

function renderDashboardApp() {
  renderSummaryCards();
  renderOverviewProjects();
  renderOverviewLeads();
  renderLandingPages();
  renderLeads();
  renderTemplateLibrary();
  renderQuota();
}

function renderSummaryCards() {
  const metrics = calculateDashboardMetrics();
  const cards = [
    {
      icon: "▤",
      label: text("Total landing page", "Total landing pages"),
      value: metrics.total,
      detail: text(
        `${metrics.live} live · ${metrics.draft} draft`,
        `${metrics.live} live · ${metrics.draft} draft`,
      ),
    },
    {
      icon: "◉",
      label: text("Views bulan ini", "Views this month"),
      value: formatNumber(metrics.views),
      detail: "+18,4% vs bulan lalu",
      trend: true,
    },
    {
      icon: "◎",
      label: text("Leads masuk", "Incoming leads"),
      value: formatNumber(metrics.leads),
      detail: "+32 minggu ini",
      trend: true,
    },
    {
      icon: "↗",
      label: "CTA Clicks",
      value: formatNumber(metrics.ctaClicks),
      detail: "+12,8% vs bulan lalu",
      trend: true,
    },
    {
      icon: "%",
      label: "Conversion Rate",
      value: `${metrics.conversionRate}%`,
      detail: text("Rata-rata semua halaman", "Average across all pages"),
    },
    {
      icon: "◇",
      label: text("Page slot", "Page slots"),
      value: "2 / 3",
      detail: text("1 slot masih tersedia", "1 slot is available"),
    },
  ];

  document.getElementById("summary-grid").innerHTML = cards
    .map(
      (card) =>
        `<article class="client-summary-card"><span class="client-summary-icon">${card.icon}</span><div><small>${escapeHtml(card.label)}</small><strong>${card.value}</strong><p class="${card.trend ? "positive" : ""}">${card.trend ? "↑ " : ""}${escapeHtml(card.detail)}</p></div></article>`,
    )
    .join("");
}

function calculateDashboardMetrics() {
  const activeProjects = dashboardState.projects.filter(
    (project) => project.status !== "archived",
  );
  const views = activeProjects.reduce(
    (total, project) => total + project.views,
    0,
  );
  const leads = activeProjects.reduce(
    (total, project) => total + project.leads,
    0,
  );
  const ctaClicks = activeProjects.reduce(
    (total, project) => total + project.ctaClicks,
    0,
  );

  return {
    total: dashboardState.projects.length,
    live: dashboardState.projects.filter((project) => project.status === "live")
      .length,
    draft: dashboardState.projects.filter(
      (project) => project.status === "draft",
    ).length,
    views,
    leads,
    ctaClicks,
    conversionRate: views ? ((leads / views) * 100).toFixed(1) : "0.0",
  };
}

function renderOverviewProjects() {
  document.getElementById("overview-project-list").innerHTML =
    dashboardState.projects
      .slice()
      .sort((a, b) => b.updatedOrder - a.updatedOrder)
      .slice(0, 3)
      .map(renderCompactProject)
      .join("");
}

function renderCompactProject(project) {
  const template = getTemplateById(project.templateId);
  return `<article class="client-compact-project"><img src="${template.thumbnail}" alt="${escapeHtml(template.thumbnailAlt)}" width="120" height="90" /><div><span class="client-status-badge ${project.status}">${statusLabel(project.status)}</span><h3>${escapeHtml(project.title)}</h3><p>${formatNumber(project.views)} views · ${project.leads} leads</p></div><button type="button" data-project-action="edit" data-project-id="${project.id}" aria-label="${text("Edit landing page", "Edit landing page")}">→</button></article>`;
}

function renderOverviewLeads() {
  document.getElementById("overview-lead-list").innerHTML = dashboardState.leads
    .slice(0, 5)
    .map((lead) => {
      const project = getProjectById(lead.projectId);
      return `<article class="client-lead-item"><span class="client-lead-avatar">${initials(lead.name)}</span><div><h3>${escapeHtml(lead.name)}</h3><p>${escapeHtml(project?.title || "Landing page")}</p></div><span><b class="client-lead-status ${lead.status}">${leadStatusLabel(lead.status)}</b><small>${escapeHtml(lead.createdAt)}</small></span></article>`;
    })
    .join("");
}

function renderLandingPages() {
  let projects = dashboardState.projects.slice();

  if (dashboardState.pageFilter !== "all") {
    projects = projects.filter(
      (project) => project.status === dashboardState.pageFilter,
    );
  }

  if (dashboardState.pageSearch) {
    const query = dashboardState.pageSearch.toLowerCase();
    projects = projects.filter((project) => {
      const template = getTemplateById(project.templateId);
      return `${project.title} ${template?.name || ""}`
        .toLowerCase()
        .includes(query);
    });
  }

  projects.sort(sortProjects);
  dashboardElements.pageGrid.innerHTML = projects
    .map(renderProjectCard)
    .join("");
  dashboardElements.pageEmpty.hidden = projects.length > 0;
  document.getElementById("sidebar-page-count").textContent =
    dashboardState.projects.length;
}

function sortProjects(first, second) {
  if (dashboardState.pageSort === "views") return second.views - first.views;
  if (dashboardState.pageSort === "leads") return second.leads - first.leads;
  if (dashboardState.pageSort === "newest")
    return second.updatedOrder - first.updatedOrder;
  return second.updatedOrder - first.updatedOrder;
}

function renderProjectCard(project) {
  const template = getTemplateById(project.templateId);
  const conversion = project.views
    ? ((project.leads / project.views) * 100).toFixed(1)
    : "0.0";
  const isLive = project.status === "live";

  return `
    <article class="client-page-card">
      <div class="client-page-thumb">
        <img src="${template.thumbnail}" alt="${escapeHtml(template.thumbnailAlt)}" width="500" height="320" loading="lazy" />
        <span class="client-status-badge ${project.status}">${statusLabel(project.status)}</span>
      </div>
      <div class="client-page-card-body">
        <span class="client-template-name">${text("Template", "Template")}: ${escapeHtml(template.name)}</span>
        <h2>${escapeHtml(project.title)}</h2>
        <p class="client-public-url">${isLive ? `instan.page/${escapeHtml(project.slug)}` : text("Belum dipublikasikan", "Not published yet")}</p>
        <div class="client-page-metrics">
          <span><small>Views</small><strong>${formatNumber(project.views)}</strong></span>
          <span><small>Leads</small><strong>${formatNumber(project.leads)}</strong></span>
          <span><small>CTA Clicks</small><strong>${formatNumber(project.ctaClicks)}</strong></span>
          <span><small>Conversion</small><strong>${conversion}%</strong></span>
        </div>
        <p class="client-page-updated">${text("Diperbarui", "Updated")} ${escapeHtml(project.updatedLabel)}</p>
        <div class="client-page-actions">
          <div class="client-page-actions-main">
            <button class="client-action-main edit" type="button" data-project-action="edit" data-project-id="${project.id}">
              <span aria-hidden="true">✎</span><b>${text("Edit", "Edit")}</b>
            </button>
            <button class="client-action-main preview" type="button" data-project-action="preview" data-project-id="${project.id}">
              <span aria-hidden="true">◉</span><b>${text("Preview", "Preview")}</b>
            </button>
            <button class="client-action-main publish" type="button" data-project-action="publish" data-project-id="${project.id}">
              <span aria-hidden="true">${isLive ? "↙" : "↑"}</span><b>${isLive ? text("Unpublish", "Unpublish") : text("Publish", "Publish")}</b>
            </button>
          </div>
          <div class="client-page-actions-more">
            <button type="button" data-project-action="copy" data-project-id="${project.id}"><span aria-hidden="true">⧉</span>${text("Copy Link", "Copy Link")}</button>
            <button type="button" data-project-action="analytics" data-project-id="${project.id}"><span aria-hidden="true">↗</span>Analytics</button>
            <button type="button" data-project-action="leads" data-project-id="${project.id}"><span aria-hidden="true">◎</span>Leads</button>
            <button type="button" data-project-action="duplicate" data-project-id="${project.id}"><span aria-hidden="true">⊕</span>${text("Duplicate", "Duplicate")}</button>
            <button class="danger" type="button" data-project-action="archive" data-project-id="${project.id}"><span aria-hidden="true">⌫</span>${text("Archive", "Archive")}</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderLeads() {
  const currentPageOptions = new Set(
    Array.from(dashboardElements.leadPageFilter.options).map(
      (option) => option.value,
    ),
  );
  dashboardState.projects.forEach((project) => {
    if (!currentPageOptions.has(project.id)) {
      const option = document.createElement("option");
      option.value = project.id;
      option.textContent = project.title;
      dashboardElements.leadPageFilter.appendChild(option);
    }
  });

  let leads = dashboardState.leads.slice();
  if (dashboardState.leadSearch) {
    const query = dashboardState.leadSearch.toLowerCase();
    leads = leads.filter((lead) =>
      `${lead.name} ${lead.email} ${lead.whatsapp}`
        .toLowerCase()
        .includes(query),
    );
  }
  if (dashboardState.leadPageFilter !== "all") {
    leads = leads.filter(
      (lead) => lead.projectId === dashboardState.leadPageFilter,
    );
  }
  if (dashboardState.leadStatusFilter !== "all") {
    leads = leads.filter(
      (lead) => lead.status === dashboardState.leadStatusFilter,
    );
  }

  dashboardElements.leadTableBody.innerHTML = leads.map(renderLeadRow).join("");
  dashboardElements.leadEmpty.hidden = leads.length > 0;
  document.getElementById("sidebar-lead-count").textContent =
    dashboardState.leads.filter((lead) => lead.status === "new").length;

  dashboardElements.leadTableBody
    .querySelectorAll("select")
    .forEach((select) => {
      select.addEventListener("change", updateLeadStatus);
    });
}

function renderLeadRow(lead) {
  const project = getProjectById(lead.projectId);
  const statuses = ["new", "contacted", "interested", "converted", "lost"];
  return `<tr><td><span class="client-table-person"><i>${initials(lead.name)}</i><b>${escapeHtml(lead.name)}</b></span></td><td><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a><small>${escapeHtml(lead.whatsapp)}</small></td><td>${escapeHtml(project?.title || "—")}</td><td>${escapeHtml(lead.createdAt)}</td><td><select class="client-lead-select ${lead.status}" data-lead-id="${lead.id}">${statuses.map((status) => `<option value="${status}" ${status === lead.status ? "selected" : ""}>${leadStatusLabel(status)}</option>`).join("")}</select></td><td><a class="client-whatsapp-action" href="https://wa.me/${lead.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></td></tr>`;
}

function renderTemplateLibrary() {
  const templates =
    dashboardState.templateFilter === "all"
      ? TEMPLATE_CATALOG
      : TEMPLATE_CATALOG.filter(
          (template) => template.category === dashboardState.templateFilter,
        );
  document.getElementById("template-library").innerHTML = templates
    .map(
      (template) =>
        `<article class="client-template-card"><img src="${template.thumbnail}" alt="${escapeHtml(template.thumbnailAlt)}" width="480" height="300" loading="lazy" /><div><span>${escapeHtml(template.category)} · ${template.goals.map(capitalize).join(", ")}</span><h2>${escapeHtml(template.name)}</h2><p>${escapeHtml(template.description)}</p><div><button class="btn btn-secondary" type="button" data-template-action="preview" data-template-id="${template.id}">${text("Preview", "Preview")}</button><button class="btn btn-primary" type="button" data-template-action="use" data-template-id="${template.id}">${text("Gunakan Template", "Use Template")}</button></div></div></article>`,
    )
    .join("");
}

function renderQuota() {
  const usedSlots = 2;
  const maxSlots = 3;
  const percentage = `${(usedSlots / maxSlots) * 100}%`;
  document.getElementById("sidebar-slot-used").textContent = usedSlots;
  document.getElementById("billing-used-slots").textContent = usedSlots;
  document.getElementById("billing-remaining-slots").textContent =
    maxSlots - usedSlots;
  document.getElementById("billing-slot-progress").style.width = percentage;
}

function populateUserData() {
  const user = getDashboardUser();
  const name = user.name || deriveName(user.email) || "Kamu";
  document.getElementById("welcome-name").textContent = name;
  document.getElementById("topbar-user-name").textContent = name;
  document.getElementById("user-avatar").textContent = initials(name);
}

function populateSettingsForm() {
  const user = getDashboardUser();
  const savedSettings = readJsonStorage(DASHBOARD_SETTINGS_STORAGE_KEY) || {};
  const form = dashboardElements.settingsForm;
  form.elements.name.value = savedSettings.name || user.name || "";
  form.elements.email.value = savedSettings.email || user.email || "";
  form.elements.whatsapp.value = savedSettings.whatsapp || user.whatsapp || "";
  form.elements.businessName.value = savedSettings.businessName || "";
  form.elements.brandColor.value = savedSettings.brandColor || "#159b8c";
  form.elements.defaultWhatsapp.value =
    savedSettings.defaultWhatsapp || user.whatsapp || "";
  form.elements.defaultCta.value = savedSettings.defaultCta || "";
  form.elements.leadNotifications.checked =
    savedSettings.leadNotifications !== false;
}

function saveSettings(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const settings = Object.fromEntries(formData.entries());
  settings.leadNotifications =
    event.currentTarget.elements.leadNotifications.checked;
  localStorage.setItem(
    DASHBOARD_SETTINGS_STORAGE_KEY,
    JSON.stringify(settings),
  );

  const user = getDashboardUser();
  localStorage.setItem(
    DASHBOARD_USER_STORAGE_KEY,
    JSON.stringify({
      ...user,
      name: settings.name,
      email: settings.email,
      whatsapp: settings.whatsapp,
    }),
  );
  populateUserData();

  const status = document.getElementById("settings-status");
  status.textContent = text("Pengaturan tersimpan.", "Settings saved.");
  window.setTimeout(() => (status.textContent = ""), 2500);
}

function handleGlobalSearch(event) {
  dashboardState.pageSearch = event.target.value.trim();
  dashboardElements.pageSearch.value = event.target.value;
  renderLandingPages();
  if (dashboardState.pageSearch) showDashboardView("pages");
}

function handlePageSearch(event) {
  dashboardState.pageSearch = event.target.value.trim();
  renderLandingPages();
}

function handlePageSort(event) {
  dashboardState.pageSort = event.target.value;
  renderLandingPages();
}

function setPageFilter(filter) {
  dashboardState.pageFilter = filter;
  document.querySelectorAll("[data-page-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.pageFilter === filter);
  });
  renderLandingPages();
}

function handleLeadSearch(event) {
  dashboardState.leadSearch = event.target.value.trim();
  renderLeads();
}

function handleLeadFilters() {
  dashboardState.leadPageFilter = dashboardElements.leadPageFilter.value;
  dashboardState.leadStatusFilter = dashboardElements.leadStatusFilter.value;
  renderLeads();
}

function setTemplateFilter(filter) {
  dashboardState.templateFilter = filter;
  document.querySelectorAll("[data-template-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.templateFilter === filter);
  });
  renderTemplateLibrary();
}

function updateLeadStatus(event) {
  const lead = dashboardState.leads.find(
    (item) => item.id === event.target.dataset.leadId,
  );
  if (!lead) return;
  lead.status = event.target.value;
  renderOverviewLeads();
  renderLeads();
  showToast(text("Status lead diperbarui.", "Lead status updated."));
}

function handleProjectAction(button) {
  const project = getProjectById(button.dataset.projectId);
  if (!project) return;

  const action = button.dataset.projectAction;
  if (action === "edit") activateAndOpenProject(project, "editor.html");
  if (action === "preview")
    activateAndOpenProject(
      project,
      `p.html?slug=${project.slug}&preview=1`,
      true,
    );
  if (action === "copy") copyProjectLink(project);
  if (action === "publish") toggleProjectPublish(project);
  if (action === "analytics") showProjectAnalytics(project);
  if (action === "leads") showProjectLeads(project);
  if (action === "duplicate") duplicateProject(project);
  if (action === "archive") archiveProject(project);
}

function showProjectAnalytics(project) {
  const conversion = project.views
    ? ((project.leads / project.views) * 100).toFixed(1)
    : "0.0";
  showToast(
    `${project.title}: ${formatNumber(project.views)} views · ${project.leads} leads · ${conversion}% conversion`,
  );
}

function showProjectLeads(project) {
  dashboardState.leadPageFilter = project.id;
  dashboardElements.leadPageFilter.value = project.id;
  renderLeads();
  showDashboardView("leads");
}

function activateAndOpenProject(project, destination, newTab = false) {
  const template = getTemplateById(project.templateId);
  const storedProject = dashboardState.context.FlowStore.getProject();
  const activeProject =
    project.isReal && storedProject
      ? storedProject
      : {
          ...createDefaultProject(template),
          title: project.title,
          slug: project.slug,
          status: project.status === "live" ? "published" : "draft",
          publishedAt:
            project.status === "live" ? new Date().toISOString() : null,
        };

  dashboardState.context.FlowStore.setTemplateId(template.id);
  dashboardState.context.FlowStore.setProject(activeProject);
  if (newTab) window.open(destination, "_blank", "noopener");
  else window.location.href = destination;
}

function copyProjectLink(project) {
  if (project.status !== "live") {
    showToast(
      text(
        "Publish halaman sebelum menyalin link.",
        "Publish the page before copying its link.",
      ),
    );
    return;
  }
  copyText(`https://instan.page/${project.slug}`);
  showToast(text("Link halaman berhasil disalin.", "Page link copied."));
}

function toggleProjectPublish(project) {
  project.status = project.status === "live" ? "draft" : "live";
  project.updatedLabel = text("baru saja", "just now");
  project.updatedOrder = 20;

  if (project.isReal) {
    dashboardState.context.FlowStore.updateProject({
      status: project.status === "live" ? "published" : "draft",
      publishedAt: project.status === "live" ? new Date().toISOString() : null,
    });
  }

  renderDashboardApp();
  showToast(
    project.status === "live"
      ? text("Landing page berhasil dipublish.", "Landing page published.")
      : text(
          "Landing page kembali menjadi draft.",
          "Landing page moved back to draft.",
        ),
  );
}

function duplicateProject(project) {
  const duplicateNumber = dashboardState.projects.filter((item) =>
    item.title.startsWith(project.title),
  ).length;
  dashboardState.projects.unshift({
    ...project,
    id: `copy_${Date.now()}`,
    title: `${project.title} Copy ${duplicateNumber}`,
    slug: `${project.slug}-copy-${duplicateNumber}`,
    status: "draft",
    views: 0,
    leads: 0,
    ctaClicks: 0,
    updatedLabel: text("baru saja", "just now"),
    updatedOrder: 30,
    isReal: false,
  });
  renderDashboardApp();
  showToast(
    text("Landing page berhasil diduplicate.", "Landing page duplicated."),
  );
}

function archiveProject(project) {
  project.status = "archived";
  project.updatedLabel = text("baru saja", "just now");
  renderDashboardApp();
  showToast(text("Landing page diarsipkan.", "Landing page archived."));
}

function handleTemplateAction(button) {
  const template = getTemplateById(button.dataset.templateId);
  if (!template) return;

  dashboardState.context.FlowStore.setTemplateId(template.id);
  if (button.dataset.templateAction === "preview") {
    window.location.href = "preview.html";
    return;
  }

  dashboardState.context.FlowStore.setProject(createDefaultProject(template));
  window.location.href = "editor.html";
}

function createLandingPage() {
  window.location.href = "mulai.html";
}

function exportLeadsCsv() {
  const rows = [
    ["Nama", "Email", "WhatsApp", "Landing Page", "Status", "Tanggal"],
    ...dashboardState.leads.map((lead) => [
      lead.name,
      lead.email,
      lead.whatsapp,
      getProjectById(lead.projectId)?.title || "",
      leadStatusLabel(lead.status),
      lead.createdAt,
    ]),
  ];
  const csv = rows
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "instanpage-leads.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast(text("File CSV berhasil dibuat.", "CSV file created."));
}

function logoutUser() {
  localStorage.removeItem(DASHBOARD_USER_STORAGE_KEY);
  window.location.href = "login.html";
}

function getDashboardUser() {
  return readJsonStorage(DASHBOARD_USER_STORAGE_KEY) || {};
}

function readJsonStorage(key) {
  return DashboardStorage?.getJson(key, null) || null;
}

function getProjectById(projectId) {
  return dashboardState.projects.find((project) => project.id === projectId);
}

function statusLabel(status) {
  const labels = {
    live: text("Live", "Live"),
    draft: text("Draft", "Draft"),
    expired: text("Expired", "Expired"),
    archived: text("Archived", "Archived"),
  };
  return labels[status] || capitalize(status);
}

function leadStatusLabel(status) {
  const labels = {
    new: text("Baru", "New"),
    contacted: text("Dihubungi", "Contacted"),
    interested: text("Tertarik", "Interested"),
    converted: text("Konversi", "Converted"),
    lost: text("Tidak lanjut", "Lost"),
  };
  return labels[status] || capitalize(status);
}

function formatNumber(value) {
  return new Intl.NumberFormat(
    dashboardState.context?.isEnglish() ? "en-US" : "id-ID",
  ).format(value);
}

function initials(name) {
  return DashboardText.initials(name);
}

function deriveName(email) {
  return email?.includes("@") ? email.split("@")[0] : "";
}

function capitalize(value) {
  return DashboardText.capitalize(value);
}

function text(indonesian, english) {
  return dashboardState.context?.isEnglish() ? english : indonesian;
}

function escapeHtml(value) {
  return DashboardText.escapeHtml(value);
}

function copyText(value) {
  DashboardClipboard.copyText(value).catch(() => {});
}

let toastTimer;
function showToast(message) {
  window.clearTimeout(toastTimer);
  dashboardElements.toast.textContent = message;
  dashboardElements.toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    dashboardElements.toast.classList.remove("show");
  }, 2600);
}
