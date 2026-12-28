(function () {
  "use strict";

  const STATIC_SLUGS = new Set(["ac-newscience-biotech-acquisitions-2026", "ac-newscience-biotech-licensing-deals-2026", "ac-newscience-biotech-stock-screener", "ac-newscience-biotech-watchlist", "ac-newscience-clinical-evidence", "ac-newscience-clinical-trial-failures-2026", "ac-newscience-drugs-in-development", "ac-newscience-expected-trial-results", "ac-newscience-jpm-healthcare-conference-2027", "ac-newscience-nct-to-pubmed", "ai-agentgates-compute", "ai-agentgates-rent-vm", "ai-aistlabs-aistlabs", "ai-analyticslegends-sap-analytics", "ai-associatepro-associatepro", "ai-botsgo-plaza", "ai-bowmark-bowmark", "ai-boxfor-boxfor", "ai-brainmemory-brain", "ai-browse-browse-ai", "ai-cartesia-mcp", "ai-connectorvet-account", "ai-connectorvet-check", "ai-cookiy-cookiy", "ai-fluum-mcp"]);
  const PAGE_SIZE = 30;

  const state = {
    servers: [],
    filtered: [],
    selectedSlugs: new Set(),
    client: "cursor",
    page: 1,
    activeServerSlug: ""
  };

  const el = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function serverHref(slug) {
    return STATIC_SLUGS.has(slug)
      ? "servers/" + encodeURIComponent(slug) + ".html"
      : "index.html?server=" + encodeURIComponent(slug);
  }

  function buildCombinedConfig() {
    const rootKey = state.client === "vscode" ? "servers" : "mcpServers";
    const map = {};
    const bySlug = new Map(state.servers.map((s) => [s.slug, s]));
    for (const slug of state.selectedSlugs) {
      const srv = bySlug.get(slug);
      if (!srv || !srv.mcp_snippets || !srv.mcp_snippets.entries) continue;
      const entry = srv.mcp_snippets.entries[state.client];
      if (entry) map[slug] = entry;
    }
    return JSON.stringify({ [rootKey]: map }, null, 2);
  }

  function renderBuilder() {
    const pre = el("builder-output");
    const countEl = el("selected-count");
    if (countEl) countEl.textContent = String(state.selectedSlugs.size);
    if (pre) pre.textContent = buildCombinedConfig();
    document.querySelectorAll("[data-client-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-client-tab") === state.client);
    });
  }

  function renderInspector(slug) {
    const box = el("server-inspector");
    if (!box) return;
    const srv = state.servers.find((s) => s.slug === slug);
    if (!srv) {
      box.classList.add("hidden");
      return;
    }
    state.activeServerSlug = srv.slug;
    const snippetObj = (srv.mcp_snippets && srv.mcp_snippets[state.client]) || {};
    const snippetStr = JSON.stringify(snippetObj, null, 2);
    const repoLink = srv.repository_url
      ? `<a class="btn btn-sm" href="${escapeHtml(srv.repository_url)}" target="_blank" rel="noopener noreferrer">Repository</a>`
      : "";
    const webLink = srv.website_url
      ? `<a class="btn btn-sm" href="${escapeHtml(srv.website_url)}" target="_blank" rel="noopener noreferrer">Website</a>`
      : "";
    const staticLink = STATIC_SLUGS.has(srv.slug)
      ? `<a class="btn btn-sm" href="servers/${encodeURIComponent(srv.slug)}.html">Dedicated Page</a>`
      : "";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <span class="badge">${escapeHtml(srv.category)}</span>
          <span class="badge badge-muted">${escapeHtml(srv.primary_transport)}</span>
          <span class="badge badge-muted">v${escapeHtml(srv.version)}</span>
          <h2 style="margin:8px 0 4px;">${escapeHtml(srv.title)}</h2>
          <div class="server-name">${escapeHtml(srv.name)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="inspector-add-btn">
            ${state.selectedSlugs.has(srv.slug) ? "Remove from Builder" : "+ Add to Builder"}
          </button>
          <button type="button" class="btn btn-sm" id="inspector-close-btn">Close</button>
        </div>
      </div>
      <p style="margin:12px 0;">${escapeHtml(srv.description)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        ${repoLink}${webLink}${staticLink}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong>${escapeHtml(state.client.toUpperCase())} mcp.json snippet</strong>
        <button type="button" class="btn btn-sm" id="inspector-copy-btn">Copy Snippet</button>
      </div>
      <pre class="code-box" id="inspector-snippet">${escapeHtml(snippetStr)}</pre>
    `;
    box.classList.remove("hidden");

    el("inspector-close-btn")?.addEventListener("click", () => {
      box.classList.add("hidden");
      const url = new URL(window.location.href);
      url.searchParams.delete("server");
      window.history.replaceState({}, "", url.toString());
    });

    el("inspector-add-btn")?.addEventListener("click", () => {
      if (state.selectedSlugs.has(srv.slug)) state.selectedSlugs.delete(srv.slug);
      else state.selectedSlugs.add(srv.slug);
      renderBuilder();
      renderList();
      renderInspector(srv.slug);
    });

    el("inspector-copy-btn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(snippetStr);
      const btn = el("inspector-copy-btn");
      if (btn) btn.textContent = "Copied!";
      setTimeout(() => { if (btn) btn.textContent = "Copy Snippet"; }, 1400);
    });
  }

  function applyFilters() {
    const q = (el("search-input")?.value || "").trim().toLowerCase();
    const cat = el("category-filter")?.value || "";
    const tp = el("transport-filter")?.value || "";

    state.filtered = state.servers.filter((srv) => {
      if (cat && srv.category !== cat) return false;
      if (tp && !(srv.transports || []).includes(tp)) return false;
      if (q) {
        const hay = `${srv.name} ${srv.title} ${srv.description} ${srv.primary_package || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    state.page = 1;
    renderList();
  }

  function renderList() {
    const container = el("server-grid");
    const countLabel = el("result-count");
    const pageInfo = el("page-info");
    if (!container) return;

    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    state.page = Math.min(Math.max(1, state.page), totalPages);
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = state.filtered.slice(start, start + PAGE_SIZE);

    if (countLabel) countLabel.textContent = `${total} servers matched`;
    if (pageInfo) pageInfo.textContent = `Page ${state.page} / ${totalPages}`;

    if (slice.length === 0) {
      container.innerHTML = `<div class="panel">No MCP servers match your current filter.</div>`;
      return;
    }

    container.innerHTML = slice.map((srv) => {
      const isChecked = state.selectedSlugs.has(srv.slug);
      const featBadge = srv.is_featured ? `<span class="badge badge-featured">Featured</span>` : "";
      const tpBadges = (srv.transports || []).map((t) => `<span class="badge badge-muted">${escapeHtml(t)}</span>`).join("");
      return `
        <article class="server-card ${srv.is_featured ? "featured" : ""}">
          <div>
            <div class="badge-row" style="margin-top:0;margin-bottom:8px;">
              ${featBadge}
              <span class="badge">${escapeHtml(srv.category)}</span>
              ${tpBadges}
            </div>
            <h3><a href="${serverHref(srv.slug)}" data-inspect-slug="${escapeHtml(srv.slug)}">${escapeHtml(srv.title)}</a></h3>
            <div class="server-name">${escapeHtml(srv.name)}</div>
            <p class="server-desc">${escapeHtml(srv.description)}</p>
          </div>
          <div class="card-actions">
            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" data-toggle-slug="${escapeHtml(srv.slug)}" ${isChecked ? "checked" : ""}>
              <span>Include in mcp.json</span>
            </label>
            <a href="${serverHref(srv.slug)}" data-inspect-slug="${escapeHtml(srv.slug)}">Details &rarr;</a>
          </div>
        </article>
      `;
    }).join("");

    container.querySelectorAll("[data-toggle-slug]").forEach((cb) => {
      cb.addEventListener("change", (ev) => {
        const slug = ev.target.getAttribute("data-toggle-slug");
        if (!slug) return;
        if (ev.target.checked) state.selectedSlugs.add(slug);
        else state.selectedSlugs.delete(slug);
        renderBuilder();
      });
    });

    container.querySelectorAll("[data-inspect-slug]").forEach((lnk) => {
      lnk.addEventListener("click", (ev) => {
        const slug = lnk.getAttribute("data-inspect-slug");
        if (slug && !STATIC_SLUGS.has(slug)) {
          ev.preventDefault();
          const url = new URL(window.location.href);
          url.searchParams.set("server", slug);
          window.history.replaceState({}, "", url.toString());
          renderInspector(slug);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  async function init() {
    const res = await fetch("v1/catalog.json");
    const data = await res.json();
    state.servers = Array.isArray(data.servers) ? data.servers : [];
    state.filtered = state.servers.slice();
    if (state.servers.length > 0) {
      state.selectedSlugs.add(state.servers[0].slug);
    }

    el("search-input")?.addEventListener("input", applyFilters);
    el("category-filter")?.addEventListener("change", applyFilters);
    el("transport-filter")?.addEventListener("change", applyFilters);

    el("prev-page-btn")?.addEventListener("click", () => {
      if (state.page > 1) { state.page -= 1; renderList(); }
    });
    el("next-page-btn")?.addEventListener("click", () => {
      const maxPage = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
      if (state.page < maxPage) { state.page += 1; renderList(); }
    });

    document.querySelectorAll("[data-client-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.client = btn.getAttribute("data-client-tab") || "cursor";
        renderBuilder();
        if (state.activeServerSlug && !el("server-inspector")?.classList.contains("hidden")) {
          renderInspector(state.activeServerSlug);
        }
      });
    });

    el("copy-builder-btn")?.addEventListener("click", () => {
      const text = buildCombinedConfig();
      navigator.clipboard?.writeText(text);
      const btn = el("copy-builder-btn");
      if (btn) btn.textContent = "Copied!";
      setTimeout(() => { if (btn) btn.textContent = "Copy mcp.json"; }, 1400);
    });

    el("download-builder-btn")?.addEventListener("click", () => {
      const blob = new Blob([buildCombinedConfig() + "\n"], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = state.client === "claude" ? "claude_desktop_config.json" : "mcp.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    el("clear-builder-btn")?.addEventListener("click", () => {
      state.selectedSlugs.clear();
      renderBuilder();
      renderList();
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("category") && el("category-filter")) {
      el("category-filter").value = params.get("category");
    }
    if (params.get("transport") && el("transport-filter")) {
      el("transport-filter").value = params.get("transport");
    }

    applyFilters();
    renderBuilder();

    const serverParam = params.get("server");
    if (serverParam) {
      renderInspector(serverParam);
    }
  }

  init().catch((err) => {
    const container = el("server-grid");
    if (container) container.innerHTML = `<div class="panel">Failed to load catalog: ${escapeHtml(err)}</div>`;
  });
})();
