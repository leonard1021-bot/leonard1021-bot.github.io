(function () {
  "use strict";

  var CFG = window.MNC_CONFIG || {};
  var API_BASE = String(CFG.api_base_url || "https://automint-telemetry.automintlabs.workers.dev").replace(/\/+$/, "");
  var DEVICE_KEY = "mncbranding.device_id.v1";
  var AUTH_KEY = "mncbranding.auth.v1";
  var LEAD_SESSION_KEY = "mncbranding.lead_session.v1";

  var TIER_META = {
    vol1: {
      label: "Vol.1 초급편 (CORE)",
      shortLabel: "Vol.1 초급",
      bottleneck: "3초 한 줄 정의와 핵심 타겟 결핍 고정이 우선입니다.",
      articles: [
        { slug: "three-second-one-line-core.html", title: "고객이 3초 안에 이해하는 브랜드 한 줄 정의 공식" },
        { slug: "why-logo-first-fails.html", title: "로고부터 바꾸면 브랜드가 망하는 진짜 이유" },
      ],
    },
    vol2: {
      label: "Vol.2 중급편 (MELT)",
      shortLabel: "Vol.2 중급",
      bottleneck: "85:12:3 절제 감각과 신뢰 언어 교체가 우선입니다.",
      articles: [
        { slug: "apple-braun-85-12-3-palette.html", title: "유치한 티를 지우는 85:12:3 컬러와 빼기의 기술" },
        { slug: "ban-empty-adjectives.html", title: "'최고·혁신·프리미엄'을 지우면 매출이 오르는 이유" },
      ],
    },
    vol3: {
      label: "Vol.3 심화편 (MONOLITH)",
      shortLabel: "Vol.3 심화",
      bottleneck: "할인 없는 가격 결정권과 4단 수익 계단 설계가 우선입니다.",
      articles: [
        { slug: "pricing-power-without-coupons.html", title: "할인 쿠폰 없이 제값 받고 파는 가격 결정권의 조건" },
        { slug: "four-step-revenue-ladder.html", title: "무료 미니북에서 심화 상품까지 4단 수익 계단 설계" },
      ],
    },
  };

  var CORE_SAMPLES = {
    cafe: {
      before: "최고의 스페셜티 원두와 정성을 담아 고객 만족을 최우선으로 하는 동네 로스터리 카페입니다.",
      who: "재택근무 중 오후 집중력이 급격히 떨어지는 1인 기획자",
      pain: "시끄러운 대형 카페에서 눈치 보며 일하다 집중 흐름이 끊길 때",
      how: "소음 차단 1인 창가석과 카페인 단계별 드립으로 2시간 몰입을 끝내는",
    },
    beauty: {
      before: "최신 프리미엄 장비와 다년간의 노하우로 최고의 피부 관리를 약속하는 1인 에스테틱입니다.",
      who: "결혼식이나 중요 미팅을 일주일 앞둔 30대 직장인",
      pain: "시술 직후 붉은 기와 강한 영업 권유 때문에 관리받기가 망설여질 때",
      how: "진정 단일 코스와 추가 결제 권유 없는 1회 정찰제 예약으로 당일 화장이 바로 붙는",
    },
    b2b: {
      before: "혁신적인 기술력과 합리적인 가격, 빠른 납기로 고객사와 함께 성장하는 B2B 제작 파트너입니다.",
      who: "첫 제품 런칭을 앞두고 상세페이지 전환이 막막한 3인 이하 제조 창업팀",
      pain: "외주 시안에 수백만 원을 쓰고도 고객이 3초 만에 이탈할 때",
      how: "1페이지 본질 카피와 0px 반응형 웹 구조를 2주 안에 실물 납품하는",
    },
  };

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
    currentBook: null,
    booksCache: {},
    watermark: null,
    pdfSecurity: null,
    chapterIdx: 0,
    viewMode: "paged",
    paperTheme: "theme-paper",
    visitedChapters: {},
    fullscreen: false,
    toastTimer: null,
    deviceId: getOrCreateDeviceId(),
  };

  function loadLeadSession() {
    try {
      var raw = JSON.parse(localStorage.getItem(LEAD_SESSION_KEY) || "null");
      return raw && typeof raw === "object" ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function saveLeadSession(patch) {
    var cur = loadLeadSession();
    var next = Object.assign({}, cur, patch || {}, { updatedAt: new Date().toISOString() });
    try {
      localStorage.setItem(LEAD_SESSION_KEY, JSON.stringify(next));
    } catch (_) {}
    return next;
  }

  function getArticleHrefPrefix() {
    return window.location.pathname.indexOf("/articles/") !== -1 ? "./" : "./articles/";
  }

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

  function triggerBookUnfoldMotion(book) {
    var stage = $("book-unfold-stage");
    var titleEl = $("unfold-book-title");
    if (!stage) return;
    if (titleEl && book) titleEl.textContent = String(book.title || "MELT & CORE");
    stage.classList.remove("hidden", "is-animating");
    void stage.offsetWidth;
    stage.classList.add("is-animating");
    setTimeout(function () {
      stage.classList.add("hidden");
      stage.classList.remove("is-animating");
    }, 900);
  }

  function updatePdfPassportBar() {
    var bar = $("reader-pdf-bar");
    if (!bar) return;
    if (!state.pdfSecurity || !state.pdfSecurity.open_password) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    if ($("pdf-open-pw-display")) $("pdf-open-pw-display").textContent = state.pdfSecurity.open_password;
    if ($("pdf-forensic-badge")) {
      $("pdf-forensic-badge").textContent = "유출 감식 등록번호: " + state.pdfSecurity.forensic_id;
    }
  }

  function buildAndDispatchPdf(downloadLocally) {
    if (!state.currentBook || !state.pdfSecurity || !window.MncPdfVault) return;
    var st = $("pdf-dispatch-status");
    if (st) st.textContent = "이중 암호화 PDF 조판 및 감식 코드 삽입 중...";

    setTimeout(function () {
      try {
        var resPdf = window.MncPdfVault.buildEncryptedBookPdf(
          state.currentBook,
          state.watermark,
          state.pdfSecurity
        );
        if (downloadLocally) {
          var blob = new Blob([resPdf.pdfBytes], { type: "application/pdf" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = resPdf.filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
        }
        var email = (state.watermark && state.watermark.reader_email) || "";
        fetch(API_BASE + "/v1/mnc/send-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            volume: state.currentBook.id || "vol0",
            forensic_id: state.pdfSecurity.forensic_id,
            hmac_sig: state.pdfSecurity.hmac_sig,
            pdf_base64: resPdf.base64,
          }),
        })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (!st) return;
            if (d && d.mail_dispatched) {
              st.textContent = email + " 주소로 암호화 PDF 및 열람 비밀번호 메일 발송 완료";
            } else if (d && d.status === "PENDING_MAILER_SETUP") {
              st.textContent = downloadLocally
                ? "암호화 PDF 다운로드 완료 (자동 메일 발송기는 1회 연결 대기 중)"
                : "암호화 PDF 발급 준비 완료 — 위 버튼으로 즉시 소장 다운로드하세요";
            } else {
              st.textContent = downloadLocally ? "암호화 PDF 다운로드 완료" : "";
            }
          })
          .catch(function () {
            if (st && downloadLocally) st.textContent = "암호화 PDF 다운로드 완료";
          });
      } catch (_) {
        if (st) st.textContent = "PDF 생성 중 브라우저 제약이 발생했습니다. 다시 시도해 주세요.";
      }
    }, 60);
  }

  function renderChapterMarkup(ch, fidHex, bookId) {
    var html = [];
    html.push('<article class="chapter-block">');
    html.push('<div class="chapter-no">CHAPTER ' + esc(ch.no) + "</div>");
    html.push("<h3>" + esc(ch.title) + "</h3>");
    (ch.paragraphs || []).forEach(function (p, pIdx) {
      var bodyTxt = pIdx === 0 && fidHex && window.MncPdfVault
        ? window.MncPdfVault.embedZeroWidth(p, fidHex)
        : p;
      html.push("<p>" + esc(bodyTxt) + "</p>");
    });
    if (ch.checklist && ch.checklist.length) {
      html.push('<div class="chapter-check"><strong>실전 점검 체크리스트</strong><div style="margin-top:8px;">');
      ch.checklist.forEach(function (item, cIdx) {
        var cKey = "mnc.chk." + bookId + "." + ch.no + "." + cIdx;
        var checked = "";
        try {
          if (localStorage.getItem(cKey) === "1") checked = " checked";
        } catch (_) {}
        html.push(
          '<label class="reader-check-item"><input type="checkbox" data-chk-key="' + esc(cKey) + '"' + checked + " />" +
          "<span>" + esc(item) + "</span></label>"
        );
      });
      html.push("</div></div>");
    }
    html.push("</article>");
    return html.join("");
  }

  function renderUpsellBridgeHtml() {
    var sess = loadLeadSession();
    var recTier = TIER_META[sess.recTier] ? sess.recTier : "vol1";
    var meta = TIER_META[recTier];
    var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy";
    var recUrl = (CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy";
    var artPrefix = getArticleHrefPrefix();
    var artLinks = meta.articles
      .map(function (a) {
        return '<li><a href="' + esc(artPrefix + a.slug) + '">' + esc(a.title) + "</a></li>";
      })
      .join("");

    return (
      '<div class="upsell-bridge">' +
      '<span class="eyebrow">NEXT STEP · PERSONALIZED TRILOGY BRIDGE</span>' +
      '<h3 style="font-size:1.25rem;margin-bottom:8px;">무료 미니북 완독자 맞춤 안내 — 추천 우선순위: ' + esc(meta.label) + "</h3>" +
      "<p>" + esc(meta.bottleneck) + " 먼저 아래 <strong>3초 한 줄 Core 조립기</strong>에서 우리 사업 문장을 뽑아보신 뒤, 해당 권수 워크시트($15) 또는 3권 합본 마스터 패스($35 · $10 할인)로 평생 남는 브랜드 헌법을 완성하세요.</p>" +
      '<div style="margin:14px 0 4px;padding:12px 14px;background:#161618;border-left:2px solid #9E6B43;">' +
      '<div style="font-size:0.76rem;color:#D4A378;font-weight:700;margin-bottom:6px;">내 진단(' + esc(meta.shortLabel) + ') 연동 추천 칼럼 2편</div>' +
      '<ul style="margin:0;padding-left:18px;font-size:0.86rem;display:flex;flex-direction:column;gap:4px;">' + artLinks + "</ul></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
      '<a class="btn btn-primary" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 마스터 패스 열기 ($35 · $10 할인)</a>' +
      '<a class="btn" style="background:#1C1C1E;color:#FFFFFF;border-color:#3A3834;" data-checkout="' + esc(recTier) + '" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(meta.shortLabel) + ' 추천권 바로 열기 ($15)</a>' +
      '<a class="btn" style="background:transparent;color:#FFFFFF;border-color:rgba(255,255,255,0.28);" href="#core-builder">3초 한 줄 Core 조립하기</a>' +
      '<button type="button" class="btn" style="background:transparent;color:#D4A378;border-color:rgba(212,163,120,0.45);" data-open-inquiry="upsell-bridge">1:1 스튜디오 직접 진단 요청</button>' +
      "</div></div>"
    );
  }

  function renderBookSpread(turnDir) {
    var book = state.currentBook;
    if (!book) return;
    var emptyEl = $("reader-empty-state");
    var layoutEl = $("reader-book-layout");
    if (emptyEl) emptyEl.classList.add("hidden");
    if (layoutEl) layoutEl.classList.remove("hidden");

    var chapters = book.chapters || [];
    if (state.chapterIdx < 0) state.chapterIdx = 0;
    if (state.chapterIdx >= chapters.length) state.chapterIdx = Math.max(0, chapters.length - 1);

    state.visitedChapters[book.id + ":" + state.chapterIdx] = true;
    var visitedCount = chapters.filter(function (_c, idx) {
      return Boolean(state.visitedChapters[book.id + ":" + idx]);
    }).length;
    var pct = chapters.length ? Math.round((visitedCount / chapters.length) * 100) : 100;

    if ($("toc-book-badge")) $("toc-book-badge").textContent = String(book.badge || "");
    if ($("toc-book-title")) $("toc-book-title").textContent = String(book.title || "");
    if ($("reader-progress-pct")) $("reader-progress-pct").textContent = pct + "%";
    if ($("reader-progress-fill")) $("reader-progress-fill").style.width = pct + "%";

    if ($("toc-forensic-stamp") && state.watermark) {
      $("toc-forensic-stamp").textContent =
        "열람자: " + state.watermark.reader_email +
        (state.pdfSecurity ? " / 등록번호: " + state.pdfSecurity.forensic_id : "");
    }

    var tocList = $("reader-toc-list");
    if (tocList) {
      tocList.innerHTML = chapters
        .map(function (ch, idx) {
          var cls = idx === state.chapterIdx && state.viewMode === "paged" ? "toc-item-btn is-active" : "toc-item-btn";
          return '<button type="button" class="' + cls + '" data-ch-idx="' + idx + '">' + esc(ch.no + ". " + ch.title) + "</button>";
        })
        .join("");
    }

    var fidHex = state.pdfSecurity && state.pdfSecurity.fid_hex;
    var box = $("reader-content");
    var spread = $("reader-spread-page");
    var navBar = $("reader-page-nav");

    if (spread) {
      spread.classList.remove("turn-next", "turn-prev");
      if (turnDir === "next" || turnDir === "prev") {
        void spread.offsetWidth;
        spread.classList.add(turnDir === "next" ? "turn-next" : "turn-prev");
      }
    }

    if (state.viewMode === "scroll") {
      if ($("spread-head-left")) $("spread-head-left").textContent = String(book.title || "MELT & CORE");
      if ($("spread-head-right")) $("spread-head-right").textContent = "FULL EDITION";
      var fullHtml = chapters.map(function (ch) { return renderChapterMarkup(ch, fidHex, book.id); }).join("");
      if (book.id === "vol0") fullHtml += renderUpsellBridgeHtml();
      if (box) box.innerHTML = fullHtml;
      if (navBar) navBar.classList.add("hidden");
    } else {
      var curCh = chapters[state.chapterIdx];
      if ($("spread-head-left")) $("spread-head-left").textContent = String(book.title || "MELT & CORE");
      if ($("spread-head-right") && curCh) $("spread-head-right").textContent = "CHAPTER " + curCh.no;
      var pageHtml = curCh ? renderChapterMarkup(curCh, fidHex, book.id) : "";
      if (book.id === "vol0" && state.chapterIdx === chapters.length - 1) {
        pageHtml += renderUpsellBridgeHtml();
      }
      if (box) box.innerHTML = pageHtml;
      if (navBar) {
        navBar.classList.remove("hidden");
        if ($("btn-prev-chapter")) $("btn-prev-chapter").disabled = state.chapterIdx <= 0;
        if ($("btn-next-chapter")) $("btn-next-chapter").disabled = state.chapterIdx >= chapters.length - 1;
        if ($("reader-page-indicator")) {
          $("reader-page-indicator").textContent =
            "PAGE " + String(state.chapterIdx + 1).padStart(2, "0") + " / " + String(chapters.length).padStart(2, "0");
        }
      }
    }
  }

  function renderBook(book, wm, pdfSec, shouldUnfold, initialChapterIdx) {
    if (!book) return;
    state.currentBook = book;
    state.watermark = wm || state.watermark;
    if (pdfSec) state.pdfSecurity = pdfSec;
    var maxIdx = Math.max(0, (book.chapters || []).length - 1);
    var startIdx = typeof initialChapterIdx === "number" && initialChapterIdx >= 0 ? Math.min(initialChapterIdx, maxIdx) : 0;
    state.chapterIdx = startIdx;

    applyWatermark(state.watermark);
    updatePdfPassportBar();

    var badge = $("reader-auth-badge");
    if (badge && state.watermark) {
      badge.textContent = "열람 인증: " + state.watermark.reader_email + " (" + state.watermark.key_tail + ")";
    }

    if (shouldUnfold) triggerBookUnfoldMotion(book);
    renderBookSpread(null);
  }

  function renderLockedNotice(vol) {
    var emptyEl = $("reader-empty-state");
    var layoutEl = $("reader-book-layout");
    if (layoutEl) layoutEl.classList.add("hidden");
    if (!emptyEl) return;
    emptyEl.classList.remove("hidden");
    var info = TEASERS[vol] || TEASERS.vol1;
    var buyUrl = (CFG.checkout_urls && CFG.checkout_urls[vol]) || "#";
    var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#";
    emptyEl.innerHTML =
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

  function renderRevisitBanner() {
    var banner = $("revisit-banner");
    var summaryEl = $("revisit-summary-text");
    if (!banner || !summaryEl) return;
    var sess = loadLeadSession();
    if (!sess.email && !sess.revisitToken && !sess.coreDraft && !sess.recTier) {
      banner.classList.add("hidden");
      return;
    }
    var chNum = String((Number(sess.chapterIdx) || 0) + 1).padStart(2, "0");
    var recLabel = (TIER_META[sess.recTier] && TIER_META[sess.recTier].shortLabel) || "Vol.1 초급";
    var parts = ["다시 오셨군요 — Vol.0 · Ch." + chNum + " 이어 읽기"];
    if (sess.recTier) parts.push("내 진단 추천: " + recLabel);
    summaryEl.textContent = parts.join(" · ");
    banner.classList.remove("hidden");
  }

  function restoreFromRevisitToken(token, opts) {
    if (!token) return;
    var statusEl = $("lead-status");
    if (statusEl) statusEl.textContent = "이전 열람 세션을 안전하게 복원하는 중입니다...";
    fetch(API_BASE + "/v1/mnc/revisit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ revisit_token: token }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.data.ok) {
          if (statusEl) statusEl.textContent = res.data.message || "이전 세션을 찾지 못했습니다. 이메일을 다시 입력해 주세요.";
          return;
        }
        var sess = loadLeadSession();
        var recTier = res.data.diag_tier || sess.recTier || "";
        var savedChapter = Number(sess.chapterIdx) || 0;
        saveLeadSession({
          email: res.data.email,
          vol: "vol0",
          revisitToken: res.data.revisit_token || token,
          recTier: recTier,
        });
        state.booksCache.vol0 = res.data.book;
        if ($("lead-email-input") && !$("lead-email-input").value) $("lead-email-input").value = res.data.email;
        if ($("unlock-email") && !$("unlock-email").value) $("unlock-email").value = res.data.email;
        setActiveVolButton("vol0");
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true, savedChapter);
        renderRevisitBanner();
        track("revisit_return");
        if (statusEl) statusEl.textContent = "복원 완료 (" + res.data.email + "). 직전 읽던 챕터부터 이어서 열람됩니다.";
        if (opts && opts.scrollToReader && $("secure-book-reader")) {
          $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = "세션 복원 중 네트워크 지연이 발생했습니다.";
      });
  }

  function openFreeMiniBook(email, source) {
    var statusEl = $("lead-status");
    var optInEl = $("lead-marketing-optin");
    var marketingOptIn = Boolean(optInEl && optInEl.checked);
    var sess = loadLeadSession();
    if (statusEl) statusEl.textContent = "이메일 등록 및 무료 미니북을 불러오는 중입니다...";
    fetch(API_BASE + "/v1/mnc/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        source: source || "web",
        marketing_opt_in: marketingOptIn,
        diag_tier: sess.recTier || "",
        diag_count: Number(sess.checkedCount || 0),
      }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.data.ok) {
          if (statusEl) statusEl.textContent = res.data.message || "올바른 이메일 주소를 입력해 주세요.";
          return;
        }
        state.booksCache.vol0 = res.data.book;
        if ($("unlock-email") && !$("unlock-email").value) $("unlock-email").value = email;
        saveLeadSession({
          email: email,
          vol: "vol0",
          chapterIdx: 0,
          revisitToken: res.data.revisit_token || sess.revisitToken || "",
        });
        setActiveVolButton("vol0");
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true, 0);
        renderRevisitBanner();
        if (statusEl) statusEl.textContent = "인증 완료. 전용 북 리더가 펼쳐지며 무료 미니북(Vol.0)이 열렸습니다.";
        track("tool_run");
        $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
        if (res.data.pdf_security && res.data.pdf_security.mailer_ready) {
          buildAndDispatchPdf(false);
        }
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
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true);
        showToast("정품 인증 완료. 전용 북 리더가 열렸습니다.");
        if (res.data.pdf_security && res.data.pdf_security.mailer_ready) {
          buildAndDispatchPdf(false);
        }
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
        saveLeadSession({ checkedCount: 0, diagCounts: counts, recTier: "" });
        renderRevisitBanner();
        return;
      }
      var recTier = "vol1";
      if (counts.vol3 >= counts.vol1 && counts.vol3 >= counts.vol2) {
        recTier = "vol3";
      } else if (counts.vol2 >= counts.vol1) {
        recTier = "vol2";
      }
      var meta = TIER_META[recTier];
      var recLabel = meta.label;
      saveLeadSession({ checkedCount: total, diagCounts: counts, recTier: recTier });
      renderRevisitBanner();
      if (state.currentBook && state.currentBook.id === "vol0") {
        renderBookSpread(null);
      }

      var recUrl = (CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy";
      var masterUrl = (CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy";
      var artPrefix = getArticleHrefPrefix();
      var artLinks = meta.articles
        .map(function (a) {
          return '<a class="link-chevron" style="font-size:0.84rem;" href="' + esc(artPrefix + a.slug) + '">' + esc(a.title) + ' <span class="chev" aria-hidden="true">›</span></a>';
        })
        .join("");

      var highIntentBtn = total >= 4
        ? '<button type="button" class="btn btn-sm" style="border-color:var(--bronze);color:var(--bronze);" data-open-inquiry="diag-high-intent">1:1 스튜디오 직접 진단 요청하기</button>'
        : "";

      out.innerHTML =
        '<div class="diag-cta-bar">' +
        '<div style="flex:1 1 320px;"><strong style="display:block;">진단 결과 (' + total + "개 항목 해당) — 우선 추천: " + esc(recLabel) + "</strong>" +
        '<span class="muted-text" style="display:block;margin-top:4px;">' + esc(meta.bottleneck) + "</span>" +
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;">' + artLinks + "</div></div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<a class="btn btn-dark btn-sm" data-checkout="' + esc(recTier) + '" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(recLabel) + " ($15)</a>" +
        '<a class="btn btn-primary btn-sm" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 ($35)</a>' +
        highIntentBtn +
        "</div></div>";
    });
  }

  function setupCoreBuilder() {
    var root = $("core-builder");
    var whoEl = $("core-who");
    var painEl = $("core-pain");
    var howEl = $("core-how");
    var beforeEl = $("core-before-text");
    var afterEl = $("core-after-text");
    if (!root || !whoEl || !painEl || !howEl || !beforeEl || !afterEl) return;

    var trackedBuilt = false;
    var activeSample = "cafe";

    function buildSentence(who, pain, how) {
      if (!who && !pain && !how) {
        return "위 3칸을 입력하거나 예시 버튼을 누르면, 고객이 3초 안에 선택 이유를 이해하는 한 줄 문장이 즉시 조립됩니다.";
      }
      var w = who || "[핵심 고객 1명]";
      var p = pain || "[가장 아픈 상황]";
      var h = how || "[우리만의 해결 방식]";
      return w + "이(가) " + p + " 상황일 때, " + h + "으로 단번에 끝내는 브랜드";
    }

    function updatePreview(skipSave) {
      var who = whoEl.value.trim();
      var pain = painEl.value.trim();
      var how = howEl.value.trim();
      var sampleObj = CORE_SAMPLES[activeSample] || CORE_SAMPLES.cafe;
      beforeEl.textContent = sampleObj.before;
      afterEl.textContent = buildSentence(who, pain, how);
      if (!skipSave) {
        saveLeadSession({
          coreDraft: { who: who, pain: pain, how: how, sample: activeSample },
        });
        renderRevisitBanner();
      }
      if (who && pain && how && !trackedBuilt) {
        trackedBuilt = true;
        track("core_draft_built");
      }
    }

    var sess = loadLeadSession();
    if (sess.coreDraft) {
      if (sess.coreDraft.who) whoEl.value = sess.coreDraft.who;
      if (sess.coreDraft.pain) painEl.value = sess.coreDraft.pain;
      if (sess.coreDraft.how) howEl.value = sess.coreDraft.how;
      if (sess.coreDraft.sample && CORE_SAMPLES[sess.coreDraft.sample]) {
        activeSample = sess.coreDraft.sample;
      }
      updatePreview(true);
    }

    [whoEl, painEl, howEl].forEach(function (inp) {
      inp.addEventListener("input", function () { updatePreview(false); });
    });

    root.querySelectorAll("[data-core-sample]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-core-sample");
        var smp = CORE_SAMPLES[key];
        if (!smp) return;
        activeSample = key;
        root.querySelectorAll("[data-core-sample]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-core-sample") === key);
        });
        whoEl.value = smp.who;
        painEl.value = smp.pain;
        howEl.value = smp.how;
        updatePreview(false);
        showToast("업종 샘플이 입력되었습니다. 내 사업에 맞게 수정해 보세요.");
      });
    });

    if ($("btn-copy-core")) {
      $("btn-copy-core").addEventListener("click", function () {
        var txt = afterEl.textContent || "";
        if (!whoEl.value.trim() && !painEl.value.trim() && !howEl.value.trim()) {
          showToast("먼저 3칸을 입력하거나 샘플 버튼을 눌러 문장을 완성해 주세요.");
          return;
        }
        track("core_draft_built");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            showToast("3초 한 줄 Core 문장이 클립보드에 복사되었습니다.");
          }).catch(function () {
            showToast("문장이 준비되었습니다. 직접 드래그하여 복사해 주세요.");
          });
        } else {
          showToast("문장이 준비되었습니다. 직접 드래그하여 복사해 주세요.");
        }
      });
    }

    if ($("btn-print-core")) {
      $("btn-print-core").addEventListener("click", function () {
        var sheet = $("core-print-sheet");
        if (!sheet) return;
        var curSess = loadLeadSession();
        var recLabel = (TIER_META[curSess.recTier] && TIER_META[curSess.recTier].label) || "Vol.1 초급편 (CORE)";
        var sentence = buildSentence(whoEl.value.trim(), painEl.value.trim(), howEl.value.trim());
        sheet.innerHTML =
          '<div style="font-size:10pt;color:#9E6B43;font-weight:700;letter-spacing:0.12em;">MELT &amp; CORE LAB · 1-PAGE BRAND CONSTITUTION SUMMARY</div>' +
          '<h1 style="margin:6px 0 14px;font-size:18pt;">우리 브랜드 3초 한 줄 Core &amp; 자가진단 요약</h1>' +
          '<div style="margin-bottom:14px;padding:12px;background:#F6F4F0;border-left:3px solid #9E6B43;">' +
          "<strong>3초 한 줄 Core 문장:</strong><br />" + esc(sentence) + "</div>" +
          "<div><strong>1. 핵심 고객:</strong> " + esc(whoEl.value.trim() || "-") + "</div>" +
          "<div><strong>2. 가장 아픈 상황:</strong> " + esc(painEl.value.trim() || "-") + "</div>" +
          "<div><strong>3. 해결 방식:</strong> " + esc(howEl.value.trim() || "-") + "</div>" +
          '<div style="margin-top:16px;padding-top:12px;border-top:1px solid #DDD;">' +
          "<strong>7문항 자가진단 결과:</strong> " + esc(String(curSess.checkedCount || 0)) + "/7 해당 · 우선 추천: " + esc(recLabel) +
          "</div>";

        document.body.classList.add("is-printing-core-sheet");
        var cleanup = function () {
          document.body.classList.remove("is-printing-core-sheet");
        };
        window.addEventListener("afterprint", cleanup, { once: true });
        setTimeout(cleanup, 3000);
        window.print();
      });
    }

    var coreTrilogy = $("btn-core-trilogy");
    if (coreTrilogy && CFG.checkout_urls && CFG.checkout_urls.master) {
      coreTrilogy.href = CFG.checkout_urls.master;
      coreTrilogy.target = "_blank";
      coreTrilogy.rel = "noopener noreferrer";
      coreTrilogy.setAttribute("data-checkout", "master");
    }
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
    var doneCard = $("inquiry-done-card");
    if (!backdrop || !form) return;

    var step1El = backdrop.querySelector('[data-inquiry-step="1"]');
    var step2El = backdrop.querySelector('[data-inquiry-step="2"]');
    var progressEl = backdrop.querySelector("[data-inquiry-progress]");
    var stepInd1 = backdrop.querySelector('[data-step-ind="1"]');
    var stepInd2 = backdrop.querySelector('[data-step-ind="2"]');
    var nextBtn = $("btn-inquiry-next");
    var prevBtn = $("btn-inquiry-prev");

    var drawerState = {
      step: 1,
      track: "Core 본질·카피 스프린트",
      stage: "런칭 준비 중",
      budget: "300~700만 원 (BI·웹 리빌딩)",
      timeline: "즉시(2주 내)",
    };

    function syncChipGroup(attr, value) {
      backdrop.querySelectorAll("[" + attr + "]").forEach(function (btn) {
        var matched = btn.getAttribute(attr) === value;
        btn.classList.toggle("is-selected", matched);
        btn.setAttribute("aria-pressed", matched ? "true" : "false");
      });
    }

    function setStep(num) {
      drawerState.step = num === 2 ? 2 : 1;
      if (step1El) step1El.classList.toggle("hidden", drawerState.step !== 1);
      if (step2El) step2El.classList.toggle("hidden", drawerState.step !== 2);
      if (progressEl) progressEl.setAttribute("data-inquiry-progress", String(drawerState.step));
      if (stepInd1) stepInd1.classList.toggle("is-active", drawerState.step === 1);
      if (stepInd2) stepInd2.classList.toggle("is-active", drawerState.step === 2);
      if (statusEl) statusEl.textContent = "";
    }

    function applyPreset(trigger) {
      if (!trigger) return;
      var ctx = trigger.getAttribute("data-open-inquiry") || "";
      var presetTrack = trigger.getAttribute("data-preset-track") || "";
      var presetBudget = trigger.getAttribute("data-preset-budget") || "";
      if (!presetTrack) {
        if (ctx === "track-a") presetTrack = "Core 본질·카피 스프린트";
        else if (ctx === "track-b") presetTrack = "BI·웹 아키텍처 리빌딩";
        else if (ctx === "track-c") presetTrack = "컴퍼니빌딩·수익 플라이휠";
        else if (ctx === "diag-high-intent" || ctx === "core-builder") presetTrack = "Core 본질·카피 스프린트";
      }
      if (!presetBudget) {
        if (ctx === "track-a") presetBudget = "150~300만 원 미만 (Core 스프린트)";
        else if (ctx === "track-b") presetBudget = "300~700만 원 (BI·웹 리빌딩)";
        else if (ctx === "track-c") presetBudget = "700만 원 이상 (컴퍼니빌딩)";
      }
      if (presetTrack) {
        drawerState.track = presetTrack;
        syncChipGroup("data-track-chip", presetTrack);
      }
      if ($("inq-type")) $("inq-type").value = drawerState.track;
      if (presetBudget) {
        drawerState.budget = presetBudget;
        syncChipGroup("data-budget-tier", presetBudget);
      }
      if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
    }

    function openDrawer(trigger) {
      if (doneCard) doneCard.classList.add("hidden");
      form.classList.remove("hidden");
      setStep(1);
      applyPreset(trigger);
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      track("inquiry_open");
      var focusTarget = backdrop.querySelector("[data-track-chip].is-selected") || $("btn-inquiry-next");
      if (focusTarget) focusTarget.focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    window.__mncOpenInquiryDrawer = openDrawer;

    backdrop.querySelectorAll("[data-track-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.track = btn.getAttribute("data-track-chip") || "";
        syncChipGroup("data-track-chip", drawerState.track);
        if ($("inq-type")) $("inq-type").value = drawerState.track;
      });
    });

    backdrop.querySelectorAll("[data-stage-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.stage = btn.getAttribute("data-stage-chip") || "";
        syncChipGroup("data-stage-chip", drawerState.stage);
      });
    });

    backdrop.querySelectorAll("[data-budget-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.budget = btn.getAttribute("data-budget-tier") || "";
        syncChipGroup("data-budget-tier", drawerState.budget);
        if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
      });
    });

    backdrop.querySelectorAll("[data-timeline-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.timeline = btn.getAttribute("data-timeline-chip") || "";
        syncChipGroup("data-timeline-chip", drawerState.timeline);
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        setStep(2);
        if ($("inq-name")) $("inq-name").focus();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        setStep(1);
      });
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("[data-open-inquiry]") : null;
      if (trigger) {
        e.preventDefault();
        openDrawer(trigger);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeDrawer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeDrawer();
    });

    if ($("btn-done-go-vol0")) {
      $("btn-done-go-vol0").addEventListener("click", function () { closeDrawer(); });
    }
    if ($("btn-done-go-trilogy")) {
      $("btn-done-go-trilogy").addEventListener("click", function () { closeDrawer(); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var submitBtn = $("btn-submit-inquiry");
      var name = ($("inq-name") && $("inq-name").value || "").trim();
      var contact = ($("inq-contact") && $("inq-contact").value || "").trim();
      var inquiryType = (($("inq-type") && $("inq-type").value) || drawerState.track || "프로젝트 및 협업 문의").trim();
      var budgetRaw = ($("inq-budget") && $("inq-budget").value || drawerState.budget || "").trim();
      var urlRaw = ($("inq-url") && $("inq-url").value || "").trim();
      var rawMessage = ($("inq-message") && $("inq-message").value || "").trim();
      var hp = ($("inq-hp") && $("inq-hp").value || "").trim();

      if (name.length < 2) {
        if (statusEl) statusEl.textContent = "성함 또는 회사/브랜드명을 2자 이상 입력해 주세요.";
        if ($("inq-name")) $("inq-name").focus();
        return;
      }
      if (contact.length < 4) {
        if (statusEl) statusEl.textContent = "회신받으실 이메일 또는 연락처를 정확히 입력해 주세요.";
        if ($("inq-contact")) $("inq-contact").focus();
        return;
      }
      if (rawMessage.length < 5) {
        if (statusEl) statusEl.textContent = "해결하고 싶은 과제를 5자 이상 적어 주세요.";
        if ($("inq-message")) $("inq-message").focus();
        return;
      }

      var budgetTimeline = [budgetRaw, drawerState.timeline, drawerState.stage]
        .filter(Boolean)
        .join(" · ")
        .slice(0, 80);

      var prefixes = [];
      if (urlRaw) prefixes.push("[참고 URL: " + urlRaw + "]");
      var sess = loadLeadSession();
      if (sess.checkedCount) {
        prefixes.push("[자가진단: " + sess.checkedCount + "/7 · 추천 " + (sess.recTier || "vol1") + "]");
      }
      var combinedMessage = (prefixes.length ? prefixes.join("\n") + "\n" : "") + rawMessage;
      combinedMessage = combinedMessage.slice(0, 2000);

      if (statusEl) statusEl.textContent = "총괄 디렉터 텔레그램으로 문의를 실시간 전송 중입니다...";
      if (submitBtn) submitBtn.disabled = true;

      fetch(API_BASE + "/v1/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pipeline_id: "mncbranding",
          name: name,
          contact: contact,
          inquiry_type: inquiryType.slice(0, 80),
          budget_timeline: budgetTimeline,
          message: combinedMessage,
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
          track("inquiry_submit");
          if ($("inquiry-done-code")) {
            $("inquiry-done-code").textContent = String(res.data.inquiry_code || "INQ-CONFIRMED");
          }
          form.reset();
          form.classList.add("hidden");
          if (doneCard) doneCard.classList.remove("hidden");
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
      if (target) {
        var href = target.getAttribute("href") || "";
        if (href.indexOf("buy.polar.sh") === -1) {
          track("checkout_click");
        }
      }
    });

    setupDiagnosis();
    setupCoreBuilder();
    setupSecurityGuards();
    renderArticlesPreview();
    setupRevealChoreography();
    setupInquiryDrawer();
    renderRevisitBanner();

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

    var revisitParam = q.get("revisit");
    var stepParam = q.get("step");
    var openParam = q.get("open");
    if (revisitParam) {
      restoreFromRevisitToken(revisitParam, {
        scrollToReader: stepParam !== "d2" && window.location.hash !== "#core-builder" && openParam !== "inquiry",
      });
    }
    if (stepParam === "d2" || window.location.hash === "#core-builder") {
      if ($("core-builder")) {
        setTimeout(function () {
          $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
    if (openParam === "inquiry" && typeof window.__mncOpenInquiryDrawer === "function") {
      setTimeout(function () {
        window.__mncOpenInquiryDrawer(null);
      }, 180);
    }

    if ($("btn-revisit-resume")) {
      $("btn-revisit-resume").addEventListener("click", function () {
        var sess = loadLeadSession();
        var chIdx = Number(sess.chapterIdx) || 0;
        if (state.booksCache.vol0) {
          setActiveVolButton("vol0");
          renderBook(state.booksCache.vol0, state.watermark, state.pdfSecurity, true, chIdx);
          if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (sess.revisitToken) {
          restoreFromRevisitToken(sess.revisitToken, { scrollToReader: true });
        } else if (sess.email) {
          openFreeMiniBook(sess.email, "revisit_banner");
        } else if ($("lead-email-input")) {
          $("lead-email-input").focus();
        }
      });
    }

    if ($("btn-revisit-core")) {
      $("btn-revisit-core").addEventListener("click", function () {
        if ($("core-builder")) $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
        if ($("core-who")) $("core-who").focus();
      });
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
          renderBook(state.booksCache[vol], state.watermark, state.pdfSecurity, true);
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

    document.querySelectorAll("[data-view-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.viewMode = btn.getAttribute("data-view-mode") || "paged";
        document.querySelectorAll("[data-view-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-view-mode") === state.viewMode);
        });
        renderBookSpread(null);
      });
    });

    document.querySelectorAll("[data-paper-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var th = btn.getAttribute("data-paper-theme") || "theme-paper";
        var shell = $("reader-shell");
        if (!shell) return;
        shell.classList.remove("theme-paper", "theme-white", "theme-night");
        shell.classList.add(th);
        state.paperTheme = th;
        document.querySelectorAll("[data-paper-theme]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-paper-theme") === th);
        });
      });
    });

    if ($("btn-toggle-fullscreen")) {
      $("btn-toggle-fullscreen").addEventListener("click", function () {
        state.fullscreen = !state.fullscreen;
        document.body.classList.toggle("reader-fullscreen", state.fullscreen);
        $("btn-toggle-fullscreen").textContent = state.fullscreen ? "집중 모드 닫기" : "집중 독서 모드";
      });
    }

    if ($("btn-prev-chapter")) {
      $("btn-prev-chapter").addEventListener("click", function () {
        if (state.chapterIdx > 0) {
          state.chapterIdx -= 1;
          saveLeadSession({ chapterIdx: state.chapterIdx });
          renderRevisitBanner();
          renderBookSpread("prev");
        }
      });
    }
    if ($("btn-next-chapter")) {
      $("btn-next-chapter").addEventListener("click", function () {
        if (state.currentBook && state.chapterIdx < (state.currentBook.chapters || []).length - 1) {
          state.chapterIdx += 1;
          saveLeadSession({ chapterIdx: state.chapterIdx });
          renderRevisitBanner();
          renderBookSpread("next");
        }
      });
    }

    if ($("reader-toc-list")) {
      $("reader-toc-list").addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest("[data-ch-idx]") : null;
        if (!btn) return;
        var nextIdx = parseInt(btn.getAttribute("data-ch-idx"), 10);
        if (!isNaN(nextIdx)) {
          var dir = nextIdx > state.chapterIdx ? "next" : "prev";
          state.chapterIdx = nextIdx;
          saveLeadSession({ chapterIdx: state.chapterIdx });
          renderRevisitBanner();
          if (state.viewMode === "scroll") state.viewMode = "paged";
          document.querySelectorAll("[data-view-mode]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-view-mode") === state.viewMode);
          });
          renderBookSpread(dir);
        }
      });
    }

    if ($("reader-content")) {
      $("reader-content").addEventListener("change", function (e) {
        var inp = e.target && e.target.matches && e.target.matches("[data-chk-key]") ? e.target : null;
        if (!inp) return;
        try {
          localStorage.setItem(inp.getAttribute("data-chk-key"), inp.checked ? "1" : "0");
        } catch (_) {}
      });
    }

    if ($("btn-copy-pdf-pw")) {
      $("btn-copy-pdf-pw").addEventListener("click", function () {
        if (!state.pdfSecurity || !state.pdfSecurity.open_password) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(state.pdfSecurity.open_password).then(function () {
            showToast("PDF 열람 비밀번호가 클립보드에 복사되었습니다.");
          }).catch(function () {
            showToast("비밀번호를 직접 선택해 복사해 주세요.");
          });
        }
      });
    }

    if ($("btn-download-send-pdf")) {
      $("btn-download-send-pdf").addEventListener("click", function () {
        buildAndDispatchPdf(true);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!state.currentBook || state.viewMode !== "paged") return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight" && state.chapterIdx < (state.currentBook.chapters || []).length - 1) {
        state.chapterIdx += 1;
        saveLeadSession({ chapterIdx: state.chapterIdx });
        renderRevisitBanner();
        renderBookSpread("next");
      } else if (e.key === "ArrowLeft" && state.chapterIdx > 0) {
        state.chapterIdx -= 1;
        saveLeadSession({ chapterIdx: state.chapterIdx });
        renderRevisitBanner();
        renderBookSpread("prev");
      } else if (e.key === "Escape" && state.fullscreen) {
        state.fullscreen = false;
        document.body.classList.remove("reader-fullscreen");
        if ($("btn-toggle-fullscreen")) $("btn-toggle-fullscreen").textContent = "집중 독서 모드";
      }
    });
  });
})();
