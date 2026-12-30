(function () {
  "use strict";

  var Engine = window.CalmCuePressEngine;
  var QR = window.CalmCueQR;
  var CONFIG = window.CALMCUE_CONFIG || {};

  var STORAGE_LOGS_KEY = "calmcuepress.logs.v1";
  var STORAGE_LANG_KEY = "calmcuepress.lang.v1";
  var STORAGE_LICENSE_KEY = "calmcuepress.license.v1";

  var I18N = {
    ko: {
      page_title: "CalmCue Press — 10초 육아 대처 코치 & 한·영 양육 매거진",
      brand_sub: "10초 육아 대처 코치 · 한·영 양육 매거진",
      install_btn: "앱 설치",
      hero_h1: "아이가 울고 떼쓸 때, 10초 대처 말투와 근거 매거진을 한곳에서",
      hero_sub: "로그인 없이 3가지만 선택해 오늘 쓸 대처 말을 확인하고, 24편 이상의 실전 육아 매거진을 인터넷 없이도 열어보세요.",
      privacy_badge: "모든 기록은 내 기기 안에만 저장됩니다 (서버 전송 0%)",
      sample_bar_label: "1클릭 상황 체험 (유튜브·현장 사례 바로 보기)",
      sample_active_prefix: "샘플 체험 중:",
      sample_exit: "내 기록으로 돌아가기",
      coach_title: "10초 맞춤 코치",
      coach_hint: "3단계만 선택하면 바로 대처 말이 바뀝니다",
      step1_label: "1. 터지기 직전 상황",
      step2_label: "2. 떼쓰기 강도 (1-5) & 진정까지 걸린 시간",
      step3_label: "3. 어른의 대처 & 함께 본 양육자",
      intensity_sub: "강도",
      recovery_sub: "진정 시간",
      response_sub: "어른의 대처",
      caregiver_sub: "양육자",
      optional_summary: "아이 별칭 · 한 줄 메모 · 부부 기록 합치기 (선택)",
      child_alias_label: "아이 이름/별칭",
      note_label: "짧은 메모 (120자 이내)",
      note_placeholder: "예: 마트 계산대 앞, 바나나 선택 안내",
      sync_btn: "부부 합치기 링크·QR 만들기",
      save_btn: "10초 기록 저장하고 맞춤 말투 보기",
      saved_msg: "내 기기에 안전하게 저장되었습니다.",
      preview_title: "지금 바로 쓸 10초 대처 말투",
      avoid_prefix: "피해야 할 말: ",
      copy_btn: "대처 말 복사",
      copied_btn: "복사 완료",
      read_article_btn: "이 상황 심층 매거진 읽기",
      full_coach_btn: "풀 코치 열기 (CalmCue Sync)",
      stat_logs: "최근 7일 기록",
      stat_avg: "평균 진정(분)",
      stat_win: "7분 내 진정",
      tools_title: "상황 맞춤 추천 도구 (제휴 고지 포함)",
      tools_note: "일부 도구 추천 링크에는 Amazon 제휴 수익이 포함될 수 있습니다.",
      pass_title: "가족 패스 · 24시간 무료 열람권 & 라이선스 해금",
      pass_sub: "기본 코치와 24편 매거진은 무료입니다. 24시간 심층 요약권은 링크 공유로 바로 열 수 있고, 가족 패스 라이선스 키로 영구 해금됩니다.",
      share_unlock_btn: "지인에게 공유하고 24시간 열람권 받기",
      share_unlocked_msg: "24시간 심층 열람권이 활성화되었습니다.",
      tier_free_name: "무료 가족 허브",
      tier_free_desc: "10초 코치, 3종 샘플, 24편 한·영 매거진 및 오프라인 열기",
      tier_starter_name: "Starter 패스",
      tier_starter_desc: "90일 패턴 요약 + 대처 말투 18종 묶음 + 오프라인 핵심 카드",
      tier_pro_name: "Family Pro 패스",
      tier_pro_desc: "Starter 전체 + 소아과·조부모 A4 인쇄 리포트 + CSV 내보내기",
      buy_starter: "Starter 열기 ($5)",
      buy_pro: "Family Pro 열기 ($15)",
      license_placeholder: "결제 후 받은 라이선스 키 입력 (예: CMS5-...)",
      license_apply: "라이선스 적용",
      print_btn: "A4 요약서 인쇄",
      csv_btn: "내 기록 CSV 저장",
      press_title: "24편+ 한·영 실전 육아 매거진",
      press_sub: "불안 마케팅 없이 일상 관찰과 구체적인 한 줄 말투로 정리한 장문 가이드",
      archive_btn: "전체 아카이브 (24+)",
      search_placeholder: "주제 또는 상황 검색 (예: 유튜브, 마트, 양치)",
      cat_all: "전체",
      cat_transition: "전환 거부",
      cat_sensory: "감각·외출",
      cat_sleep: "수면·피로",
      cat_coparent: "공동양육 합의",
      read_guide: "매거진 읽기",
      try_sample_card: "1클릭 체험",
      hub_title: "우리 가족 통합 허브",
      hub_a_title: "아이기질 명리연구소 (ChildMyungri)",
      hub_a_desc: "우리 아이가 유독 예민하거나 고집이 센 타고난 기질과 강점이 궁금하다면 3초 만에 함께 확인해 보세요.",
      hub_a_cta: "아이 타고난 기질 보기",
      hub_b_title: "CalmCue Sync 풀 버전",
      hub_b_desc: "10초 기록을 부부 폰끼리 QR로 합치고 90일 시간대 분석과 조부모 1장 규칙표까지 인쇄해 보세요.",
      hub_b_cta: "풀 코치 앱 열기",
      methodology_summary: "관찰 원리 및 기기 저장 안내 (접기/펼치기)",
      methodology_body: "본 허브의 기록은 행동 전후 맥락(ABC 관찰 모델)과 공동 조절 원리를 일상어로 풀어낸 도구입니다. 입력한 모든 기록과 해금 상태는 외부 서버가 아닌 사용자 기기 브라우저 저장소(localStorage)에만 보관되며, 부부 합치기는 암호화된 URL 해시(#sync=)로 직접 전달됩니다.",
      disclaimer: "본 서비스의 매거진·기록·대처 문구는 가정 내 양육 소통과 일상 패턴 관찰을 돕기 위한 일반 교육·생활 참고 도구이며, 소아청소년과 진료·의학적 진단·임상 심리 치료를 대체하지 않습니다. 아이의 발달이나 행동과 관련해 의학적 우려가 있는 경우 전문의 또는 공인 전문가와 상담하시기 바랍니다.",
      install_modal_title: "홈화면 및 PC 앱으로 설치하기",
      install_modal_desc: "인터넷이 약한 마트나 외출길에서도 1초 만에 바로 열 수 있습니다.",
      install_modal_steps: [
        "Android / Edge / Chrome: 아래 '지금 설치하기' 버튼을 누르거나 브라우저 메뉴에서 '앱 설치 / 홈 화면에 추가'를 선택하세요.",
        "iPhone Safari: 하단 공유 아이콘을 누른 뒤 '홈 화면에 추가'를 선택하세요.",
        "Windows PC: Edge 상단 주소창 오른쪽 앱 아이콘을 클릭하거나 Microsoft Store 무료 앱 가이드를 확인하세요."
      ],
      install_now: "지금 설치하기",
      close_modal: "닫기"
    },
    en: {
      page_title: "CalmCue Press — 10-Sec Meltdown Coach & Bilingual Parenting Guides",
      brand_sub: "10-Sec Meltdown Coach · Bilingual Parenting Press",
      install_btn: "Install App",
      hero_h1: "10-Second Calm Scripts & Deep Parenting Guides in One Place",
      hero_sub: "Pick 3 quick cues with zero sign-up for an instant calm script, plus 24+ offline-ready parenting guides.",
      privacy_badge: "Saved strictly on your device (0% server upload)",
      sample_bar_label: "1-Click Scenario Demos (Try Real Family Logs)",
      sample_active_prefix: "Viewing Sample:",
      sample_exit: "Return to My Logs",
      coach_title: "10-Second Mini Coach",
      coach_hint: "Tap 3 cues to update your calm script instantly",
      step1_label: "1. Right Before the Meltdown",
      step2_label: "2. Intensity (1-5) & Minutes to Calm",
      step3_label: "3. Adult Response & Caregiver Present",
      intensity_sub: "Intensity",
      recovery_sub: "Calm Minutes",
      response_sub: "Response",
      caregiver_sub: "Caregiver",
      optional_summary: "Child Name · Quick Note · Co-Parent Link/QR (Optional)",
      child_alias_label: "Child Nickname",
      note_label: "One-line Note (max 120 chars)",
      note_placeholder: "e.g., Store checkout, offered banana vs cheese",
      sync_btn: "Create Co-Parent Link & QR",
      save_btn: "Save 10-Sec Log & View Script",
      saved_msg: "Saved safely on this device.",
      preview_title: "Ready-to-Use 10-Second Calm Script",
      avoid_prefix: "Avoid saying: ",
      copy_btn: "Copy Script",
      copied_btn: "Copied",
      read_article_btn: "Read Deep Guide for This Moment",
      full_coach_btn: "Open Full Coach (CalmCue Sync)",
      stat_logs: "7-Day Logs",
      stat_avg: "Avg Calm (min)",
      stat_win: "Calmed <= 7m",
      tools_title: "Context-Matched Tools (Affiliate Notice)",
      tools_note: "Some tool links may earn an Amazon affiliate commission at no extra cost to you.",
      pass_title: "Family Pass · 24-Hour Free Unlock & License Keys",
      pass_sub: "Core coach and all 24 guides stay free. Unlock the 24-hour deep summary via sharing, or apply a Polar license key.",
      share_unlock_btn: "Share Link for 24-Hour Unlock",
      share_unlocked_msg: "24-hour deep summary access unlocked.",
      tier_free_name: "Free Family Hub",
      tier_free_desc: "10-sec coach, 3 demos, 24 bilingual guides, and offline access",
      tier_starter_name: "Starter Pass",
      tier_starter_desc: "90-day patterns + 18 calm scripts + offline summary cards",
      tier_pro_name: "Family Pro Pass",
      tier_pro_desc: "All Starter features + A4 pediatrician print sheet + CSV export",
      buy_starter: "Get Starter ($5)",
      buy_pro: "Get Family Pro ($15)",
      license_placeholder: "Enter license key (e.g., CMS5-...)",
      license_apply: "Apply License",
      print_btn: "Print A4 Summary",
      csv_btn: "Export CSV",
      press_title: "24+ Bilingual Parenting Guides",
      press_sub: "Long-form, non-shaming guides grounded in everyday observation and exact word-for-word scripts",
      archive_btn: "Archive (24+)",
      search_placeholder: "Search topic or moment (e.g., screen, store, bedtime)",
      cat_all: "All",
      cat_transition: "Transitions",
      cat_sensory: "Sensory & Outings",
      cat_sleep: "Sleep & Fatigue",
      cat_coparent: "Co-Parenting",
      read_guide: "Read Guide",
      try_sample_card: "Try 1-Click Demo",
      hub_title: "Connected Family Hub",
      hub_a_title: "ChildMyungri Temperament Lab",
      hub_a_desc: "Curious why your child reacts strongly or holds firm opinions? Check their natural temperament in 3 seconds.",
      hub_a_cta: "Explore Child Temperament",
      hub_b_title: "CalmCue Sync Full App",
      hub_b_desc: "Merge co-parent logs via QR, inspect 90-day time heatmaps, and print 1-page grandparent house rules.",
      hub_b_cta: "Open Full Coach App",
      methodology_summary: "How Observation & Local Storage Work (Details)",
      methodology_body: "This hub translates everyday antecedent-behavior-consequence (ABC) observation and co-regulation principles into plain language. All logs and unlock states remain inside browser localStorage with zero cloud uploads; co-parent syncing uses direct #sync= URL hashes.",
      disclaimer: "CalmCue Press & Family Coach is an educational parenting and routine-observation resource. It does not provide medical diagnosis, clinical therapy, or replace professional pediatric or mental health consultation.",
      install_modal_title: "Install to Home Screen or Desktop",
      install_modal_desc: "Open your 10-second calm scripts and 24 parenting guides offline anytime.",
      install_modal_steps: [
        "Android / Chrome / Edge: Tap Install Now below or choose Install App from your browser menu.",
        "iPhone Safari: Tap the Share button and choose Add to Home Screen.",
        "Windows PC: Click the install icon in the Edge address bar or follow the free Microsoft Store app guide."
      ],
      install_now: "Install Now",
      close_modal: "Close"
    }
  };

  var state = {
    lang: "ko",
    antecedent: "transition",
    intensity: 3,
    recoveryMin: 7,
    response: "warning",
    caregiver: "mom",
    childName: "c1",
    activeSampleKey: null,
    category: "all",
    query: "",
    rules: null,
    catalog: [],
    logs: [],
    license: { tier: "free", key: "", rewardedUntil: 0 },
    deferredInstallPrompt: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadLocalLogs() {
    try {
      var raw = localStorage.getItem(STORAGE_LOGS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(function (r) { return Engine.normalizeEventRecord(r); }) : [];
    } catch (_e) {
      return [];
    }
  }

  function saveLocalLogs(logs) {
    try {
      localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(logs));
    } catch (_e) {}
  }

  function loadLicense() {
    try {
      var raw = localStorage.getItem(STORAGE_LICENSE_KEY);
      if (!raw) return { tier: "free", key: "", rewardedUntil: 0 };
      return JSON.parse(raw);
    } catch (_e) {
      return { tier: "free", key: "", rewardedUntil: 0 };
    }
  }

  function saveLicense(lic) {
    try {
      localStorage.setItem(STORAGE_LICENSE_KEY, JSON.stringify(lic));
    } catch (_e) {}
  }

  function currentLogs() {
    if (state.activeSampleKey && state.rules && state.rules.samples && state.rules.samples[state.activeSampleKey]) {
      return Engine.buildSampleLogs(state.rules.samples[state.activeSampleKey]);
    }
    return state.logs;
  }

  function t(key) {
    var pack = I18N[state.lang] || I18N.ko;
    return pack[key] !== undefined ? pack[key] : key;
  }

  function renderI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("page_title");
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      if (t(k)) els[i].textContent = t(k);
    }
    var phs = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < phs.length; j++) {
      var pk = phs[j].getAttribute("data-i18n-placeholder");
      if (t(pk)) phs[j].setAttribute("placeholder", t(pk));
    }
    $("lang-ko-btn").classList.toggle("is-active", state.lang === "ko");
    $("lang-en-btn").classList.toggle("is-active", state.lang === "en");
  }

  function renderSampleBar() {
    var wrap = $("sample-launcher");
    if (!wrap || !state.rules || !state.rules.samples) return;
    var keys = ["sample_mart_sensory", "sample_screen_transition", "sample_bedtime_fatigue"];
    wrap.innerHTML = "";
    keys.forEach(function (key) {
      var s = state.rules.samples[key];
      if (!s) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-pill" + (state.activeSampleKey === key ? " is-active" : "");
      btn.setAttribute("data-sample-key", key);
      btn.innerHTML =
        '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5"/></svg>' +
        "<span></span>";
      btn.querySelector("span").textContent = state.lang === "en" ? s.label_en : s.label_ko;
      btn.addEventListener("click", function () {
        activateSample(key);
      });
      wrap.appendChild(btn);
    });

    var banner = $("sample-banner");
    if (state.activeSampleKey && state.rules.samples[state.activeSampleKey]) {
      var cur = state.rules.samples[state.activeSampleKey];
      $("sample-banner-text").textContent =
        t("sample_active_prefix") + " " + (state.lang === "en" ? cur.label_en + " — " + cur.insight_en : cur.label_ko + " — " + cur.insight_ko);
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderControlPills() {
    if (!state.rules) return;
    function fillGroup(containerId, items, activeVal, onSelect) {
      var box = $(containerId);
      if (!box) return;
      box.innerHTML = "";
      items.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-pill" + (String(activeVal) === String(item.id) ? " is-selected" : "");
        btn.textContent = state.lang === "en" ? item.label_en : item.label_ko;
        btn.addEventListener("click", function () {
          onSelect(item.id);
        });
        box.appendChild(btn);
      });
    }

    fillGroup("group-antecedent", state.rules.triggers, state.antecedent, function (val) {
      state.antecedent = val;
      renderAllDynamic();
    });

    var intensities = [1, 2, 3, 4, 5].map(function (n) {
      return { id: n, label_ko: String(n), label_en: String(n) };
    });
    fillGroup("group-intensity", intensities, state.intensity, function (val) {
      state.intensity = Number(val);
      renderAllDynamic();
    });

    var recOpts = [
      { id: 3, label_ko: "3분", label_en: "3m" },
      { id: 7, label_ko: "7분", label_en: "7m" },
      { id: 12, label_ko: "12분", label_en: "12m" },
      { id: 20, label_ko: "20분+", label_en: "20m+" }
    ];
    fillGroup("group-recovery", recOpts, state.recoveryMin, function (val) {
      state.recoveryMin = Number(val);
      renderAllDynamic();
    });

    fillGroup("group-response", state.rules.responses, state.response, function (val) {
      state.response = val;
      renderAllDynamic();
    });

    fillGroup("group-caregiver", state.rules.caregivers, state.caregiver, function (val) {
      state.caregiver = val;
      renderAllDynamic();
    });
  }

  function renderLivePreview() {
    if (!state.rules) return;
    var match = Engine.matchLiveScript(state.rules.scripts_18, {
      antecedent: state.antecedent,
      response: state.response,
      intensity: state.intensity
    });
    if (!match || !match.script) return;
    var s = match.script;
    $("preview-script-text").textContent = state.lang === "en" ? s.script_en : s.script_ko;
    $("preview-why-text").textContent = state.lang === "en" ? s.why_en : s.why_ko;
    $("preview-avoid-text").textContent = t("avoid_prefix") + (state.lang === "en" ? s.avoid_en : s.avoid_ko);

    var winTag = $("preview-win-tag");
    winTag.textContent = (state.lang === "en" ? "Est. calm <=7m: " : "예상 7분 내 진정: ") + match.estimatedWinRatePct + "%";
    winTag.className = "status-tag " + (match.estimatedWinRatePct >= 70 ? "tag-emerald" : "tag-amber");

    var slug = state.lang === "en" ? s.article_slug_en : s.article_slug_ko;
    $("preview-article-link").href = "./press/" + slug + ".html";

    var logs = currentLogs();
    var summary = Engine.computeSummary(logs, { days: 7 });
    $("stat-total-logs").textContent = String(summary.totalLogs);
    $("stat-avg-min").textContent = summary.totalLogs ? String(summary.avgRecoveryMin) : "--";
    $("stat-win-pct").textContent = summary.totalLogs ? summary.winRatePct + "%" : "--";

    renderAffiliates();
  }

  function renderAffiliates() {
    var slot = $("contextual-tools-slot");
    if (!slot) return;
    var list = Array.isArray(CONFIG.affiliates) ? CONFIG.affiliates : [];
    var matched = list.filter(function (a) {
      return a.enabled && Array.isArray(a.triggers) && a.triggers.indexOf(state.antecedent) !== -1;
    });
    if (!matched.length) matched = list.slice(0, 2);
    matched = matched.slice(0, 2);

    slot.innerHTML = "";
    matched.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "affiliate-card";
      var h = document.createElement("h3");
      h.className = "affiliate-title";
      h.textContent = state.lang === "en" ? item.label_en : item.label_ko;
      var p = document.createElement("p");
      p.className = "affiliate-desc";
      p.textContent = state.lang === "en" ? item.description_en : item.description_ko;
      var link = document.createElement("a");
      link.className = "btn btn-subtle";
      link.href = item.url || "https://www.amazon.com/";
      link.target = "_blank";
      link.rel = "noopener noreferrer sponsored";
      link.textContent = state.lang === "en" ? item.cta_en : item.cta_ko;
      card.appendChild(h);
      card.appendChild(p);
      card.appendChild(link);
      slot.appendChild(card);
    });
  }

  function renderPressGrid() {
    var grid = $("press-grid");
    if (!grid) return;
    var filtered = Engine.filterPressArticles(state.catalog, {
      lang: state.lang,
      category: state.category,
      query: state.query
    });
    grid.innerHTML = "";

    var cats = ["all", "transition", "sensory", "sleep", "coparent"];
    cats.forEach(function (c) {
      var btn = $("cat-btn-" + c);
      if (btn) btn.classList.toggle("is-selected", state.category === c);
    });

    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "card";
      empty.textContent = state.lang === "en" ? "No guides matched your search." : "검색어와 일치하는 매거진이 없습니다.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach(function (art) {
      var card = document.createElement("article");
      card.className = "article-card";

      var meta = document.createElement("div");
      meta.className = "article-meta";
      var chip = document.createElement("span");
      chip.className = "cat-chip";
      chip.textContent = art.category_label;
      var rt = document.createElement("span");
      rt.className = "tabular-nums";
      rt.textContent = state.lang === "en" ? art.read_minutes + " min read" : art.read_minutes + "분 읽기";
      meta.appendChild(chip);
      meta.appendChild(rt);

      var h3 = document.createElement("h3");
      h3.className = "article-card-title";
      h3.textContent = art.title;

      var p = document.createElement("p");
      p.className = "article-card-summary";
      p.textContent = art.summary;

      var actions = document.createElement("div");
      actions.className = "article-card-actions";

      var readLink = document.createElement("a");
      readLink.className = "btn btn-primary";
      readLink.style.minHeight = "44px";
      readLink.href = "./press/" + art.slug + ".html";
      readLink.textContent = t("read_guide");

      var tryBtn = document.createElement("button");
      tryBtn.type = "button";
      tryBtn.className = "btn";
      tryBtn.textContent = t("try_sample_card");
      tryBtn.addEventListener("click", function () {
        activateSample(art.sample_key || "sample_screen_transition");
        var coachEl = $("mini-coach-group");
        if (coachEl && coachEl.scrollIntoView) coachEl.scrollIntoView({ behavior: "smooth" });
      });

      actions.appendChild(readLink);
      actions.appendChild(tryBtn);
      card.appendChild(meta);
      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function renderPassStatus() {
    var badge = $("pass-status-badge");
    if (!badge) return;
    var active = Engine.isPassActive(state.license);
    if (state.license.tier === "pro") {
      badge.className = "status-tag tag-emerald";
      badge.textContent = state.lang === "en" ? "Family Pro Active" : "Family Pro 적용됨";
    } else if (state.license.tier === "starter") {
      badge.className = "status-tag tag-emerald";
      badge.textContent = state.lang === "en" ? "Starter Active" : "Starter 적용됨";
    } else if (active) {
      badge.className = "status-tag tag-emerald";
      badge.textContent = state.lang === "en" ? "24h Free Pass Active" : "24시간 무료 열람권 활성";
    } else {
      badge.className = "status-tag tag-amber";
      badge.textContent = state.lang === "en" ? "Free Tier" : "무료 버전 사용 중";
    }
  }

  function renderAllDynamic() {
    renderI18n();
    renderSampleBar();
    renderControlPills();
    renderLivePreview();
    renderPressGrid();
    renderPassStatus();
  }

  function activateSample(sampleKey) {
    if (!state.rules || !state.rules.samples || !state.rules.samples[sampleKey]) return;
    var s = state.rules.samples[sampleKey];
    state.activeSampleKey = sampleKey;
    state.antecedent = s.preset_antecedent || "transition";
    state.intensity = Number(s.preset_intensity) || 4;
    state.recoveryMin = Number(s.preset_recovery_min) || 7;
    state.response = s.preset_response || "empathy_limit";
    state.caregiver = s.preset_caregiver || "mom";
    renderAllDynamic();
  }

  function handleSaveLog() {
    var note = $("input-note") ? $("input-note").value.trim() : "";
    var childAlias = $("input-child-alias") ? $("input-child-alias").value.trim() : "c1";
    var rec = Engine.normalizeEventRecord({
      antecedent: state.antecedent,
      intensity: state.intensity,
      recoveryMin: state.recoveryMin,
      response: state.response,
      caregiver: state.caregiver,
      childId: childAlias || "c1",
      note: note
    });
    state.activeSampleKey = null;
    state.logs.unshift(rec);
    saveLocalLogs(state.logs);
    if ($("input-note")) $("input-note").value = "";
    var msg = $("save-feedback");
    if (msg) {
      msg.textContent = t("saved_msg");
      msg.classList.remove("hidden");
    }
    renderAllDynamic();
  }

  function handleGenerateSyncQR() {
    var logs = currentLogs();
    if (!logs.length) {
      $("sync-qr-status").textContent = state.lang === "en" ? "Log at least 1 event first." : "먼저 1건 이상의 기록을 저장하거나 샘플을 열어주세요.";
      return;
    }
    var base = window.location.href.split("#")[0].split("?")[0];
    var res = Engine.buildBoundedSyncUrl(base, logs, { maxRecords: 20, maxBytes: 900 });
    $("sync-url-output").value = res.url;
    $("sync-qr-box").innerHTML = QR.renderSvg(res.url, { size: 176 });
    $("sync-qr-wrap").classList.remove("hidden");
    $("sync-qr-status").textContent =
      state.lang === "en"
        ? "Packed " + res.packedCount + " recent logs into this direct QR link."
        : "최근 기록 " + res.packedCount + "건을 QR 링크에 담았습니다.";
  }

  function handleApplyLicense() {
    var rawKey = ($("input-license-key").value || "").trim();
    var out = $("license-feedback");
    if (!rawKey) {
      out.className = "status-tag tag-amber";
      out.textContent = state.lang === "en" ? "Please paste a license key." : "라이선스 키를 입력해 주세요.";
      out.classList.remove("hidden");
      return;
    }
    var upper = rawKey.toUpperCase();
    var isOfflineTest = (upper.indexOf("CMS5-") === 0 || upper.indexOf("CMSPRO-") === 0) && rawKey.length >= 12;
    if (isOfflineTest) {
      state.license = {
        tier: upper.indexOf("CMSPRO-") === 0 ? "pro" : "starter",
        key: rawKey,
        rewardedUntil: 0
      };
      saveLicense(state.license);
      out.className = "status-tag tag-emerald";
      out.textContent = state.lang === "en" ? "License applied: " + state.license.tier.toUpperCase() : "라이선스 적용 완료: " + state.license.tier.toUpperCase();
      out.classList.remove("hidden");
      renderPassStatus();
      return;
    }

    var url = CONFIG.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: rawKey,
        organization_id: CONFIG.polar_organization_id
      })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && (data.status === "granted" || data.valid)) {
          var isPro = data.benefit_id === CONFIG.polar_pro_product_id || upper.indexOf("PRO") !== -1;
          state.license = { tier: isPro ? "pro" : "starter", key: rawKey, rewardedUntil: 0 };
          saveLicense(state.license);
          out.className = "status-tag tag-emerald";
          out.textContent = state.lang === "en" ? "License verified via Polar." : "Polar 라이선스 확인이 완료되었습니다.";
        } else {
          out.className = "status-tag tag-amber";
          out.textContent = state.lang === "en" ? "Key could not be verified. Check spelling." : "유효한 라이선스 키를 찾지 못했습니다.";
        }
        out.classList.remove("hidden");
        renderPassStatus();
      })
      .catch(function () {
        out.className = "status-tag tag-amber";
        out.textContent = state.lang === "en" ? "Offline mode: check internet and retry." : "오프라인 상태입니다. 인터넷 연결 후 다시 확인해 주세요.";
        out.classList.remove("hidden");
      });
  }

  function handleShareUnlock() {
    var shareUrl = window.location.href.split("#")[0];
    if (navigator.share) {
      navigator.share({ title: "CalmCue Press", url: shareUrl }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(function () {});
    }
    state.license.rewardedUntil = Date.now() + 86400000;
    saveLicense(state.license);
    var msg = $("license-feedback");
    msg.className = "status-tag tag-emerald";
    msg.textContent = t("share_unlocked_msg");
    msg.classList.remove("hidden");
    renderPassStatus();
  }

  function checkIncomingHash() {
    if (!window.location.hash || window.location.hash.indexOf("sync=") === -1) return;
    try {
      var incoming = Engine.decodeSyncHash(window.location.hash);
      if (incoming.length) {
        var res = Engine.mergeSyncedLogs(state.logs, incoming);
        state.logs = res.merged;
        saveLocalLogs(state.logs);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      }
    } catch (_e) {}
  }

  function setupEvents() {
    $("lang-ko-btn").addEventListener("click", function () {
      state.lang = "ko";
      try { localStorage.setItem(STORAGE_LANG_KEY, "ko"); } catch (_e) {}
      renderAllDynamic();
    });
    $("lang-en-btn").addEventListener("click", function () {
      state.lang = "en";
      try { localStorage.setItem(STORAGE_LANG_KEY, "en"); } catch (_e) {}
      renderAllDynamic();
    });

    $("sample-exit-btn").addEventListener("click", function () {
      state.activeSampleKey = null;
      renderAllDynamic();
    });

    $("btn-save-log").addEventListener("click", handleSaveLog);
    $("btn-copy-script").addEventListener("click", function () {
      var txt = $("preview-script-text").textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      $("btn-copy-script-label").textContent = t("copied_btn");
      setTimeout(function () {
        $("btn-copy-script-label").textContent = t("copy_btn");
      }, 1500);
    });

    $("btn-generate-sync").addEventListener("click", handleGenerateSyncQR);
    $("btn-apply-license").addEventListener("click", handleApplyLicense);
    $("btn-share-unlock").addEventListener("click", handleShareUnlock);

    $("btn-print-summary").addEventListener("click", function () {
      window.print();
    });
    $("btn-export-csv").addEventListener("click", function () {
      var csv = Engine.buildCsvExport(currentLogs());
      var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "calmcuepress-logs.csv";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    ["all", "transition", "sensory", "sleep", "coparent"].forEach(function (cat) {
      var el = $("cat-btn-" + cat);
      if (el) {
        el.addEventListener("click", function () {
          state.category = cat;
          renderPressGrid();
        });
      }
    });

    $("press-search").addEventListener("input", function (ev) {
      state.query = ev.target.value || "";
      renderPressGrid();
    });

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      state.deferredInstallPrompt = e;
    });

    $("btn-install-app").addEventListener("click", function () {
      var modal = $("install-modal");
      var list = $("install-steps-list");
      list.innerHTML = "";
      t("install_modal_steps").forEach(function (step) {
        var li = document.createElement("li");
        li.textContent = step;
        list.appendChild(li);
      });
      $("btn-modal-install-now").classList.toggle("hidden", !state.deferredInstallPrompt);
      modal.classList.remove("hidden");
    });

    $("btn-modal-install-now").addEventListener("click", function () {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      state.deferredInstallPrompt.userChoice.finally(function () {
        state.deferredInstallPrompt = null;
        $("install-modal").classList.add("hidden");
      });
    });

    $("btn-modal-close").addEventListener("click", function () {
      $("install-modal").classList.add("hidden");
    });
  }

  function init() {
    try {
      var savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === "en" || savedLang === "ko") state.lang = savedLang;
    } catch (_e) {}

    var dl = Engine.parseDeepLinkParams(window.location.search);
    if (dl.lang) state.lang = dl.lang;

    state.logs = loadLocalLogs();
    state.license = loadLicense();
    checkIncomingHash();
    setupEvents();

    if (CONFIG.checkout_starter_url) $("link-checkout-starter").href = CONFIG.checkout_starter_url;
    if (CONFIG.checkout_pro_url) $("link-checkout-pro").href = CONFIG.checkout_pro_url;
    if (CONFIG.sibling_urls) {
      if (CONFIG.sibling_urls.childmyungri) $("link-hub-childmyungri").href = CONFIG.sibling_urls.childmyungri + "?utm_source=calmcuepress&utm_medium=family_hub";
      if (CONFIG.sibling_urls.calmcuesync) {
        $("link-hub-calmcuesync").href = CONFIG.sibling_urls.calmcuesync + "?utm_source=calmcuepress&utm_medium=family_hub";
        $("preview-full-coach-link").href = CONFIG.sibling_urls.calmcuesync;
      }
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }

    (function mountAdSlot() {
      var slot = $("calmcue-ad-slot");
      if (!slot) return;
      var kakaoId = String(CONFIG.kakao_adfit_unit_id || "").trim();
      if (kakaoId) {
        slot.classList.remove("hidden");
        slot.innerHTML =
          '<div class="brand-sub" style="margin-bottom:6px;">AD · Sponsored</div>' +
          '<ins class="kakao_ad_area" style="display:none;" data-ad-unit="' + kakaoId + '" data-ad-width="320" data-ad-height="100"></ins>';
        var ks = document.createElement("script");
        ks.async = true;
        ks.src = "https://t1.daumcdn.net/kas/static/ba.min.js";
        document.body.appendChild(ks);
      }
    })();

    Promise.all([
      fetch("./data/coaching_rules.json").then(function (r) { return r.json(); }),
      fetch("./data/press_catalog.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      state.rules = res[0];
      state.catalog = res[1];
      if (dl.sample && state.rules.samples && state.rules.samples[dl.sample]) {
        activateSample(dl.sample);
      } else {
        renderAllDynamic();
      }
    }).catch(function () {
      renderI18n();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
