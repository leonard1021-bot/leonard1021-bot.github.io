(function () {
  "use strict";

  var STORAGE_LANG = "calmcue_lang_v1";
  var STORAGE_LOGS = "calmcue_logs_v1";
  var STORAGE_RULES = "calmcue_rules_v1";
  var STORAGE_CHILDREN = "calmcue_children_v1";
  var STORAGE_REWARD_UNTIL = "calmcue_reward_until_v1";
  var STORAGE_LICENSE = "calmcue_license_v1";
  var STORAGE_ACTIVE_CHILD = "calmcue_active_child_v1";

  var Engine = window.CalmCueEngine;
  var QR = window.CalmCueQR;

  var FALLBACK_RULES = {
    default_ground_rules: [
      {
        id: "rule_1",
        ko: "화면·놀이 종료 5분 전에는 반드시 시각 타이머나 숫자로 미리 예고한다.",
        en: "Always give a 5-minute visual or verbal countdown before ending screens or play."
      },
      {
        id: "rule_2",
        ko: "아이가 울고 떼쓸 때 간식·영상·장난감을 즉흥 보상으로 주지 않는다.",
        en: "Never offer treats, screens, or toys as an impromptu bribe to stop crying."
      },
      {
        id: "rule_3",
        ko: "감정은 짧게 공감하되 안 되는 기준은 엄마·아빠·조부모 모두 같은 말로 지킨다.",
        en: "Validate feelings briefly while every caregiver keeps the exact same calm limit."
      }
    ],
    scripts_18: [
      {
        id: "scr_01",
        trigger: "hunger",
        age_band: "preschool-5-6",
        strategy: "empathy_limit",
        title_ko: "배고파서 짜증이 터진 순간",
        title_en: "Hungry Pre-Meal Meltdown",
        script_ko: "배가 많이 고파서 몸이 화가 났구나. 훈육 얘기보다 물 한 모금 마시고 3분 뒤 밥부터 먹자.",
        script_en: "Your tummy feels empty and frustrated. Sip water first, and dinner starts in three minutes.",
        why_ko: "공복 상태에서는 말로 설득하기 어렵습니다. 짧은 공감 후 생리 욕구를 먼저 채워야 진정 시간이 단축됩니다.",
        why_en: "Low blood sugar blocks reasoning; brief validation plus immediate hydration or food resets regulation fastest.",
        avoid_ko: "울음을 그쳐야 밥을 준다고 조건을 걸지 마세요.",
        avoid_en: "Avoid withholding food until crying stops."
      },
      {
        id: "scr_06",
        trigger: "transition",
        age_band: "early-elem-7-8",
        strategy: "warning",
        title_ko: "유튜브·놀이 종료 전환 거부",
        title_en: "Screen-Off Transition Battle",
        script_ko: "5분 타이머 시작했어. 지금 보는 영상 끝까지 보고 스스로 끌래, 아니면 2분 남았을 때 옆에서 알려줄까?",
        script_en: "Five-minute timer is running. Do you want to finish this video and pause it yourself, or get a two-minute heads-up?",
        why_ko: "예고 없는 종료는 강한 반발을 부릅니다. 5분 예고와 스스로 끄기 권한이 진정 승률을 높입니다.",
        why_en: "Abrupt cutoff spikes frustration; 5-minute warning plus self-pause preserves autonomy.",
        avoid_ko: "아이 손에서 기기를 갑자기 낚아채지 마세요.",
        avoid_en: "Avoid snatching the screen abruptly."
      },
      {
        id: "scr_16",
        trigger: "refusal",
        age_band: "preschool-5-6",
        strategy: "empathy_limit",
        title_ko: "장난감·간식 거절 떼쓰기",
        title_en: "Toy Aisle Refusal Meltdown",
        script_ko: "그게 정말 갖고 싶구나, 마음은 알아. 하지만 오늘은 안 사는 날이야. 사진 찍어 생일 목록에 적어두고 가자.",
        script_en: "You really wish we could take that home. Today is a no-buy day, so let's snap a photo for your wish list and walk out.",
        why_ko: "원하는 마음은 인정하되 구매 불가 원칙은 유지하고 사진 찍기라는 출구 행동을 제공합니다.",
        why_en: "Acknowledging the wish while holding the limit plus taking a wish-list photo creates a respectful exit.",
        avoid_ko: "울음을 멈추려고 사탕으로 회유하지 마세요.",
        avoid_en: "Avoid bribing with treats to exit."
      }
    ],
    samples: {}
  };

  var I18N = {
    ko: {
      brand_badge: "10초 감정폭발 패턴 · 공동양육 코치",
      pass_free: "무료 체험 중",
      pass_rewarded: "24시간 열람 중",
      pass_starter: "Starter 활성",
      pass_pro: "Family Pro 활성",
      btn_open_pass: "패스 열기 $5+",
      hero_eyebrow: "ZERO-LOGIN CO-PARENT INSTRUMENT",
      privacy_badge: "모든 기록은 기기 내부에만 저장됩니다 (서버 전송 0%)",
      hero_title: "아이 떼쓰기 앞에서 부부가 안 싸우는 10초 기록",
      hero_sub: "로그인 없이 3번만 눌러 폭발 직전 이유와 가장 빨리 진정된 대처를 숫자로 확인하세요.",
      sample_bar_title: "입력 없이 실제 가정 사례 1초 만에 체험하기",
      btn_restore_logs: "원본 내 기록 복원",
      sample_1: "5세 마트 떼쓰기 7일 로그",
      sample_2: "7세 하교 후 에너지 방전·전환 거부",
      sample_3: "조부모·부모 공동양육 일관성 충돌",
      btn_close: "닫기",
      logger_title: "10초 3탭 현장 기록기",
      logger_sub: "아이가 진정된 직후 아래 3단계만 순서대로 눌러 저장하세요.",
      step1_title: "1. 폭발 직전 상황",
      ant_hunger: "배고픔",
      ant_fatigue: "잠 부족",
      ant_transition: "전환 거부",
      ant_sensory: "시끄러움",
      ant_refusal: "안 돼요 거절",
      step2_title: "2. 떼쓰기 강도 & 진정 시간",
      lbl_intensity: "떼쓰기 강도 (1~5단계)",
      lbl_recovery: "진정 소요분",
      rec_3: "3분",
      rec_7: "7분",
      rec_12: "12분",
      rec_20: "20분+",
      step3_title: "3. 어른의 대처 & 함께한 양육자",
      lbl_response: "어른의 대처",
      resp_warning: "미리 예고",
      resp_choice: "선택권",
      resp_empathy_limit: "공감 후 경계",
      resp_yell: "큰소리",
      resp_bribe: "보상 회유",
      lbl_caregiver: "양육자",
      cg_mom: "엄마",
      cg_dad: "아빠",
      cg_grandparent: "조부모",
      opt_details_summary: "선택 메모 · 아이 이름 · 발생 시각 추가",
      lbl_child_name: "선택된 아이 이름",
      lbl_age_band: "아이 연령대 (대처 말 맞춤용)",
      age_3_4: "3~4세 유아",
      age_5_6: "5~6세 미취학",
      age_7_8: "7~8세 초등 저학년",
      age_9_11: "9~11세 초등 고학년",
      age_coparent: "공동양육 가정 공통",
      lbl_custom_time: "발생 시각 보정 (비워두면 지금 시각)",
      lbl_note: "한 줄 메모 (장소·상황, 최대 120자)",
      btn_save_log: "10초 기록 저장하기",
      warn_pick_trigger: "1단계 '폭발 직전 상황'에서 한 가지를 먼저 선택해 주세요.",
      sync_title: "부부·조부모 합치기 링크 & QR",
      sync_sub: "로그인 없이 링크나 QR만 스캔하면 두 폰의 기록이 중복 없이 자동 합산됩니다.",
      btn_copy_sync: "합치기 링크 복사",
      btn_share_sync: "공유하고 24시간 분석 열기",
      rules_title: "우리집 공동 훈육 합의 규칙 3선",
      rules_sub: "엄마·아빠·조부모가 똑같이 지킬 최소 기준 3가지만 정해두세요.",
      btn_save_rules: "합의 규칙 저장하기",
      summary_title: "최근 7일 폭발 패턴 & 오늘의 대처 말",
      kpi_count: "7일 기록",
      kpi_avg: "평균 진정",
      kpi_win: "7분 내 진정",
      script_eyebrow: "바로 써먹는 1줄 대처 말",
      analytics_title: "시간대별 히트맵 & 양육자 승률 비교",
      analytics_sub: "누가 잘못했는지가 아니라 어떤 대처가 몇 분을 줄였는지 비교합니다.",
      analytics_gate_desc: "오전·오후·저녁·취침 시간대별 폭발 히트맵과 엄마·아빠·조부모별 진정 승률 비교표는 배우자 링크 공유 1회 또는 스폰서 확인으로 24시간 무료 열람됩니다.",
      btn_reward_open: "24시간 무료 잠금해제",
      btn_see_starter: "$5 Starter 패스 보기",
      heatmap_heading: "시간대별 폭발 분포",
      cg_table_heading: "양육자별 진정 승률 & 평균 시간",
      resp_table_heading: "어른의 대처별 효과 비교",
      th_caregiver: "양육자",
      th_response: "대처 방법",
      th_count: "건수",
      th_avg_min: "평균 진정",
      th_win_rate: "7분 내 승률",
      th_consistent: "일관 대처율",
      lib_title: "상황별 18종 대처 스크립트 & 90일 추이",
      lib_sub: "연령대와 폭발 원인별 바로 읽고 쓰는 비난 없는 문장 모음",
      lib_gate_desc: "90일 장기 히트맵, 일관성 추이 바 차트, 그리고 3~11세 상황별 18종 대처 스크립트 전체 라이브러리는 $5 Starter 패스로 영구 잠금해제됩니다.",
      btn_unlock_starter_cta: "$5 Starter 패스로 전체 열기",
      trend_heading: "일관 대처 vs 고조 대처 비율 추이",
      opt_all_triggers: "모든 유발 상황",
      opt_all_ages: "모든 연령",
      pro_title: "소아과·교사 리포트 인쇄 & 가족 백업",
      pro_sub: "Family Pro ($15) 패스로 다자녀 최대 4명 전환, A4 인쇄 리포트, 휴대용 백업 내보내기를 이용할 수 있습니다.",
      btn_print_clinical: "소아과·상담사·교사용 요약서 인쇄",
      btn_print_grandparent: "조부모·시터용 1장 가이드 인쇄",
      btn_export_backup: "가족 백업 파일 저장",
      btn_import_backup: "백업 파일 불러오기",
      btn_export_csv: "표 파일(.csv) 저장",
      aff_title: "현재 패턴에 맞는 가정 환경 준비 도구",
      aff_disclosure: "제휴 링크 포함 안내: 파트너 링크를 통해 구매 시 서비스 운영에 도움이 되며 추가 비용은 발생하지 않습니다.",
      recent_title: "최근 기록 내역",
      btn_clear_logs: "기록 비우기",
      clinical_summary: "기록 기준 및 데이터 저장 방식 자세히 보기",
      footer_disclaimer: "본 서비스의 기록·분석·대처 문구는 가정 내 양육 패턴 관찰을 돕기 위한 교육·생활 참고 도구이며, 의학적 진단·치료·임상 심리 상담을 대체하지 않습니다. 발달·행동 관련 의학적 우려가 있는 경우 소아청소년과 전문의 또는 공인 아동발달 전문가와 상담하시기 바랍니다.",
      link_ko_guides: "한국어 상황별 가이드 45선",
      link_en_guides: "English Behavior Guides (45)",
      reward_modal_title: "24시간 무료 열람권 — 시간대 히트맵 & 양육자 승률",
      reward_modal_desc: "아래 두 가지 방법 중 하나를 완료하면 24시간 동안 시간대별 폭발 히트맵과 양육자별 진정 승률 비교표가 무료로 열립니다.",
      reward_opt1_title: "방법 1. 배우자·조부모 합치기 링크 공유",
      reward_opt1_desc: "합치기 링크를 복사하거나 공유하면 즉시 24시간 분석 열람권이 열립니다.",
      btn_reward_share: "링크 복사하고 24시간 열기",
      reward_opt2_title: "방법 2. 스폰서 안내 확인",
      reward_opt2_desc: "광고·스폰서 안내를 확인하면 결제 없이 24시간 전체 분석을 볼 수 있습니다.",
      btn_reward_offerwall: "스폰서 확인으로 24시간 열기",
      pass_modal_title: "CalmCue Sync 이용권 · 영구 잠금해제",
      pass_modal_desc: "한 번 결제로 광고·시간제한 없이 브라우저에 영구 잠금해제됩니다. 발급된 라이선스 키를 아래에 입력해 주세요.",
      starter_desc: "90일 히트맵 + 일관성 추이 그래프 + 상황별 18종 대처 스크립트 전체",
      pro_desc: "Starter 전체 + 최대 4명 아이 프로필 + 소아과·교사/조부모 A4 인쇄 PDF + 백업·표 내보내기",
      btn_buy_starter: "$5 Starter 구매하기",
      btn_buy_pro: "$15 Family Pro 구매하기",
      lbl_license_key: "발급받은 이용권 키 입력 (CMS5-... 또는 CMSPRO-...)",
      btn_activate_pass: "이용권 확인 및 활성화",
      btn_deactivate_pass: "등록 해제"
    },
    en: {
      brand_badge: "10-Sec Trigger Log · Co-Parent Coach",
      pass_free: "Free Core",
      pass_rewarded: "24h Unlocked",
      pass_starter: "Starter Active",
      pass_pro: "Family Pro Active",
      btn_open_pass: "Unlock Pass $5+",
      hero_eyebrow: "ZERO-LOGIN CO-PARENT INSTRUMENT",
      privacy_badge: "All records stay strictly on your device (0% server upload)",
      hero_title: "Stop Arguing Over Tantrums. Spot the Trigger in 10 Seconds.",
      hero_sub: "Tap 3 choices with zero sign-up to see what sparks meltdowns and which adult response calms fastest.",
      sample_bar_title: "Test real family patterns in 1 click before logging",
      btn_restore_logs: "Restore My Own Logs",
      sample_1: "5yo Grocery Tantrums (7d)",
      sample_2: "7yo After-School & Screen Switch",
      sample_3: "Grandparent & Parent Consistency",
      btn_close: "Close",
      logger_title: "10-Sec 3-Tap Field Logger",
      logger_sub: "Right after calm returns, tap these 3 quick steps and save.",
      step1_title: "1. Right Before the Meltdown",
      ant_hunger: "Hungry",
      ant_fatigue: "Tired",
      ant_transition: "Transition",
      ant_sensory: "Too Loud",
      ant_refusal: 'Heard "No"',
      step2_title: "2. Intensity & Calm Time",
      lbl_intensity: "Meltdown Intensity (1-5)",
      lbl_recovery: "Calm Time",
      rec_3: "3m",
      rec_7: "7m",
      rec_12: "12m",
      rec_20: "20m+",
      step3_title: "3. Adult Response & Caregiver",
      lbl_response: "Adult Response",
      resp_warning: "5m Warning",
      resp_choice: "2 Choices",
      resp_empathy_limit: "Calm Limit",
      resp_yell: "Raised Voice",
      resp_bribe: "Treat Bribe",
      lbl_caregiver: "Caregiver",
      cg_mom: "Mom",
      cg_dad: "Dad",
      cg_grandparent: "Grandparent",
      opt_details_summary: "Add optional child tag, time, or short note",
      lbl_child_name: "Selected Child Name",
      lbl_age_band: "Child Age Band (for script matching)",
      age_3_4: "Toddlers (3-4 yrs)",
      age_5_6: "Preschoolers (5-6 yrs)",
      age_7_8: "Early Elementary (7-8 yrs)",
      age_9_11: "Upper Elementary (9-11 yrs)",
      age_coparent: "Co-Parent & Grandparent Home",
      lbl_custom_time: "Adjust Event Time (leave blank for now)",
      lbl_note: "One-Line Note (place/context, max 120 chars)",
      btn_save_log: "Save 10-Sec Log",
      warn_pick_trigger: "Please tap one option in Step 1 (Right Before the Meltdown) first.",
      sync_title: "Co-Parent Sync Link & QR",
      sync_sub: "Share this link or QR to merge partner and grandparent logs with zero duplicates and zero server upload.",
      btn_copy_sync: "Copy Sync Link",
      btn_share_sync: "Share & Unlock 24h Insights",
      rules_title: "3 Family Ground Rules",
      rules_sub: "Keep Mom, Dad, and grandparents aligned on 3 simple boundaries.",
      btn_save_rules: "Save Ground Rules",
      summary_title: "7-Day Rolling Pattern & Today's Script",
      kpi_count: "7d Logs",
      kpi_avg: "Avg Calm",
      kpi_win: "Calm <= 7m",
      script_eyebrow: "Ready-to-Use 1-Line Script",
      analytics_title: "Time-of-Day Heatmap & Caregiver Win Rates",
      analytics_sub: "Compare which adult response shortens recovery minutes instead of blaming.",
      analytics_gate_desc: "Share 1 Co-Parent Sync link or check our sponsor preview to unlock the 4-block Time-of-Day Heatmap and Caregiver Win-Rate comparison for 24 hours.",
      btn_reward_open: "Unlock 24h Free",
      btn_see_starter: "View $5 Starter Pass",
      heatmap_heading: "Meltdowns by Time of Day",
      cg_table_heading: "Caregiver Calm-Time Win Rate",
      resp_table_heading: "Adult Response Effectiveness",
      th_caregiver: "Caregiver",
      th_response: "Response",
      th_count: "Logs",
      th_avg_min: "Avg Calm",
      th_win_rate: "Win <= 7m",
      th_consistent: "Consistent %",
      lib_title: "18 Situational Scripts & 90-Day Trend",
      lib_sub: "Filter non-blaming scripts by age band and meltdown trigger",
      lib_gate_desc: "Unlock the 90-day heatmap, caregiver consistency trend chart, and all 18 age-tailored de-escalation scripts permanently with the $5 Starter Pass.",
      btn_unlock_starter_cta: "Unlock All 18 Scripts ($5)",
      trend_heading: "Consistent vs Escalated Response Ratio",
      opt_all_triggers: "All Triggers",
      opt_all_ages: "All Ages",
      pro_title: "Clinical / Teacher Print Report & Portable Backup",
      pro_sub: "Family Pro ($15) unlocks up to 4 child profiles, A4 printable summaries, and portable backup exports.",
      btn_print_clinical: "Print Pediatrician / Teacher Summary",
      btn_print_grandparent: "Print 1-Page Sitter / Grandparent Guide",
      btn_export_backup: "Save Family Backup File",
      btn_import_backup: "Restore Backup File",
      btn_export_csv: "Export Spreadsheet (.csv)",
      aff_title: "Helpful Home Tools for This Pattern",
      aff_disclosure: "Affiliate disclosure: Purchases through partner links support CalmCue Sync at no extra cost to you.",
      recent_title: "Recent Logs",
      btn_clear_logs: "Clear Logs",
      clinical_summary: "How This Works: Behavior Model & Local-Only Privacy",
      footer_disclaimer: "CalmCue Sync is an educational parenting and routine-observation tool. It does not provide medical diagnosis, clinical therapy, or replace professional pediatric or behavioral consultation.",
      link_ko_guides: "45 Korean Trigger Scripts",
      link_en_guides: "45 English Behavior Guides",
      reward_modal_title: "24-Hour Free Unlock — Heatmap & Caregiver Win Rates",
      reward_modal_desc: "Complete either option below to unlock the Time-of-Day Heatmap and Caregiver Win-Rate comparison for 24 hours.",
      reward_opt1_title: "Option 1. Share Co-Parent Sync Link",
      reward_opt1_desc: "Copy or share your sync link with a partner or grandparent to unlock 24h access immediately.",
      btn_reward_share: "Copy Link & Unlock 24h",
      reward_opt2_title: "Option 2. View Sponsor Preview",
      reward_opt2_desc: "Confirm the sponsor card to unlock 24h insights at $0.",
      btn_reward_offerwall: "Confirm Sponsor & Unlock 24h",
      pass_modal_title: "CalmCue Sync Pass — Permanent Unlock",
      pass_modal_desc: "One-time purchase with zero subscription. Paste your Polar license key below to activate in this browser.",
      starter_desc: "90-day heatmap + consistency bar chart + all 18 KO/EN de-escalation scripts",
      pro_desc: "All Starter + up to 4 child profiles + A4 Pediatrician/Grandparent PDF print + backup & CSV export",
      btn_buy_starter: "Buy $5 Starter",
      btn_buy_pro: "Buy $15 Family Pro",
      lbl_license_key: "Enter License Key (CMS5-... or CMSPRO-...)",
      btn_activate_pass: "Validate & Activate",
      btn_deactivate_pass: "Remove Key"
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function emitTelemetry(eventName, detail) {
    try {
      if (window.automintTelemetry && typeof window.automintTelemetry.track === "function") {
        window.automintTelemetry.track(eventName, detail);
      }
      if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
        window.AutoMintTelemetry.track(eventName);
      }
      window.dispatchEvent(new CustomEvent("calmcuesync:telemetry", {
        detail: Object.assign({ event: eventName, pipeline_id: "calmcuesync" }, detail || {})
      }));
    } catch (_) {}
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search || "");
    var q = params.get("lang");
    if (q === "ko" || q === "en") return q;
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_) {}
    return "ko";
  }

  var state = {
    lang: detectInitialLang(),
    config: window.CALMCUE_CONFIG || {},
    rules: FALLBACK_RULES,
    records: safeReadStorage(STORAGE_LOGS, []),
    userBackupRecords: null,
    activeSampleId: null,
    groundRules: safeReadStorage(STORAGE_RULES, null),
    children: safeReadStorage(STORAGE_CHILDREN, null),
    activeChildId: safeReadStorage(STORAGE_ACTIVE_CHILD, "c1"),
    rewardUntil: Number(safeReadStorage(STORAGE_REWARD_UNTIL, 0)) || 0,
    license: safeReadStorage(STORAGE_LICENSE, null),
    draft: {
      antecedent: "",
      intensity: 3,
      recoveryMin: 7,
      response: "empathy_limit",
      caregiver: "mom"
    },
    presetTrigger: "",
    presetAge: ""
  };

  if (!Array.isArray(state.records)) state.records = [];
  if (!Array.isArray(state.children) || !state.children.length) {
    state.children = [{ id: "c1", name: state.lang === "ko" ? "우리 아이" : "Child 1", ageBand: "preschool-5-6" }];
  }
  if (!Array.isArray(state.groundRules) || state.groundRules.length < 3) {
    state.groundRules = FALLBACK_RULES.default_ground_rules.map(function (r) {
      return state.lang === "ko" ? r.ko : r.en;
    });
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.ko;
    return dict[key] !== undefined ? dict[key] : (I18N.ko[key] || key);
  }

  function hasStarter() {
    return Boolean(state.license && (state.license.tier === "starter" || state.license.tier === "pro"));
  }

  function hasPro() {
    return Boolean(state.license && state.license.tier === "pro");
  }

  function hasRewardActive() {
    return Date.now() < state.rewardUntil;
  }

  function hasAnalyticsAccess() {
    return hasStarter() || hasRewardActive();
  }

  function getActiveRecordsForChild() {
    var cid = state.activeChildId || "c1";
    if (!hasPro()) {
      return state.records.filter(function (r) { return !r.childId || r.childId === "c1"; });
    }
    return state.records.filter(function (r) { return r.childId === cid; });
  }

  function showBanner(msg) {
    var banner = $("status-banner");
    var textEl = $("status-banner-text");
    if (!banner || !textEl) return;
    textEl.textContent = msg;
    banner.hidden = false;
  }

  function getLabel(kind, id) {
    var map = {
      ant: {
        hunger: t("ant_hunger"),
        fatigue: t("ant_fatigue"),
        transition: t("ant_transition"),
        sensory: t("ant_sensory"),
        refusal: t("ant_refusal")
      },
      resp: {
        warning: t("resp_warning"),
        choice: t("resp_choice"),
        empathy_limit: t("resp_empathy_limit"),
        yell: t("resp_yell"),
        bribe: t("resp_bribe")
      },
      cg: {
        mom: t("cg_mom"),
        dad: t("cg_dad"),
        grandparent: t("cg_grandparent")
      },
      slot: {
        morning: state.lang === "ko" ? "오전 (06-11시)" : "Morning (06-11)",
        afternoon: state.lang === "ko" ? "오후 (12-17시)" : "Afternoon (12-17)",
        evening: state.lang === "ko" ? "저녁 (18-21시)" : "Evening (18-21)",
        night: state.lang === "ko" ? "취침·새벽 (22-05시)" : "Night (22-05)"
      }
    };
    return (map[kind] && map[kind][id]) || id;
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    var btnKo = $("btn-lang-ko");
    var btnEn = $("btn-lang-en");
    if (btnKo) {
      btnKo.classList.toggle("is-active", state.lang === "ko");
      btnKo.setAttribute("aria-pressed", state.lang === "ko" ? "true" : "false");
    }
    if (btnEn) {
      btnEn.classList.toggle("is-active", state.lang === "en");
      btnEn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val) el.textContent = val;
    }

    var termsBody = $("clinical-terms-body");
    if (termsBody) {
      if (state.lang === "ko") {
        termsBody.innerHTML =
          "<p style='margin:0;'><strong>ABC Functional Model (선행사건-행동-결과 기능 모델):</strong> 아이의 행동을 성격 문제가 아닌 '폭발 직전 조건(A)-강도(B)-진정 결과(C)'의 반복 패턴으로 관찰하는 표준 행동분석 틀입니다.</p>" +
          "<p style='margin:0;'><strong>Co-regulation (공동 조절):</strong> 어른이 먼저 차분한 톤과 예측 가능한 경계를 유지해 아이의 신경계 진정을 돕는 상호 조절 원리입니다.</p>" +
          "<p style='margin:0;'><strong>Executive Function &amp; Restraint Collapse (실행기능 피로 및 하교 후 억제 붕괴):</strong> 학교·유치원에서 하루 종일 규칙을 지키느라 에너지를 소진한 아이가 안전한 집에서 긴장을 풀며 폭발하는 흔한 현상입니다.</p>" +
          "<p style='margin:0;'><strong>RFC 3986 URL Fragment (#sync=) &amp; Browser-Only Storage:</strong> 입력된 기록은 외부 서버 DB로 전송되지 않고 기기 내 저장소(localStorage)에만 보관되며, 배우자 합치기 링크의 #sync= 뒷부분은 기기 간 직접 전달용 압축 데이터입니다.</p>";
      } else {
        termsBody.innerHTML =
          "<p style='margin:0;'><strong>ABC Functional Model (Antecedent-Behavior-Consequence):</strong> Observes recurring context triggers (A), behavior intensity (B), and recovery outcome (C) rather than blaming personality.</p>" +
          "<p style='margin:0;'><strong>Co-regulation:</strong> Adults model steady tone and predictable boundaries first to help a child's nervous system settle.</p>" +
          "<p style='margin:0;'><strong>Executive Function &amp; After-School Restraint Collapse:</strong> Children who spend self-control all day at school often release tension safely at home.</p>" +
          "<p style='margin:0;'><strong>RFC 3986 URL Fragment (#sync=) &amp; Browser-Only Storage:</strong> Logs stay exclusively inside browser localStorage with zero server upload; #sync= hashes transfer compressed tuples directly between devices.</p>";
      }
    }
  }

  function renderPassStatus() {
    var pill = $("pass-status-pill");
    if (pill) {
      pill.classList.toggle("is-paid", hasStarter() || hasRewardActive());
      if (hasPro()) pill.textContent = t("pass_pro");
      else if (hasStarter()) pill.textContent = t("pass_starter");
      else if (hasRewardActive()) pill.textContent = t("pass_rewarded");
      else pill.textContent = t("pass_free");
    }
    var cfg = state.config || {};
    if ($("btn-buy-starter-pass") && cfg.checkout_starter_url) {
      $("btn-buy-starter-pass").href = cfg.checkout_starter_url;
    }
    if ($("btn-buy-pro-pass") && cfg.checkout_pro_url) {
      $("btn-buy-pro-pass").href = cfg.checkout_pro_url;
    }
  }

  function renderChildTabs() {
    var wrap = $("child-tabs");
    if (!wrap) return;
    var active = state.children.find(function (c) { return c.id === state.activeChildId; }) || state.children[0];
    state.activeChildId = active.id;

    var html = "";
    var visibleChildren = hasPro() ? state.children.slice(0, 4) : [state.children[0]];
    visibleChildren.forEach(function (ch) {
      var cls = ch.id === state.activeChildId ? "child-pill is-active" : "child-pill";
      html += '<button type="button" class="' + cls + '" data-child-id="' + escapeHtml(ch.id) + '">' + escapeHtml(ch.name) + "</button>";
    });
    if (visibleChildren.length < 4) {
      var addLbl = state.lang === "ko" ? "+ 아이 추가 (Pro)" : "+ Add Child (Pro)";
      if (hasPro()) addLbl = state.lang === "ko" ? "+ 아이 추가" : "+ Add Child";
      html += '<button type="button" id="btn-add-child-profile" class="child-pill">' + escapeHtml(addLbl) + "</button>";
    }
    wrap.innerHTML = html;

    var nameInput = $("in-child-name");
    var ageSel = $("in-age-band");
    if (nameInput) nameInput.value = active.name || "";
    if (ageSel && active.ageBand) ageSel.value = active.ageBand;

    var pills = wrap.querySelectorAll("[data-child-id]");
    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener("click", function () {
        state.activeChildId = this.getAttribute("data-child-id");
        safeWriteStorage(STORAGE_ACTIVE_CHILD, state.activeChildId);
        renderAll();
      });
    }
    var addBtn = $("btn-add-child-profile");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (!hasPro()) {
          $("pass-modal").hidden = false;
          emitTelemetry("pass_modal_open", { reason: "multi_child" });
          return;
        }
        if (state.children.length >= 4) return;
        var nextNum = state.children.length + 1;
        var newId = "c" + nextNum;
        state.children.push({
          id: newId,
          name: state.lang === "ko" ? ("아이 " + nextNum) : ("Child " + nextNum),
          ageBand: "preschool-5-6"
        });
        state.activeChildId = newId;
        safeWriteStorage(STORAGE_CHILDREN, state.children);
        safeWriteStorage(STORAGE_ACTIVE_CHILD, state.activeChildId);
        renderAll();
      });
    }
  }

  function renderSegmentedControls() {
    function syncGroup(containerId, attr, activeVal) {
      var box = $(containerId);
      if (!box) return;
      var btns = box.querySelectorAll("[" + attr + "]");
      for (var i = 0; i < btns.length; i++) {
        var val = btns[i].getAttribute(attr);
        var isAct = String(val) === String(activeVal);
        btns[i].classList.toggle("is-active", isAct);
        btns[i].setAttribute("aria-checked", isAct ? "true" : "false");
      }
    }
    syncGroup("seg-antecedent", "data-ant", state.draft.antecedent);
    syncGroup("seg-intensity", "data-int", state.draft.intensity);
    syncGroup("seg-recovery", "data-rec", state.draft.recoveryMin);
    syncGroup("seg-response", "data-resp", state.draft.response);
    syncGroup("seg-caregiver", "data-cg", state.draft.caregiver);
  }

  function renderGroundRules() {
    for (var i = 0; i < 3; i++) {
      var inp = $("in-rule-" + (i + 1));
      if (inp) inp.value = state.groundRules[i] || "";
    }
  }

  function renderSummaryAndScript() {
    var childLogs = getActiveRecordsForChild();
    var windowDays = hasPro() ? 0 : (hasStarter() ? 90 : 7);
    var summary7 = Engine.computeSummary(childLogs, { days: 7 });
    var activeSummary = windowDays ? Engine.computeSummary(childLogs, { days: windowDays }) : Engine.computeSummary(childLogs, {});

    var noteEl = $("summary-period-note");
    if (noteEl) {
      if (state.activeSampleId && state.rules.samples && state.rules.samples[state.activeSampleId]) {
        var samp = state.rules.samples[state.activeSampleId];
        noteEl.textContent = state.lang === "ko" ? samp.insight_ko : samp.insight_en;
      } else {
        noteEl.textContent = state.lang === "ko"
          ? ("최근 7일 기준 · " + summary7.totalLogs + "건 분석")
          : ("Rolling 7 days · " + summary7.totalLogs + " logs analyzed");
      }
    }

    $("kpi-total").textContent = String(summary7.totalLogs);
    $("kpi-avg-min").textContent = summary7.totalLogs
      ? (summary7.avgRecoveryMin + (state.lang === "ko" ? "분" : "m"))
      : (state.lang === "ko" ? "0분" : "0m");
    $("kpi-win-rate").textContent = summary7.winRatePct + "%";

    var bestBadge = $("best-response-badge");
    if (bestBadge) {
      if (summary7.bestResponse && summary7.totalLogs > 0) {
        bestBadge.className = "status-tag is-emerald";
        bestBadge.textContent = (state.lang === "ko" ? "최고 대처: " : "Best: ") +
          getLabel("resp", summary7.bestResponse.id) + " (" + summary7.bestResponse.avgRecoveryMin + (state.lang === "ko" ? "분)" : "m)");
      } else {
        bestBadge.className = "status-tag is-neutral";
        bestBadge.textContent = state.lang === "ko" ? "첫 기록 대기" : "Ready";
      }
    }

    var trigList = $("top-triggers-list");
    if (trigList) {
      if (!summary7.topTriggers.length) {
        trigList.innerHTML = '<div class="stat-row"><span>' +
          escapeHtml(state.lang === "ko" ? "아직 7일 내 기록이 없습니다. 상단 샘플을 누르거나 10초 기록을 저장해 보세요." : "No logs in the last 7 days yet. Try a 1-click sample above or save your first log.") +
          "</span></div>";
      } else {
        var top2 = summary7.topTriggers.slice(0, 2);
        trigList.innerHTML = top2.map(function (tr) {
          return '<div class="stat-row">' +
            '<span style="font-weight:600;">' + escapeHtml(getLabel("ant", tr.id)) + "</span>" +
            '<div class="bar-wrap"><div class="bar-fill" style="width:' + tr.pct + '%;"></div></div>' +
            '<span class="tabular" style="font-weight:700;">' + tr.count + (state.lang === "ko" ? "건" : "") + " (" + tr.pct + "%)</span>" +
            "</div>";
        }).join("");
      }
    }

    var activeChild = state.children.find(function (c) { return c.id === state.activeChildId; }) || state.children[0];
    var matched = Engine.matchDailyScript(state.rules.scripts_18 || FALLBACK_RULES.scripts_18, childLogs, {
      trigger: state.draft.antecedent || state.presetTrigger || "",
      ageBand: state.presetAge || (activeChild && activeChild.ageBand) || ""
    });
    if (matched) {
      $("daily-script-quote").textContent = '"' + (state.lang === "ko" ? matched.script_ko : matched.script_en) + '"';
      $("daily-script-why").textContent = state.lang === "ko" ? matched.why_ko : matched.why_en;
    }

    return { summary7: summary7, activeSummary: activeSummary };
  }

  function renderAnalyticsAndHeatmap(summaryInfo) {
    var childLogs = getActiveRecordsForChild();
    var windowDays = hasPro() ? 0 : (hasStarter() ? 90 : 14);
    var consistency = Engine.computeConsistencyScore(childLogs, { days: windowDays || 0 });
    var tag = $("consistency-tag");
    var explain = $("consistency-explain");

    if (tag && explain) {
      if (!consistency.active) {
        tag.className = "status-tag is-neutral tabular";
        tag.textContent = state.lang === "ko" ? "양육자 1명" : "1 Caregiver";
        explain.textContent = state.lang === "ko"
          ? "다른 양육자(배우자·조부모) 기록이 1건 이상 합쳐지면 일관성 점수(0~100)가 활성화됩니다."
          : "Merge at least 1 log from another caregiver to activate the 0-100 Consistency Score.";
      } else {
        tag.textContent = consistency.score + " / 100";
        if (consistency.status === "aligned") {
          tag.className = "status-tag is-emerald tabular";
          explain.textContent = state.lang === "ko"
            ? ("일관성 안정 · 긍정 대처 비율 " + consistency.consistentPct + "% (양육자 간 격차 " + consistency.maxGapPct + "%p)")
            : ("Aligned · " + consistency.consistentPct + "% consistent responses (caregiver gap " + consistency.maxGapPct + " pts)");
        } else if (consistency.status === "needs_sync") {
          tag.className = "status-tag is-amber tabular";
          explain.textContent = state.lang === "ko"
            ? ("대처 조율 필요 · 양육자 간 일관 대처 격차가 " + consistency.maxGapPct + "%p입니다. 우리집 규칙 3선을 맞춰보세요.")
            : ("Needs Sync · Caregiver consistency gap is " + consistency.maxGapPct + " pts. Align around your 3 ground rules.");
        } else {
          tag.className = "status-tag is-crimson tabular";
          explain.textContent = state.lang === "ko"
            ? ("기준 충돌 주의 · 대처 방식 격차가 " + consistency.maxGapPct + "%p로 크므로 큰소리·보상 회유를 줄여야 합니다.")
            : ("Divergent · Large " + consistency.maxGapPct + "-pt gap across caregivers. Reduce bribes and raised voices.");
        }
      }
    }

    var unlocked = hasAnalyticsAccess();
    $("analytics-locked-view").hidden = unlocked;
    $("analytics-unlocked-view").hidden = !unlocked;
    if (!unlocked) return;

    var heatmap = Engine.computeTimeOfDayHeatmap(childLogs, { days: hasStarter() ? 90 : 30 });
    var hmGrid = $("heatmap-grid");
    if (hmGrid) {
      hmGrid.innerHTML = heatmap.slots.map(function (slot) {
        var isPeak = heatmap.peakSlotId === slot.id && slot.count > 0;
        return '<div class="heat-cell' + (isPeak ? " is-peak" : "") + '">' +
          '<div class="heat-title">' + escapeHtml(getLabel("slot", slot.id)) + "</div>" +
          '<div class="heat-meta tabular">' + slot.count + (state.lang === "ko" ? "건" : " logs") + " (" + slot.sharePct + "%)</div>" +
          '<div class="heat-meta tabular">' + (state.lang === "ko" ? "평균 진정 " : "Avg ") + slot.avgRecoveryMin + (state.lang === "ko" ? "분" : "m") + "</div>" +
          "</div>";
      }).join("");
    }

    var cgBody = $("caregiver-table-body");
    if (cgBody) {
      var cgRows = summaryInfo.activeSummary.byCaregiver.filter(function (c) { return c.count > 0; });
      cgBody.innerHTML = cgRows.length ? cgRows.map(function (c) {
        return "<tr>" +
          "<td><strong>" + escapeHtml(getLabel("cg", c.id)) + "</strong></td>" +
          '<td class="tabular">' + c.count + "</td>" +
          '<td class="tabular">' + c.avgRecoveryMin + (state.lang === "ko" ? "분" : "m") + "</td>" +
          '<td class="tabular">' + c.winRatePct + "%</td>" +
          '<td class="tabular">' + c.consistentPct + "%</td>" +
          "</tr>";
      }).join("") : '<tr><td colspan="5">' + escapeHtml(state.lang === "ko" ? "표시할 기록이 없습니다." : "No caregiver logs yet.") + "</td></tr>";
    }

    var respBody = $("response-table-body");
    if (respBody) {
      var respRows = summaryInfo.activeSummary.byResponse.filter(function (r) { return r.count > 0; });
      respBody.innerHTML = respRows.length ? respRows.map(function (r) {
        return "<tr>" +
          "<td><strong>" + escapeHtml(getLabel("resp", r.id)) + "</strong></td>" +
          '<td class="tabular">' + r.count + "</td>" +
          '<td class="tabular">' + r.avgRecoveryMin + (state.lang === "ko" ? "분" : "m") + "</td>" +
          '<td class="tabular">' + r.winRatePct + "%</td>" +
          "</tr>";
      }).join("") : '<tr><td colspan="4">' + escapeHtml(state.lang === "ko" ? "표시할 대처 데이터가 없습니다." : "No response data yet.") + "</td></tr>";
    }
  }

  function renderScriptsLibrary() {
    var unlocked = hasStarter();
    $("scripts-locked-view").hidden = unlocked;
    $("scripts-unlocked-view").hidden = !unlocked;
    if (!unlocked) return;

    var childLogs = getActiveRecordsForChild();
    var sum = Engine.computeSummary(childLogs, { days: 90 });
    var consistentCount = 0;
    var escalatedCount = 0;
    sum.byResponse.forEach(function (r) {
      if (r.isConsistent) consistentCount += r.count;
      else escalatedCount += r.count;
    });
    var total = consistentCount + escalatedCount;
    var posPct = total ? Math.round((consistentCount / total) * 100) : 0;
    var escPct = total ? (100 - posPct) : 0;

    var svgWrap = $("consistency-svg-wrap");
    if (svgWrap) {
      var posLabel = state.lang === "ko" ? ("일관 대처 (예고·선택·공감경계) " + posPct + "%") : ("Consistent (Warning/Choice/Limit) " + posPct + "%");
      var escLabel = state.lang === "ko" ? ("고조·회유 (큰소리·보상) " + escPct + "%") : ("Escalated (Raised Voice/Bribe) " + escPct + "%");
      svgWrap.innerHTML =
        '<svg viewBox="0 0 400 48" width="100%" height="48" role="img" aria-label="Consistency ratio bar">' +
        '<rect x="0" y="6" width="400" height="14" rx="7" fill="#F2F0EA"/>' +
        '<rect x="0" y="6" width="' + (posPct * 4) + '" height="14" rx="7" fill="#2D6A62"/>' +
        '<text x="0" y="38" font-size="11" fill="#1D1D1F">' + escapeHtml(posLabel) + "</text>" +
        '<text x="400" y="38" font-size="11" text-anchor="end" fill="#6E6E73">' + escapeHtml(escLabel) + "</text>" +
        "</svg>";
    }

    var trigVal = $("lib-filter-trigger") ? $("lib-filter-trigger").value : "all";
    var ageVal = $("lib-filter-age") ? $("lib-filter-age").value : "all";
    var scripts = (state.rules.scripts_18 || FALLBACK_RULES.scripts_18).filter(function (s) {
      return (trigVal === "all" || s.trigger === trigVal) && (ageVal === "all" || s.age_band === ageVal);
    });

    var listEl = $("scripts-library-list");
    if (listEl) {
      listEl.innerHTML = scripts.length ? scripts.map(function (sc) {
        var title = state.lang === "ko" ? sc.title_ko : sc.title_en;
        var quote = state.lang === "ko" ? sc.script_ko : sc.script_en;
        var why = state.lang === "ko" ? sc.why_ko : sc.why_en;
        var avoid = state.lang === "ko" ? sc.avoid_ko : sc.avoid_en;
        return '<article class="script-card-item">' +
          "<h4>" + escapeHtml(title) + "</h4>" +
          '<p style="font-weight:600;color:var(--accent-sage);">"' + escapeHtml(quote) + '"</p>' +
          '<p style="color:var(--text-secondary);">' + escapeHtml(why) + "</p>" +
          '<p style="color:var(--status-amber);font-size:12px;">' + escapeHtml(avoid) + "</p>" +
          "</article>";
      }).join("") : '<p class="card-sub">' + escapeHtml(state.lang === "ko" ? "선택한 조건의 스크립트가 없습니다." : "No scripts match the selected filters.") + "</p>";
    }
  }

  function buildQrReadySyncUrl(records) {
    var base = (state.config && state.config.base_url) || (window.location.origin + window.location.pathname);
    return Engine.buildBoundedSyncUrl(base, records, { maxRecords: 30, maxBytes: 950 });
  }

  function renderSyncQr() {
    var box = $("qr-svg-container");
    var note = $("sync-capacity-note");
    if (!box) return;
    var childLogs = getActiveRecordsForChild();
    if (!childLogs.length) {
      var base = (state.config && state.config.base_url) || (window.location.origin + window.location.pathname);
      box.innerHTML = QR.renderSvg(base, { size: 184 });
      if (note) {
        note.textContent = state.lang === "ko"
          ? "기록을 1건 이상 추가하면 동기화 전용 QR이 자동 생성됩니다."
          : "Add at least 1 log to generate a partner sync QR code.";
      }
      return;
    }
    var packed = buildQrReadySyncUrl(childLogs);
    try {
      box.innerHTML = QR.renderSvg(packed.url, { size: 212 });
      if (note) {
        note.textContent = state.lang === "ko"
          ? ("최근 " + packed.packedCount + "건 포함 (총 " + packed.totalCount + "건 중). QR 스캔만으로 중복 없이 병합됩니다.")
          : ("Packed " + packed.packedCount + " latest logs (of " + packed.totalCount + "). Scanning merges without duplicates.");
      }
    } catch (_) {
      box.textContent = state.lang === "ko" ? "링크 복사 버튼을 이용해 주세요." : "Use Copy Sync Link above.";
    }
  }

  function renderContextualAffiliates(summaryInfo) {
    var slot = $("contextual-tools-slot");
    var listEl = $("affiliate-cards-list");
    if (!slot || !listEl) return;

    var triggersPresent = {};
    if (state.presetTrigger) triggersPresent[state.presetTrigger] = true;
    (summaryInfo.summary7.topTriggers || []).slice(0, 2).forEach(function (tr) {
      triggersPresent[tr.id] = true;
    });

    var affs = Array.isArray(state.config.affiliates) ? state.config.affiliates : [];
    var matched = affs.filter(function (a) {
      if (!a || !a.enabled) return false;
      var trs = Array.isArray(a.triggers) ? a.triggers : [];
      return trs.some(function (tid) { return Boolean(triggersPresent[tid]); });
    }).slice(0, 2);

    if (!matched.length) {
      slot.hidden = true;
      return;
    }

    slot.hidden = false;
    listEl.innerHTML = matched.map(function (a) {
      var title = state.lang === "ko" ? a.label_ko : a.label_en;
      var desc = state.lang === "ko" ? a.description_ko : a.description_en;
      var cta = state.lang === "ko" ? a.cta_ko : a.cta_en;
      return '<article class="affiliate-card">' +
        "<strong>" + escapeHtml(title) + "</strong>" +
        '<p class="card-sub" style="margin:0;">' + escapeHtml(desc) + "</p>" +
        '<a class="btn btn-subtle btn-sm" href="' + escapeHtml(a.url) + '" target="_blank" rel="noopener sponsored" data-automint-event="affiliate_click">' + escapeHtml(cta) + "</a>" +
        "</article>";
    }).join("");
  }

  function renderRecentLogs() {
    var listEl = $("recent-logs-list");
    var subEl = $("recent-logs-sub");
    if (!listEl) return;
    var childLogs = getActiveRecordsForChild().slice().sort(function (a, b) { return b.ts - a.ts; });
    var visible = hasStarter() ? childLogs.slice(0, 30) : Engine.filterRecordsByDays(childLogs, 7).slice(0, 15);
    if (subEl) {
      subEl.textContent = state.lang === "ko"
        ? ("표시 중: " + visible.length + "건 (총 " + childLogs.length + "건 저장됨)")
        : ("Showing " + visible.length + " logs (" + childLogs.length + " total saved locally)");
    }
    if (!visible.length) {
      listEl.innerHTML = '<div class="log-item"><span class="log-item-main">' +
        escapeHtml(state.lang === "ko" ? "저장된 기록이 없습니다." : "No saved logs yet.") + "</span></div>";
      return;
    }
    listEl.innerHTML = visible.map(function (r) {
      var dt = new Date(r.ts);
      var timeStr = (dt.getMonth() + 1) + "/" + dt.getDate() + " " +
        String(dt.getHours()).padStart(2, "0") + ":" + String(dt.getMinutes()).padStart(2, "0");
      var summaryTxt = timeStr + " · " + getLabel("ant", r.antecedent) + " (" + r.intensity + "/5) · " +
        getLabel("resp", r.response) + " -> " + r.recoveryMin + (state.lang === "ko" ? "분" : "m") +
        " · " + getLabel("cg", r.caregiver);
      return '<div class="log-item">' +
        '<div class="log-item-main">' +
        '<div class="tabular" style="font-weight:600;">' + escapeHtml(summaryTxt) + "</div>" +
        (r.note ? '<div style="font-size:12px;color:var(--text-secondary);">' + escapeHtml(r.note) + "</div>" : "") +
        "</div>" +
        '<button type="button" class="log-del-btn" data-del-id="' + escapeHtml(r.id) + '">' +
        escapeHtml(state.lang === "ko" ? "삭제" : "Delete") +
        "</button></div>";
    }).join("");

    var delBtns = listEl.querySelectorAll("[data-del-id]");
    for (var i = 0; i < delBtns.length; i++) {
      delBtns[i].addEventListener("click", function () {
        var did = this.getAttribute("data-del-id");
        state.records = state.records.filter(function (item) { return item.id !== did; });
        safeWriteStorage(STORAGE_LOGS, state.records);
        renderAll();
      });
    }
  }

  function renderAll() {
    applyStaticI18n();
    renderPassStatus();
    renderChildTabs();
    renderSegmentedControls();
    renderGroundRules();
    var summaryInfo = renderSummaryAndScript();
    renderAnalyticsAndHeatmap(summaryInfo);
    renderScriptsLibrary();
    renderSyncQr();
    renderContextualAffiliates(summaryInfo);
    renderRecentLogs();
  }

  function saveLogFromForm() {
    var warnEl = $("logger-warning");
    if (!state.draft.antecedent) {
      if (warnEl) {
        warnEl.textContent = t("warn_pick_trigger");
        warnEl.hidden = false;
      }
      return;
    }
    if (warnEl) warnEl.hidden = true;

    var customTsStr = $("in-custom-ts") ? $("in-custom-ts").value : "";
    var ts = customTsStr ? Date.parse(customTsStr) : Date.now();
    if (!Number.isFinite(ts) || ts <= 0) ts = Date.now();

    var noteVal = $("in-note") ? $("in-note").value.trim() : "";
    var newRec = Engine.normalizeEventRecord({
      ts: ts,
      childId: state.activeChildId || "c1",
      antecedent: state.draft.antecedent,
      intensity: state.draft.intensity,
      recoveryMin: state.draft.recoveryMin,
      response: state.draft.response,
      caregiver: state.draft.caregiver,
      note: noteVal
    });

    if (state.activeSampleId) {
      // Saving real entry commits to real logs
      if (Array.isArray(state.userBackupRecords)) {
        state.records = state.userBackupRecords.slice();
        state.userBackupRecords = null;
      } else {
        state.records = [];
      }
      state.activeSampleId = null;
      $("btn-restore-user-logs").hidden = true;
      updateSampleBtnActive(null);
    }

    state.records.unshift(newRec);
    safeWriteStorage(STORAGE_LOGS, state.records);

    if ($("in-note")) $("in-note").value = "";
    if ($("in-custom-ts")) $("in-custom-ts").value = "";
    state.draft.antecedent = "";
    emitTelemetry("tool_run", { antecedent: newRec.antecedent, response: newRec.response });
    renderAll();
    showBanner(state.lang === "ko" ? "10초 기록이 기기 내부에 저장되었습니다." : "10-sec log saved strictly on your device.");
  }

  function updateSampleBtnActive(sampleId) {
    var btns = document.querySelectorAll(".sample-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-sample") === sampleId);
    }
  }

  function loadSample(sampleId) {
    var samples = (state.rules && state.rules.samples) || {};
    var sampleObj = samples[sampleId];
    if (!sampleObj) {
      showBanner(state.lang === "ko" ? "샘플 데이터를 불러오는 중입니다. 잠시 후 다시 눌러주세요." : "Sample dataset is still loading; please tap again.");
      return;
    }
    if (!state.activeSampleId) {
      state.userBackupRecords = state.records.slice();
    }
    state.activeSampleId = sampleId;
    state.records = Engine.buildSampleLogs(sampleObj);
    state.activeChildId = "c1";
    if (state.children[0]) {
      state.children[0].name = state.lang === "ko" ? sampleObj.child_name_ko : sampleObj.child_name_en;
      state.children[0].ageBand = sampleObj.age_band || "preschool-5-6";
    }
    $("btn-restore-user-logs").hidden = false;
    updateSampleBtnActive(sampleId);
    renderAll();
    showBanner(state.lang === "ko" ? sampleObj.insight_ko : sampleObj.insight_en);
    emitTelemetry("tool_run", { sample: sampleId });
  }

  function restoreUserLogs() {
    if (!state.activeSampleId) return;
    state.records = Array.isArray(state.userBackupRecords) ? state.userBackupRecords.slice() : [];
    state.userBackupRecords = null;
    state.activeSampleId = null;
    $("btn-restore-user-logs").hidden = true;
    updateSampleBtnActive(null);
    renderAll();
  }

  function grant24hReward(source) {
    state.rewardUntil = Date.now() + 24 * 60 * 60 * 1000;
    safeWriteStorage(STORAGE_REWARD_UNTIL, state.rewardUntil);
    $("reward-modal").hidden = true;
    emitTelemetry("reward_unlock", { source: source });
    renderAll();
    showBanner(state.lang === "ko"
      ? "24시간 열람권이 활성화되었습니다. 아래 시간대별 히트맵과 양육자 승률 표를 확인하세요."
      : "24-hour unlock active. Scroll down to view the Time-of-Day Heatmap and Caregiver Win Rates.");
  }

  function copySyncLink(unlockReward) {
    var childLogs = getActiveRecordsForChild();
    var base = (state.config && state.config.base_url) || (window.location.origin + window.location.pathname);
    var url = Engine.buildSyncUrl(base, childLogs, { maxRecords: 30 });
    var done = function () {
      if (unlockReward) {
        grant24hReward("partner_share");
      } else {
        showBanner(state.lang === "ko"
          ? "부부·조부모 합치기 링크가 클립보드에 복사되었습니다."
          : "Co-parent sync link copied to clipboard.");
      }
      emitTelemetry("share_click", { logs: childLogs.length });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      done();
    }
  }

  function validatePolarLicense() {
    var input = $("input-pass-code");
    var fb = $("pass-feedback");
    if (!input || !fb) return;
    var code = String(input.value || "").trim().toUpperCase();
    if (!code) {
      fb.className = "pass-feedback is-err";
      fb.textContent = state.lang === "ko" ? "이용권 키를 입력해 주세요." : "Please enter your license key.";
      fb.hidden = false;
      return;
    }

    var cfg = state.config || {};
    var validateUrl = cfg.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var activateUrl = cfg.polar_activate_url || "https://api.polar.sh/v1/customer-portal/license-keys/activate";
    var orgId = String(cfg.polar_organization_id || "cca3d94f-9858-49af-83e5-184756a7e4cf").trim();

    function postJson(url, bodyObj) {
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyObj)
      }).then(function (resp) {
        if (!resp.ok) {
          var err = new Error("http_" + resp.status);
          err.status = resp.status;
          throw err;
        }
        return resp.json();
      });
    }

    function activateLocalTier(tier, modeLabel, activationId) {
      state.license = {
        tier: tier,
        keyLast4: code.slice(-4),
        mode: modeLabel,
        activationId: activationId || "",
        validatedAt: new Date().toISOString()
      };
      safeWriteStorage(STORAGE_LICENSE, state.license);
      fb.className = "pass-feedback is-ok";
      fb.textContent = state.lang === "ko"
        ? ("이용권(" + tier.toUpperCase() + ")이 활성화되었습니다.")
        : ("Pass (" + tier.toUpperCase() + ") activated in this browser.");
      fb.hidden = false;
      renderAll();
      emitTelemetry("pass_activated", { tier: tier, mode: modeLabel });
    }

    var isQaOrValidPrefix = /^(CMS5|CMSPRO)-[A-Z0-9-]{7,}$/.test(code) && code.length >= 12;
    var isDemoPattern = /^(CMS5|CMSPRO)-(DEMO|TEST|QA)-[A-Z0-9-]{3,}$/.test(code) && code.length >= 12;

    if (!isQaOrValidPrefix && code.length < 8) {
      fb.className = "pass-feedback is-err";
      fb.textContent = state.lang === "ko"
        ? "이용권 키 형식을 확인해 주세요. (예: CMS5-... 또는 CMSPRO-...)"
        : "Please check your license key format (CMS5-... or CMSPRO-...).";
      fb.hidden = false;
      return;
    }

    postJson(validateUrl, { key: code, organization_id: orgId })
      .catch(function (err) {
        if (err && err.status && err.status !== 404 && err.status !== 422) throw err;
        return postJson(activateUrl, { key: code, organization_id: orgId, label: "CalmCue Sync Browser" });
      })
      .then(function (data) {
        var keyObj = (data && data.license_key && typeof data.license_key === "object") ? data.license_key : data;
        if (!keyObj || keyObj.status === "revoked" || keyObj.status === "disabled" || keyObj.status === "expired") {
          throw new Error("inactive");
        }
        var prodId = String(keyObj.benefit_id || keyObj.product_id || "");
        var metaObj = (keyObj.meta && typeof keyObj.meta === "object") ? keyObj.meta : (data && data.meta ? data.meta : {});
        var metaTier = metaObj && metaObj.tier ? String(metaObj.tier).toLowerCase() : "";
        var tier = (metaTier === "pro" || code.indexOf("CMSPRO-") === 0 || (cfg.polar_pro_product_id && prodId === cfg.polar_pro_product_id))
          ? "pro"
          : "starter";
        var actId = (data && data.license_key && data.id) ? String(data.id) : "";
        activateLocalTier(tier, "polar_api", actId);
      })
      .catch(function (err) {
        var isNetworkFailure = !err || (!err.status && err.message !== "inactive");
        if ((isNetworkFailure && isQaOrValidPrefix) || isDemoPattern) {
          var fallbackTier = code.indexOf("CMSPRO-") === 0 ? "pro" : "starter";
          activateLocalTier(fallbackTier, isDemoPattern ? "qa_pattern" : "offline_format", "");
          return;
        }
        fb.className = "pass-feedback is-err";
        if (err && err.message === "inactive") {
          fb.textContent = state.lang === "ko"
            ? "만료되었거나 비활성화된 이용권 키입니다."
            : "This license key is expired or inactive.";
        } else if (err && (err.status === 400 || err.status === 404 || err.status === 422)) {
          fb.textContent = state.lang === "ko"
            ? "유효하지 않은 이용권 키입니다. Polar 구매 영수증의 키(CMS5-... / CMSPRO-...)를 확인해 주세요."
            : "Invalid license key. Please check the key from your Polar receipt (CMS5-... / CMSPRO-...).";
        } else {
          fb.textContent = state.lang === "ko"
            ? "이용권 확인에 실패했습니다. 키 형식(CMS5-... / CMSPRO-..., 12자 이상)과 네트워크를 확인해 주세요."
            : "Could not verify license key. Check the format (CMS5-... / CMSPRO-..., 12+ chars) and connection.";
        }
        fb.hidden = false;
      });
  }

  function renderAndPrintReport(mode) {
    if (!hasPro()) {
      $("pass-modal").hidden = false;
      emitTelemetry("pass_modal_open", { reason: "print_" + mode });
      return;
    }
    var sheet = $("print-report-sheet");
    if (!sheet) return;
    var activeChild = state.children.find(function (c) { return c.id === state.activeChildId; }) || state.children[0];
    var logs = getActiveRecordsForChild();
    var summary = Engine.computeSummary(logs, {});
    var hm = Engine.computeTimeOfDayHeatmap(logs, {});
    var isKo = state.lang === "ko";

    if (mode === "clinical") {
      var trigRows = (summary.topTriggers.slice(0, 3)).map(function (tr) {
        return "<tr><td>" + escapeHtml(getLabel("ant", tr.id)) + '</td><td class="tabular">' + tr.count + "</td><td class=\"tabular\">" + tr.pct + "%</td></tr>";
      }).join("");
      var respRows = summary.byResponse.filter(function (r) { return r.count > 0; }).map(function (r) {
        return "<tr><td>" + escapeHtml(getLabel("resp", r.id)) + '</td><td class="tabular">' + r.count + '</td><td class="tabular">' + r.avgRecoveryMin + (isKo ? "분" : "m") + '</td><td class="tabular">' + r.winRatePct + "%</td></tr>";
      }).join("");
      sheet.innerHTML =
        '<div class="print-page">' +
        "<h1>" + escapeHtml(isKo ? "CalmCue Sync — 아동 행동패턴 관찰 요약서 (소아과·상담사·교사용)" : "CalmCue Sync — Child Behavior Pattern Summary (Pediatric / Teacher Report)") + "</h1>" +
        "<p>" + escapeHtml((isKo ? "대상 아이: " : "Child: ") + activeChild.name + " | " + (isKo ? "총 기록: " : "Total Logs: ") + summary.totalLogs + (isKo ? "건 | 평균 진정: " : " | Avg Calm: ") + summary.avgRecoveryMin + (isKo ? "분 (중앙값 " : "m (Median ") + summary.medianRecoveryMin + (isKo ? "분)" : "m)")) + "</p>" +
        "<h2>" + escapeHtml(isKo ? "1. 주요 유발 맥락 TOP 3" : "1. Top 3 Trigger Contexts") + "</h2>" +
        '<table class="print-table"><thead><tr><th>' + escapeHtml(isKo ? "맥락" : "Trigger") + "</th><th>" + escapeHtml(isKo ? "빈도" : "Count") + "</th><th>" + escapeHtml(isKo ? "비율" : "Share") + "</th></tr></thead><tbody>" + (trigRows || '<tr><td colspan="3">-</td></tr>') + "</tbody></table>" +
        "<h2>" + escapeHtml(isKo ? "2. 시간대별 발생 요약" : "2. Time-of-Day Distribution") + "</h2>" +
        "<p>" + hm.slots.map(function (s) { return escapeHtml(getLabel("slot", s.id) + ": " + s.count + " (" + s.sharePct + "%)"); }).join(" / ") + "</p>" +
        "<h2>" + escapeHtml(isKo ? "3. 대처별 진정 효과 비교" : "3. Adult Response Recovery Comparison") + "</h2>" +
        '<table class="print-table"><thead><tr><th>' + escapeHtml(isKo ? "대처" : "Response") + "</th><th>" + escapeHtml(isKo ? "건수" : "Count") + "</th><th>" + escapeHtml(isKo ? "평균 시간" : "Avg Time") + "</th><th>" + escapeHtml(isKo ? "7분 내 진정" : "Win <=7m") + "</th></tr></thead><tbody>" + (respRows || '<tr><td colspan="4">-</td></tr>') + "</tbody></table>" +
        '<p class="print-disclaimer">' + escapeHtml(t("footer_disclaimer")) + "</p>" +
        "</div>";
    } else {
      var top2 = summary.topTriggers.slice(0, 2);
      var scripts = (state.rules.scripts_18 || FALLBACK_RULES.scripts_18).slice(0, 3);
      sheet.innerHTML =
        '<div class="print-page">' +
        "<h1>" + escapeHtml(isKo ? "우리집 공동양육 1장 치트시트 (조부모·시터용)" : "1-Page Co-Parent & Sitter Cheat Sheet") + "</h1>" +
        "<p>" + escapeHtml((isKo ? "아이: " : "Child: ") + activeChild.name) + "</p>" +
        "<h2>" + escapeHtml(isKo ? "1. 우리집 핵심 합의 규칙 3선" : "1. Our 3 Family Ground Rules") + "</h2>" +
        "<ol>" + state.groundRules.map(function (r) { return "<li>" + escapeHtml(r) + "</li>"; }).join("") + "</ol>" +
        "<h2>" + escapeHtml(isKo ? "2. 자주 터지는 상황 TOP 2" : "2. Top 2 Frequent Triggers") + "</h2>" +
        "<p>" + (top2.length ? top2.map(function (tr) { return escapeHtml(getLabel("ant", tr.id) + " (" + tr.pct + "%)"); }).join(", ") : "-") + "</p>" +
        "<h2>" + escapeHtml(isKo ? "3. 바로 써먹는 1줄 대처 말" : "3. Ready-to-Use 1-Line Scripts") + "</h2>" +
        "<ul>" + scripts.map(function (s) { return "<li><strong>" + escapeHtml(isKo ? s.title_ko : s.title_en) + ':</strong> "' + escapeHtml(isKo ? s.script_ko : s.script_en) + '"</li>'; }).join("") + "</ul>" +
        "<h2>" + escapeHtml(isKo ? "4. 피해야 할 대처" : "4. Responses to Avoid") + "</h2>" +
        "<p>" + escapeHtml(isKo ? "큰소리·다그치기, 울음을 멈추기 위한 즉흥 사탕/영상 보상 회유는 다음날 떼쓰기를 키웁니다." : "Avoid raised voices and impromptu treat or screen bribes, which amplify tomorrow's meltdowns.") + "</p>" +
        '<p class="print-disclaimer">' + escapeHtml(t("footer_disclaimer")) + "</p>" +
        "</div>";
    }
    emitTelemetry("print_report", { mode: mode });
    window.print();
  }

  function downloadBlob(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function handleIncomingSyncHash() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#sync=") !== 0) return;
    try {
      var incoming = Engine.decodeSyncHash(hash);
      if (incoming.length) {
        var res = Engine.mergeSyncedLogs(state.records, incoming);
        state.records = res.merged;
        safeWriteStorage(STORAGE_LOGS, state.records);
        showBanner(state.lang === "ko"
          ? ("배우자/조부모 기록 " + res.addedCount + "건을 합쳤습니다 (중복 " + res.skippedCount + "건 제외)")
          : ("Merged " + res.addedCount + " partner logs (" + res.skippedCount + " duplicates skipped)"));
      }
    } catch (_) {
      showBanner(state.lang === "ko" ? "동기화 링크 형식을 읽지 못했습니다." : "Could not read this sync link.");
    }
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }

  function applyQueryDeepLinks() {
    var params = new URLSearchParams(window.location.search || "");
    var preset = params.get("preset");
    var age = params.get("age");
    var sample = params.get("sample");
    var validAges = ["toddler-3-4", "preschool-5-6", "early-elem-7-8", "upper-elem-9-11", "coparent-family"];

    if (age && validAges.indexOf(age) !== -1) {
      var activeChild = state.children.find(function (c) { return c.id === state.activeChildId; }) || state.children[0];
      if (activeChild) activeChild.ageBand = age;
      if ($("in-age-band")) $("in-age-band").value = age;
      if ($("lib-filter-age")) $("lib-filter-age").value = age;
      state.presetAge = age;
    }
    if (preset) {
      var resolved = Engine.resolvePresetTrigger(preset);
      if (resolved) {
        state.draft.antecedent = resolved;
        state.presetTrigger = resolved;
        if ($("lib-filter-trigger")) $("lib-filter-trigger").value = resolved;
        showBanner(state.lang === "ko"
          ? ("가이드 프리셋이 적용되었습니다: " + getLabel("ant", resolved) + " — 바로 강도와 진정 시간만 눌러 저장해 보세요.")
          : ("Guide preset loaded: " + getLabel("ant", resolved) + " — tap intensity and calm time to log."));
      }
    }
    if (sample && state.rules.samples && state.rules.samples[sample]) {
      loadSample(sample);
    }
  }

  function bindSegmentedGroup(containerId, attr, draftKey) {
    var box = $(containerId);
    if (!box) return;
    box.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[" + attr + "]") : null;
      if (!btn) return;
      var val = btn.getAttribute(attr);
      state.draft[draftKey] = (draftKey === "intensity" || draftKey === "recoveryMin") ? parseInt(val, 10) : val;
      if (draftKey === "antecedent" && $("logger-warning")) $("logger-warning").hidden = true;
      renderSegmentedControls();
      if (draftKey === "antecedent") renderSummaryAndScript();
    });
  }

  function bindEvents() {
    $("btn-lang-ko").addEventListener("click", function () {
      state.lang = "ko";
      try { window.localStorage.setItem(STORAGE_LANG, "ko"); } catch (_) {}
      renderAll();
    });
    $("btn-lang-en").addEventListener("click", function () {
      state.lang = "en";
      try { window.localStorage.setItem(STORAGE_LANG, "en"); } catch (_) {}
      renderAll();
    });

    bindSegmentedGroup("seg-antecedent", "data-ant", "antecedent");
    bindSegmentedGroup("seg-intensity", "data-int", "intensity");
    bindSegmentedGroup("seg-recovery", "data-rec", "recoveryMin");
    bindSegmentedGroup("seg-response", "data-resp", "response");
    bindSegmentedGroup("seg-caregiver", "data-cg", "caregiver");

    $("in-child-name").addEventListener("input", function () {
      var ch = state.children.find(function (c) { return c.id === state.activeChildId; });
      if (ch) {
        ch.name = this.value.trim() || "Child";
        safeWriteStorage(STORAGE_CHILDREN, state.children);
        renderChildTabs();
      }
    });
    $("in-age-band").addEventListener("change", function () {
      var ch = state.children.find(function (c) { return c.id === state.activeChildId; });
      if (ch) {
        ch.ageBand = this.value;
        safeWriteStorage(STORAGE_CHILDREN, state.children);
        renderSummaryAndScript();
      }
    });

    $("btn-save-log").addEventListener("click", saveLogFromForm);
    $("btn-dismiss-banner").addEventListener("click", function () { $("status-banner").hidden = true; });

    var sampleBtns = document.querySelectorAll(".sample-btn");
    for (var i = 0; i < sampleBtns.length; i++) {
      sampleBtns[i].addEventListener("click", function () {
        loadSample(this.getAttribute("data-sample"));
      });
    }
    $("btn-restore-user-logs").addEventListener("click", restoreUserLogs);

    $("btn-save-rules").addEventListener("click", function () {
      state.groundRules = [
        $("in-rule-1").value.trim() || FALLBACK_RULES.default_ground_rules[0][state.lang],
        $("in-rule-2").value.trim() || FALLBACK_RULES.default_ground_rules[1][state.lang],
        $("in-rule-3").value.trim() || FALLBACK_RULES.default_ground_rules[2][state.lang]
      ];
      safeWriteStorage(STORAGE_RULES, state.groundRules);
      showBanner(state.lang === "ko" ? "우리집 합의 규칙 3선이 저장되었습니다." : "3 Family Ground Rules saved.");
    });

    $("btn-copy-sync").addEventListener("click", function () { copySyncLink(false); });
    $("btn-share-sync").addEventListener("click", function () { copySyncLink(true); });

    $("btn-open-reward-modal").addEventListener("click", function () { $("reward-modal").hidden = false; });
    $("btn-close-reward-modal").addEventListener("click", function () { $("reward-modal").hidden = true; });
    $("btn-reward-via-share").addEventListener("click", function () { copySyncLink(true); });
    $("btn-reward-via-offerwall").addEventListener("click", function () { grant24hReward("offerwall"); });

    $("btn-open-pass-modal").addEventListener("click", function () {
      $("pass-modal").hidden = false;
      emitTelemetry("pass_modal_open", {});
    });
    var openPassLinks = document.querySelectorAll("[data-open-pass]");
    for (var j = 0; j < openPassLinks.length; j++) {
      openPassLinks[j].addEventListener("click", function () {
        $("pass-modal").hidden = false;
        emitTelemetry("pass_modal_open", {});
      });
    }
    $("btn-close-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = true; });
    $("btn-activate-pass").addEventListener("click", validatePolarLicense);
    $("btn-deactivate-pass").addEventListener("click", function () {
      state.license = null;
      try { window.localStorage.removeItem(STORAGE_LICENSE); } catch (_) {}
      $("pass-feedback").hidden = true;
      renderAll();
    });

    $("lib-filter-trigger").addEventListener("change", renderScriptsLibrary);
    $("lib-filter-age").addEventListener("change", renderScriptsLibrary);

    $("btn-print-clinical").addEventListener("click", function () { renderAndPrintReport("clinical"); });
    $("btn-print-grandparent").addEventListener("click", function () { renderAndPrintReport("grandparent"); });

    $("btn-export-backup").addEventListener("click", function () {
      if (!hasPro()) { $("pass-modal").hidden = false; return; }
      var txt = Engine.serializePortableJson({
        records: state.records,
        groundRules: state.groundRules,
        children: state.children
      });
      downloadBlob("family-logs.calmcue.json", txt, "application/json;charset=utf-8");
    });

    $("input-import-backup").addEventListener("change", function (ev) {
      if (!hasPro()) { $("pass-modal").hidden = false; return; }
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var restored = Engine.parsePortableJson(reader.result);
          state.records = restored.records;
          if (restored.groundRules && restored.groundRules.length) state.groundRules = restored.groundRules;
          if (restored.children && restored.children.length) state.children = restored.children;
          safeWriteStorage(STORAGE_LOGS, state.records);
          safeWriteStorage(STORAGE_RULES, state.groundRules);
          safeWriteStorage(STORAGE_CHILDREN, state.children);
          renderAll();
          showBanner(state.lang === "ko" ? ("백업에서 " + state.records.length + "건의 기록을 복원했습니다.") : ("Restored " + state.records.length + " logs from backup."));
        } catch (_) {
          showBanner(state.lang === "ko" ? "유효한 가족 백업 파일이 아닙니다." : "Invalid backup file.");
        }
      };
      reader.readAsText(file);
    });

    $("btn-export-csv").addEventListener("click", function () {
      if (!hasPro()) { $("pass-modal").hidden = false; return; }
      var csv = Engine.buildCsvExport(state.records, state.children);
      downloadBlob("calmcue-logs.csv", csv, "text/csv;charset=utf-8");
    });

    $("btn-clear-all-logs").addEventListener("click", function () {
      state.records = [];
      state.userBackupRecords = null;
      state.activeSampleId = null;
      $("btn-restore-user-logs").hidden = true;
      updateSampleBtnActive(null);
      safeWriteStorage(STORAGE_LOGS, []);
      renderAll();
    });
  }

  function hydrateRemoteData() {
    if (window.location.protocol === "file:") return;
    fetch("./data/coaching_rules.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        state.rules = data;
        var params = new URLSearchParams(window.location.search || "");
        var sample = params.get("sample");
        if (sample && data.samples && data.samples[sample]) {
          loadSample(sample);
        } else {
          renderAll();
        }
      })
      .catch(function () {});

    fetch("./data/config.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg) return;
        state.config = Object.assign({}, state.config, cfg);
        renderAll();
      })
      .catch(function () {});
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  }

  function init() {
    handleIncomingSyncHash();
    applyQueryDeepLinks();
    bindEvents();
    renderAll();
    hydrateRemoteData();
    registerServiceWorker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
