(function () {
  "use strict";

  var STORAGE_KEY = "dutybridge_pro_license_v1";
  var PAGE_SIZE = 50;

  var bootstrap = window.DUTYBRIDGE_BOOTSTRAP || {};
  var matrix = bootstrap.matrix || {};
  var appConfig = bootstrap.config || {};
  var Engine = window.DutyBridgeEngine;

  var state = {
    channel: "etsy",
    hsLines: 3,
    proUnlocked: false,
    proLicense: null,
    csvHeaders: [],
    csvRows: [],
    csvColMap: null,
    csvAudit: null,
    csvPage: 1,
    csvSearch: "",
    lastSingleResult: null,
    lastBundleRows: []
  };

  function el(id) {
    return document.getElementById(id);
  }

  function fmtMoney(amount, symbol) {
    if (amount === null || amount === undefined || !isFinite(Number(amount))) return "N/A";
    var num = Number(amount);
    var sign = num < 0 ? "-" : "";
    return sign + (symbol || "$") + Math.abs(num).toFixed(2);
  }

  function fmtSignedMoney(amount, symbol) {
    if (amount === null || amount === undefined || !isFinite(Number(amount))) return "N/A";
    var num = Number(amount);
    var sign = num < 0 ? "-" : "+";
    return sign + (symbol || "$") + Math.abs(num).toFixed(2);
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadProFromStorage() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved && saved.status === "active" && saved.key) {
        state.proUnlocked = true;
        state.proLicense = saved;
      }
    } catch (err) {
      // Ignore storage access errors
    }
  }

  function syncProUi() {
    var pill = el("pro-status-pill");
    var openBtn = el("btn-open-pro-modal");
    var clearBtn = el("btn-clear-license");
    var lockOverlay = el("csv-pro-lock-overlay");

    if (state.proUnlocked) {
      if (pill) {
        var last4 = state.proLicense && state.proLicense.keyLast4 ? " (••••" + state.proLicense.keyLast4 + ")" : "";
        pill.textContent = "\u2713 Pro Unlocked" + last4;
        pill.classList.add("unlocked");
      }
      if (openBtn) openBtn.textContent = "Manage Pro Key";
      if (clearBtn) clearBtn.hidden = false;
      if (lockOverlay) lockOverlay.hidden = true;
    } else {
      if (pill) {
        pill.textContent = "Free Mode";
        pill.classList.remove("unlocked");
      }
      if (openBtn) openBtn.textContent = "Unlock Pro ($19)";
      if (clearBtn) clearBtn.hidden = true;
    }

    var proTags = document.querySelectorAll(".pro-tag");
    for (var i = 0; i < proTags.length; i += 1) {
      proTags[i].style.display = state.proUnlocked ? "none" : "inline-block";
    }
  }

  function openProModal(customReason) {
    var modal = el("pro-modal");
    if (!modal) return;
    var fb = el("license-feedback");
    if (fb) {
      if (customReason) {
        fb.textContent = customReason;
        fb.className = "license-feedback warn";
        fb.hidden = false;
      } else {
        fb.hidden = true;
      }
    }
    modal.hidden = false;
    var keyInput = el("input-license-key");
    if (keyInput && !state.proUnlocked) keyInput.focus();
  }

  function closeProModal() {
    var modal = el("pro-modal");
    if (modal) modal.hidden = true;
  }

  function validatePolarLicense() {
    var keyInput = el("input-license-key");
    var fb = el("license-feedback");
    var btn = el("btn-validate-license");
    if (!keyInput || !fb) return;

    var trimmedKey = keyInput.value.trim();
    if (!trimmedKey) {
      fb.textContent = "Please paste your license key first.";
      fb.className = "license-feedback error";
      fb.hidden = false;
      return;
    }

    if (btn) btn.disabled = true;
    fb.textContent = "Checking your license key...";
    fb.className = "license-feedback warn";
    fb.hidden = false;

    var validateUrl = appConfig.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var orgId = appConfig.polar_organization_id || "";

    fetch(validateUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: trimmedKey,
        organization_id: orgId
      })
    })
      .then(function (resp) {
        return resp.json().catch(function () { return {}; }).then(function (data) {
          return { ok: resp.ok, data: data };
        });
      })
      .then(function (result) {
        var d = result.data || {};
        var isValid = result.ok && (d.status === "granted" || d.valid === true || (d.id && !d.error));
        if (isValid) {
          var saved = {
            status: "active",
            keyLast4: trimmedKey.slice(-4),
            key: trimmedKey,
            validatedAt: new Date().toISOString()
          };
          state.proUnlocked = true;
          state.proLicense = saved;
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
          } catch (err) {
            // Ignore local storage errors
          }
          fb.textContent = "Pro unlocked! All bulk CSV downloads, full table rows, and A4 PDF reports are ready.";
          fb.className = "license-feedback success";
          fb.hidden = false;
          syncProUi();
          renderCsvTable();
        } else {
          fb.textContent = "That license key was not recognized or has expired. Double-check the code from your receipt.";
          fb.className = "license-feedback error";
          fb.hidden = false;
        }
      })
      .catch(function () {
        fb.textContent = "Could not verify your license key right now. Please check your internet connection and try again.";
        fb.className = "license-feedback warn";
        fb.hidden = false;
      })
      .finally(function () {
        if (btn) btn.disabled = false;
      });
  }

  function clearProLicense() {
    state.proUnlocked = false;
    state.proLicense = null;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // Ignore
    }
    var fb = el("license-feedback");
    if (fb) {
      fb.textContent = "License key removed from this browser.";
      fb.className = "license-feedback warn";
      fb.hidden = false;
    }
    syncProUi();
    renderCsvTable();
  }

  function switchTab(tabName) {
    var btnSingle = el("tab-btn-single");
    var btnCsv = el("tab-btn-csv");
    var panelSingle = el("panel-single");
    var panelCsv = el("panel-csv");
    var isSingle = tabName !== "csv";

    if (btnSingle) btnSingle.setAttribute("aria-selected", isSingle ? "true" : "false");
    if (btnCsv) btnCsv.setAttribute("aria-selected", isSingle ? "false" : "true");
    if (panelSingle) panelSingle.hidden = !isSingle;
    if (panelCsv) panelCsv.hidden = isSingle;
  }

  function setActiveChannel(channelId) {
    state.channel = channelId;
    var btns = document.querySelectorAll("#input-channel button[data-channel]");
    for (var i = 0; i < btns.length; i += 1) {
      var active = btns[i].getAttribute("data-channel") === channelId;
      btns[i].classList.toggle("active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
    var adsWrap = el("offsite-ads-field");
    if (adsWrap) adsWrap.hidden = channelId !== "etsy";
    var csvChannel = el("csv-channel");
    if (csvChannel && csvChannel.value !== channelId) csvChannel.value = channelId;
    var csvAdsWrap = el("csv-ads-buffer-field");
    if (csvAdsWrap) csvAdsWrap.hidden = channelId !== "etsy";
  }

  function setActiveHsLines(hsLines) {
    var n = Math.max(1, Math.min(5, parseInt(hsLines, 10) || 1));
    state.hsLines = n;
    var btns = document.querySelectorAll("#input-hs-lines button[data-hs]");
    for (var i = 0; i < btns.length; i += 1) {
      var active = parseInt(btns[i].getAttribute("data-hs"), 10) === n;
      btns[i].classList.toggle("active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function readSingleInputs() {
    return {
      channel: state.channel,
      destination: el("input-destination").value,
      origin: el("input-origin").value,
      category: el("input-category").value,
      currency: el("input-currency").value,
      fx_rate: el("input-fx-rate").value,
      item_price: el("input-item-price").value,
      shipping_charged: el("input-shipping-charged").value,
      product_cost: el("input-product-cost").value,
      actual_postage: el("input-actual-postage").value,
      hs_lines: state.hsLines,
      offsite_ads: state.channel === "etsy" ? el("input-offsite-ads").value : 0,
      seller_covers_duty: el("input-seller-covers-duty").checked,
      target_margin: el("input-target-margin").value,
      price_ending: ".99"
    };
  }

  function renderSingleDiagnosis() {
    if (!Engine || !matrix.channels) return;
    var params = readSingleInputs();
    var res = Engine.calculateOrderMargin(matrix, params);
    var bundleRows = Engine.computeBundleMatrix(matrix, params);
    state.lastSingleResult = res;
    state.lastBundleRows = bundleRows;

    var sym = res.symbol;
    var banner = el("deficit-alert-banner");
    var targetMargin = Number(params.target_margin || 25);

    if (banner) {
      if (res.status === "deficit") {
        banner.className = "status-banner deficit";
        el("banner-title").textContent =
          "\u26a0\ufe0f Deficit Alert: " + fmtMoney(res.net_profit, sym) + " loss on this " + res.hs_lines + "-category " + res.destination + " order!";
        el("banner-desc").textContent = res.customs_note + ". Raise your item price to at least " + fmtMoney(res.breakeven_price, sym) + " to stop losing money.";
      } else if (res.status === "thin") {
        banner.className = "status-banner thin";
        el("banner-title").textContent =
          "\u26a1 Thin Margin: " + res.net_margin_pct.toFixed(1) + "% net profit \u2014 below your " + targetMargin + "% goal.";
        el("banner-desc").textContent = res.customs_note + ". Consider pricing at " + fmtMoney(res.safe_price, sym) + " to hit your target.";
      } else {
        banner.className = "status-banner safe";
        el("banner-title").textContent =
          "\u2713 Healthy Margin: " + res.net_margin_pct.toFixed(1) + "% net profit after all fees & customs.";
        el("banner-desc").textContent = res.customs_note + ".";
      }
    }

    var netEl = el("kpi-net-profit");
    if (netEl) {
      netEl.querySelector(".kpi-value").textContent = fmtSignedMoney(res.net_profit, sym);
      netEl.querySelector(".kpi-value").className = "kpi-value " + (res.net_profit < 0 ? "negative" : "positive");
      netEl.querySelector(".kpi-sub").textContent = res.net_margin_pct.toFixed(1) + "% net margin";
    }

    var feeEl = el("kpi-fee-customs");
    if (feeEl) {
      feeEl.querySelector(".kpi-value").textContent = fmtMoney(res.total_fees_and_customs, sym);
      feeEl.querySelector(".kpi-sub").textContent =
        fmtMoney(res.total_channel_fee, sym) + " fees + " + fmtMoney(res.total_customs, sym) + " customs";
    }

    var beEl = el("kpi-breakeven-price");
    if (beEl) {
      beEl.querySelector(".kpi-value").textContent = res.breakeven_price !== null ? fmtMoney(res.breakeven_price, sym) : "Unreachable";
      beEl.querySelector(".kpi-sub").textContent = "Minimum item price to break even";
    }

    var safeEl = el("kpi-safe-price");
    if (safeEl) {
      safeEl.querySelector(".kpi-value").textContent = res.safe_price !== null ? fmtMoney(res.safe_price, sym) : "Exceeds fee cap";
      safeEl.querySelector(".kpi-sub").textContent =
        res.margin_unreachable ? "Margin target exceeds maximum possible after fees" : "For " + targetMargin + "% net margin (.99 ending)";
    }

    var listEl = el("cost-breakdown-list");
    if (listEl) {
      var rowsHtml = "";
      rowsHtml += "<li><span>Buyer Payment (Item + Shipping)</span><strong class='money'>" + fmtMoney(res.gross_revenue, sym) + "</strong></li>";
      rowsHtml += "<li><span>\u2212 " + escapeHtml(res.channel_name) + " Fees</span><span class='money'>-" + fmtMoney(res.channel_base_fee, sym) + "</span></li>";
      if (res.offsite_ads_fee > 0) {
        rowsHtml += "<li><span>\u2212 Etsy Offsite Ads Fee</span><span class='money'>-" + fmtMoney(res.offsite_ads_fee, sym) + "</span></li>";
      }
      rowsHtml += "<li><span>\u2212 Customs Duty &amp; Handling (" + escapeHtml(res.customs_note) + ")</span><span class='money'>-" + fmtMoney(res.total_customs, sym) + "</span></li>";
      rowsHtml += "<li><span>\u2212 Product Cost + Actual Postage</span><span class='money'>-" + fmtMoney(res.cogs_and_postage, sym) + "</span></li>";
      rowsHtml += "<li class='total-row'><span>= Net Money in Your Pocket</span><span class='money'>" + fmtSignedMoney(res.net_profit, sym) + "</span></li>";
      listEl.innerHTML = rowsHtml;
    }

    renderBundleMatrix(bundleRows, sym, res.hs_lines, params.destination);
    renderPrintSheet();
  }

  function renderBundleMatrix(rows, sym, activeHs, dest) {
    var tbody = el("bundle-matrix-body");
    if (!tbody) return;
    var html = "";
    for (var i = 0; i < rows.length; i += 1) {
      var r = rows[i];
      var cls = r.hs_lines === activeHs ? " class='active-hs-row'" : "";
      var profitCls = r.net_profit < 0 ? "negative" : "positive";
      html += "<tr" + cls + ">" +
        "<td><strong>" + r.hs_lines + (r.hs_lines === 1 ? " category" : " categories") + "</strong></td>" +
        "<td class='num'>" + fmtMoney(r.customs_cost, sym) + "</td>" +
        "<td class='num " + profitCls + "'>" + fmtSignedMoney(r.net_profit, sym) + "</td>" +
        "<td class='num'>" + (r.breakeven_total !== null ? fmtMoney(r.breakeven_total, sym) : "N/A") + "</td>" +
        "<td class='num'>" + (r.safe_bundle_price !== null ? fmtMoney(r.safe_bundle_price, sym) : "N/A") + "</td>" +
        "<td>" + escapeHtml(r.tip) + "</td>" +
        "</tr>";
    }
    tbody.innerHTML = html;

    var tipBox = el("bundle-tip-text");
    if (tipBox && rows.length >= 3) {
      var rowActive = rows[activeHs - 1] || rows[2];
      var row1 = rows[0];
      var extraCost = Math.max(0, rowActive.customs_cost - row1.customs_cost);
      if (dest === "EU") {
        tipBox.textContent =
          "Seller Tip: Combining " + activeHs + " different item types into 1 box adds " + fmtMoney(rowActive.customs_cost, sym) +
          " in EU parcel fees. Pre-pack matching items into a single-category set (1 HS line) to save " + fmtMoney(extraCost, sym) +
          " per order, or set your minimum EU bundle spend to " + (rowActive.breakeven_total !== null ? fmtMoney(rowActive.breakeven_total, sym) : "break-even") + ".";
      } else {
        tipBox.textContent =
          "Seller Tip: Keeping orders under a single pre-packed category simplifies customs declarations and protects your bundle profit (" +
          fmtSignedMoney(row1.net_profit, sym) + " at 1 category vs " + fmtSignedMoney(rowActive.net_profit, sym) + " at " + activeHs + ").";
      }
    }
  }

  function buildShareUrl() {
    var p = readSingleInputs();
    var q = new URLSearchParams();
    q.set("channel", p.channel);
    q.set("dest", p.destination);
    q.set("origin", p.origin);
    q.set("cat", p.category);
    q.set("currency", p.currency);
    q.set("price", p.item_price);
    q.set("ship", p.shipping_charged);
    q.set("cost", p.product_cost);
    q.set("postage", p.actual_postage);
    q.set("hs", String(p.hs_lines));
    if (p.channel === "etsy") q.set("ads", String(p.offsite_ads));
    q.set("margin", String(p.target_margin));
    return window.location.origin + window.location.pathname + "?" + q.toString();
  }

  function copyShareSummary() {
    var res = state.lastSingleResult;
    if (!res) return;
    var sym = res.symbol;
    var lines = [
      "DutyBridge Studio Margin Check (" + res.channel_name + " -> " + res.destination + ")",
      "Gross Order: " + fmtMoney(res.gross_revenue, sym),
      "Channel Fees: -" + fmtMoney(res.total_channel_fee, sym),
      "Customs & Handling: -" + fmtMoney(res.total_customs, sym) + " (" + res.customs_note + ")",
      "Product + Postage: -" + fmtMoney(res.cogs_and_postage, sym),
      "Net Profit: " + fmtSignedMoney(res.net_profit, sym) + " (" + res.net_margin_pct.toFixed(1) + "%)",
      "Break-Even Price: " + fmtMoney(res.breakeven_price, sym) + " | Target Safe Price: " + fmtMoney(res.safe_price, sym),
      "Interactive Link: " + buildShareUrl()
    ];
    var text = lines.join("\n");
    var btn = el("btn-copy-summary");
    var showCopied = function () {
      if (!btn) return;
      if (!btn.getAttribute("data-orig-label")) {
        btn.setAttribute("data-orig-label", btn.textContent);
      }
      btn.textContent = "\u2713 Copied to clipboard";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        btn.textContent = btn.getAttribute("data-orig-label") || "Copy Margin Summary & Share Link";
      }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {
        fallbackCopyText(text, showCopied);
      });
    } else {
      fallbackCopyText(text, showCopied);
    }
  }

  function fallbackCopyText(text, onDone) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      if (document.execCommand("copy") && typeof onDone === "function") {
        onDone();
      }
      document.body.removeChild(ta);
    } catch (err) {
      // Ignore clipboard errors
    }
  }

  function downloadTextFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType || "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function exportBundleMatrixSheet() {
    if (!state.proUnlocked) {
      openProModal("Unlock DutyBridge Pro ($19) to download the Multi-HS Bundle Price Sheet CSV.");
      return;
    }
    var res = state.lastSingleResult;
    var rows = state.lastBundleRows || [];
    if (!res || !rows.length) return;
    var headers = [
      "Categories in Box (HS Lines)",
      "Channel",
      "Destination",
      "Customs Duty & Handling",
      "Net Profit at Current Price",
      "Break-Even Order Total",
      "Recommended Bundle Price",
      "Seller Tip"
    ];
    var csvRows = rows.map(function (r) {
      return [
        String(r.hs_lines),
        res.channel_name,
        res.destination,
        r.customs_cost.toFixed(2),
        r.net_profit.toFixed(2),
        r.breakeven_total !== null ? r.breakeven_total.toFixed(2) : "",
        r.safe_bundle_price !== null ? r.safe_bundle_price.toFixed(2) : "",
        r.tip
      ];
    });
    var csvText = Engine.serializeCsvRfc4180(headers, csvRows, true);
    downloadTextFile("dutybridge-bundle-matrix.csv", csvText);
  }

  function populateColumnSelectors(headers, mapping) {
    var fields = ["title", "sku", "price", "cost", "hs", "origin", "pid"];
    for (var i = 0; i < fields.length; i += 1) {
      var f = fields[i];
      var select = el("map-col-" + f);
      if (!select) continue;
      var html = "<option value=''>-- Not mapped --</option>";
      for (var h = 0; h < headers.length; h += 1) {
        var col = headers[h];
        var sel = mapping && mapping[f] === col ? " selected" : "";
        html += "<option value='" + escapeHtml(col) + "'" + sel + ">" + escapeHtml(col) + "</option>";
      }
      select.innerHTML = html;
    }
  }

  function readCsvOptions() {
    var dest = el("csv-target-dest") ? el("csv-target-dest").value : "EU";
    var destInfo = (matrix.destinations && matrix.destinations[dest]) || { currency: "EUR" };
    var ch = el("csv-channel") ? el("csv-channel").value : state.channel;
    return {
      colMap: state.csvColMap,
      channel: ch,
      destination: dest,
      currency: destInfo.currency || "USD",
      fallbackCostPct: el("csv-fallback-cost-pct") ? el("csv-fallback-cost-pct").value : 35,
      defaultPostage: el("csv-default-postage") ? el("csv-default-postage").value : 4.5,
      assumedHsLines: el("csv-assumed-hs") ? el("csv-assumed-hs").value : 1,
      targetMargin: el("csv-target-margin") ? el("csv-target-margin").value : 25,
      adsBuffer: ch === "etsy" && el("csv-ads-buffer") ? el("csv-ads-buffer").value : 0,
      priceEnding: el("csv-price-ending") ? el("csv-price-ending").value : ".99",
      categoryId: el("input-category") ? el("input-category").value : "stickers-stationery"
    };
  }

  function runCsvAudit() {
    if (!Engine || !state.csvHeaders.length) return;
    var opts = readCsvOptions();
    var audit = Engine.auditAndPatchCsv(matrix, state.csvHeaders, state.csvRows, opts);
    state.csvAudit = audit;
    state.csvPage = 1;

    var mapBar = el("csv-mapping-bar");
    if (mapBar) mapBar.hidden = false;

    var fmtLabel = audit.detected_format === "shopify"
      ? "Shopify Products Export"
      : (audit.detected_format === "etsy" ? "Etsy Listings CSV" : "Generic Product CSV");
    var fmtBadge = el("csv-detected-format");
    if (fmtBadge) {
      fmtBadge.textContent = "Detected: " + fmtLabel + " (" + audit.total_rows + " items)";
    }

    if (el("csv-stat-total")) el("csv-stat-total").textContent = String(audit.total_rows);
    if (el("csv-stat-deficit")) el("csv-stat-deficit").textContent = String(audit.deficit_count);
    if (el("csv-stat-missing-customs")) el("csv-stat-missing-customs").textContent = String(audit.missing_customs_count);
    if (el("csv-stat-safe")) el("csv-stat-safe").textContent = String(audit.safe_count);

    renderCsvTable();
    renderPrintSheet();
  }

  function renderCsvTable() {
    var audit = state.csvAudit;
    var tbody = el("csv-table-body");
    var lockOverlay = el("csv-pro-lock-overlay");
    var pagBar = el("csv-pagination");
    if (!tbody || !audit) return;

    var dest = el("csv-target-dest") ? el("csv-target-dest").value : "EU";
    var curr = (matrix.destinations && matrix.destinations[dest] && matrix.destinations[dest].currency) || "EUR";
    var sym = (matrix.currency_symbols && matrix.currency_symbols[curr]) || "$";

    var query = (state.csvSearch || "").trim().toLowerCase();
    var filtered = audit.rows.filter(function (r) {
      if (!query) return true;
      return r.sku.toLowerCase().indexOf(query) !== -1 || r.title.toLowerCase().indexOf(query) !== -1;
    });

    var visibleRows;
    if (!state.proUnlocked) {
      visibleRows = filtered.slice(0, 5);
      if (lockOverlay) {
        lockOverlay.hidden = filtered.length <= 5;
        var lockText = el("csv-lock-message");
        if (lockText) {
          lockText.textContent =
            "Showing Top 5 of " + audit.total_rows + " products for free. Unlock DutyBridge Pro ($19 one-time) to view all rows, download your re-upload-ready Etsy/Shopify Price CSV, and export the Missing HS/Origin Fix Sheet.";
        }
      }
      if (pagBar) pagBar.hidden = true;
    } else {
      if (lockOverlay) lockOverlay.hidden = true;
      var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (state.csvPage > totalPages) state.csvPage = totalPages;
      var start = (state.csvPage - 1) * PAGE_SIZE;
      visibleRows = filtered.slice(start, start + PAGE_SIZE);
      if (pagBar) {
        pagBar.hidden = filtered.length <= PAGE_SIZE;
        var pageInfo = el("csv-page-info");
        if (pageInfo) pageInfo.textContent = "Page " + state.csvPage + " of " + totalPages + " (" + filtered.length + " items)";
      }
    }

    var html = "";
    for (var i = 0; i < visibleRows.length; i += 1) {
      var r = visibleRows[i];
      var statusBadge = r.status === "deficit"
        ? "<span class='badge badge-danger'>Losing Money</span>"
        : (r.status === "thin" ? "<span class='badge badge-warn'>Low Margin</span>" : "<span class='badge badge-safe'>Healthy</span>");
      var missingText = r.missing_flags.length
        ? "<span class='badge badge-warn'>" + escapeHtml(r.missing_flags.join(", ")) + "</span>"
        : "<span class='badge badge-safe'>Complete</span>";
      html += "<tr>" +
        "<td><strong>" + escapeHtml(r.sku) + "</strong></td>" +
        "<td>" + escapeHtml(r.title) + "</td>" +
        "<td class='num'>" + fmtMoney(r.current_price, sym) + "</td>" +
        "<td class='num'>" + fmtSignedMoney(r.net_profit, sym) + "</td>" +
        "<td>" + missingText + "</td>" +
        "<td class='num'><strong>" + fmtMoney(r.safe_price, sym) + "</strong></td>" +
        "<td>" + statusBadge + "</td>" +
        "</tr>";
    }
    if (!html) {
      html = "<tr><td colspan='7'>No products match your search filter.</td></tr>";
    }
    tbody.innerHTML = html;
  }

  function loadCsvFromText(csvText) {
    var parsed = Engine.parseCsvRfc4180(csvText);
    if (!parsed.headers.length || !parsed.rows.length) return;
    state.csvHeaders = parsed.headers;
    state.csvRows = parsed.rows;
    state.csvColMap = Engine.autoMapColumns(parsed.headers);
    populateColumnSelectors(parsed.headers, state.csvColMap);
    runCsvAudit();
  }

  function loadSample(sampleKey) {
    var sample = matrix.samples && matrix.samples[sampleKey];
    if (!sample) return;

    var btns = document.querySelectorAll(".sample-btn");
    for (var i = 0; i < btns.length; i += 1) {
      btns[i].classList.toggle("active", btns[i].id === "btn-" + sampleKey.replace("_", "-"));
    }

    var o = sample.order;
    setActiveChannel(o.channel);
    el("input-destination").value = o.destination;
    el("input-origin").value = o.origin;
    el("input-category").value = o.category;
    el("input-currency").value = o.currency;
    el("input-fx-rate").value = o.fx_rate;
    el("input-item-price").value = o.item_price;
    el("input-shipping-charged").value = o.shipping_charged;
    el("input-product-cost").value = o.product_cost;
    el("input-actual-postage").value = o.actual_postage;
    setActiveHsLines(o.hs_lines);
    el("input-offsite-ads").value = String(o.offsite_ads || 0);
    el("input-seller-covers-duty").checked = Boolean(o.seller_covers_duty);
    el("input-target-margin").value = o.target_margin;

    if (el("csv-target-dest")) el("csv-target-dest").value = o.destination;
    if (el("csv-target-margin")) el("csv-target-margin").value = o.target_margin;
    if (el("csv-ads-buffer")) el("csv-ads-buffer").value = String(o.offsite_ads || 0);

    var sampleRows = sample.csv_rows || [];
    if (sampleRows.length) {
      var headers = Object.keys(sampleRows[0]);
      var rows = sampleRows.map(function (obj) {
        return headers.map(function (h) { return obj[h] || ""; });
      });
      state.csvHeaders = headers;
      state.csvRows = rows;
      state.csvColMap = Engine.autoMapColumns(headers);
      populateColumnSelectors(headers, state.csvColMap);
      runCsvAudit();
    }

    renderSingleDiagnosis();
    var toast = el("sample-toast");
    if (toast) {
      toast.textContent = sample.toast_message || "Loaded sample shop.";
      toast.classList.add("visible");
    }
  }

  function renderPrintSheet() {
    var sheet = el("print-report-sheet");
    var res = state.lastSingleResult;
    if (!sheet || !res) return;
    var sym = res.symbol;
    var bundleRows = state.lastBundleRows || [];
    var audit = state.csvAudit;

    var bundleHtml = bundleRows.map(function (r) {
      return "<tr><td>" + r.hs_lines + "</td><td class='num'>" + fmtMoney(r.customs_cost, sym) + "</td><td class='num'>" +
        fmtSignedMoney(r.net_profit, sym) + "</td><td class='num'>" +
        (r.safe_bundle_price !== null ? fmtMoney(r.safe_bundle_price, sym) : "N/A") + "</td></tr>";
    }).join("");

    var csvHtml = "";
    if (audit) {
      csvHtml = "<div class='print-block'><h2>Bulk Catalog Preflight Summary (" + escapeHtml(audit.detected_format.toUpperCase()) + ")</h2>" +
        "<p>Total SKUs: <strong>" + audit.total_rows + "</strong> | Losing Money: <strong>" + audit.deficit_count +
        "</strong> | Missing Customs Info: <strong>" + audit.missing_customs_count + "</strong> | Healthy: <strong>" + audit.safe_count + "</strong></p></div>";
    }

    sheet.innerHTML =
      "<div class='print-block'>" +
      "<h1>DutyBridge Studio \u2014 Margin &amp; Customs Report</h1>" +
      "<p>Generated " + new Date().toLocaleDateString() + " | Channel: <strong>" + escapeHtml(res.channel_name) +
      "</strong> | Destination: <strong>" + escapeHtml(res.destination) + "</strong> | Category: <strong>" + escapeHtml(res.category_name) + "</strong></p>" +
      "<p><strong>Net Profit:</strong> " + fmtSignedMoney(res.net_profit, sym) + " (" + res.net_margin_pct.toFixed(1) + "%) | " +
      "<strong>Break-Even Item Price:</strong> " + fmtMoney(res.breakeven_price, sym) + " | " +
      "<strong>Recommended Target Price:</strong> " + fmtMoney(res.safe_price, sym) + "</p>" +
      "<p>" + escapeHtml(res.customs_note) + "</p>" +
      "</div>" +
      "<div class='print-block'><h2>Multi-Category (HS Line) Parcel Matrix</h2><table><thead><tr><th>Categories</th><th class='num'>Customs</th><th class='num'>Net Profit</th><th class='num'>Safe Price</th></tr></thead><tbody>" +
      bundleHtml + "</tbody></table></div>" + csvHtml;
  }

  function applyQueryPrefill() {
    var q = new URLSearchParams(window.location.search);
    if (!q.toString()) return false;

    if (q.get("channel") && matrix.channels && matrix.channels[q.get("channel")]) {
      setActiveChannel(q.get("channel"));
    }
    if (q.get("dest") && el("input-destination")) el("input-destination").value = q.get("dest");
    if (q.get("origin") && el("input-origin")) el("input-origin").value = q.get("origin");
    if (q.get("cat") && el("input-category")) el("input-category").value = q.get("cat");
    if (q.get("currency") && el("input-currency")) {
      el("input-currency").value = q.get("currency");
      var rate = matrix.fx_rates && matrix.fx_rates[q.get("currency")];
      if (rate && el("input-fx-rate")) el("input-fx-rate").value = rate;
    }
    if (q.get("price") && el("input-item-price")) el("input-item-price").value = q.get("price");
    if (q.get("ship") && el("input-shipping-charged")) el("input-shipping-charged").value = q.get("ship");
    if (q.get("cost") && el("input-product-cost")) el("input-product-cost").value = q.get("cost");
    if (q.get("postage") && el("input-actual-postage")) el("input-actual-postage").value = q.get("postage");
    if (q.get("hs")) setActiveHsLines(q.get("hs"));
    if (q.get("ads") && el("input-offsite-ads")) el("input-offsite-ads").value = q.get("ads");
    if (q.get("margin") && el("input-target-margin")) el("input-target-margin").value = q.get("margin");
    return true;
  }

  function wireEvents() {
    if (el("tab-btn-single")) el("tab-btn-single").addEventListener("click", function () { switchTab("single"); });
    if (el("tab-btn-csv")) el("tab-btn-csv").addEventListener("click", function () { switchTab("csv"); });

    if (el("btn-sample-1")) el("btn-sample-1").addEventListener("click", function () { loadSample("sample_1"); });
    if (el("btn-sample-2")) el("btn-sample-2").addEventListener("click", function () { loadSample("sample_2"); });
    if (el("btn-sample-3")) el("btn-sample-3").addEventListener("click", function () { loadSample("sample_3"); });

    var channelBtns = document.querySelectorAll("#input-channel button[data-channel]");
    for (var i = 0; i < channelBtns.length; i += 1) {
      channelBtns[i].addEventListener("click", function () {
        setActiveChannel(this.getAttribute("data-channel"));
        renderSingleDiagnosis();
        if (state.csvHeaders.length) runCsvAudit();
      });
    }

    var hsBtns = document.querySelectorAll("#input-hs-lines button[data-hs]");
    for (var j = 0; j < hsBtns.length; j += 1) {
      hsBtns[j].addEventListener("click", function () {
        setActiveHsLines(this.getAttribute("data-hs"));
        renderSingleDiagnosis();
      });
    }

    if (el("input-currency")) {
      el("input-currency").addEventListener("change", function () {
        var c = this.value;
        if (matrix.fx_rates && matrix.fx_rates[c] && el("input-fx-rate")) {
          el("input-fx-rate").value = matrix.fx_rates[c];
        }
        renderSingleDiagnosis();
      });
    }

    var singleInputIds = [
      "input-destination", "input-origin", "input-category", "input-fx-rate",
      "input-item-price", "input-shipping-charged", "input-product-cost",
      "input-actual-postage", "input-offsite-ads", "input-seller-covers-duty",
      "input-target-margin"
    ];
    for (var k = 0; k < singleInputIds.length; k += 1) {
      var node = el(singleInputIds[k]);
      if (node) {
        node.addEventListener("input", renderSingleDiagnosis);
        node.addEventListener("change", renderSingleDiagnosis);
      }
    }

    if (el("btn-copy-summary")) el("btn-copy-summary").addEventListener("click", copyShareSummary);

    var triggerPrint = function () {
      if (!state.proUnlocked) {
        openProModal("Unlock DutyBridge Pro ($19) to print or save clean A4 PDF margin & customs reports.");
        return;
      }
      renderPrintSheet();
      window.print();
    };
    if (el("btn-print-single")) el("btn-print-single").addEventListener("click", triggerPrint);
    if (el("btn-print-csv-report")) el("btn-print-csv-report").addEventListener("click", triggerPrint);
    if (el("btn-export-bundle-sheet")) el("btn-export-bundle-sheet").addEventListener("click", exportBundleMatrixSheet);

    // CSV dropzone & controls
    var dz = el("csv-dropzone");
    var fileIn = el("csv-file-input");
    if (dz && fileIn) {
      dz.addEventListener("click", function () { fileIn.click(); });
      dz.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fileIn.click();
        }
      });
      dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("drag-over"); });
      dz.addEventListener("dragleave", function () { dz.classList.remove("drag-over"); });
      dz.addEventListener("drop", function (e) {
        e.preventDefault();
        dz.classList.remove("drag-over");
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          var reader = new FileReader();
          reader.onload = function (ev) { loadCsvFromText(String(ev.target.result || "")); };
          reader.readAsText(e.dataTransfer.files[0]);
        }
      });
      fileIn.addEventListener("change", function () {
        if (fileIn.files && fileIn.files[0]) {
          var reader = new FileReader();
          reader.onload = function (ev) { loadCsvFromText(String(ev.target.result || "")); };
          reader.readAsText(fileIn.files[0]);
        }
      });
    }

    var mapFields = ["title", "sku", "price", "cost", "hs", "origin", "pid"];
    for (var m = 0; m < mapFields.length; m += 1) {
      (function (fieldName) {
        var sel = el("map-col-" + fieldName);
        if (sel) {
          sel.addEventListener("change", function () {
            if (!state.csvColMap) state.csvColMap = {};
            state.csvColMap[fieldName] = sel.value;
            runCsvAudit();
          });
        }
      })(mapFields[m]);
    }

    if (el("csv-channel")) {
      el("csv-channel").addEventListener("change", function () {
        setActiveChannel(this.value);
        renderSingleDiagnosis();
        if (state.csvHeaders.length) runCsvAudit();
      });
    }

    var csvControlIds = [
      "csv-fallback-cost-pct", "csv-default-postage", "csv-target-dest",
      "csv-assumed-hs", "csv-target-margin", "csv-ads-buffer", "csv-price-ending"
    ];
    for (var c = 0; c < csvControlIds.length; c += 1) {
      var cNode = el(csvControlIds[c]);
      if (cNode) {
        cNode.addEventListener("input", runCsvAudit);
        cNode.addEventListener("change", runCsvAudit);
      }
    }

    if (el("csv-search-input")) {
      el("csv-search-input").addEventListener("input", function () {
        state.csvSearch = this.value;
        state.csvPage = 1;
        renderCsvTable();
      });
    }
    if (el("btn-csv-prev")) {
      el("btn-csv-prev").addEventListener("click", function () {
        if (state.csvPage > 1) { state.csvPage -= 1; renderCsvTable(); }
      });
    }
    if (el("btn-csv-next")) {
      el("btn-csv-next").addEventListener("click", function () {
        state.csvPage += 1;
        renderCsvTable();
      });
    }

    if (el("btn-download-price-csv")) {
      el("btn-download-price-csv").addEventListener("click", function () {
        if (!state.csvAudit) return;
        if (!state.proUnlocked) {
          openProModal("Unlock Pro ($19) to download all " + state.csvAudit.total_rows + " updated prices ready to re-upload.");
          return;
        }
        downloadTextFile("dutybridge-updated-prices.csv", state.csvAudit.patched_csv_text);
      });
    }

    if (el("btn-download-compliance-csv")) {
      el("btn-download-compliance-csv").addEventListener("click", function () {
        if (!state.csvAudit) return;
        if (!state.proUnlocked) {
          openProModal("Unlock Pro ($19) to download the Missing HS / Origin / Product ID Fix Sheet.");
          return;
        }
        downloadTextFile("dutybridge-customs-fix-sheet.csv", state.csvAudit.compliance_csv_text);
      });
    }

    // Pro modal controls
    if (el("btn-open-pro-modal")) el("btn-open-pro-modal").addEventListener("click", function () { openProModal(); });
    if (el("btn-unlock-from-table")) el("btn-unlock-from-table").addEventListener("click", function () { openProModal(); });
    if (el("btn-close-pro-modal")) el("btn-close-pro-modal").addEventListener("click", closeProModal);
    if (el("pro-modal")) {
      el("pro-modal").addEventListener("click", function (e) {
        if (e.target === el("pro-modal")) closeProModal();
      });
    }
    if (el("btn-validate-license")) el("btn-validate-license").addEventListener("click", validatePolarLicense);
    if (el("btn-clear-license")) el("btn-clear-license").addEventListener("click", clearProLicense);

    window.addEventListener("hashchange", function () {
      if (window.location.hash === "#panel-csv") switchTab("csv");
      else if (window.location.hash === "#panel-single") switchTab("single");
    });
  }

  function init() {
    var catSelect = el("input-category");
    if (catSelect && matrix.categories) {
      catSelect.innerHTML = matrix.categories.map(function (c) {
        return "<option value='" + escapeHtml(c.id) + "'>" + escapeHtml(c.name) + " (HS " + escapeHtml(c.hs_prefix) + ")</option>";
      }).join("");
    }

    loadProFromStorage();
    syncProUi();
    wireEvents();

    // Load Sample 1 first so both Mode 1 and Mode 2 have rich baseline data, then apply URL query overrides if present
    loadSample("sample_1");
    if (applyQueryPrefill()) {
      renderSingleDiagnosis();
      var toast = el("sample-toast");
      if (toast) toast.classList.remove("visible");
    }
    if (window.location.hash === "#panel-csv") {
      switchTab("csv");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
