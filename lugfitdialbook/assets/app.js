(function () {
  "use strict";

  var Eng = window.LugFitEngine;
  var CFG = window.LUGFIT_CONFIG || {};

  var STORAGE_DIALBOOK = "lugfit_dialbook_v1";
  var STORAGE_LICENSE = "lugfit_license_v1";
  var STORAGE_REWARD = "lugfit_reward_unlock_until";
  var STORAGE_LANG = "lugfit_lang_v1";
  var STORAGE_PROFILES = "lugfit_profiles_v1";

  var I18N = {
    ko: {
      brand_sub: "머신 규격 판독 · 아침 샷 기록북",
      install_app: "홈화면 저장",
      open_pass: "이용권 / 백업",
      hero_h1: "58mm라고 샀는데 안 잠기는 포터필터, 3초 만에 머신별 규격부터 확인하세요",
      hero_sub: "브레빌 54mm·가찌아·라 마르조꼬·E61·드롱기 64종 머신의 걸쇠(귀) 규격, 정밀 탬퍼 mm, 4시~7시 누수 패킹 처방과 아침 원두 기록까지 로그인 없이 한 화면에서 끝냅니다.",
      privacy_badge: "모든 원두 기록은 이 기기에만 저장됩니다 (서버 전송 0%)",
      sample_1: "Breville Barista Express · 54mm 3귀",
      sample_2: "Gaggia Classic Pro · 58mm 2귀",
      sample_3: "La Marzocco Linea Micra · 58mm 2귀",
      shared_title: "공유받은 아침 레시피 카드",
      shared_save: "내 기록북에 1클릭 저장",
      input1_title: "1. 내 에스프레소 머신 선택",
      input1_cap: "자주 찾는 대표 머신을 누르거나 브랜드·모델명으로 64종 중 검색하세요.",
      brand_all: "전체",
      brand_breville: "Breville",
      brand_e61: "E61",
      brand_gaggia_lm: "Gaggia·LM",
      brand_lelit: "Lelit",
      brand_other: "De'Longhi·기타",
      search_placeholder: "머신 이름 검색 (예: Lelit Anna, Rancilio Silvia, Flair 58)",
      input2_title: "2. 확인하려는 부품 / 증상",
      input2_cap: "확인하고 싶은 항목을 누르면 오른쪽 판독 카드와 도면이 즉시 바뀝니다.",
      tab_lug: "포터필터 · 러그 (걸쇠)",
      tab_tamper: "정밀 탬퍼 · 바스켓",
      tab_gasket: "핸들 잠금 각도 · 누수 개스킷",
      tab_dialbook: "퍽스크린 · 그라인더 · 아침 샷 기록",
      compare_label: "비교할 포터필터 규격 (반품 예방 체크)",
      cmp_e61: "E61 58mm 2귀",
      cmp_gaggia: "Gaggia 58mm 2귀",
      cmp_breville54: "Breville 54mm 3귀",
      cmp_dedica: "De'Longhi 51mm 3귀",
      cmp_stilosa: "De'Longhi 51mm 2귀",
      basket_label: "바스켓 규격 · 내부 높이 (mm)",
      basket_18: "18g 표준 (24.0mm)",
      basket_20: "20g 정밀 (26.0mm)",
      basket_22: "22g 대용량 (28.0mm)",
      basket_custom: "직접 mm 조정",
      custom_height_label: "바스켓 높이 직접 조정 (mm)",
      dose_label: "원두 투입량 (g)",
      roast_label: "원두 배전도 (부피 밀도)",
      roast_light: "약배전 (라이트)",
      roast_medium: "중배전 (미디엄)",
      roast_dark: "강배전 (다크)",
      puck_label: "퍽스크린 두께",
      puck_0: "사용 안 함 (0mm)",
      puck_10: "얇은 메쉬 (1.0mm)",
      puck_17: "표준 소결 (1.7mm)",
      clock_label: "현재 핸들이 멈추는 시계 위치",
      clock_4: "4시 ~ 5시 조기 멈춤",
      clock_6: "6시 정위치 (5:30~6:15)",
      clock_7plus: "7시 이상 과회전 · 물 샘",
      dial_jump_btn: "아래 아침 샷 기록북 바로 열기",
      verdict_title: "실시간 머신 규격 판독 카드",
      spec_group: "포터필터 지름 · 걸쇠(귀)",
      spec_tamper: "정밀 탬퍼 권장 지름",
      spec_gasket: "권장 그룹 패킹(개스킷)",
      spec_spout: "순정 스파웃 최대 바스켓 높이",
      unlock_gate_title: "정밀 여유 공간 & 4대 그라인더 초기 시작점 잠금 해제",
      unlock_gate_desc: "커스텀 바스켓·퍽스크린 조합과 DF64·Niche Zero·J-Ultra·Baratza ESP 시작 눈금은 아래 버튼으로 레시피 링크를 복사하면 24시간 무료로 바로 열립니다.",
      unlock_share_btn: "레시피 공유 링크 복사로 24시간 무료 열기",
      unlock_offerwall_btn: "짧은 스폰서 안내 확인 후 24시간 무료 열기",
      unlock_pass_btn: "패스 이용권으로 영구 열기 ($5 / $15)",
      precision_panel_title: "바스켓 여유 공간(샤워스크린 간격) & 4대 그라인더 시작 눈금",
      grinder_table_title: "주요 그라인더 4종 에스프레소 초기 시작점",
      print_btn: "내 머신 A4 치트시트 인쇄",
      share_link_btn: "공유 링크 복사",
      share_text_btn: "커뮤니티 요약 복사",
      gear_title: "내 머신 호환 확인된 추천 부품",
      dialbook_title: "매일 아침 원두 & 샷 다이얼인 기록북",
      dialbook_sub: "회원가입 없이 이 기기 브라우저에 자동 저장되며, 1줄 다음 샷 처방과 공유 링크를 바로 만들어 줍니다.",
      bean_label: "원두 이름",
      bean_placeholder: "예: 프릳츠 잘되어가시나",
      roaster_label: "로스터리 (선택)",
      roaster_placeholder: "예: 프릳츠 커피",
      grinder_label: "사용 그라인더",
      setting_label: "분쇄 눈금 / 클릭",
      setting_placeholder: "예: DF64 14 또는 1.0.8",
      dose_form_label: "투입량 (g)",
      yield_form_label: "추출량 (g)",
      time_form_label: "추출 시간 (초)",
      temp_form_label: "물 온도 (°C)",
      taste_label: "맛 방향",
      taste_sour: "신맛 · 빠름",
      taste_balanced: "균형 · 스위트",
      taste_bitter: "쓴맛 · 떫음",
      save_shot_btn: "이 원두 세팅 저장하기",
      saved_beans_title: "저장된 내 원두 기록북",
      export_backup_btn: "백업 파일 저장 (.dialbook)",
      import_backup_btn: "백업 불러오기",
      export_csv_btn: "표로 내보내기 (.csv)",
      modal_title: "LugFit & DialBook 패스 · 백업 · 인증",
      modal_close: "닫기",
      starter_name: "Home Barista Starter Pass",
      starter_desc: "원두 20종 보관 + 스폰서 안내 영구 제거 + 내 머신 A4 치트시트 PDF 인쇄",
      starter_cta: "Starter Pass 구매 ($5)",
      pro_name: "Espresso Vault Pro Pass",
      pro_desc: "무제한 원두 보관 + 다중 머신 프로필 + .dialbook / .csv 백업·복원 + 일괄 인쇄",
      pro_cta: "Vault Pro Pass 구매 ($15)",
      key_label: "발급받은 라이선스 키 입력",
      key_placeholder: "라이선스 키 입력 (테스트 예시: LFD5-... 또는 LFDPRO-...)",
      verify_key_btn: "라이선스 키 인증 및 활성화",
      glossary_summary: "공식 영문 규격 용어집 (전문 용어 투명 해설)",
      trust_about: "서비스 소개",
      trust_privacy: "개인정보처리방침",
      trust_terms: "이용약관",
      trust_contact: "문의 및 제보",
      trust_machines: "머신 호환 가이드 (40+)",
      trust_fixes: "누수·잠금 처방 (30+)",
      trust_baskets: "바스켓·그라인더 (30+)",
      footer_disclaimer: "본 서비스의 포터필터·탬퍼·개스킷 호환 정보와 여유 공간 계산은 공개된 제조사 사양 및 바리스타 실측 데이터를 바탕으로 한 참고 가이드입니다. 에스프레소 머신 부품 교체 및 그룹헤드 개스킷 분리 시 반드시 전원을 끄고 보일러 압력과 온도가 완전히 식은 상태에서 작업하시기 바라며, 정식 제조사 보증 정책을 우선 확인하세요.",
      footer_aff_note: "일부 호환 부품 추천 링크에는 파트너 제휴 수수료가 포함될 수 있으며, 구매자에게 추가 비용은 발생하지 않습니다."
    },
    en: {
      brand_sub: "Espresso Fit Checker · Morning Dial-In Log",
      install_app: "Install App",
      open_pass: "Pass & Backup",
      hero_h1: "Stop Returning 58mm Portafilters. Check Exact Ear Fit, Tamper & Gasket in 3 Seconds",
      hero_sub: "Verify locking ear count, precision tamper mm, 4-7 o'clock sealing ring thickness, basket room, and morning espresso logs across 64 machines with zero sign-up.",
      privacy_badge: "Saved strictly on your device (0% server upload)",
      sample_1: "Breville Barista Express · 54mm 3-Ear",
      sample_2: "Gaggia Classic Pro · 58mm 2-Ear",
      sample_3: "La Marzocco Linea Micra · 58mm 2-Ear",
      shared_title: "Shared Morning Recipe Card",
      shared_save: "Save to My Logbook in 1 Click",
      input1_title: "1. Select Your Espresso Machine",
      input1_cap: "Pick a popular model chip or search across 64 espresso machines.",
      brand_all: "All",
      brand_breville: "Breville",
      brand_e61: "E61",
      brand_gaggia_lm: "Gaggia & LM",
      brand_lelit: "Lelit",
      brand_other: "De'Longhi & Other",
      search_placeholder: "Search machine (e.g. Lelit Anna, Rancilio Silvia, Flair 58)",
      input2_title: "2. Part or Symptom to Check",
      input2_cap: "Tap a category to update the live specification card and diagram.",
      tab_lug: "Portafilter & Locking Ears",
      tab_tamper: "Precision Tamper & Basket",
      tab_gasket: "Handle Lock Angle & Leak Ring",
      tab_dialbook: "Puck Screen, Grinder & Shot Log",
      compare_label: "Compare Portafilter Standard (Before Buying)",
      cmp_e61: "E61 58mm 2-Ear",
      cmp_gaggia: "Gaggia 58mm 2-Ear",
      cmp_breville54: "Breville 54mm 3-Ear",
      cmp_dedica: "De'Longhi 51mm 3-Ear",
      cmp_stilosa: "De'Longhi 51mm 2-Ear",
      basket_label: "Basket Size & Height (mm)",
      basket_18: "18g Standard (24.0mm)",
      basket_20: "20g Precision (26.0mm)",
      basket_22: "22g Deep (28.0mm)",
      basket_custom: "Custom mm",
      custom_height_label: "Custom Basket Height (mm)",
      dose_label: "Coffee Dose (g)",
      roast_label: "Roast Level (Volume Density)",
      roast_light: "Light Roast",
      roast_medium: "Medium Roast",
      roast_dark: "Dark Roast",
      puck_label: "Puck Screen Thickness",
      puck_0: "None (0mm)",
      puck_10: "Thin Mesh (1.0mm)",
      puck_17: "Standard Sintered (1.7mm)",
      clock_label: "Current Portafilter Locking Position",
      clock_4: "Stops Early (4-5 O'Clock)",
      clock_6: "Ideal 6 O'Clock (5:30-6:15)",
      clock_7plus: "Past 7 O'Clock / Leaking",
      dial_jump_btn: "Jump to Morning Shot Logbook Below",
      verdict_title: "Live Hardware Compatibility Card",
      spec_group: "Group Diameter & Locking Ears",
      spec_tamper: "Recommended Precision Tamper",
      spec_gasket: "Recommended Group Sealing Ring",
      spec_spout: "Stock Spout Max Basket Height",
      unlock_gate_title: "Unlock Custom Basket Room & 4-Grinder Starting Benchmarks",
      unlock_gate_desc: "Copy a shareable recipe link below to unlock custom puck-screen clearance math and DF64, Niche Zero, J-Ultra, and Baratza ESP starting dial ranges free for 24 hours.",
      unlock_share_btn: "Copy Shareable Link to Unlock 24h Free",
      unlock_offerwall_btn: "View Brief Sponsor Note for 24h Access",
      unlock_pass_btn: "Unlock Permanently with Pass ($5 / $15)",
      precision_panel_title: "Upper Coffee Bed Room & 4-Grinder Starting Ranges",
      grinder_table_title: "Starting Espresso Dial Benchmarks (4 Popular Grinders)",
      print_btn: "Print A4 Cheat Sheet",
      share_link_btn: "Copy Share Link",
      share_text_btn: "Copy Community Summary",
      gear_title: "Verified Compatible Parts for This Machine",
      dialbook_title: "Morning Bean & Shot Dial-In Logbook",
      dialbook_sub: "Stored strictly on this device with instant next-shot tips and no-login share links.",
      bean_label: "Coffee Bean Name",
      bean_placeholder: "e.g. Kenya AA Washed",
      roaster_label: "Roaster (Optional)",
      roaster_placeholder: "e.g. Local Roastery",
      grinder_label: "Grinder",
      setting_label: "Grind Setting / Clicks",
      setting_placeholder: "e.g. DF64 14 or 1.0.8",
      dose_form_label: "Dose (g)",
      yield_form_label: "Yield (g)",
      time_form_label: "Time (s)",
      temp_form_label: "Temp (°C)",
      taste_label: "Taste Direction",
      taste_sour: "Sour / Fast",
      taste_balanced: "Balanced / Sweet",
      taste_bitter: "Bitter / Dry",
      save_shot_btn: "Save Bean Setting",
      saved_beans_title: "Saved Morning Bean Entries",
      export_backup_btn: "Save Backup File (.dialbook)",
      import_backup_btn: "Restore Backup",
      export_csv_btn: "Export Spreadsheet (.csv)",
      modal_title: "LugFit & DialBook Pass · Backup · Activation",
      modal_close: "Close",
      starter_name: "Home Barista Starter Pass",
      starter_desc: "Save up to 20 beans + remove sponsor prompts forever + A4 machine cheat sheet print",
      starter_cta: "Get Starter Pass ($5)",
      pro_name: "Espresso Vault Pro Pass",
      pro_desc: "Unlimited beans + multi-machine gear profiles + .dialbook / .csv backup + batch A4 print",
      pro_cta: "Get Vault Pro Pass ($15)",
      key_label: "Enter License Key",
      key_placeholder: "Enter license key (test format: LFD5-... or LFDPRO-...)",
      verify_key_btn: "Validate & Activate License Key",
      glossary_summary: "Official Technical Terms Glossary (Plain-Language Mapping)",
      trust_about: "About",
      trust_privacy: "Privacy Policy",
      trust_terms: "Terms of Service",
      trust_contact: "Contact",
      trust_machines: "Machine Guides (40+)",
      trust_fixes: "Leak & Lock Fixes (30+)",
      trust_baskets: "Baskets & Grinders (30+)",
      footer_disclaimer: "LugFit & DialBook Studio provides reference compatibility specs and dialing tools based on published manufacturer tolerances and community measurements. Always power off your espresso machine and let boiler pressure and group head temperature cool completely before replacing gaskets or hardware.",
      footer_aff_note: "Some compatible hardware links may earn an affiliate commission at no extra cost to you."
    }
  };

  var state = {
    lang: "ko",
    machines: [],
    quickChips: [],
    samples: {},
    grindersData: { baskets: [], roast_levels: [], puck_screens: [], grinders: [] },
    affiliates: [],
    brandFilter: "all",
    searchQuery: "",
    selectedMachineId: "breville_bes870",
    activeTab: "lug",
    compareTarget: "e61_58_2ear",
    clockPos: "6",
    basketId: "18g_24",
    basketHeightMm: 24.0,
    doseG: 18.0,
    roast: "medium",
    puckScreenMm: 1.0,
    activeSampleId: "",
    hasCustomizedPrecision: false,
    taste: "balanced",
    dialbook: [],
    license: { tier: "free", key: "" },
    rewardUnlockUntil: 0,
    deferredPrompt: null,
    sharedRecipe: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function trackEvent(evt) {
    if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
      window.AutoMintTelemetry.track(evt);
    }
  }

  function safeReadStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteStorage(key, val) {
    try {
      window.localStorage.setItem(key, typeof val === "string" ? val : JSON.stringify(val));
    } catch (_) {}
  }

  function getSelectedMachine() {
    for (var i = 0; i < state.machines.length; i++) {
      if (state.machines[i].id === state.selectedMachineId) return state.machines[i];
    }
    return state.machines[0] || null;
  }

  function isPrecisionUnlocked() {
    if (state.license && (state.license.tier === "starter" || state.license.tier === "pro")) return true;
    if (state.rewardUnlockUntil && Number(state.rewardUnlockUntil) > Date.now()) return true;
    if (state.activeSampleId && !state.hasCustomizedPrecision) return true;
    return false;
  }

  function maxAllowedBeans() {
    if (state.license.tier === "pro") return 9999;
    if (state.license.tier === "starter") return 20;
    return 3;
  }

  function applyI18n() {
    var dict = I18N[state.lang] || I18N.ko;
    document.documentElement.lang = state.lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      if (dict[k] !== undefined) nodes[i].textContent = dict[k];
    }
    var pNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < pNodes.length; j++) {
      var pk = pNodes[j].getAttribute("data-i18n-placeholder");
      if (dict[pk] !== undefined) pNodes[j].setAttribute("placeholder", dict[pk]);
    }
    $("lang-ko-btn").classList.toggle("is-active", state.lang === "ko");
    $("lang-en-btn").classList.toggle("is-active", state.lang === "en");
  }

  function renderQuickChips() {
    var wrap = $("quick-chips-row");
    wrap.innerHTML = "";
    for (var i = 0; i < state.quickChips.length; i++) {
      var mid = state.quickChips[i];
      var m = null;
      for (var k = 0; k < state.machines.length; k++) {
        if (state.machines[k].id === mid) {
          m = state.machines[k];
          break;
        }
      }
      if (!m) continue;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn" + (state.selectedMachineId === m.id ? " is-active" : "");
      btn.textContent = m.brand.split("/")[0].trim() + " " + m.name.split("(")[0].trim();
      btn.setAttribute("data-machine-id", m.id);
      btn.addEventListener("click", function () {
        selectMachine(this.getAttribute("data-machine-id"), true);
      });
      wrap.appendChild(btn);
    }
  }

  function renderMachineList() {
    var listEl = $("machine-list");
    var q = state.searchQuery.trim().toLowerCase();
    var out = [];
    for (var i = 0; i < state.machines.length; i++) {
      var m = state.machines[i];
      if (state.brandFilter !== "all" && m.brand_group !== state.brandFilter) continue;
      if (q) {
        var hay = (m.brand + " " + m.name + " " + (m.aliases || []).join(" ")).toLowerCase();
        if (hay.indexOf(q) === -1) continue;
      }
      out.push(m);
    }

    listEl.innerHTML = "";
    if (!out.length) {
      var empty = document.createElement("div");
      empty.className = "card-subtle";
      empty.textContent = state.lang === "en" ? "No matching espresso machine found." : "일치하는 에스프레소 머신을 찾지 못했습니다.";
      listEl.appendChild(empty);
      return;
    }

    for (var j = 0; j < out.length; j++) {
      var item = out[j];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "machine-item" + (state.selectedMachineId === item.id ? " is-active" : "");
      btn.setAttribute("data-machine-id", item.id);
      var earTxt = item.ear_count === 0 ? (state.lang === "en" ? "Lever" : "레버") : item.ear_count + (state.lang === "en" ? "-Ear" : "귀");
      btn.innerHTML =
        '<span class="machine-item-name">' +
        Eng.escHtml(item.brand + " " + item.name) +
        "</span>" +
        '<span class="machine-item-meta tabular-nums">' +
        Eng.escHtml(item.nominal_mm + "mm · " + earTxt) +
        "</span>";
      btn.addEventListener("click", function () {
        selectMachine(this.getAttribute("data-machine-id"), true);
      });
      listEl.appendChild(btn);
    }
  }

  function renderSubPanels() {
    var tabs = ["lug", "tamper", "gasket", "dialbook"];
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      $("tab-btn-" + t).classList.toggle("is-active", state.activeTab === t);
      $("panel-" + t).classList.toggle("hidden", state.activeTab !== t);
    }
    $("dose-val-display").textContent = state.doseG.toFixed(1) + " g";
    $("custom-height-val").textContent = state.basketHeightMm.toFixed(1) + " mm";
    $("custom-height-row").classList.toggle("hidden", state.basketId !== "custom");

    var bBtns = document.querySelectorAll("[data-basket-id]");
    for (var j = 0; j < bBtns.length; j++) {
      bBtns[j].classList.toggle("is-active", bBtns[j].getAttribute("data-basket-id") === state.basketId);
    }
    var rBtns = document.querySelectorAll("[data-roast]");
    for (var r = 0; r < rBtns.length; r++) {
      rBtns[r].classList.toggle("is-active", rBtns[r].getAttribute("data-roast") === state.roast);
    }
    var pBtns = document.querySelectorAll("[data-puck]");
    for (var p = 0; p < pBtns.length; p++) {
      pBtns[p].classList.toggle("is-active", Number(pBtns[p].getAttribute("data-puck")) === Number(state.puckScreenMm));
    }
    var cBtns = document.querySelectorAll("[data-clock]");
    for (var c = 0; c < cBtns.length; c++) {
      cBtns[c].classList.toggle("is-active", cBtns[c].getAttribute("data-clock") === state.clockPos);
    }
    var cmpBtns = document.querySelectorAll("[data-compare]");
    for (var m = 0; m < cmpBtns.length; m++) {
      cmpBtns[m].classList.toggle("is-active", cmpBtns[m].getAttribute("data-compare") === state.compareTarget);
    }
    var bfBtns = document.querySelectorAll("[data-brand-filter]");
    for (var f = 0; f < bfBtns.length; f++) {
      bfBtns[f].classList.toggle("is-active", bfBtns[f].getAttribute("data-brand-filter") === state.brandFilter);
    }
    var tasteBtns = document.querySelectorAll("[data-taste]");
    for (var tb = 0; tb < tasteBtns.length; tb++) {
      tasteBtns[tb].classList.toggle("is-active", tasteBtns[tb].getAttribute("data-taste") === state.taste);
    }
  }

  function renderVerdictAndDiagrams() {
    var m = getSelectedMachine();
    if (!m) return;
    var isEn = state.lang === "en";

    $("verdict-machine-title").textContent = m.brand + " " + m.name;
    var earDesc =
      m.ear_count === 0
        ? isEn
          ? "Lever Chamber (No Ears)"
          : "레버 챔버 (걸쇠 없음)"
        : m.ear_count + (isEn ? "-Ear (" : "귀 (두께 ") + m.ear_thickness_mm + "mm)";

    $("spec-group-val").textContent = m.nominal_mm + "mm · " + earDesc;
    $("spec-tamper-val").textContent = m.precision_tamper_mm + "mm";
    $("spec-gasket-val").textContent =
      m.default_gasket_mm === 0
        ? isEn
          ? "Piston O-Ring"
          : "피스톤 O-링"
        : m.default_gasket_mm.toFixed(1) + "mm / " + m.upgrade_gasket_mm.toFixed(1) + "mm";
    $("spec-spout-val").textContent = m.stock_spout_max_basket_height_mm.toFixed(1) + "mm";

    // SVG diagram switches dynamically to clock when gasket tab active, else lug diagram
    $("verdict-svg-frame").innerHTML =
      state.activeTab === "gasket" ? Eng.renderClockSvg(state.clockPos) : Eng.renderLugSvg(m);

    // Compatibility Alert
    var compat = Eng.evaluatePortafilterCompatibility(m, state.compareTarget);
    var compatBox = $("compatibility-alert");
    compatBox.className = "status-box status-" + compat.status;
    compatBox.innerHTML =
      '<span class="status-tag">' +
      Eng.escHtml(isEn ? compat.badge_en : compat.badge_ko) +
      "</span>" +
      '<h3 class="status-title">' +
      Eng.escHtml(isEn ? compat.title_en : compat.title_ko) +
      "</h3>" +
      '<p class="status-desc">' +
      Eng.escHtml(isEn ? compat.desc_en : compat.desc_ko) +
      "</p>";

    // Gasket Clock Diagnosis Box
    var gasketDiag = Eng.diagnoseLockClock(m, state.clockPos);
    var gasketBox = $("gasket-verdict-box");
    gasketBox.className = "status-box status-" + gasketDiag.status;
    gasketBox.innerHTML =
      '<span class="status-tag">' +
      Eng.escHtml(isEn ? gasketDiag.badge_en : gasketDiag.badge_ko) +
      "</span>" +
      '<h3 class="status-title">' +
      Eng.escHtml(isEn ? gasketDiag.title_en : gasketDiag.title_ko) +
      "</h3>" +
      '<p class="status-desc">' +
      Eng.escHtml(isEn ? gasketDiag.desc_en : gasketDiag.desc_ko) +
      "</p>";

    // Precision Headspace & Grinder Gate
    var unlocked = isPrecisionUnlocked();
    $("precision-unlock-gate").classList.toggle("hidden", unlocked);
    $("precision-results-panel").classList.toggle("hidden", !unlocked);
    $("unlock-offerwall-btn").classList.toggle("hidden", !CFG.adsense_offerwall_enabled);

    var hs = Eng.calculateHeadspace(
      m,
      {
        basketHeightMm: state.basketHeightMm,
        doseG: state.doseG,
        roast: state.roast,
        puckScreenMm: state.puckScreenMm
      },
      state.grindersData
    );

    if (unlocked) {
      var hsBox = $("headspace-verdict-box");
      hsBox.className = "status-box status-" + hs.status;
      var remLabel = isEn
        ? "Remaining Room: " + hs.remaining_headspace_mm.toFixed(1) + "mm (Puck " + hs.puck_height_mm.toFixed(1) + "mm + Screen " + state.puckScreenMm.toFixed(1) + "mm + Screw " + hs.screw_protrusion_mm.toFixed(1) + "mm)"
        : "남은 여유 공간: " + hs.remaining_headspace_mm.toFixed(1) + "mm (커피층 " + hs.puck_height_mm.toFixed(1) + "mm + 퍽스크린 " + state.puckScreenMm.toFixed(1) + "mm + 나사 " + hs.screw_protrusion_mm.toFixed(1) + "mm)";

      hsBox.innerHTML =
        '<span class="status-tag tabular-nums">' +
        Eng.escHtml(isEn ? hs.badge_en : hs.badge_ko) +
        "</span>" +
        '<h3 class="status-title">' +
        Eng.escHtml(isEn ? hs.title_en : hs.title_ko) +
        "</h3>" +
        '<p class="status-desc tabular-nums" style="margin-bottom:6px;"><strong>' +
        Eng.escHtml(remLabel) +
        "</strong></p>" +
        '<p class="status-desc">' +
        Eng.escHtml(isEn ? hs.desc_en : hs.desc_ko) +
        "</p>" +
        '<p class="status-desc" style="margin-top:8px;">' +
        Eng.escHtml(isEn ? hs.spout_note_en : hs.spout_note_ko) +
        "</p>";

      var gGrid = $("grinder-guides-grid");
      gGrid.innerHTML = "";
      for (var i = 0; i < hs.grinder_guides.length; i++) {
        var gg = hs.grinder_guides[i];
        var card = document.createElement("div");
        card.className = "grinder-card";
        card.innerHTML =
          '<div style="font-weight:700;font-size:14px;">' +
          Eng.escHtml(gg.name) +
          "</div>" +
          '<div class="brand-sub">' +
          Eng.escHtml(isEn ? gg.burr_en : gg.burr_ko) +
          "</div>" +
          '<div class="tabular-nums" style="margin:6px 0;font-weight:700;color:var(--accent-copper);">' +
          Eng.escHtml(gg.starting_setting) +
          "</div>" +
          '<div class="brand-sub">' +
          Eng.escHtml(isEn ? gg.note_en : gg.note_ko) +
          "</div>";
        gGrid.appendChild(card);
      }
    }

    renderContextualAffiliates(m);
    renderPrintSheet(m, compat, gasketDiag, hs);
  }

  function renderContextualAffiliates(machine) {
    var slot = $("contextual-gear-grid");
    var matches = Eng.matchContextualAffiliates(machine, state.activeTab, state.affiliates);
    var isEn = state.lang === "en";
    slot.innerHTML = "";
    for (var i = 0; i < matches.length; i++) {
      var ad = matches[i];
      var card = document.createElement("div");
      card.className = "gear-card";
      card.innerHTML =
        "<div>" +
        '<span class="cat-chip">' +
        Eng.escHtml(ad.vendor) +
        "</span>" +
        '<h4 style="margin:8px 0 4px;font-size:15px;">' +
        Eng.escHtml(isEn ? ad.title_en : ad.title_ko) +
        "</h4>" +
        '<p class="brand-sub" style="margin:0;">' +
        Eng.escHtml(isEn ? ad.reason_en : ad.reason_ko) +
        "</p>" +
        "</div>" +
        '<a class="btn btn-sm" href="' +
        Eng.escHtml(ad.url) +
        '" target="_blank" rel="noopener noreferrer sponsored" data-automint-event="affiliate_click">' +
        Eng.escHtml(isEn ? ad.cta_en : ad.cta_ko) +
        "</a>";
      slot.appendChild(card);
    }
  }

  function renderDialbookList() {
    var list = $("dialbook-list");
    var isEn = state.lang === "en";
    var limit = maxAllowedBeans();
    var countLabel = isEn
      ? state.dialbook.length + " / " + (limit > 999 ? "Unlimited" : limit) + " Beans Saved"
      : state.dialbook.length + " / " + (limit > 999 ? "무제한" : limit + "종") + " 원두 저장됨";
    $("dialbook-count-badge").textContent = countLabel;

    list.innerHTML = "";
    if (!state.dialbook.length) {
      var empty = document.createElement("div");
      empty.className = "card-subtle";
      empty.textContent = isEn
        ? "No saved morning shots yet. Fill the form above or click a 1-click sample."
        : "아직 저장된 아침 원두가 없습니다. 위 입력칸을 채우거나 상단 1클릭 샘플을 눌러보세요.";
      list.appendChild(empty);
      return;
    }

    for (var i = 0; i < state.dialbook.length; i++) {
      var item = state.dialbook[i];
      var evalRes = Eng.evaluateDialShot(item);
      var card = document.createElement("div");
      card.className = "log-item";
      card.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">' +
        "<strong>" +
        Eng.escHtml(item.bean || "House Bean") +
        (item.roaster ? " · " + Eng.escHtml(item.roaster) : "") +
        "</strong>" +
        '<span class="cat-chip tabular-nums">' +
        Eng.escHtml(item.grinder + " @ " + (item.setting || "-") + " · " + evalRes.ratio_label) +
        "</span>" +
        "</div>" +
        '<div class="brand-sub tabular-nums">' +
        Eng.escHtml(
          item.doseG +
            "g -> " +
            item.yieldG +
            "g · " +
            item.timeS +
            (isEn ? "s" : "초") +
            " · " +
            item.tempC +
            "°C · " +
            (isEn ? "Puck Screen " : "퍽스크린 ") +
            item.puckScreenMm +
            "mm"
        ) +
        "</div>" +
        '<div style="font-size:14px;">' +
        Eng.escHtml(isEn ? evalRes.advice_en : evalRes.advice_ko) +
        "</div>";

      var actRow = document.createElement("div");
      actRow.className = "action-row";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-sm";
      copyBtn.textContent = isEn ? "Copy #recipe Link" : "공유 링크 복사";
      copyBtn.setAttribute("data-idx", String(i));
      copyBtn.addEventListener("click", function () {
        var entry = state.dialbook[Number(this.getAttribute("data-idx"))];
        if (!entry) return;
        copyRecipeUrl(entry);
      });

      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-sm btn-subtle";
      delBtn.textContent = isEn ? "Delete" : "삭제";
      delBtn.setAttribute("data-idx", String(i));
      delBtn.addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-idx"));
        state.dialbook.splice(idx, 1);
        safeWriteStorage(STORAGE_DIALBOOK, state.dialbook);
        renderDialbookList();
      });

      actRow.appendChild(copyBtn);
      actRow.appendChild(delBtn);
      card.appendChild(actRow);
      list.appendChild(card);
    }
  }

  function renderPrintSheet(machine, compat, gasketDiag, hs) {
    var isEn = state.lang === "en";
    var sheet = $("print-sheet");
    if (!sheet || !machine) return;

    var beansRows = "";
    for (var i = 0; i < state.dialbook.length && i < 8; i++) {
      var b = state.dialbook[i];
      var ev = Eng.evaluateDialShot(b);
      beansRows +=
        "<tr><td>" +
        Eng.escHtml(b.bean) +
        "</td><td>" +
        Eng.escHtml(b.grinder + " @ " + b.setting) +
        "</td><td class='tabular-nums'>" +
        Eng.escHtml(b.doseG + "g -> " + b.yieldG + "g (" + b.timeS + "s / " + ev.ratio_label + ")") +
        "</td><td>" +
        Eng.escHtml(isEn ? ev.advice_en : ev.advice_ko) +
        "</td></tr>";
    }
    if (!beansRows) {
      beansRows =
        "<tr><td colspan='4'>" +
        Eng.escHtml(isEn ? "No saved bean entries yet." : "저장된 원두 기록이 아직 없습니다.") +
        "</td></tr>";
    }

    var gRows = "";
    for (var g = 0; g < hs.grinder_guides.length; g++) {
      var gg = hs.grinder_guides[g];
      gRows +=
        "<tr><td>" +
        Eng.escHtml(gg.name) +
        "</td><td class='tabular-nums'>" +
        Eng.escHtml(gg.starting_setting) +
        "</td><td>" +
        Eng.escHtml(isEn ? gg.note_en : gg.note_ko) +
        "</td></tr>";
    }

    sheet.innerHTML =
      '<div class="print-box">' +
      '<h1 style="margin:0 0 6px;font-size:16pt;">LugFit &amp; DialBook Studio — ' +
      Eng.escHtml(machine.brand + " " + machine.name) +
      "</h1>" +
      '<div style="display:flex;gap:16px;align-items:center;">' +
      '<div>' + Eng.renderLugSvg(machine) + "</div>" +
      '<div class="tabular-nums" style="font-size:10pt;line-height:1.5;">' +
      "<div><strong>" + (isEn ? "Portafilter" : "포터필터") + ":</strong> " + machine.nominal_mm + "mm · " + machine.ear_count + (isEn ? "-Ear (" : "귀 (두께 ") + machine.ear_thickness_mm + "mm)</div>" +
      "<div><strong>" + (isEn ? "Precision Tamper" : "정밀 탬퍼") + ":</strong> " + machine.precision_tamper_mm + "mm</div>" +
      "<div><strong>" + (isEn ? "Silicone Gasket" : "실리콘 패킹") + ":</strong> " + machine.default_gasket_mm + "mm / " + machine.upgrade_gasket_mm + "mm</div>" +
      "<div><strong>" + (isEn ? "Compatibility" : "호환 판독") + ":</strong> " + Eng.escHtml(isEn ? compat.desc_en : compat.desc_ko) + "</div>" +
      "</div></div></div>" +
      '<div class="print-box">' +
      '<h2 style="margin:0 0 6px;font-size:12pt;">' + (isEn ? "4-7 O'Clock Gasket Troubleshooting" : "4시~7시 핸들 잠금 각도 개스킷 처방") + "</h2>" +
      '<table class="print-table"><thead><tr><th>' + (isEn ? "Position" : "위치") + "</th><th>" + (isEn ? "Diagnosis" : "원인") + "</th><th>" + (isEn ? "Action" : "처방") + "</th></tr></thead><tbody>" +
      "<tr><td>4-5 o'clock</td><td>" + (isEn ? "Over-thick ring or hardened rubber" : "8.5mm 과적용 또는 고무 경화") + "</td><td>" + (isEn ? "Break in 8.0mm or clean collar" : "8.0mm 다운사이징 및 홈 청소") + "</td></tr>" +
      "<tr><td>6 o'clock</td><td>" + (isEn ? "Optimal compression" : "이상적 밀착 상태") + "</td><td>" + (isEn ? "Keep 8.0mm (refresh 12-18m)" : "8.0mm 유지 (12~18개월 점검)") + "</td></tr>" +
      "<tr><td>7+ o'clock</td><td>" + (isEn ? "Compressed ring or thin ears" : "패킹 눌림 또는 얇은 귀") + "</td><td>" + (isEn ? "Upgrade to 8.5mm or add 0.5mm shim" : "8.5mm 교체 또는 0.5mm 심 추가") + "</td></tr>" +
      "</tbody></table></div>" +
      '<div class="print-box">' +
      '<h2 style="margin:0 0 6px;font-size:12pt;">' + (isEn ? "Starting Grinders & Morning DialBook" : "4대 그라인더 시작 눈금 & 내 원두 치트시트") + "</h2>" +
      '<table class="print-table"><thead><tr><th>Grinder</th><th>Start</th><th>Note</th></tr></thead><tbody>' + gRows + "</tbody></table>" +
      '<table class="print-table" style="margin-top:8px;"><thead><tr><th>Bean</th><th>Setting</th><th>Recipe</th><th>Note</th></tr></thead><tbody>' + beansRows + "</tbody></table>" +
      "</div>" +
      '<div style="font-size:8.5pt;color:#6E6E73;">' + Eng.escHtml(isEn ? I18N.en.footer_disclaimer : I18N.ko.footer_disclaimer) + "</div>";
  }

  function currentFormRecipe() {
    return {
      machineId: state.selectedMachineId,
      bean: $("dial-bean").value.trim() || (state.lang === "en" ? "Morning House Blend" : "아침 하우스 블렌드"),
      roaster: $("dial-roaster").value.trim(),
      roast: state.roast,
      grinder: $("dial-grinder").value.trim() || "df64",
      setting: $("dial-setting").value.trim() || "14",
      doseG: Number($("dial-dose").value || state.doseG || 18),
      yieldG: Number($("dial-yield").value || 36),
      timeS: Number($("dial-time").value || 28),
      tempC: Number($("dial-temp").value || 93),
      taste: state.taste,
      puckScreenMm: Number(state.puckScreenMm || 0),
      lang: state.lang
    };
  }

  function unlockReward24h() {
    state.rewardUnlockUntil = Date.now() + 24 * 60 * 60 * 1000;
    safeWriteStorage(STORAGE_REWARD, String(state.rewardUnlockUntil));
    trackEvent("reward_unlock");
    renderVerdictAndDiagrams();
  }

  function copyTextFeedback(text, btnEl, msgKo, msgEn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    if (btnEl) {
      var target = btnEl.querySelector("[data-i18n]") || btnEl;
      var old = target.textContent;
      target.textContent = state.lang === "en" ? msgEn : msgKo;
      setTimeout(function () {
        target.textContent = old;
      }, 1800);
    }
  }

  function copyRecipeUrl(recipe) {
    var base = window.location.href.split("#")[0].split("?")[0];
    var url = base + Eng.encodeRecipeHash(recipe);
    try {
      window.history.replaceState(null, "", Eng.encodeRecipeHash(recipe));
    } catch (_) {}
    trackEvent("share_click");
    unlockReward24h();
    copyTextFeedback(url, $("share-link-btn"), "링크 복사됨 (24시간 해금)", "Link Copied (24h Unlocked)");
  }

  function selectMachine(machineId, isUserAction) {
    state.selectedMachineId = machineId;
    if (isUserAction) {
      state.activeSampleId = "";
      trackEvent("tool_run");
    }
    renderQuickChips();
    renderMachineList();
    renderSubPanels();
    renderVerdictAndDiagrams();
  }

  function applySample(sampleKey) {
    var s = state.samples[sampleKey];
    if (!s) return;
    state.activeSampleId = sampleKey;
    state.hasCustomizedPrecision = false;
    state.selectedMachineId = s.machine_id;
    state.activeTab = s.tab || "lug";
    state.clockPos = s.clock_pos || "6";
    state.basketId = s.basket_id || "18g_24";
    var baskets = state.grindersData.baskets || [];
    for (var i = 0; i < baskets.length; i++) {
      if (baskets[i].id === state.basketId) {
        state.basketHeightMm = Number(baskets[i].height_mm);
      }
    }
    state.doseG = Number(s.dose_g || 18);
    state.roast = s.roast || "medium";
    state.puckScreenMm = Number(s.puck_screen_mm || 0);
    state.taste = s.taste || "balanced";

    var grinderDisplayMap = {
      df64: "DF64",
      niche_zero: "Niche Zero",
      "1zpresso_j_ultra": "1Zpresso J-Ultra",
      baratza_esp: "Baratza Encore ESP"
    };
    $("dial-bean").value = s.bean || "";
    $("dial-roaster").value = s.roaster || "";
    $("dial-grinder").value = grinderDisplayMap[s.grinder] || s.grinder || "DF64";
    $("dial-setting").value = s.setting || "";
    $("dial-dose").value = String(s.dose_g || 18);
    $("dial-yield").value = String(s.yield_g || 36);
    $("dial-time").value = String(s.time_s || 28);
    $("dial-temp").value = String(s.temp_c || 93);

    var sBtns = document.querySelectorAll(".sample-btn");
    for (var j = 0; j < sBtns.length; j++) {
      sBtns[j].classList.toggle("is-active", sBtns[j].getAttribute("data-sample") === sampleKey);
    }

    trackEvent("tool_run");
    renderQuickChips();
    renderMachineList();
    renderSubPanels();
    renderVerdictAndDiagrams();
    updateDialPreview();
  }

  function updateDialPreview() {
    var rec = currentFormRecipe();
    var ev = Eng.evaluateDialShot(rec);
    var isEn = state.lang === "en";
    $("dial-live-advice").textContent = (isEn ? ev.advice_en : ev.advice_ko) + " (" + ev.ratio_label + ")";
  }

  function updatePassUi() {
    var isEn = state.lang === "en";
    var statusEl = $("pass-status-banner");
    var tier = state.license ? state.license.tier : "free";
    if (tier === "pro") {
      statusEl.className = "status-box status-pass";
      statusEl.textContent = isEn
        ? "Espresso Vault Pro Pass Active — Unlimited beans, backup tools & ad-free."
        : "Espresso Vault Pro Pass 활성화됨 — 무제한 원두 보관 및 백업·인쇄 전체 개방.";
    } else if (tier === "starter") {
      statusEl.className = "status-box status-pass";
      statusEl.textContent = isEn
        ? "Home Barista Starter Pass Active — Up to 20 beans & A4 print unlocked."
        : "Home Barista Starter Pass 활성화됨 — 원두 20종 보관 및 A4 인쇄 개방.";
    } else {
      statusEl.className = "status-box status-warn";
      statusEl.textContent = isEn
        ? "Free Mode (up to 3 beans). Enter a valid Polar license key or test key (LFD5-... / LFDPRO-...)."
        : "무료 모드 (원두 최대 3종). Polar 라이선스 키 또는 테스트 키(LFD5-... / LFDPRO-...)를 입력해 활성화하세요.";
    }

    $("starter-checkout-link").href = CFG.checkout_starter_url || "https://polar.sh/";
    $("pro-checkout-link").href = CFG.checkout_pro_url || "https://polar.sh/";
  }

  function verifyPolarLicense() {
    var rawKey = $("license-key-input").value.trim();
    var msgEl = $("license-verify-msg");
    var isEn = state.lang === "en";
    if (rawKey.length < 12) {
      msgEl.textContent = isEn ? "License key must be at least 12 characters." : "라이선스 키는 12자 이상이어야 합니다.";
      return;
    }

    var localCheck = Eng.validatePassKeyLocally(rawKey);
    var validateUrl = CFG.polar_validate_url;
    var orgId = CFG.polar_organization_id;

    if (!validateUrl || !orgId || localCheck) {
      if (localCheck) {
        state.license = { tier: localCheck.tier, key: rawKey };
        safeWriteStorage(STORAGE_LICENSE, state.license);
        updatePassUi();
        renderDialbookList();
        renderVerdictAndDiagrams();
        msgEl.textContent = isEn ? "Pass activated cleanly." : "이용권이 정상 인증되었습니다.";
        return;
      }
    }

    msgEl.textContent = isEn ? "Validating with Polar..." : "Polar 서버에서 키를 확인하는 중입니다...";
    fetch(validateUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: rawKey, organization_id: orgId })
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data && data.status === "granted") {
          var pid = data.benefit_id || data.product_id || "";
          var tier = pid && pid === CFG.polar_pro_product_id ? "pro" : "starter";
          state.license = { tier: tier, key: rawKey };
          safeWriteStorage(STORAGE_LICENSE, state.license);
          updatePassUi();
          renderDialbookList();
          renderVerdictAndDiagrams();
          msgEl.textContent = isEn ? "Polar license verified." : "Polar 라이선스가 인증되었습니다.";
        } else {
          msgEl.textContent = isEn ? "Invalid or inactive license key." : "유효하지 않거나 만료된 라이선스 키입니다.";
        }
      })
      .catch(function () {
        msgEl.textContent = isEn
          ? "Could not reach Polar API. Use offline test format LFD5- or LFDPRO- (12+ chars)."
          : "오프라인이거나 Polar 연결에 실패했습니다. 테스트 키(LFD5- 또는 LFDPRO-, 12자 이상)를 사용하세요.";
      });
  }

  function restoreFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var langParam = params.get("lang");
    if (langParam === "en" || langParam === "ko") {
      state.lang = langParam;
    }

    var hashRecipe = Eng.decodeRecipeHash(window.location.hash);
    if (hashRecipe) {
      state.sharedRecipe = hashRecipe;
      if (hashRecipe.lang === "en" || hashRecipe.lang === "ko") state.lang = hashRecipe.lang;
      if (hashRecipe.machineId) state.selectedMachineId = hashRecipe.machineId;
      state.doseG = Number(hashRecipe.doseG || 18);
      state.roast = hashRecipe.roast || "medium";
      state.puckScreenMm = Number(hashRecipe.puckScreenMm || 0);
      state.taste = hashRecipe.taste || "balanced";

      $("dial-bean").value = hashRecipe.bean || "";
      $("dial-roaster").value = hashRecipe.roaster || "";
      $("dial-grinder").value = hashRecipe.grinder || "df64";
      $("dial-setting").value = hashRecipe.setting || "";
      $("dial-dose").value = String(hashRecipe.doseG || 18);
      $("dial-yield").value = String(hashRecipe.yieldG || 36);
      $("dial-time").value = String(hashRecipe.timeS || 28);
      $("dial-temp").value = String(hashRecipe.tempC || 93);

      var m = getSelectedMachine();
      $("shared-recipe-banner").classList.remove("hidden");
      $("shared-recipe-summary").textContent =
        (m ? m.brand + " " + m.name + " · " : "") +
        (hashRecipe.bean || "") +
        " · " +
        hashRecipe.grinder +
        " " +
        hashRecipe.setting +
        " (" +
        hashRecipe.doseG +
        "g -> " +
        hashRecipe.yieldG +
        "g / " +
        hashRecipe.timeS +
        "s)";
      return;
    }

    var sampleParam = params.get("sample");
    if (sampleParam && state.samples[sampleParam]) {
      applySample(sampleParam);
      var machineParam = params.get("machine");
      if (machineParam) selectMachine(machineParam, false);
      return;
    }

    var machineOnly = params.get("machine");
    if (machineOnly) {
      selectMachine(machineOnly, false);
    }
  }

  function bindEvents() {
    $("lang-ko-btn").addEventListener("click", function () {
      state.lang = "ko";
      safeWriteStorage(STORAGE_LANG, "ko");
      applyI18n();
      renderQuickChips();
      renderMachineList();
      renderVerdictAndDiagrams();
      renderDialbookList();
      updateDialPreview();
      updatePassUi();
    });

    $("lang-en-btn").addEventListener("click", function () {
      state.lang = "en";
      safeWriteStorage(STORAGE_LANG, "en");
      applyI18n();
      renderQuickChips();
      renderMachineList();
      renderVerdictAndDiagrams();
      renderDialbookList();
      updateDialPreview();
      updatePassUi();
    });

    var sampleBtns = document.querySelectorAll(".sample-btn");
    for (var s = 0; s < sampleBtns.length; s++) {
      sampleBtns[s].addEventListener("click", function () {
        applySample(this.getAttribute("data-sample"));
      });
    }

    var bfBtns = document.querySelectorAll("[data-brand-filter]");
    for (var bf = 0; bf < bfBtns.length; bf++) {
      bfBtns[bf].addEventListener("click", function () {
        state.brandFilter = this.getAttribute("data-brand-filter");
        renderSubPanels();
        renderMachineList();
      });
    }

    $("machine-search").addEventListener("input", function () {
      state.searchQuery = this.value;
      renderMachineList();
    });

    var tabBtns = document.querySelectorAll("[data-tab]");
    for (var tb = 0; tb < tabBtns.length; tb++) {
      tabBtns[tb].addEventListener("click", function () {
        state.activeTab = this.getAttribute("data-tab");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    var cmpBtns = document.querySelectorAll("[data-compare]");
    for (var cb = 0; cb < cmpBtns.length; cb++) {
      cmpBtns[cb].addEventListener("click", function () {
        state.compareTarget = this.getAttribute("data-compare");
        trackEvent("tool_run");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    var bBtns = document.querySelectorAll("[data-basket-id]");
    for (var bb = 0; bb < bBtns.length; bb++) {
      bBtns[bb].addEventListener("click", function () {
        state.basketId = this.getAttribute("data-basket-id");
        state.hasCustomizedPrecision = true;
        var baskets = state.grindersData.baskets || [];
        for (var i = 0; i < baskets.length; i++) {
          if (baskets[i].id === state.basketId) {
            state.basketHeightMm = Number(baskets[i].height_mm);
          }
        }
        trackEvent("tool_run");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    $("height-minus-btn").addEventListener("click", function () {
      state.basketHeightMm = Math.max(22.0, Math.round((state.basketHeightMm - 0.5) * 10) / 10);
      state.hasCustomizedPrecision = true;
      renderSubPanels();
      renderVerdictAndDiagrams();
    });

    $("height-plus-btn").addEventListener("click", function () {
      state.basketHeightMm = Math.min(28.5, Math.round((state.basketHeightMm + 0.5) * 10) / 10);
      state.hasCustomizedPrecision = true;
      renderSubPanels();
      renderVerdictAndDiagrams();
    });

    $("dose-minus-btn").addEventListener("click", function () {
      state.doseG = Math.max(14.0, Math.round((state.doseG - 0.5) * 10) / 10);
      state.hasCustomizedPrecision = true;
      $("dial-dose").value = String(state.doseG);
      trackEvent("tool_run");
      renderSubPanels();
      renderVerdictAndDiagrams();
      updateDialPreview();
    });

    $("dose-plus-btn").addEventListener("click", function () {
      state.doseG = Math.min(24.0, Math.round((state.doseG + 0.5) * 10) / 10);
      state.hasCustomizedPrecision = true;
      $("dial-dose").value = String(state.doseG);
      trackEvent("tool_run");
      renderSubPanels();
      renderVerdictAndDiagrams();
      updateDialPreview();
    });

    var rBtns = document.querySelectorAll("[data-roast]");
    for (var rb = 0; rb < rBtns.length; rb++) {
      rBtns[rb].addEventListener("click", function () {
        state.roast = this.getAttribute("data-roast");
        state.hasCustomizedPrecision = true;
        trackEvent("tool_run");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    var pBtns = document.querySelectorAll("[data-puck]");
    for (var pb = 0; pb < pBtns.length; pb++) {
      pBtns[pb].addEventListener("click", function () {
        state.puckScreenMm = Number(this.getAttribute("data-puck"));
        state.hasCustomizedPrecision = true;
        trackEvent("tool_run");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    var cBtns = document.querySelectorAll("[data-clock]");
    for (var cl = 0; cl < cBtns.length; cl++) {
      cBtns[cl].addEventListener("click", function () {
        state.clockPos = this.getAttribute("data-clock");
        trackEvent("tool_run");
        renderSubPanels();
        renderVerdictAndDiagrams();
      });
    }

    $("dial-jump-btn").addEventListener("click", function () {
      $("dialbook-section").scrollIntoView({ behavior: "smooth" });
    });

    $("unlock-share-btn").addEventListener("click", function () {
      copyRecipeUrl(currentFormRecipe());
    });

    $("unlock-offerwall-btn").addEventListener("click", function () {
      unlockReward24h();
    });

    $("unlock-pass-btn").addEventListener("click", function () {
      $("pass-modal").classList.remove("hidden");
    });

    $("open-pass-modal-btn").addEventListener("click", function () {
      $("pass-modal").classList.remove("hidden");
    });

    $("close-pass-modal-btn").addEventListener("click", function () {
      $("pass-modal").classList.add("hidden");
    });

    $("verify-license-btn").addEventListener("click", verifyPolarLicense);

    $("print-cheatsheet-btn").addEventListener("click", function () {
      window.print();
    });

    $("share-link-btn").addEventListener("click", function () {
      copyRecipeUrl(currentFormRecipe());
    });

    $("share-text-btn").addEventListener("click", function () {
      var rec = currentFormRecipe();
      var txt = Eng.buildCommunityShareText(rec, getSelectedMachine(), state.lang);
      trackEvent("share_click");
      unlockReward24h();
      copyTextFeedback(txt, $("share-text-btn"), "요약 복사됨 (24시간 해금)", "Summary Copied (24h Unlocked)");
    });

    $("shared-save-btn").addEventListener("click", function () {
      if (!state.sharedRecipe) return;
      saveShotEntry(state.sharedRecipe);
      $("shared-recipe-banner").classList.add("hidden");
    });

    var tasteBtns = document.querySelectorAll("[data-taste]");
    for (var tt = 0; tt < tasteBtns.length; tt++) {
      tasteBtns[tt].addEventListener("click", function () {
        state.taste = this.getAttribute("data-taste");
        renderSubPanels();
        updateDialPreview();
      });
    }

    var dialInputs = ["dial-dose", "dial-yield", "dial-time", "dial-temp"];
    for (var di = 0; di < dialInputs.length; di++) {
      $(dialInputs[di]).addEventListener("input", updateDialPreview);
    }

    $("save-shot-btn").addEventListener("click", function () {
      saveShotEntry(currentFormRecipe());
    });

    $("export-backup-btn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify({ version: "2026.12.28", dialbook: state.dialbook }, null, 2)], {
        type: "application/json"
      });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "lugfit-vault-backup.dialbook.json";
      a.click();
    });

    $("export-csv-btn").addEventListener("click", function () {
      var lines = ["bean,roaster,roast,machine,grinder,setting,dose_g,yield_g,time_s,temp_c,taste,puck_screen_mm"];
      for (var i = 0; i < state.dialbook.length; i++) {
        var b = state.dialbook[i];
        lines.push(
          [b.bean, b.roaster, b.roast, b.machineId, b.grinder, b.setting, b.doseG, b.yieldG, b.timeS, b.tempC, b.taste, b.puckScreenMm]
            .map(function (v) {
              return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
            })
            .join(",")
        );
      }
      var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "lugfit-dialbook.csv";
      a.click();
    });

    $("import-backup-input").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || "{}"));
          var list = Array.isArray(parsed) ? parsed : parsed.dialbook || [];
          if (Array.isArray(list)) {
            state.dialbook = list.slice(0, maxAllowedBeans());
            safeWriteStorage(STORAGE_DIALBOOK, state.dialbook);
            renderDialbookList();
          }
        } catch (_) {}
      };
      reader.readAsText(file);
    });

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      $("install-pwa-btn").classList.remove("hidden");
    });

    $("install-pwa-btn").addEventListener("click", function () {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        state.deferredPrompt = null;
      }
    });
  }

  function saveShotEntry(entry) {
    var limit = maxAllowedBeans();
    if (state.dialbook.length >= limit) {
      $("pass-modal").classList.remove("hidden");
      return;
    }
    state.dialbook.unshift(entry);
    safeWriteStorage(STORAGE_DIALBOOK, state.dialbook);
    trackEvent("tool_run");
    renderDialbookList();
    renderVerdictAndDiagrams();
  }

  function bootstrap(machinesPayload, grindersPayload, affiliatesPayload) {
    state.machines = (machinesPayload && machinesPayload.machines) || [];
    state.quickChips = (machinesPayload && machinesPayload.quick_chips) || [];
    state.samples = (machinesPayload && machinesPayload.samples) || {};
    state.grindersData = grindersPayload || state.grindersData;
    state.affiliates = (CFG && CFG.affiliates) || (affiliatesPayload && affiliatesPayload.adapters) || [];

    var savedLang = safeReadStorage(STORAGE_LANG, null);
    if (savedLang === "en" || savedLang === "ko") state.lang = savedLang;
    state.dialbook = safeReadStorage(STORAGE_DIALBOOK, []);
    if (!Array.isArray(state.dialbook)) state.dialbook = [];
    state.license = safeReadStorage(STORAGE_LICENSE, { tier: "free", key: "" });
    state.rewardUnlockUntil = Number(safeReadStorage(STORAGE_REWARD, 0) || 0);

    restoreFromUrl();
    applyI18n();
    bindEvents();
    renderQuickChips();
    renderMachineList();
    renderSubPanels();
    renderVerdictAndDiagrams();
    renderDialbookList();
    updateDialPreview();
    updatePassUi();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.LUGFIT_BUNDLE && window.LUGFIT_BUNDLE.machines) {
      bootstrap(window.LUGFIT_BUNDLE.machines, window.LUGFIT_BUNDLE.grinders, window.LUGFIT_BUNDLE.affiliates);
      return;
    }
    Promise.all([
      fetch("./data/machines.json").then(function (r) { return r.json(); }),
      fetch("./data/grinders.json").then(function (r) { return r.json(); }),
      fetch("./data/affiliates.json").then(function (r) { return r.json(); })
    ])
      .then(function (res) {
        bootstrap(res[0], res[1], res[2]);
      })
      .catch(function () {});
  });
})();
