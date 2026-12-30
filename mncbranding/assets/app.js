(function () {
  "use strict";

  var CFG = window.MNC_CONFIG || {};
  var API_BASE = String(CFG.api_base_url || "https://automint-telemetry.automintlabs.workers.dev").replace(/\/+$/, "");
  var DEVICE_KEY = "mncbranding.device_id.v1";
  var AUTH_KEY = "mncbranding.auth.v1";

  var state = {
    activeVol: "vol0",
    booksCache: {},
    watermark: null,
    toastTimer: null,
    deviceId: getOrCreateDeviceId(),
  };

  function $(id) { return document.getElementById(id); }

  function getOrCreateDeviceId() {
    try {
      var cur = localStorage.getItem(DEVICE_KEY);
      if (cur && cur.length >= 8) return cur;
      var gen = "dev_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(DEVICE_KEY, gen);
      return gen;
    } catch (_) {
      return "dev_session_" + Math.random().toString(36).slice(2, 10);
    }
  }

  function track(evt) {
    if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
      window.AutoMintTelemetry.track(evt);
    }
  }

  function showToast(msg) {
    var el = $("security-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.classList.add("hidden");
    }, 2400);
  }

  function applyWatermark(wm) {
    var overlay = $("watermark-overlay");
    if (!overlay) return;
    if (!wm || !wm.reader_email) {
      overlay.style.backgroundImage = "none";
      return;
    }
    var text = wm.reader_email + " · " + (wm.key_tail || "") + " · " + (wm.issued_at_kst || "");
    var canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 240;
    var ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(210, 120);
      ctx.rotate(-0.32);
      ctx.font = "600 13px sans-serif";
      ctx.fillStyle = "#0A0A0A";
      ctx.textAlign = "center";
      ctx.fillText("MELT & CORE SECURE", 0, -10);
      ctx.fillText(text, 0, 12);
      overlay.style.backgroundImage = "url(" + canvas.toDataURL("image/png") + ")";
    }
  }

  function renderBook(book, wm) {
    var box = $("reader-content");
    if (!box || !book) return;
    state.watermark = wm || state.watermark;
    applyWatermark(state.watermark);

    var badge = $("reader-auth-badge");
    if (badge && state.watermark) {
      badge.textContent = "열람 인증: " + state.watermark.reader_email + " (" + state.watermark.key_tail + ")";
    }

    var html = [];
    html.push('<div style="margin-bottom:24px;">');
    html.push('<span class="eyebrow">' + esc(book.badge) + "</span>");
    html.push("<h2>" + esc(book.title) + "</h2>");
    html.push('<p class="muted-text">' + esc(book.subtitle) + " · " + esc(book.author || "MELT & CORE LAB") + "</p>");
    html.push("</div>");

    (book.chapters || []).forEach(function (ch) {
      html.push('<article class="chapter-block">');
      html.push('<div class="chapter-no">CHAPTER ' + esc(ch.no) + "</div>");
      html.push("<h3>" + esc(ch.title) + "</h3>");
      (ch.paragraphs || []).forEach(function (p) {
        html.push("<p>" + esc(p) + "</p>");
      });
      if (ch.checklist && ch.checklist.length) {
        html.push('<div class="chapter-check"><strong>실전 점검 체크리스트</strong><ul style="margin:6px 0 0;padding-left:18px;">');
        ch.checklist.forEach(function (item) {
          html.push("<li>" + esc(item) + "</li>");
        });
        html.push("</ul></div>");
      }
      html.push("</article>");
    });

    box.innerHTML = html.join("");
  }

  function renderLockedNotice(vol) {
    var box = $("reader-content");
    if (!box) return;
    var labels = { vol1: "Vol.1 초급편 (CORE)", vol2: "Vol.2 중급편 (MELT)", vol3: "Vol.3 심화편 (MONOLITH)" };
    var label = labels[vol] || vol;
    var buyUrl = (CFG.checkout_urls && CFG.checkout_urls[vol]) || "#";
    var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#";
    box.innerHTML =
      '<div style="text-align:center;padding:40px 16px;">' +
      '<span class="eyebrow">LOCKED EDITION</span>' +
      "<h2>" + esc(label) + "은 정품 라이선스 인증 후 열람됩니다</h2>" +
      '<p class="muted-text" style="max-width:500px;margin:0 auto 20px;">유출 방지를 위해 유료 권 본문은 서버에만 보관됩니다. 위 라이선스 입력창에 구매 이메일과 키를 입력하시거나, 아래에서 패스를 열어주세요.</p>' +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
      '<a class="btn btn-dark" href="' + esc(buyUrl) + '" target="_blank" rel="noopener noreferrer">단권 패스 구매 ($15)</a>' +
      '<a class="btn btn-primary" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 마스터 패스 ($35)</a>' +
      "</div></div>";
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setActiveVolButton(vol) {
    state.activeVol = vol;
    document.querySelectorAll('[data-vol]').forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-vol") === vol);
    });
  }

  function openFreeMiniBook(email, source) {
    var statusEl = $("lead-status");
    if (statusEl) statusEl.textContent = "이메일 등록 및 무료 미니북을 불러오는 중입니다...";
    fetch(API_BASE + "/v1/mnc/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, source: source || "web" }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.data.ok) {
          if (statusEl) statusEl.textContent = res.data.message || "올바른 이메일 주소를 입력해 주세요.";
          return;
        }
        state.booksCache.vol0 = res.data.book;
        if ($("unlock-email") && !$("unlock-email").value) $("unlock-email").value = email;
        setActiveVolButton("vol0");
        renderBook(res.data.book, res.data.watermark);
        if (statusEl) statusEl.textContent = "인증 완료. 아래 보안 웹 리더에서 무료 미니북(Vol.0)이 열렸습니다.";
        track("tool_run");
        $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = "일시적인 네트워크 지연이 발생했습니다. 잠시 후 다시 시도해 주세요.";
      });
  }

  function unlockPaidVolume(vol, email, key) {
    var targetVol = vol === "vol0" ? "vol1" : vol;
    fetch(API_BASE + "/v1/mnc/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        license_key: key,
        device_id: state.deviceId,
        volume: targetVol,
      }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.data.ok) {
          showToast(res.data.message || "라이선스 인증에 실패했습니다.");
          renderLockedNotice(targetVol);
          return;
        }
        try {
          localStorage.setItem(AUTH_KEY, JSON.stringify({ email: email, key: key }));
        } catch (_) {}
        state.booksCache[targetVol] = res.data.book;
        setActiveVolButton(targetVol);
        renderBook(res.data.book, res.data.watermark);
        showToast("정품 인증 완료. 보안 웹 리더가 열렸습니다.");
      })
      .catch(function () {
        showToast("인증 서버 연결에 실패했습니다. 잠시 후 다시 시도해 주세요.");
      });
  }

  function setupDiagnosis() {
    var list = $("diag-list");
    var out = $("diag-result");
    if (!list || !out) return;
    list.addEventListener("change", function () {
      var counts = { vol1: 0, vol2: 0, vol3: 0 };
      list.querySelectorAll("input[type=checkbox]:checked").forEach(function (cb) {
        var t = cb.getAttribute("data-tier");
        if (counts[t] !== undefined) counts[t] += 1;
      });
      var total = counts.vol1 + counts.vol2 + counts.vol3;
      if (total === 0) {
        out.textContent = "";
        return;
      }
      var rec = "Vol.1 초급편(CORE)";
      if (counts.vol3 >= counts.vol1 && counts.vol3 >= counts.vol2) rec = "Vol.3 심화편(MONOLITH)";
      else if (counts.vol2 >= counts.vol1) rec = "Vol.2 중급편(MELT)";
      out.textContent = "진단 결과(" + total + "개 해당): 가장 시급하게 보완할 단계는 [" + rec + "] 입니다.";
    });
  }

  function setupSecurityGuards() {
    var vp = $("reader-viewport");
    var curtain = $("security-curtain");
    var resumeBtn = $("btn-resume-reader");
    if (!vp) return;

    ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach(function (evtName) {
      vp.addEventListener(evtName, function (e) {
        e.preventDefault();
        showToast("보안 열람 전용 도서입니다. 본문 복사 및 외부 유출이 제한됩니다.");
      });
    });

    document.addEventListener("keydown", function (e) {
      var k = String(e.key || "").toLowerCase();
      var blocked =
        k === "printscreen" ||
        k === "f12" ||
        ((e.ctrlKey || e.metaKey) && (k === "p" || k === "s" || k === "u" || (e.shiftKey && (k === "i" || k === "s" || k === "c"))));
      if (blocked) {
        e.preventDefault();
        if (curtain && state.watermark) curtain.classList.remove("hidden");
        showToast("보안 정책상 인쇄·저장·캡처 단축키가 제한됩니다.");
      }
    });

    window.addEventListener("blur", function () {
      if (curtain && state.watermark) curtain.classList.remove("hidden");
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && curtain && state.watermark) curtain.classList.remove("hidden");
    });
    if (resumeBtn) {
      resumeBtn.addEventListener("click", function () {
        if (curtain) curtain.classList.add("hidden");
      });
    }
    vp.addEventListener("click", function () {
      if (curtain && !curtain.classList.contains("hidden")) curtain.classList.add("hidden");
    });
  }

  function renderArticlesPreview() {
    var grid = $("articles-preview-grid");
    if (!grid || !Array.isArray(CFG.articles_preview)) return;
    grid.innerHTML = CFG.articles_preview
      .slice(0, 6)
      .map(function (a) {
        return (
          '<a class="article-link-card" href="./articles/' + esc(a.slug) + '.html">' +
          "<strong>" + esc(a.title) + "</strong>" +
          "<span>" + esc(a.summary) + "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (CFG.checkout_urls) {
      if ($("buy-vol1")) $("buy-vol1").href = CFG.checkout_urls.vol1;
      if ($("buy-vol2")) $("buy-vol2").href = CFG.checkout_urls.vol2;
      if ($("buy-vol3")) $("buy-vol3").href = CFG.checkout_urls.vol3;
      if ($("buy-master")) $("buy-master").href = CFG.checkout_urls.master;
    }

    setupDiagnosis();
    setupSecurityGuards();
    renderArticlesPreview();

    try {
      var saved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      if (saved && saved.email && saved.key) {
        if ($("unlock-email")) $("unlock-email").value = saved.email;
        if ($("unlock-key")) $("unlock-key").value = saved.key;
      }
    } catch (_) {}

    var leadForm = $("lead-form");
    if (leadForm) {
      leadForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var em = ($("lead-email-input").value || "").trim();
        var src = new URLSearchParams(window.location.search).get("utm_source") || "direct";
        openFreeMiniBook(em, src);
      });
    }

    if ($("btn-unlock-paid")) {
      $("btn-unlock-paid").addEventListener("click", function () {
        var em = ($("unlock-email").value || "").trim();
        var key = ($("unlock-key").value || "").trim();
        unlockPaidVolume(state.activeVol, em, key);
      });
    }

    document.querySelectorAll("[data-vol]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vol = btn.getAttribute("data-vol");
        setActiveVolButton(vol);
        if (state.booksCache[vol]) {
          renderBook(state.booksCache[vol], state.watermark);
          return;
        }
        if (vol === "vol0") {
          $("free-minibook").scrollIntoView({ behavior: "smooth" });
          return;
        }
        var em = ($("unlock-email").value || "").trim();
        var key = ($("unlock-key").value || "").trim();
        if (em && key) {
          unlockPaidVolume(vol, em, key);
        } else {
          renderLockedNotice(vol);
        }
      });
    });

    document.querySelectorAll("[data-font]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cls = btn.getAttribute("data-font");
        var vp = $("reader-viewport");
        if (!vp) return;
        vp.classList.remove("font-sm", "font-md", "font-lg");
        vp.classList.add(cls);
        document.querySelectorAll("[data-font]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-font") === cls);
        });
      });
    });
  });
})();
