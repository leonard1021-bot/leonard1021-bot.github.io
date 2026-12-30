(function () {
  "use strict";

  var CFG = window.MNC_CONFIG || {};
  var API_BASE = String(CFG.api_base_url || "https://automint-telemetry.automintlabs.workers.dev").replace(/\/+$/, "");
  var DEVICE_KEY = "mncbranding.device_id.v1";
  var AUTH_KEY = "mncbranding.auth.v1";

  var TEASERS = {
    vol1: {
      badge: "VOL.1 · BEGINNER (CORE) PREVIEW",
      title: "Vol.1 초급편: 흔들리지 않는 본질과 한 줄 정의",
      teaser: "대부분의 대표가 우리 제품을 설명할 때 재료와 스펙부터 말합니다. 하지만 고객은 스펙이 아니라 자신의 오늘 짜증이 사라지는지에만 지갑을 엽니다. 2장에서는 3초 안에 고객을 멈추게 하는 One-Line Core 공식을 업종별 비포·애프터로 바로 적용합니다.",
      outcome: "완독 후 손에 남는 결과물: 3초 한 줄 정의 문장 + 무경쟁 카테고리 이름표 + A4 1페이지 Core 헌법 워크시트",
    },
    vol2: {
      badge: "VOL.2 · INTERMEDIATE (MELT) PREVIEW",
      title: "Vol.2 중급편: 고정관념을 녹이는 시각·언어 감각",
      teaser: "똑같은 기능인데 어떤 브랜드는 3배 비싸게 팔리고 어떤 곳은 싸 보입니다. 비밀은 화려한 장식이 아니라 85:12:3 컬러 황금비와 유치한 형용사 제거에 있습니다. 4장에서는 첫 방문자의 경계심을 10초 만에 녹이는 선체험 구조를 설계합니다.",
      outcome: "완독 후 손에 남는 결과물: 우리 브랜드 3색 규격 + 금지어/권장어 사전 + 모바일 360px 전환 레이아웃 명세서",
    },
    vol3: {
      badge: "VOL.3 · ADVANCED (MONOLITH) PREVIEW",
      title: "Vol.3 심화편: 가격 결정권과 팬덤 세계관 시스템",
      teaser: "할인을 해야만 팔리는 사업은 브랜드가 아니라 유통입니다. 1장에서는 구독 피로 시대에 단 1회 결제로 전환율을 끌어올리는 가격 계단을 설계하고, 4장에서는 광고비 0원으로 쇼츠와 칼럼이 고객을 데려오는 무인 플라이휠을 완성합니다.",
      outcome: "완독 후 손에 남는 결과물: 할인 없는 가격 결정표 + 4단 수익 계단 설계도 + 90일 브랜드 스케일업 로드맵",
    },
  };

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

    if (book.id === "vol0") {
      var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#";
      var vol1Url = (CFG.checkout_urls && CFG.checkout_urls.vol1) || "#";
      html.push('<div class="upsell-bridge">');
      html.push('<span class="eyebrow">NEXT STEP · FREE TO MASTER TRILOGY</span>');
      html.push('<h3 style="font-size:1.25rem;margin-bottom:8px;">무료 미니북 완독자 전용 — 이제 내 사업에 직접 적용할 차례입니다</h3>');
      html.push("<p>원인을 알았다면 이제 내 사업의 3초 한 줄 정의(Vol.1), Apple·Braun급 절제된 감각(Vol.2), 할인 없는 가격 결정권(Vol.3)을 실제로 손에 쥘 차례입니다. 디자인 외주 한 번 잘못 맡기면 300만 원이 사라지지만, 3권 합본 마스터 패스($35 · 약 48,500원)는 평생 남는 대표님의 브랜드 헌법이 됩니다.</p>");
      html.push('<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">');
      html.push('<a class="btn btn-primary" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 마스터 패스 열기 ($35 · $10 할인)</a>');
      html.push('<a class="btn" style="background:#1C1C1E;color:#FFFFFF;border-color:#3A3834;" data-checkout="vol1" href="' + esc(vol1Url) + '" target="_blank" rel="noopener noreferrer">Vol.1 초급편부터 시작 ($15)</a>');
      html.push("</div></div>");
    }

    box.innerHTML = html.join("");
  }

  function renderLockedNotice(vol) {
    var box = $("reader-content");
    if (!box) return;
    var info = TEASERS[vol] || TEASERS.vol1;
    var buyUrl = (CFG.checkout_urls && CFG.checkout_urls[vol]) || "#";
    var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#";
    box.innerHTML =
      '<div style="padding:16px 4px;">' +
      '<div class="teaser-fade-box">' +
      '<span class="eyebrow">' + esc(info.badge) + "</span>" +
      "<h2>" + esc(info.title) + "</h2>" +
      '<p style="margin:10px 0;">' + esc(info.teaser) + "</p>" +
      '<p style="font-size:0.9rem;font-weight:700;color:#9E6B43;margin:0;">' + esc(info.outcome) + "</p>" +
      '<div class="teaser-fade-mask"></div>' +
      "</div>" +
      '<div style="text-align:center;padding:8px 12px 24px;">' +
      '<p class="muted-text" style="max-width:540px;margin:0 auto 18px;">유료 권 전체 본문과 실전 워크시트는 보안 정책상 서버에만 보관됩니다. 결제 완료 후 이메일로 발송되는 라이선스 키를 위 입력창에 넣으시면 1초 만에 열람됩니다.</p>' +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
      '<a class="btn btn-dark" data-checkout="' + esc(vol) + '" href="' + esc(buyUrl) + '" target="_blank" rel="noopener noreferrer">이 권 정품 패스 구매하고 전문 읽기 ($15)</a>' +
      '<a class="btn btn-primary" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">초·중·심화 3권 합본으로 전권 열기 ($35)</a>' +
      "</div></div></div>";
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
    document.querySelectorAll("[data-vol]").forEach(function (b) {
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
        out.innerHTML = "";
        return;
      }
      var recTier = "vol1";
      var recLabel = "Vol.1 초급편 (CORE)";
      if (counts.vol3 >= counts.vol1 && counts.vol3 >= counts.vol2) {
        recTier = "vol3";
        recLabel = "Vol.3 심화편 (MONOLITH)";
      } else if (counts.vol2 >= counts.vol1) {
        recTier = "vol2";
        recLabel = "Vol.2 중급편 (MELT)";
      }
      var recUrl = (CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy";
      var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy";
      out.innerHTML =
        '<div class="diag-cta-bar">' +
        '<div><strong style="display:block;">진단 결과 (' + total + "개 항목 해당) — 우선 추천: " + esc(recLabel) + "</strong>" +
        '<span class="muted-text">해당 단계의 실전 프레임워크와 워크시트부터 바로 채우시면 매출 누수를 가장 빨리 막을 수 있습니다.</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<a class="btn btn-dark btn-sm" data-checkout="' + esc(recTier) + '" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(recLabel) + " ($15)</a>" +
        '<a class="btn btn-primary btn-sm" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 ($35)</a>' +
        "</div></div>";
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

  function setupRevealChoreography() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach(function (el) { obs.observe(el); });
  }

  function setupInquiryDrawer() {
    var backdrop = $("inquiry-backdrop");
    var closeBtn = $("btn-close-inquiry");
    var form = $("inquiry-form");
    var statusEl = $("inquiry-status");
    if (!backdrop || !form) return;

    function openDrawer() {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      if ($("inq-name")) $("inq-name").focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("[data-open-inquiry]") : null;
      if (trigger) {
        e.preventDefault();
        openDrawer();
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeDrawer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeDrawer();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var submitBtn = $("btn-submit-inquiry");
      var name = ($("inq-name") && $("inq-name").value || "").trim();
      var contact = ($("inq-contact") && $("inq-contact").value || "").trim();
      var inquiryType = ($("inq-type") && $("inq-type").value || "프로젝트 및 협업 문의").trim();
      var budget = ($("inq-budget") && $("inq-budget").value || "").trim();
      var message = ($("inq-message") && $("inq-message").value || "").trim();
      var hp = ($("inq-hp") && $("inq-hp").value || "").trim();

      if (statusEl) statusEl.textContent = "총괄 디렉터 텔레그램으로 문의를 실시간 전송 중입니다...";
      if (submitBtn) submitBtn.disabled = true;

      fetch(API_BASE + "/v1/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pipeline_id: "mncbranding",
          name: name,
          contact: contact,
          inquiry_type: inquiryType,
          budget_timeline: budget,
          message: message,
          website_hp: hp,
        }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          if (submitBtn) submitBtn.disabled = false;
          if (!res.ok || !res.data.ok) {
            if (statusEl) statusEl.textContent = res.data.message || "입력 항목을 다시 확인해 주세요.";
            return;
          }
          if (statusEl) {
            statusEl.textContent =
              "접수 완료 (접수번호: " +
              res.data.inquiry_code +
              "). 총괄 담당자 텔레그램으로 실시간 전달되었습니다. 빠르게 회신드리겠습니다.";
          }
          form.reset();
        })
        .catch(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (statusEl) statusEl.textContent = "네트워크가 잠시 불안정합니다. 잠시 후 다시 시도해 주세요.";
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (CFG.checkout_urls) {
      if ($("buy-vol1")) $("buy-vol1").href = CFG.checkout_urls.vol1;
      if ($("buy-vol2")) $("buy-vol2").href = CFG.checkout_urls.vol2;
      if ($("buy-vol3")) $("buy-vol3").href = CFG.checkout_urls.vol3;
      if ($("buy-master")) $("buy-master").href = CFG.checkout_urls.master;
    }

    document.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target.closest("[data-checkout]") : null;
      if (target) track("checkout_click");
    });

    setupDiagnosis();
    setupSecurityGuards();
    renderArticlesPreview();
    setupRevealChoreography();
    setupInquiryDrawer();

    try {
      var saved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      if (saved && saved.email && saved.key) {
        if ($("unlock-email")) $("unlock-email").value = saved.email;
        if ($("unlock-key")) $("unlock-key").value = saved.key;
      }
    } catch (_) {}

    var q = new URLSearchParams(window.location.search);
    if (q.get("checkout") === "success") {
      if ($("checkout-success-banner")) $("checkout-success-banner").classList.remove("hidden");
      if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth" });
      if ($("unlock-key")) $("unlock-key").focus();
    }

    var leadForm = $("lead-form");
    if (leadForm) {
      leadForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var em = ($("lead-email-input").value || "").trim();
        var src = q.get("utm_source") || "direct";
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
