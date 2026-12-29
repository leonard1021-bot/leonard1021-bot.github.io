(function () {
  "use strict";

  var Eng = window.BidShieldEngine;
  var CFG = window.BIDSHIELD_CONFIG || {};

  var STORAGE_LANG = "bidshield_lang_v1";
  var STORAGE_LICENSE = "bidshield_license_v1";
  var STORAGE_REWARD = "bidshield_reward_unlock_until";
  var STORAGE_VAULT = "bidshield_vault_v1";

  var I18N = {
    ko: {
      brand_sub: "무업로드 견적 가리기 · 3사 비교·선금 감사",
      install_app: "홈화면 저장",
      open_pass: "이용권 / 백업",
      hero_h1: "견적서 집 주소·전화번호 1초 만에 지우고, 3사 누락 비용과 선금 함정까지 바로 잡아내세요",
      hero_sub: "지붕·냉난방·인테리어·차량정비 견적서를 외부 서버 전송 없이 브라우저에서 영구 마스킹하고, 3개 업체의 빠진 공종과 과다 선금 위험을 한눈에 비교합니다.",
      privacy_badge: "사진과 견적서는 기기 메모리에서만 처리되며 서버로 전송되지 않습니다",
      top_disclaimer: "안내: 본 도구는 일반 소비자의 견적 정리와 개인정보 가리기를 돕는 참고용 도우미이며, 변호사의 법률 자문이나 공인 건축·정비 감정을 대신하지 않습니다.",
      shared_title: "공유받은 견적 비교표 복원됨",
      shared_save: "내 보관함에 1클릭 저장",
      block1_title: "1. 무엇을 하실 건가요?",
      block1_cap: "사진·텍스트 개인정보 가리기는 바로 무료이며, 3사 비교·선금 감사로 언제든 전환됩니다.",
      tab_redact: "견적 가리기 (사진 · 텍스트)",
      tab_compare: "3사 비교 · 선금·압류 감사",
      block2_title: "2. 견적서 올리기 또는 붙여넣기",
      redact_input_cap: "사진 속 숨은 위치(GPS)·기기 정보를 자동 소거한 뒤 드래그로 가릴 수 있습니다.",
      dropzone_title: "견적 사진·스크린샷을 끌어다 놓거나 눌러서 선택",
      dropzone_sub: "최대 3장 무료 · 서버 전송 0% · PNG/JPG/WebP",
      text_input_label: "복붙 견적 텍스트 (주소 · 전화 · 이메일 · VIN · 면허번호 자동 가리기)",
      text_input_placeholder: "문자·이메일로 받은 견적 내용을 붙여넣으면 주소·전화번호·차대번호·면허번호를 한 번에 가립니다",
      scrub_btn: "개인정보 1클릭 자동 가리기",
      copy_text_btn: "가린 텍스트 복사",
      compare_input_cap: "업종을 고르고 견적서별 총액·선금·포함 항목 6가지만 체크하세요.",
      trade_roofing: "지붕 교체",
      trade_kitchen: "주방·욕실 인테리어",
      trade_hvac: "냉난방 (HVAC)",
      trade_auto: "차량정비",
      bid_tab_0: "A사 견적",
      bid_tab_1: "B사 견적",
      bid_tab_2: "C사 견적",
      bid_name_label: "업체명 (별칭 권장)",
      bid_amount_label: "표면 견적 총액 ($)",
      bid_deposit_label: "요구 선금 비율 (%)",
      bid_contract_flags: "계약 조건 체크",
      flag_tm_btn: "현장 추가비 무제한 조항 있음",
      flag_lien_btn: "대금 완납 확인서 포함",
      scope_check_label: "필수 6대 공종 포함 여부 (미체크 시 빠진 항목 예상 비용이 자동 가산됩니다)",
      block3_title: "3. 입력 없이 1초 만에 바로 체험하기",
      sample_1: "지붕 교체 3사 비교 저가 함정 데모",
      sample_2: "주방·욕실 45% 선금·압류 위험 데모",
      sample_3: "차량정비 VIN 마스킹·소모품 과다 데모",
      redact_out_title: "영구 마스킹 캔버스 & 안전 내보내기",
      exif_ready: "숨은 위치(GPS)·기기 정보 0바이트 제거 준비됨",
      ink_charcoal: "차콜 블랙 가리기",
      ink_blueprint: "블루프린트 가리기",
      undo_btn: "직전 가리기 되돌리기",
      reset_btn: "원본 이미지 복원",
      save_png_btn: "안전 마스킹 PNG 저장",
      print_flat_btn: "평탄화 문서 인쇄",
      pii_result_title: "텍스트 개인정보 자동 가리기 결과",
      compare_out_title: "표면 금액 vs 누락 포함 진짜 예상 총액",
      chart_title: "누락 항목 보정 비교 막대 (파랑: 표면 총액 / 주황: 빠진 공종 추정액)",
      unlock_gate_title: "3사 전체(C사 포함) 비교표 & A4 계약 특약 바인더 무료 열기",
      unlock_gate_desc: "배우자·가족에게 비교 링크를 공유하거나 안전 PNG를 저장(또는 짧은 안내 확인)하면 3사 전체 비교표와 A4 인쇄 바인더가 24시간 열립니다.",
      unlock_share_btn: "비교 링크 공유로 24시간 무료 열기",
      unlock_offerwall_btn: "짧은 안내 확인 후 24시간 열기",
      unlock_pass_btn: "패스 이용권 ($5 / $15)",
      audit_title: "선택 업체 3초 선금 · 추가비 · 압류 위험 진단",
      milestone_title: "권장 4단계 분할지급 일정표 (10% / 30% / 40% / 20%)",
      questions_title: "업체에 그대로 보낼 확인 질문서",
      copy_questions_btn: "질문서 복사",
      share_link_btn: "배우자·공동소유자 링크 복사",
      print_binder_btn: "A4 특약·압류방지 바인더 인쇄",
      aff_section_title: "추가 견적 비교 & 완공 검수 안내",
      aff_section_cap: "세 곳 모두 조건이 불투명하다면 지역 추가 견적을 받아보거나 완공 검수 도구를 확인하세요.",
      vault_title: "내 기기 공사·정비 견적 보관함 (서버 미전송)",
      vault_sub: "지붕·인테리어·냉난방·차량정비 비교 결과를 기기 브라우저에 저장하고 백업 파일(.bidshield.json)로 내보냅니다.",
      save_proj_btn: "현재 비교 프로젝트 저장",
      export_vault_btn: "백업 저장 (.bidshield.json)",
      import_vault_btn: "백업 불러오기",
      glossary_summary: "공식 건축·법률·보안 용어 참고집 (일상어 ↔ 공식 영문 용어 해설)",
      footer_disclaimer: "BidShield Vault는 일반 소비자의 견적서 정리·개인정보 가리기·체크리스트 작성을 돕는 무료 참고 도우미이며, 변호사의 법률 자문, 공인 건축감정, 자동차 정비 감별 또는 각 국가·주별 건설·소비자 강행법규에 대한 유권해석을 제공하지 않습니다. 고액 공사·정비 계약 체결 및 분쟁 발생 시 반드시 해당 지역 관할 규정과 전문가의 공식 확인을 거치시기 바랍니다.",
      footer_aff_note: "일부 추가 견적 및 검수 도구 추천 링크에는 파트너 제휴 수수료가 포함될 수 있으며, 소비자에게 추가 비용은 발생하지 않습니다.",
      nav_redflags: "함정·선금·압류 가이드 (34+)",
      nav_redact: "견적 가리기 가이드 (32+)",
      nav_compare: "3사 비교·특약 가이드 (30+)",
      nav_about: "서비스 소개",
      nav_privacy: "개인정보처리방침",
      nav_terms: "이용약관",
      nav_contact: "문의 (leonard1021@gmail.com)",
      modal_title: "BidShield Vault 패스 · 라이선스 인증",
      modal_close: "닫기",
      starter_name: "Starter Homeowner Bid Pass ($5)",
      starter_desc: "안내 배너 영구 제거 + 무제한 견적 이미지 가리기·평탄화 인쇄 + 3사 이상 전체 비교 + 업체 확인 질문서 전체 복사",
      starter_cta: "Starter Pass 구매 ($5)",
      pro_name: "Renovation & Settlement Pro Binder ($15)",
      pro_desc: "다중 공사 프로젝트 보관함(지붕+인테리어+HVAC+차량) + 분할지급·압류방지·추가비 상한 A4 바인더 + .bidshield.json 백업",
      pro_cta: "Pro Binder Pass 구매 ($15)",
      key_label: "Polar.sh 발급 라이선스 키 입력",
      key_placeholder: "발급받은 Polar 라이선스 키를 입력하세요",
      verify_key_btn: "라이선스 키 인증 및 활성화"
    },
    en: {
      brand_sub: "Zero-Upload Quote Redactor · 3-Bid & Deposit Audit",
      install_app: "Install App",
      open_pass: "Pass & Backup",
      hero_h1: "Erase Your Address & VIN Forever in 1 Second, Then Catch Missing Scope & Deposit Traps Across 3 Quotes",
      hero_sub: "Permanently black out street addresses, phone numbers, and VINs on roofing, HVAC, remodel, or auto quotes inside your browser—and compare up to 3 bids on equal terms.",
      privacy_badge: "Photos and quotes stay in your device memory only and are never sent to any server",
      top_disclaimer: "Note: Reference helper for organizing quotes and hiding personal info. Does not replace licensed legal advice or formal inspection.",
      shared_title: "Shared Bid Comparison Restored",
      shared_save: "Save to My Vault in 1 Click",
      block1_title: "1. What do you want to do?",
      block1_cap: "Image and text redaction is always free. Switch anytime to level 3 quotes and check deposit risk.",
      tab_redact: "Redact Quote (Photo · Text)",
      tab_compare: "3-Bid Leveling · Deposit Audit",
      block2_title: "2. Drop a quote photo or paste text",
      redact_input_cap: "Hidden GPS & camera info are stripped automatically before you paint permanent blackout bars.",
      dropzone_title: "Drop quote photos or tap to select",
      dropzone_sub: "Up to 3 images free · 0% server upload · PNG/JPG/WebP",
      text_input_label: "Paste Quote Text (Auto-Hide Address, Phone, Email, VIN & License)",
      text_input_placeholder: "Paste SMS or email quote text to auto-hide address, phone, email, VIN, and license numbers",
      scrub_btn: "Auto-Hide Personal Info in 1 Click",
      copy_text_btn: "Copy Redacted Text",
      compare_input_cap: "Pick a trade, enter quote totals and deposit %, and check the 6 essential scope items.",
      trade_roofing: "Roofing",
      trade_kitchen: "Kitchen & Bath",
      trade_hvac: "HVAC",
      trade_auto: "Auto Repair",
      bid_tab_0: "Bid A",
      bid_tab_1: "Bid B",
      bid_tab_2: "Bid C",
      bid_name_label: "Contractor / Shop Alias",
      bid_amount_label: "Headline Quote Total ($)",
      bid_deposit_label: "Upfront Deposit (%)",
      bid_contract_flags: "Contract Safeguards",
      flag_tm_btn: "Open-Ended Extra Markup Clause",
      flag_lien_btn: "Payment Release Form Included",
      scope_check_label: "6 Essential Scope Items (unchecked items add estimated omission cost)",
      block3_title: "3. Try a real-world case in 1 second",
      sample_1: "Roofing 3-Bid Lowball Trap Demo",
      sample_2: "Kitchen 45% Deposit & Missing Waiver",
      sample_3: "Auto Mechanic VIN Redact & Fee Audit",
      redact_out_title: "Permanent Pixel Canvas & Safe Export",
      exif_ready: "Ready to erase hidden photo GPS & camera info (0 bytes sent)",
      ink_charcoal: "Charcoal Blackout",
      ink_blueprint: "Blueprint Ink",
      undo_btn: "Undo Last Box",
      reset_btn: "Reset Original Image",
      save_png_btn: "Save Safe Masked PNG",
      print_flat_btn: "Print Flattened Sheet",
      pii_result_title: "Auto-Hidden Text Summary",
      compare_out_title: "Headline Quote vs True Adjusted Total",
      chart_title: "Normalized Bid Bar Chart (Blue: Headline / Orange: Missing Scope)",
      unlock_gate_title: "Unlock 3rd Bid Matrix & Printable A4 Contract Binder Free",
      unlock_gate_desc: "Share your private comparison link, save a safe masked PNG, or view a brief sponsor note to unlock all 3 bids and the A4 binder for 24h.",
      unlock_share_btn: "Share Link to Unlock Free for 24h",
      unlock_offerwall_btn: "View Brief Sponsor Note (24h Free)",
      unlock_pass_btn: "Unlock Permanently ($5 / $15)",
      audit_title: "Selected Bid 3-Second Deposit & Risk Check",
      milestone_title: "Recommended 4-Stage Payment Schedule (10% / 30% / 40% / 20%)",
      questions_title: "Copy-Paste Contractor Verification Questions",
      copy_questions_btn: "Copy Questions",
      share_link_btn: "Copy Spouse Share Link",
      print_binder_btn: "Print A4 Contract & Release Binder",
      aff_section_title: "Compare More Quotes & Walkthrough Tools",
      aff_section_cap: "If existing bids look inflated or incomplete, benchmark competing local pros or verify final completion.",
      vault_title: "Device-Only Project Vault (Zero Server Upload)",
      vault_sub: "Save roofing, kitchen, HVAC, or auto bid comparisons in browser storage and export a portable .bidshield.json backup.",
      save_proj_btn: "Save Current Comparison",
      export_vault_btn: "Export Backup (.bidshield.json)",
      import_vault_btn: "Import Backup",
      glossary_summary: "Official Construction & Legal Glossary (Everyday Words to Formal Terms)",
      footer_disclaimer: "BidShield Vault is a general consumer reference tool for redacting personal details and organizing contractor or auto repair quotes. It does not provide legal advice, licensed building inspection, mechanical appraisal, or statutory lien-law interpretation. Consult a qualified attorney or licensed inspector before signing high-value contracts.",
      footer_aff_note: "Some additional quote and inspection tool links may earn a partner commission at no extra cost to you.",
      nav_redflags: "Red Flags & Deposits (34+)",
      nav_redact: "Quote Redaction Guides (32+)",
      nav_compare: "3-Bid Comparison Guides (30+)",
      nav_about: "About",
      nav_privacy: "Privacy Policy",
      nav_terms: "Terms of Service",
      nav_contact: "Contact (leonard1021@gmail.com)",
      modal_title: "BidShield Vault Pass & License Activation",
      modal_close: "Close",
      starter_name: "Starter Homeowner Bid Pass ($5)",
      starter_desc: "Remove sponsor notes permanently + unlimited image redaction & flattened prints + full 3-bid comparison + full question copy",
      starter_cta: "Get Starter Pass ($5)",
      pro_name: "Renovation & Settlement Pro Binder ($15)",
      pro_desc: "Multi-project local vault (Roof+Kitchen+HVAC+Auto) + A4 milestone & payment release binder + .bidshield.json backup",
      pro_cta: "Get Pro Binder Pass ($15)",
      key_label: "Enter Polar.sh License Key",
      key_placeholder: "Paste your Polar.sh license key",
      verify_key_btn: "Activate & Verify License Key"
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function safeReadStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors cleanly
    }
  }

  function trackEvent(eventName, detail) {
    if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
      try {
        window.AutoMintTelemetry.track(eventName, detail || {});
      } catch (_) {}
    }
  }

  var bundle = window.BIDSHIELD_BUNDLE || {};
  var benchmarks = bundle.benchmarks || { trades: [], samples: {}, deposit_rules: {} };

  var state = {
    lang: safeReadStorage(STORAGE_LANG, "ko") === "en" ? "en" : "ko",
    activeTab: "redact",
    tradeId: "roofing",
    activeBidIndex: 0,
    bids: [],
    maskColor: "#1D1D1F",
    images: [],
    activeImageIndex: -1,
    drawing: false,
    startX: 0,
    startY: 0,
    lastScrubResult: null,
    autoFeeAudit: null,
    sharedPayload: null,
    license: safeReadStorage(STORAGE_LICENSE, null),
    rewardUntil: Number(safeReadStorage(STORAGE_REWARD, 0)),
    vaultProjects: safeReadStorage(STORAGE_VAULT, [])
  };

  var deferredInstallPrompt = null;

  function isRewardUnlocked() {
    if (state.license && (state.license.tier === "starter" || state.license.tier === "pro")) {
      return true;
    }
    return Date.now() < Number(state.rewardUntil || 0);
  }

  function isPaidPass() {
    return Boolean(state.license && (state.license.tier === "starter" || state.license.tier === "pro"));
  }

  function unlockReward24h() {
    var until = Date.now() + 24 * 60 * 60 * 1000;
    state.rewardUntil = until;
    safeWriteStorage(STORAGE_REWARD, until);
    trackEvent("reward_unlock", { hours: 24 });
    renderCompareOutput();
    updatePassUi();
  }

  function initDefaultBidsForTrade(tradeId) {
    var trade = Eng.getTradeSpec(tradeId, benchmarks);
    var incAll = {};
    var incPartial = {};
    for (var i = 0; i < (trade.items || []).length; i++) {
      var k = trade.items[i].key;
      incAll[k] = true;
      incPartial[k] = i < 2;
    }
    state.tradeId = trade.id;
    state.activeBidIndex = 0;
    state.bids = [
      {
        name: "A사 (기본 견적)",
        name_en: "Bid A",
        amount: 11800,
        depositPct: 25,
        openTMClause: true,
        lienWaiverIncluded: false,
        included: Object.assign({}, incPartial)
      },
      {
        name: "B사 (표준 견적)",
        name_en: "Bid B",
        amount: 13750,
        depositPct: 15,
        openTMClause: false,
        lienWaiverIncluded: true,
        included: Object.assign({}, incAll)
      },
      {
        name: "C사 (풀옵션 견적)",
        name_en: "Bid C",
        amount: 14400,
        depositPct: 10,
        openTMClause: false,
        lienWaiverIncluded: true,
        included: Object.assign({}, incAll)
      }
    ];
  }

  function applyI18n() {
    var dict = I18N[state.lang] || I18N.ko;
    document.documentElement.lang = state.lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }
    var pNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < pNodes.length; j++) {
      var pk = pNodes[j].getAttribute("data-i18n-placeholder");
      if (pk && dict[pk] !== undefined) {
        pNodes[j].setAttribute("placeholder", dict[pk]);
      }
    }
    $("lang-ko-btn").classList.toggle("is-active", state.lang === "ko");
    $("lang-en-btn").classList.toggle("is-active", state.lang === "en");
  }

  function switchTab(tabName) {
    state.activeTab = tabName === "compare" ? "compare" : "redact";
    var isCompare = state.activeTab === "compare";
    $("panel-redact-input").classList.toggle("hidden", isCompare);
    $("panel-redact-output").classList.toggle("hidden", isCompare);
    $("panel-compare-input").classList.toggle("hidden", !isCompare);
    $("panel-compare-output").classList.toggle("hidden", !isCompare);

    var tabBtns = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      var active = tabBtns[i].getAttribute("data-tab") === state.activeTab;
      tabBtns[i].classList.toggle("is-active", active);
      tabBtns[i].setAttribute("aria-selected", active ? "true" : "false");
    }
    renderAffiliates();
  }

  /* ================= CANVAS 2D EXIF STRIP & PERMANENT BLACKOUT ================= */

  function drawPlaceholderCanvas() {
    var canvas = $("redact-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#FAF9F6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#D4D2C9";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    ctx.fillStyle = "#1D1D1F";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      state.lang === "en" ? "Upload a quote photo or click the Auto Repair sample" : "견적서 사진을 올리거나 아래 차량정비 샘플을 눌러 보세요",
      canvas.width / 2,
      canvas.height / 2 - 12
    );
    ctx.fillStyle = "#6E6E73";
    ctx.font = "15px sans-serif";
    ctx.fillText(
      state.lang === "en" ? "Drag across addresses, phone numbers, or VINs to black out permanently" : "집 주소·전화번호·차대번호 위를 마우스나 손가락으로 문지르면 영구 가려집니다",
      canvas.width / 2,
      canvas.height / 2 + 22
    );
  }

  function renderSampleQuoteCanvas() {
    var canvas = $("redact-canvas");
    if (!canvas || !canvas.getContext) return;
    canvas.width = 760;
    canvas.height = 460;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 760, 460);
    ctx.strokeStyle = "#1D1D1F";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 712, 412);

    ctx.textAlign = "left";
    ctx.fillStyle = "#1F4E79";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("APEX AUTO SERVICE — REPAIR ESTIMATE #4821", 46, 68);

    ctx.fillStyle = "#6E6E73";
    ctx.font = "15px sans-serif";
    ctx.fillText("License BAR# ARD-294812  |  Date: 2026-12-29", 46, 98);

    ctx.fillStyle = "#1D1D1F";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("Customer: Jordan Lee   |   Phone: (415) 555-0194", 46, 144);
    ctx.fillText("Address: 742 Evergreen Terrace, Austin, TX 78701", 46, 174);
    ctx.fillText("Vehicle VIN: 1HGCM82633A004352 (2021 Sedan 2.0T)", 46, 204);

    ctx.strokeStyle = "#E5E5EA";
    ctx.beginPath();
    ctx.moveTo(46, 226);
    ctx.lineTo(714, 226);
    ctx.stroke();

    ctx.font = "16px sans-serif";
    ctx.fillText("1. Timing Belt & Water Pump Replacement .................. $1,280.00", 46, 262);
    ctx.fillStyle = "#B84A27";
    ctx.fillText("2. Duplicate Diagnostic Fee (Not Credited) ................. $185.00", 46, 298);
    ctx.fillText("3. Shop Supplies & Misc Hardware (14.5%) ................... $185.60", 46, 334);

    ctx.fillStyle = "#1D1D1F";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("TOTAL ESTIMATE: $1,650.60", 46, 386);

    var snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    state.images = [
      {
        name: "Auto_Estimate_Demo.png",
        width: canvas.width,
        height: canvas.height,
        originalData: snap,
        undoStack: [snap]
      }
    ];
    state.activeImageIndex = 0;
    updateExifStatusBadge(true);
    renderImageThumbs();
  }

  function updateExifStatusBadge(stripped) {
    var el = $("exif-status-text");
    if (!el) return;
    if (stripped) {
      el.textContent =
        state.lang === "en"
          ? "Hidden photo GPS & camera info stripped (0 bytes sent)"
          : "숨은 위치(GPS)·기기 정보 0바이트 제거됨";
    } else {
      el.textContent = I18N[state.lang].exif_ready;
    }
  }

  function renderImageThumbs() {
    var strip = $("image-thumb-strip");
    if (!strip) return;
    if (!state.images.length) {
      strip.innerHTML = "";
      return;
    }
    var html = [];
    for (var i = 0; i < state.images.length; i++) {
      var active = i === state.activeImageIndex ? " is-active" : "";
      html.push(
        '<button type="button" class="thumb-btn' +
          active +
          '" data-img-idx="' +
          i +
          '">' +
          Eng.escHtml((i + 1) + ". " + state.images[i].name.slice(0, 20)) +
          "</button>"
      );
    }
    strip.innerHTML = html.join("");
    var btns = strip.querySelectorAll("[data-img-idx]");
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener("click", function () {
        selectImageIndex(Number(this.getAttribute("data-img-idx")));
      });
    }
  }

  function selectImageIndex(idx) {
    if (idx < 0 || idx >= state.images.length) return;
    state.activeImageIndex = idx;
    var item = state.images[idx];
    var canvas = $("redact-canvas");
    if (canvas && canvas.getContext && item.undoStack.length) {
      canvas.width = item.width;
      canvas.height = item.height;
      var ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.putImageData(item.undoStack[item.undoStack.length - 1], 0, 0);
      }
    }
    renderImageThumbs();
  }

  function handleImageFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var maxFree = isPaidPass() ? 20 : 3;
    var files = Array.prototype.slice.call(fileList, 0, maxFree);

    if (!isPaidPass() && fileList.length > 3) {
      var limitMsg =
        state.lang === "en"
          ? "Free tier processes up to 3 images at once. Starter Pass ($5) unlocks unlimited batches."
          : "무료 버전은 한 번에 최대 3장까지 처리됩니다. Starter 패스($5)로 무제한 처리할 수 있습니다.";
      $("license-msg").textContent = limitMsg;
      if ($("exif-status-text")) $("exif-status-text").textContent = limitMsg;
    }

    var loaded = [];
    var remaining = files.length;

    function finishOne() {
      remaining -= 1;
      if (remaining === 0 && loaded.length > 0) {
        state.images = loaded;
        updateExifStatusBadge(true);
        selectImageIndex(0);
        trackEvent("tool_run", { mode: "image_exif_strip" });
      }
    }

    files.forEach(function (file) {
      var reader = new FileReader();
      reader.onerror = finishOne;
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = finishOne;
        img.onload = function () {
          var maxW = 1200;
          var scale = img.width > maxW ? maxW / img.width : 1;
          var w = Math.max(100, Math.round(img.width * scale));
          var h = Math.max(100, Math.round(img.height * scale));
          var off = document.createElement("canvas");
          off.width = w;
          off.height = h;
          var octx = off.getContext("2d");
          octx.drawImage(img, 0, 0, w, h);
          var snap = octx.getImageData(0, 0, w, h);
          loaded.push({
            name: file.name || "quote.png",
            width: w,
            height: h,
            originalData: snap,
            undoStack: [snap]
          });
          finishOne();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function getCanvasCoords(canvas, clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / Math.max(1, rect.width);
    var scaleY = canvas.height / Math.max(1, rect.height);
    return {
      x: Math.max(0, Math.min(canvas.width, (clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(canvas.height, (clientY - rect.top) * scaleY))
    };
  }

  function bindCanvasDrawing() {
    var canvas = $("redact-canvas");
    if (!canvas || !canvas.getContext) return;

    function startDraw(cx, cy) {
      if (state.activeImageIndex < 0 || !state.images[state.activeImageIndex]) return;
      var pos = getCanvasCoords(canvas, cx, cy);
      state.drawing = true;
      state.startX = pos.x;
      state.startY = pos.y;
    }

    function moveDraw(cx, cy) {
      if (!state.drawing) return;
      var item = state.images[state.activeImageIndex];
      if (!item || !item.undoStack.length) return;
      var ctx = canvas.getContext("2d");
      var pos = getCanvasCoords(canvas, cx, cy);
      ctx.putImageData(item.undoStack[item.undoStack.length - 1], 0, 0);
      var x = Math.min(state.startX, pos.x);
      var y = Math.min(state.startY, pos.y);
      var w = Math.abs(pos.x - state.startX);
      var h = Math.abs(pos.y - state.startY);
      ctx.fillStyle = state.maskColor;
      ctx.fillRect(x, y, w, h);
    }

    function endDraw(cx, cy) {
      if (!state.drawing) return;
      state.drawing = false;
      var item = state.images[state.activeImageIndex];
      if (!item) return;
      var ctx = canvas.getContext("2d");
      var pos = getCanvasCoords(canvas, cx, cy);
      var x = Math.min(state.startX, pos.x);
      var y = Math.min(state.startY, pos.y);
      var w = Math.max(8, Math.abs(pos.x - state.startX));
      var h = Math.max(8, Math.abs(pos.y - state.startY));
      ctx.putImageData(item.undoStack[item.undoStack.length - 1], 0, 0);
      ctx.fillStyle = state.maskColor;
      ctx.fillRect(x, y, w, h);
      var snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      item.undoStack.push(snap);
      if (item.undoStack.length > 16) {
        item.undoStack.splice(1, 1);
      }
      trackEvent("tool_run", { mode: "pixel_blackout" });
    }

    canvas.addEventListener("mousedown", function (e) {
      startDraw(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", function (e) {
      if (state.drawing) moveDraw(e.clientX, e.clientY);
    });
    window.addEventListener("mouseup", function (e) {
      if (state.drawing) endDraw(e.clientX, e.clientY);
    });

    canvas.addEventListener("touchstart", function (e) {
      if (!e.touches.length) return;
      e.preventDefault();
      startDraw(e.touches[0].clientX, e.touches[0].clientY);
    });
    canvas.addEventListener("touchmove", function (e) {
      if (!state.drawing || !e.touches.length) return;
      e.preventDefault();
      moveDraw(e.touches[0].clientX, e.touches[0].clientY);
    });
    canvas.addEventListener("touchend", function (e) {
      if (!state.drawing) return;
      var t = (e.changedTouches && e.changedTouches[0]) || { clientX: state.startX, clientY: state.startY };
      endDraw(t.clientX, t.clientY);
    });
  }

  function exportSafePng() {
    var canvas = $("redact-canvas");
    if (!canvas) return;
    var out = document.createElement("canvas");
    out.width = canvas.width;
    out.height = canvas.height + 32;
    var octx = out.getContext && out.getContext("2d");
    if (octx) {
      octx.fillStyle = "#FFFFFF";
      octx.fillRect(0, 0, out.width, out.height);
      octx.drawImage(canvas, 0, 0);
      octx.fillStyle = "#F6F5F0";
      octx.fillRect(0, canvas.height, out.width, 32);
      octx.fillStyle = "#1F4E79";
      octx.font = "bold 13px sans-serif";
      octx.textAlign = "center";
      octx.fillText("BidShield Checked (Zero-Upload Redacted)", out.width / 2, canvas.height + 21);
    }
    var a = document.createElement("a");
    a.href = out.toDataURL ? out.toDataURL("image/png") : "data:image/png;base64,";
    a.download = "bidshield-safe-quote.png";
    a.click();
    unlockReward24h();
    trackEvent("share_click", { kind: "safe_png" });
  }

  /* ================= TEXT SCRUBBER ================= */

  function runTextScrub() {
    var raw = $("quote-text-input").value || "";
    var res = Eng.scrubEstimateText(raw, state.lang);
    state.lastScrubResult = res;
    $("redacted-text-preview").textContent = res.redactedText || (state.lang === "en" ? "No quote text entered yet." : "입력된 견적 텍스트가 없습니다.");
    $("pii-count-badge").textContent =
      state.lang === "en" ? res.counts.total + " hidden" : res.counts.total + "건 가려짐";

    var feeAudit = Eng.auditAutoRepairFees(raw);
    var feeEl = $("auto-fee-alert");
    if (feeAudit.issues.length > 0) {
      feeEl.classList.remove("hidden");
      feeEl.innerHTML = feeAudit.issues
        .map(function (it) {
          return "<div><strong>" + Eng.escHtml(state.lang === "en" ? it.en : it.ko) + "</strong></div>";
        })
        .join("");
    } else {
      feeEl.classList.add("hidden");
      feeEl.innerHTML = "";
    }
    trackEvent("tool_run", { mode: "text_scrub" });
  }

  /* ================= 3-BID COMPARISON & AUDIT ================= */

  function renderScopeChecklist() {
    var trade = Eng.getTradeSpec(state.tradeId, benchmarks);
    var bid = state.bids[state.activeBidIndex] || { included: {} };
    var inc = bid.included || {};
    var isEn = state.lang === "en";
    var html = [];

    for (var i = 0; i < (trade.items || []).length; i++) {
      var it = trade.items[i];
      var checked = inc[it.key] ? " checked" : "";
      var addLabel = it.type === "percent" ? "+" + (it.estimate_pct || 15) + "%" : "+" + Eng.formatUsd(it.estimate_usd);
      html.push(
        '<label class="check-row">' +
          '<span class="check-row-left">' +
          '<input type="checkbox" data-scope-key="' +
          Eng.escHtml(it.key) +
          '"' +
          checked +
          ">" +
          "<span>" +
          Eng.escHtml(isEn ? it.label_en : it.label_ko) +
          "</span>" +
          "</span>" +
          '<span class="status-badge tabular-nums">' +
          Eng.escHtml(addLabel) +
          "</span>" +
          "</label>"
      );
    }
    $("scope-checklist").innerHTML = html.join("");
    var cbs = $("scope-checklist").querySelectorAll("[data-scope-key]");
    for (var j = 0; j < cbs.length; j++) {
      cbs[j].addEventListener("change", function () {
        var k = this.getAttribute("data-scope-key");
        var cur = state.bids[state.activeBidIndex];
        if (!cur) return;
        cur.included = cur.included || {};
        cur.included[k] = this.checked;
        renderCompareOutput();
      });
    }
  }

  function syncBidEditorInputs() {
    var bid = state.bids[state.activeBidIndex] || state.bids[0];
    if (!bid) return;
    $("bid-name-input").value = state.lang === "en" ? bid.name_en || bid.name : bid.name;
    $("bid-amount-input").value = String(bid.amount || 0);
    $("bid-deposit-input").value = String(bid.depositPct || 0);
    $("toggle-tm-btn").classList.toggle("is-active", Boolean(bid.openTMClause));
    $("toggle-lien-btn").classList.toggle("is-active", Boolean(bid.lienWaiverIncluded));

    var tradeBtns = document.querySelectorAll("[data-trade]");
    for (var i = 0; i < tradeBtns.length; i++) {
      tradeBtns[i].classList.toggle("is-active", tradeBtns[i].getAttribute("data-trade") === state.tradeId);
    }
    var bidTabs = document.querySelectorAll("[data-bid-idx]");
    for (var j = 0; j < bidTabs.length; j++) {
      bidTabs[j].classList.toggle("is-active", Number(bidTabs[j].getAttribute("data-bid-idx")) === state.activeBidIndex);
    }
    renderScopeChecklist();
  }

  function renderCompareOutput() {
    var isEn = state.lang === "en";
    var unlocked3rd = isRewardUnlocked();
    var comp = Eng.calculateBidComparison(state.tradeId, state.bids, benchmarks);
    var visibleCount = unlocked3rd ? 3 : 2;

    var trapBadge = $("lowball-trap-badge");
    if (comp.lowballTrap) {
      trapBadge.className = "status-badge status-warn tabular-nums";
      trapBadge.textContent = isEn
        ? "Surface Lowball Trap Detected (+" + Eng.formatUsd(comp.trapDiffUsd) + " vs Best)"
        : "표면 최저가 함정 적발 (누락 보정 시 +" + Eng.formatUsd(comp.trapDiffUsd) + ")";
    } else {
      trapBadge.className = "status-badge status-pass tabular-nums";
      trapBadge.textContent = isEn ? "Aligned Scope Comparison" : "동일 조건 비교 완료";
    }

    var cardsHtml = [];
    for (var i = 0; i < comp.rows.length; i++) {
      var r = comp.rows[i];
      var isLockedCard = i >= visibleCount;
      var isBest = !isLockedCard && i === comp.lowestEffectiveIdx;
      var cls = "bid-summary-card" + (isBest ? " is-best" : "") + (isLockedCard ? " is-locked" : "");
      if (isLockedCard) {
        cardsHtml.push(
          '<div class="' +
            cls +
            '">' +
            "<strong>" +
            Eng.escHtml(isEn ? r.name_en : r.name) +
            "</strong>" +
            '<p class="section-caption" style="margin:4px 0 0;">' +
            Eng.escHtml(
              isEn
                ? "Share a link or tap below to unlock Bid C comparison free for 24h."
                : "아래 공유/안내 버튼으로 3사 전체(C사 포함) 비교를 24시간 무료로 여세요."
            ) +
            "</p>" +
            "</div>"
        );
      } else {
        cardsHtml.push(
          '<div class="' +
            cls +
            '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            "<strong>" +
            Eng.escHtml(isEn ? r.name_en : r.name) +
            "</strong>" +
            (isBest
              ? '<span class="status-badge status-pass">' + (isEn ? "Best Adjusted" : "실질 최저") + "</span>"
              : "") +
            "</div>" +
            '<div class="bid-metric-row"><span>' +
            (isEn ? "Headline Quote" : "표면 견적액") +
            '</span><span class="tabular-nums">' +
            Eng.formatUsd(r.baseAmount) +
            "</span></div>" +
            '<div class="bid-metric-row"><span>' +
            (isEn ? "Missing Scope (+)" : "누락 보정 (+)") +
            '</span><span class="tabular-nums" style="color:var(--status-warn);">+' +
            Eng.formatUsd(r.adjustmentUsd) +
            "</span></div>" +
            '<div class="bid-metric-row"><span>' +
            (isEn ? "True Expected Total" : "진짜 예상 총액") +
            '</span><span class="bid-total-val tabular-nums">' +
            Eng.formatUsd(r.effectiveTotal) +
            "</span></div>" +
            '<div class="bid-metric-row"><span>' +
            (isEn ? "Missing Items" : "빠진 항목") +
            '</span><span class="tabular-nums">' +
            r.missingItems.length +
            (isEn ? " items" : "건") +
            "</span></div>" +
            "</div>"
        );
      }
    }
    $("compare-cards-grid").innerHTML = cardsHtml.join("");
    $("bid-bar-chart").innerHTML = Eng.renderBidBarChartSvg(comp, state.lang, visibleCount);
    $("compare-unlock-gate").classList.toggle("hidden", unlocked3rd);

    // 3-second contract audit for active bid
    var activeBid = state.bids[state.activeBidIndex] || state.bids[0];
    var audit = Eng.auditContractTerms(activeBid, benchmarks, state.lang);
    var alerts = [
      {
        status: audit.deposit.status,
        title: isEn ? audit.deposit.title_en : audit.deposit.title_ko,
        desc: isEn ? audit.deposit.desc_en : audit.deposit.desc_ko
      },
      {
        status: audit.tmClause.status,
        title: isEn ? audit.tmClause.title_en : audit.tmClause.title_ko,
        desc: isEn ? audit.tmClause.desc_en : audit.tmClause.desc_ko
      },
      {
        status: audit.lienWaiver.status,
        title: isEn ? audit.lienWaiver.title_en : audit.lienWaiver.title_ko,
        desc: isEn ? audit.lienWaiver.desc_en : audit.lienWaiver.desc_ko
      }
    ];
    $("audit-alerts-list").innerHTML = alerts
      .map(function (a) {
        return (
          '<div class="verdict-alert status-' +
          Eng.escHtml(a.status) +
          '">' +
          "<strong>" +
          Eng.escHtml(a.title) +
          "</strong>" +
          '<p style="margin:4px 0 0;font-size:14px;">' +
          Eng.escHtml(a.desc) +
          "</p>" +
          "</div>"
        );
      })
      .join("");

    $("milestone-list").innerHTML = audit.milestones
      .map(function (m) {
        return (
          '<div class="milestone-row">' +
          '<div><strong>' +
          Eng.escHtml(isEn ? m.label_en : m.label_ko) +
          '</strong><div class="section-caption" style="margin:0;">' +
          Eng.escHtml(isEn ? m.gate_en : m.gate_ko) +
          "</div></div>" +
          '<strong class="tabular-nums">' +
          m.pct +
          "% (" +
          Eng.formatUsd(m.amountUsd) +
          ")</strong>" +
          "</div>"
        );
      })
      .join("");

    var qLines = Eng.buildContractorQuestions(state.tradeId, comp, audit, state.lang);
    var displayLines = isPaidPass() ? qLines : qLines.slice(0, 4);
    $("questions-preview").textContent = displayLines.join("\n");
  }

  /* ================= AFFILIATES, VAULT, SHARE & PASS ================= */

  function renderAffiliates() {
    var adapters = CFG.affiliates || [];
    var matched = Eng.matchContextualAffiliates(state.tradeId, state.activeTab, adapters);
    var isEn = state.lang === "en";
    $("affiliate-cards-grid").innerHTML = matched
      .map(function (ad) {
        return (
          '<div class="aff-card">' +
          "<div><strong>" +
          Eng.escHtml(isEn ? ad.title_en : ad.title_ko) +
          '</strong><p class="section-caption" style="margin:6px 0 0;">' +
          Eng.escHtml(isEn ? ad.reason_en : ad.reason_ko) +
          "</p></div>" +
          '<a class="btn btn-sm" href="' +
          Eng.escHtml(ad.url) +
          '" target="_blank" rel="sponsored noopener" data-aff-id="' +
          Eng.escHtml(ad.id) +
          '">' +
          Eng.escHtml(isEn ? ad.cta_en : ad.cta_ko) +
          "</a>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderVaultProjects() {
    var listEl = $("vault-projects-list");
    if (!listEl) return;
    var isEn = state.lang === "en";
    if (!state.vaultProjects.length) {
      listEl.innerHTML =
        '<p class="section-caption">' +
        (isEn ? "No saved projects yet. Save a comparison above to store it locally." : "아직 저장된 프로젝트가 없습니다. 비교 결과를 저장해 보관하세요.") +
        "</p>";
      return;
    }
    listEl.innerHTML = state.vaultProjects
      .map(function (proj, idx) {
        return (
          '<div class="vault-item">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          "<strong>" +
          Eng.escHtml(proj.title || proj.tradeId) +
          '</strong><span class="tabular-nums section-caption">' +
          Eng.escHtml((proj.savedAt || "").slice(0, 10)) +
          "</span></div>" +
          '<div class="action-row" style="margin-top:0;">' +
          '<button type="button" class="btn btn-sm" data-load-vault="' +
          idx +
          '">' +
          (isEn ? "Load" : "불러오기") +
          "</button>" +
          '<button type="button" class="btn btn-sm" data-del-vault="' +
          idx +
          '">' +
          (isEn ? "Delete" : "삭제") +
          "</button>" +
          "</div></div>"
        );
      })
      .join("");

    var loadBtns = listEl.querySelectorAll("[data-load-vault]");
    for (var i = 0; i < loadBtns.length; i++) {
      loadBtns[i].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-load-vault"));
        var proj = state.vaultProjects[idx];
        if (!proj) return;
        state.tradeId = proj.tradeId || "roofing";
        state.bids = JSON.parse(JSON.stringify(proj.bids || []));
        state.activeBidIndex = 0;
        switchTab("compare");
        syncBidEditorInputs();
        renderCompareOutput();
      });
    }
    var delBtns = listEl.querySelectorAll("[data-del-vault]");
    for (var j = 0; j < delBtns.length; j++) {
      delBtns[j].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-del-vault"));
        state.vaultProjects.splice(idx, 1);
        safeWriteStorage(STORAGE_VAULT, state.vaultProjects);
        renderVaultProjects();
      });
    }
  }

  function updatePassUi() {
    var badge = $("pass-status-badge");
    var banner = $("pass-status-banner");
    var isEn = state.lang === "en";
    var tier = state.license && state.license.tier;

    if (tier === "pro") {
      badge.className = "status-badge status-pass";
      badge.textContent = "Pro Binder Pass";
      banner.className = "verdict-alert status-pass";
      banner.textContent = isEn ? "Renovation & Settlement Pro Binder Pass Active." : "Pro Binder 패스가 활성화되어 모든 기능을 영구 이용할 수 있습니다.";
    } else if (tier === "starter") {
      badge.className = "status-badge status-pass";
      badge.textContent = "Starter Pass";
      banner.className = "verdict-alert status-pass";
      banner.textContent = isEn ? "Starter Homeowner Bid Pass Active." : "Starter 패스가 활성화되어 광고 제거 및 전체 비교를 이용할 수 있습니다.";
    } else if (isRewardUnlocked()) {
      badge.className = "status-badge status-pass";
      badge.textContent = isEn ? "24h Free Unlocked" : "24시간 해금 중";
      banner.className = "verdict-alert status-pass";
      banner.textContent = isEn ? "3-Bid matrix & A4 binder unlocked for 24h." : "3사 전체 비교와 A4 계약 바인더가 24시간 무료 해금 상태입니다.";
    } else {
      badge.className = "status-badge";
      badge.textContent = "Free Core";
      banner.className = "verdict-alert";
      banner.textContent = isEn
        ? "Free Core active. Share a link or upgrade via Polar.sh to unlock all tools."
        : "무료 코어 이용 중입니다. 공유 해금 또는 Polar.sh 패스로 전체 기능을 열 수 있습니다.";
    }

    if (CFG.checkout_starter_url) {
      $("starter-checkout-link").setAttribute("href", CFG.checkout_starter_url);
    }
    if (CFG.checkout_pro_url) {
      $("pro-checkout-link").setAttribute("href", CFG.checkout_pro_url);
    }
  }

  function verifyPolarLicense() {
    var rawKey = String($("license-key-input").value || "").trim();
    var msgEl = $("license-msg");
    var isEn = state.lang === "en";

    if (rawKey.length < 8) {
      msgEl.textContent = isEn ? "Please enter a valid Polar license key." : "유효한 Polar 라이선스 키를 입력하세요.";
      return;
    }

    // Explicit offline test configuration only (off in production)
    var offlineTest = Eng.validateOfflineTestKey(rawKey, CFG);
    if (offlineTest) {
      state.license = { tier: offlineTest.tier, keyLast4: rawKey.slice(-4), source: "offline_test" };
      safeWriteStorage(STORAGE_LICENSE, state.license);
      updatePassUi();
      renderCompareOutput();
      msgEl.textContent = isEn ? "Offline test pass activated." : "오프라인 테스트 패스가 활성화되었습니다.";
      return;
    }

    var validateUrl = CFG.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var activateUrl = CFG.polar_activate_url || "https://api.polar.sh/v1/customer-portal/license-keys/activate";
    var orgId = String(CFG.polar_organization_id || "").trim();

    if (!orgId) {
      msgEl.textContent = isEn
        ? "Polar organization ID is not configured in this build yet."
        : "현재 빌드에는 Polar 조직 ID가 아직 연결되지 않았습니다.";
      return;
    }

    msgEl.textContent = isEn ? "Verifying with Polar Customer Portal..." : "Polar Customer Portal에서 라이선스를 확인 중입니다...";

    function postJson(url, bodyObj) {
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyObj)
      }).then(function (resp) {
        if (!resp.ok) throw new Error("http_" + resp.status);
        return resp.json();
      });
    }

    postJson(validateUrl, { key: rawKey, organization_id: orgId })
      .catch(function () {
        return postJson(activateUrl, { key: rawKey, organization_id: orgId, label: "BidShield Vault Browser" });
      })
      .then(function (data) {
        var parsed = Eng.parsePolarLicenseResponse(data, CFG);
        if (!parsed.valid) {
          throw new Error(parsed.reason || "invalid");
        }
        state.license = {
          tier: parsed.tier,
          keyLast4: rawKey.slice(-4),
          activationId: parsed.activationId || "",
          validatedAt: new Date().toISOString()
        };
        safeWriteStorage(STORAGE_LICENSE, state.license);
        updatePassUi();
        renderCompareOutput();
        trackEvent("pass_activated", { tier: parsed.tier });
        msgEl.textContent = isEn ? "Polar license verified cleanly." : "Polar 라이선스가 정상 인증되었습니다.";
      })
      .catch(function () {
        msgEl.textContent = isEn
          ? "Could not verify license key with Polar API. Check key and try again."
          : "Polar 라이선스 키 인증에 실패했습니다. 키를 확인한 뒤 다시 시도하세요.";
      });
  }

  function copyShareBidUrl() {
    var hash = Eng.encodeBidHash({
      lang: state.lang,
      tradeId: state.tradeId,
      activeBidIndex: state.activeBidIndex,
      bids: state.bids
    });
    var shareUrl = window.location.href.split("#")[0] + hash;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", hash);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(function () {});
    }
    unlockReward24h();
    trackEvent("share_click", { kind: "bid_hash" });
    var btn = $("share-bid-link-btn");
    if (btn) {
      var lbl = btn.querySelector("span");
      if (lbl) {
        lbl.textContent = state.lang === "en" ? "Share Link Copied (24h Unlocked)" : "공유 링크 복사됨 (24시간 해금)";
      }
    }
  }

  function applySample(sampleKey) {
    var s = (benchmarks.samples || {})[sampleKey];
    if (!s) return;

    var sBtns = document.querySelectorAll(".sample-btn");
    for (var i = 0; i < sBtns.length; i++) {
      sBtns[i].classList.toggle("is-active", sBtns[i].getAttribute("data-sample") === sampleKey);
    }

    state.tradeId = s.trade_id || "roofing";
    state.bids = JSON.parse(JSON.stringify(s.bids || []));
    state.activeBidIndex = sampleKey === "sample_kitchen_45_deposit" ? 1 : 0;

    if (sampleKey === "sample_auto_vin_redact") {
      $("quote-text-input").value = state.lang === "en" ? s.sample_text_en || "" : s.sample_text_ko || "";
      renderSampleQuoteCanvas();
      runTextScrub();
      switchTab("redact");
    } else {
      switchTab("compare");
    }

    syncBidEditorInputs();
    renderCompareOutput();
    trackEvent("tool_run", { sample: sampleKey });
  }

  function restoreFromUrl() {
    var params = new URLSearchParams(window.location.search || "");
    var langParam = params.get("lang");
    if (langParam === "en" || langParam === "ko") {
      state.lang = langParam;
    }

    var decoded = Eng.decodeBidHash(window.location.hash);
    if (decoded) {
      state.sharedPayload = decoded;
      state.lang = decoded.lang;
      state.tradeId = decoded.tradeId;
      state.bids = decoded.bids;
      state.activeBidIndex = decoded.activeBidIndex || 0;
      $("shared-bid-banner").classList.remove("hidden");
      $("shared-bid-summary").textContent =
        decoded.tradeId.toUpperCase() + " · " + decoded.bids.length + (state.lang === "en" ? " bids loaded" : "개 업체 견적 복원됨");
      switchTab("compare");
      syncBidEditorInputs();
      renderCompareOutput();
      return;
    }

    var sampleParam = params.get("sample");
    if (sampleParam) {
      var aliasMap = {
        roofing: "sample_roofing_3bid",
        kitchen: "sample_kitchen_45_deposit",
        auto: "sample_auto_vin_redact"
      };
      var resolved = aliasMap[sampleParam] || sampleParam;
      if (benchmarks.samples && benchmarks.samples[resolved]) {
        applySample(resolved);
        return;
      }
    }

    var tabParam = params.get("tab");
    if (tabParam === "compare" || tabParam === "redact") {
      switchTab(tabParam);
    }
  }

  function bindEvents() {
    $("lang-ko-btn").addEventListener("click", function () {
      state.lang = "ko";
      safeWriteStorage(STORAGE_LANG, "ko");
      applyI18n();
      if (!state.images.length) drawPlaceholderCanvas();
      updateExifStatusBadge(state.images.length > 0);
      syncBidEditorInputs();
      renderCompareOutput();
      renderAffiliates();
      renderVaultProjects();
      updatePassUi();
      if (state.lastScrubResult) runTextScrub();
    });

    $("lang-en-btn").addEventListener("click", function () {
      state.lang = "en";
      safeWriteStorage(STORAGE_LANG, "en");
      applyI18n();
      if (!state.images.length) drawPlaceholderCanvas();
      updateExifStatusBadge(state.images.length > 0);
      syncBidEditorInputs();
      renderCompareOutput();
      renderAffiliates();
      renderVaultProjects();
      updatePassUi();
      if (state.lastScrubResult) runTextScrub();
    });

    var tabBtns = document.querySelectorAll("[data-tab]");
    for (var tb = 0; tb < tabBtns.length; tb++) {
      tabBtns[tb].addEventListener("click", function () {
        switchTab(this.getAttribute("data-tab"));
      });
    }

    var sampleBtns = document.querySelectorAll(".sample-btn");
    for (var sb = 0; sb < sampleBtns.length; sb++) {
      sampleBtns[sb].addEventListener("click", function () {
        applySample(this.getAttribute("data-sample"));
      });
    }

    // Dropzone & File Input
    var dropzone = $("image-dropzone");
    var fileInput = $("image-file-input");
    dropzone.addEventListener("click", function () {
      fileInput.click();
    });
    dropzone.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    dropzone.addEventListener("dragover", function (e) {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });
    dropzone.addEventListener("dragleave", function () {
      dropzone.classList.remove("is-dragover");
    });
    dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      if (e.dataTransfer && e.dataTransfer.files) {
        handleImageFiles(e.dataTransfer.files);
      }
    });
    fileInput.addEventListener("change", function () {
      if (this.files) handleImageFiles(this.files);
      this.value = "";
    });

    var colorBtns = document.querySelectorAll("[data-mask-color]");
    for (var cb = 0; cb < colorBtns.length; cb++) {
      colorBtns[cb].addEventListener("click", function () {
        state.maskColor = this.getAttribute("data-mask-color") || "#1D1D1F";
        for (var k = 0; k < colorBtns.length; k++) {
          colorBtns[k].classList.toggle("is-active", colorBtns[k] === this);
        }
      });
    }

    $("undo-mask-btn").addEventListener("click", function () {
      var item = state.images[state.activeImageIndex];
      var canvas = $("redact-canvas");
      if (!item || item.undoStack.length <= 1 || !canvas || !canvas.getContext) return;
      item.undoStack.pop();
      var ctx = canvas.getContext("2d");
      if (ctx) ctx.putImageData(item.undoStack[item.undoStack.length - 1], 0, 0);
    });

    $("reset-mask-btn").addEventListener("click", function () {
      var item = state.images[state.activeImageIndex];
      var canvas = $("redact-canvas");
      if (!item || !canvas || !canvas.getContext) return;
      item.undoStack = [item.originalData];
      var ctx = canvas.getContext("2d");
      if (ctx) ctx.putImageData(item.originalData, 0, 0);
    });

    $("save-safe-png-btn").addEventListener("click", exportSafePng);
    $("print-redacted-btn").addEventListener("click", function () {
      window.print();
    });
    $("scrub-text-btn").addEventListener("click", runTextScrub);
    $("copy-redacted-text-btn").addEventListener("click", function () {
      if (!state.lastScrubResult) runTextScrub();
      var txt = (state.lastScrubResult && state.lastScrubResult.redactedText) || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      trackEvent("share_click", { kind: "redacted_text" });
    });

    // Trade & Bid Editor
    var tradeBtns = document.querySelectorAll("[data-trade]");
    for (var tr = 0; tr < tradeBtns.length; tr++) {
      tradeBtns[tr].addEventListener("click", function () {
        initDefaultBidsForTrade(this.getAttribute("data-trade"));
        syncBidEditorInputs();
        renderCompareOutput();
        renderAffiliates();
      });
    }

    var bidTabs = document.querySelectorAll("[data-bid-idx]");
    for (var bt = 0; bt < bidTabs.length; bt++) {
      bidTabs[bt].addEventListener("click", function () {
        state.activeBidIndex = Number(this.getAttribute("data-bid-idx") || 0);
        syncBidEditorInputs();
        renderCompareOutput();
      });
    }

    $("bid-name-input").addEventListener("input", function () {
      var b = state.bids[state.activeBidIndex];
      if (!b) return;
      if (state.lang === "en") b.name_en = this.value;
      else b.name = this.value;
      renderCompareOutput();
    });

    $("bid-amount-input").addEventListener("input", function () {
      var b = state.bids[state.activeBidIndex];
      if (!b) return;
      b.amount = Math.max(0, Number(this.value || 0));
      renderCompareOutput();
    });

    $("bid-deposit-input").addEventListener("input", function () {
      var b = state.bids[state.activeBidIndex];
      if (!b) return;
      b.depositPct = Math.max(0, Math.min(100, Number(this.value || 0)));
      renderCompareOutput();
    });

    $("toggle-tm-btn").addEventListener("click", function () {
      var b = state.bids[state.activeBidIndex];
      if (!b) return;
      b.openTMClause = !b.openTMClause;
      syncBidEditorInputs();
      renderCompareOutput();
    });

    $("toggle-lien-btn").addEventListener("click", function () {
      var b = state.bids[state.activeBidIndex];
      if (!b) return;
      b.lienWaiverIncluded = !b.lienWaiverIncluded;
      syncBidEditorInputs();
      renderCompareOutput();
    });

    $("unlock-share-btn").addEventListener("click", copyShareBidUrl);
    $("unlock-offerwall-btn").addEventListener("click", unlockReward24h);
    $("unlock-pass-btn").addEventListener("click", function () {
      $("pass-modal").classList.remove("hidden");
    });

    $("share-bid-link-btn").addEventListener("click", copyShareBidUrl);
    $("print-binder-btn").addEventListener("click", function () {
      if (!isRewardUnlocked()) unlockReward24h();
      window.print();
    });

    $("copy-questions-btn").addEventListener("click", function () {
      var txt = $("questions-preview").textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      trackEvent("share_click", { kind: "contractor_questions" });
    });

    // Vault & Backup
    function saveCurrentToVault() {
      var trade = Eng.getTradeSpec(state.tradeId, benchmarks);
      state.vaultProjects.unshift({
        id: "proj_" + Date.now(),
        tradeId: state.tradeId,
        title: (state.lang === "en" ? trade.name_en : trade.name_ko) + " · " + (state.bids[0] ? state.bids[0].name : ""),
        savedAt: new Date().toISOString(),
        bids: JSON.parse(JSON.stringify(state.bids))
      });
      if (state.vaultProjects.length > 25) state.vaultProjects = state.vaultProjects.slice(0, 25);
      safeWriteStorage(STORAGE_VAULT, state.vaultProjects);
      renderVaultProjects();
    }

    $("save-project-btn").addEventListener("click", saveCurrentToVault);
    $("shared-save-btn").addEventListener("click", function () {
      saveCurrentToVault();
      $("shared-bid-banner").classList.add("hidden");
    });

    $("export-vault-btn").addEventListener("click", function () {
      var payload = {
        format: "bidshield-vault-v1",
        exportedAt: new Date().toISOString(),
        projects: state.vaultProjects
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "backup.bidshield.json";
      a.click();
    });

    $("import-vault-input").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          if (parsed && Array.isArray(parsed.projects)) {
            state.vaultProjects = parsed.projects;
            safeWriteStorage(STORAGE_VAULT, state.vaultProjects);
            renderVaultProjects();
          }
        } catch (_) {}
      };
      reader.readAsText(f);
    });

    // Pass Modal & PWA Install
    $("open-pass-modal-btn").addEventListener("click", function () {
      $("pass-modal").classList.remove("hidden");
    });
    $("close-pass-modal-btn").addEventListener("click", function () {
      $("pass-modal").classList.add("hidden");
    });
    $("pass-modal").addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.add("hidden");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("pass-modal").classList.contains("hidden")) {
        $("pass-modal").classList.add("hidden");
      }
    });
    $("verify-license-btn").addEventListener("click", verifyPolarLicense);

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      $("install-pwa-btn").classList.remove("hidden");
    });
    $("install-pwa-btn").addEventListener("click", function () {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
      $("install-pwa-btn").classList.add("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initDefaultBidsForTrade("roofing");
    applyI18n();
    drawPlaceholderCanvas();
    bindCanvasDrawing();
    bindEvents();
    restoreFromUrl();
    syncBidEditorInputs();
    renderCompareOutput();
    renderAffiliates();
    renderVaultProjects();
    updatePassUi();
    runTextScrub();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  });
})();
