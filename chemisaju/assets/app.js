(function () {
  "use strict";

  var STORAGE_LANG = "chemisaju_lang_v1";
  var STORAGE_REWARD = "chemisaju_reward_unlocked_v1";
  var STORAGE_PASS = "chemisaju_pass_v1";

  var I18N = {
    ko: {
      brand_title: "케미사주 카드",
      brand_pill: "9:16 인스타 네컷 · 링크 챌린지",
      nav_create: "케미 만들기",
      nav_group: "단톡방 매트릭스",
      nav_guide: "오행 가이드",
      pass_free: "무료 이용 중",
      pass_starter: "✓ Starter ($5)",
      pass_circle: "✓ Circle ($12)",
      btn_pass_open: "패스 잠금해제",
      hero_eyebrow: "회원가입 0% · 브라우저 단독 24절기 정밀 생일 계산",
      hero_title: "생일만 넣으면 3초 만에 완성되는 두 사람의 오행 케미 네컷 카드",
      hero_subtitle: "상대방 생일을 몰라도 비밀 초대 링크만 보내면 3초 만에 2인 궁합 카드가 완성됩니다. 회원가입·설치 0%.",
      sample_bar_label: "입력 전에 1초 만에 바로 구경해보기:",
      btn_sample_1: "💘 썸·연인 달달×밀당 케미 체험",
      btn_sample_2: "🍻 10년 지기 찐친 팩폭 케미 체험",
      btn_sample_3: "💼 동업·직장 찰떡 파트너 체험",
      step_mode_label: "1. 두 사람은 어떤 사이인가요?",
      mode_couple: "💘 썸·연인",
      mode_bestie: "🍻 찐친·친구",
      mode_work: "💼 동업·직장",
      p1_heading: "나 (Person A)",
      p1_name_label: "닉네임 (선택)",
      p1_name_ph: "예: 민지",
      p1_date_label: "생년월일 (양력)",
      p1_time_label: "태어난 시간",
      time_unknown: "태어난 시간 모름",
      p2_heading: "상대방 (Person B)",
      p2_known_btn: "상대 생일 알아요",
      p2_unknown_btn: "생일 몰라요 (링크 초대)",
      p2_name_label: "상대 닉네임 (선택)",
      p2_name_ph: "예: 현우",
      p2_date_label: "상대 생년월일 (양력)",
      p2_time_label: "상대 태어난 시간",
      p2_invite_hint: "상대방 생일을 몰라도 괜찮아요! 아래 버튼을 눌러 비밀 초대 링크를 보내면 상대방이 직접 생일을 입력해 2인 케미를 완성합니다.",
      btn_calculate: "✨ 3초 만에 오행 케미 카드 만들기",
      btn_reveal_reply: "💘 케미 결과 바로 확인하기",
      btn_create_challenge: "💌 상대 생일 몰라요 — 비밀 챌린지 링크 만들기",
      challenge_share_title: "💌 비밀 케미 챌린지 링크가 준비되었어요!",
      btn_copy_challenge: "🔗 초대 링크 복사하기",
      btn_native_challenge: "📲 카톡·문자로 바로 보내기",
      privacy_badge: "🔒 생년월일과 결과는 내 브라우저 안에서만 100% 계산되며 서버로 절대 전송·저장되지 않습니다 (No Login · Zero Server)",
      balance_heading: "두 사람의 오행 에너지 밸런스",
      tiki_heading: "재치 만점 티키타카 역할 배지",
      btn_copy_summary: "💬 단톡방용 3줄 요약 텍스트 복사",
      btn_reply_challenge: "↩️ 완성된 케미 결과 답장 보내기",
      deep_heading: "심화 케미 리포트 3종",
      tease_1_title: "① 갈등 트리거 3선 & 화해 치트키",
      tease_1_desc: "두 사람이 가장 서운해하는 말투 패턴과 30초 화해 주문이 잠겨 있습니다.",
      tease_2_title: "② 2026~2027 월별 케미 흐름 (24개월)",
      tease_2_desc: "고백·여행·공동 프로젝트 타이밍이 가장 좋은 황금 달력을 확인하세요.",
      tease_3_title: "③ 최대 5인 단톡방·모임 케미 매트릭스",
      tease_3_desc: "우리 모임에서 제일 잘 맞는 찰떡 페어와 시한폭탄 페어를 한눈에 비교합니다.",
      reward_gate_title: "🎁 스폰서 안내 확인 또는 친구 공유로 3종 모두 무료 열기",
      btn_unlock_offerwall: "🎁 짧은 스폰서 안내 보고 심화 3종 무료 열기",
      btn_unlock_share: "💌 친구에게 챌린지/결과 공유하고 즉시 무료 열기",
      btn_open_pass_gate: "광고 없이 소장 · 6종 테마 & A4 리포트 ($5~)",
      unlocked_badge: "✓ 심화 3종 잠금 해제 완료",
      btn_print_report: "🖨️ A4 커플·찐친 케미북 인쇄",
      conflict_heading: "① 갈등 트리거 3선 & 화해 치트키",
      flow_heading: "② 2026~2027 월별 케미 흐름",
      card_panel_heading: "9:16 네컷 케미 영수증 카드",
      theme_label: "카드 테마 선택 (5종 커스텀은 Starter 패스 포함)",
      custom_note_label: "기념일·한줄 각인 문구 (선택)",
      custom_note_ph: "예: 2026.05.18 우리의 첫 케미 기록",
      btn_download_png: "📸 9:16 네컷 케미 영수증 PNG 저장",
      btn_share_png: "📲 인스타·카톡으로 카드 바로 공유",
      group_heading: "③ 단톡방·동아리·팀 케미 매트릭스",
      group_limit_free: "보상 해금 5인 / 팀 패스 12인",
      group_limit_5: "최대 5인 활성화됨",
      group_limit_12: "최대 12인 팀 패스 활성화됨",
      group_subtitle: "모임 멤버들의 생일을 추가하면 모든 짝꿍 조합 점수와 환상의 찰떡 페어, 최적 2인 조 편성을 한눈에 계산합니다.",
      group_locked_text: "🔒 단톡방 매트릭스는 위 [심화 3종 무료 열기] 완료 시 최대 5명, 팀 패스($12) 시 최대 12명 + 최적 조 편성까지 열립니다.",
      group_name_ph: "멤버 이름 (예: 수진)",
      group_time_unknown: "시간 모름",
      btn_add_member: "+ 멤버 추가",
      btn_load_group_sample: "👥 4인 동아리·팀 케미 샘플 채우기",
      btn_export_csv: "📊 모임 궁합표 CSV 저장 (팀 패스)",
      btn_print_group: "🖨️ A4 조 편성 리포트 인쇄 (팀 패스)",
      affiliate_heading: "우리 케미에 딱 맞는 선물·데이트 큐레이션",
      affiliate_disclosure: "파트너 제휴 안내 · 오행 케미 점수와 무료 결과에는 어떤 광고·협찬도 반영되지 않습니다.",
      affiliate_rec: "케미 추천",
      guide_heading: "오행 에너지 궁합 & 상황별 가이드",
      guide_subtitle: "궁금한 오행 조합이나 연애·직장·K-사주 가이드를 바로 확인해 보세요.",
      offerwall_title: "🎁 무료 심화 열람권 — 파트너 스포트라이트",
      offerwall_desc: "잠시 후 ① 갈등 트리거 3선 & 화해 치트키, ② 2026~2027 월별 케미 흐름, ③ 최대 5인 단톡방 매트릭스가 모두 무료로 열립니다.",
      offerwall_wait_tpl: "{sec}초 후 무료 열람 버튼이 활성화됩니다...",
      offerwall_ready: "준비 완료! 아래 버튼을 눌러 심화 3종 리포트를 열어보세요.",
      btn_offerwall_done: "심화 케미 리포트 지금 열기",
      pass_modal_title: "내 기기에서 패스 번호로 바로 잠금 해제",
      pass_modal_sub: "회원가입·앱 설치 없이 1회 구매로 브라우저에서 즉시 소장하세요. 이메일로 받은 패스 번호를 아래에 붙여넣으면 됩니다.",
      tbl_feat: "혜택",
      tbl_free: "무료 ($0)",
      tbl_starter: "Starter ($5)",
      tbl_team: "Circle ($12)",
      tbl_r1: "2인 케미 점수 + 9:16 기본 영수증 + 챌린지 링크",
      tbl_r2: "광고 제거 + 6종 카드 테마 + 이름/기념일 각인 + A4 인쇄",
      tbl_r3: "최대 12인 단톡방 전수 매트릭스 + 최적 2인 조 편성 + CSV",
      btn_buy_starter: "Starter 커플·찐친 패스 ($5)",
      btn_buy_circle: "Circle & 팀 파티 패스 ($12)",
      pass_code_label: "이미 패스 번호가 있다면 아래에 입력해 주세요:",
      btn_activate_pass: "패스 번호로 잠금 해제",
      btn_deactivate_pass: "패스 해제",
      pass_empty_err: "패스 번호를 먼저 입력해 주세요.",
      pass_fail_err: "유효하지 않거나 확인할 수 없는 패스 번호입니다. 오타가 없는지 확인해 주세요.",
      pass_ok_starter: "Starter 패스가 잠금 해제되었습니다! 6종 테마와 A4 인쇄를 이용하실 수 있습니다.",
      pass_ok_circle: "Circle & 팀 패스가 잠금 해제되었습니다! 최대 12인 매트릭스와 최적 조 편성을 이용하실 수 있습니다.",
      pass_cleared: "이 기기에서 패스가 해제되었습니다.",
      footer_legal: "본 서비스는 동양 오행·만세력 프레임워크 기반의 문화·성격·오락 큐레이션 도구이며 의학·심리·법률적 진단이 아닙니다. 타인과의 무작위 실시간 채팅 기능은 제공하지 않으며 지인 간 자발적 링크 공유로만 작동합니다.",
      challenge_banner_tpl: "💌 {name}님이 케미 챌린지를 보냈어요! 내 생일만 입력하면 3초 만에 두 사람의 오행 케미 카드가 완성됩니다.",
      challenge_meta_tpl: "{name}님의 기본 에너지: {el} ({arch})",
      completed_banner_tpl: "🎉 {p2}님이 케미 챌린지에 답장했어요! 완성된 2인 오행 케미 카드입니다.",
      completed_meta_tpl: "{p1} × {p2} · 나만의 케미를 새로 보려면 아래에서 생일을 입력하거나 샘플을 눌러보세요.",
      toast_sample_1: "썸·연인 달달×밀당 케미 샘플을 불러왔습니다!",
      toast_sample_2: "10년 지기 찐친 팩폭 케미 샘플을 불러왔습니다!",
      toast_sample_3: "동업·직장 찰떡 파트너 케미 샘플을 불러왔습니다!",
      toast_challenge_created: "비밀 챌린지 링크가 생성되었습니다. 친구나 썸남·썸녀에게 보내보세요!",
      toast_link_copied: "비밀 챌린지 링크를 클립보드에 복사했습니다!",
      toast_reply_copied: "완성된 케미 답장 링크를 복사했습니다! 상대에게 보내보세요.",
      toast_summary_copied: "단톡방용 3줄 요약 텍스트를 복사했습니다!",
      toast_png_saved: "9:16 네컷 케미 영수증 PNG를 저장했습니다!",
      toast_reward_unlocked: "축하합니다! 심화 3종 리포트와 최대 5인 단톡방 매트릭스가 무료로 열렸습니다.",
      toast_theme_locked: "해당 커스텀 테마는 Starter($5) 패스 소장 시 PNG 저장에 적용됩니다. (미리보기 가능)",
      toast_note_locked: "기념일 각인 문구는 Starter($5) 패스 소장 시 PNG 파일에 함께 저장됩니다.",
      toast_group_need_unlock: "먼저 위 [심화 3종 무료 열기]를 완료하거나 패스를 활성화해 주세요.",
      toast_group_limit: "현재 이용 등급의 최대 인원({max}명)에 도달했습니다.",
      toast_pro_required: "최적 조 편성·CSV 내보내기·12인 리포트는 Circle & 팀 패스($12) 전용 기능입니다.",
      toast_invalid_date: "올바른 생년월일(1940~2025년)을 입력해 주세요."
    },
    en: {
      brand_title: "ChemiSaju Card",
      brand_pill: "9:16 Story Card · Link Challenge",
      nav_create: "Create Card",
      nav_group: "Group Matrix",
      nav_guide: "Elements Guide",
      pass_free: "Free",
      pass_starter: "✓ Starter ($5)",
      pass_circle: "✓ Circle ($12)",
      btn_pass_open: "Unlock Pass",
      hero_eyebrow: "Zero Sign-Up · 24-Season Solar Birthday Engine in Browser",
      hero_title: "Instant Five-Elements Chemistry & 9:16 Story Card in 3 Seconds",
      hero_subtitle: "Don't know their birthday yet? Send a secret invite link and unlock your 2-person chemistry card the moment they enter theirs.",
      sample_bar_label: "Try a real chemistry card in 1 second:",
      btn_sample_1: "💘 Crush & Couple Sweet-Spark Sample",
      btn_sample_2: "🍻 10-Yr Bestie Roast & Vibe Sample",
      btn_sample_3: "💼 Co-Founder & Work Partner Sample",
      step_mode_label: "1. What is your connection?",
      mode_couple: "💘 Crush / Couple",
      mode_bestie: "🍻 Bestie / Friend",
      mode_work: "💼 Work / Partner",
      p1_heading: "Me (Person A)",
      p1_name_label: "Nickname (optional)",
      p1_name_ph: "e.g. Minji",
      p1_date_label: "Birthday (Solar)",
      p1_time_label: "Birth Time",
      time_unknown: "Time Unknown",
      p2_heading: "Partner / Friend (Person B)",
      p2_known_btn: "I Know Their Birthday",
      p2_unknown_btn: "Don't Know (Send Link)",
      p2_name_label: "Their Nickname (optional)",
      p2_name_ph: "e.g. Alex",
      p2_date_label: "Their Birthday (Solar)",
      p2_time_label: "Their Birth Time",
      p2_invite_hint: "Don't know their birthday? Generate a secret invite link below—the moment they enter theirs, both of you see the 2-person chemistry card.",
      btn_calculate: "✨ Create Chemistry Card in 3s",
      btn_reveal_reply: "💘 Reveal Our Chemistry",
      btn_create_challenge: "💌 Don't Know Their Birthday — Send Invite Link",
      challenge_share_title: "💌 Your Secret Chemistry Invite Link Is Ready!",
      btn_copy_challenge: "🔗 Copy Invite Link",
      btn_native_challenge: "📲 Share via Message",
      privacy_badge: "🔒 Birthdays and results are calculated 100% inside your browser and never sent to or stored on any server (No Login · Zero Server).",
      balance_heading: "Five-Elements Energy Balance",
      tiki_heading: "Tiki-Taka Role Badges",
      btn_copy_summary: "💬 Copy 3-Line Group Chat Summary",
      btn_reply_challenge: "↩️ Send Completed Card Back as Reply",
      deep_heading: "3 Deep Chemistry Insights",
      tease_1_title: "① 3 Friction Triggers & Cheat Keys",
      tease_1_desc: "Discover the exact pacing triggers and 30-second reset phrases for your duo.",
      tease_2_title: "② 2026–2027 Monthly Chemistry Flow",
      tease_2_desc: "See your 24-month relationship calendar for trips, dates, and teamwork peaks.",
      tease_3_title: "③ Up to 5-Person Group Matrix",
      tease_3_desc: "Compare every pair in your friend circle or team in one instant matrix.",
      reward_gate_title: "🎁 Unlock All 3 Deep Insights Free via Preview or Share",
      btn_unlock_offerwall: "🎁 Unlock All 3 Deep Insights Free",
      btn_unlock_share: "💌 Share Link or Card to Unlock Free",
      btn_open_pass_gate: "Go Ad-Free + 6 Themes & A4 Print ($5+)",
      unlocked_badge: "✓ All 3 Deep Insights Unlocked",
      btn_print_report: "🖨️ Print A4 Couple / Bestie Book",
      conflict_heading: "① 3 Friction Triggers & Cheat Keys",
      flow_heading: "② 2026–2027 Monthly Chemistry Flow",
      card_panel_heading: "9:16 Story Receipt Card",
      theme_label: "Card Theme (5 custom themes included in Starter Pass)",
      custom_note_label: "Custom Note / Anniversary Engraving (optional)",
      custom_note_ph: "e.g. 2026.05.18 Our First Chemi Card",
      btn_download_png: "📸 Save 9:16 Story Card PNG",
      btn_share_png: "📲 Share Story Card Directly",
      group_heading: "③ Group, Club & Team Chemistry Matrix",
      group_limit_free: "Rewarded: 5 ppl / Circle Pass: 12 ppl",
      group_limit_5: "Up to 5 Members Unlocked",
      group_limit_12: "Up to 12 Members Team Pass Active",
      group_subtitle: "Add group members to see every pair score, your top harmony match, and optimal 2-person team pairings.",
      group_locked_text: "🔒 Unlock up to 5 members free via Deep Insights above, or upgrade to Circle Pass ($12) for 12 members + optimal pairing.",
      group_name_ph: "Name (e.g. Jordan)",
      group_time_unknown: "Time Unknown",
      btn_add_member: "+ Add Member",
      btn_load_group_sample: "👥 Load 4-Person Club Sample",
      btn_export_csv: "📊 Save Group Table CSV (Circle Pass)",
      btn_print_group: "🖨️ Print A4 Pairings Report (Circle Pass)",
      affiliate_heading: "Curated Gifts & Experiences for Your Vibe",
      affiliate_disclosure: "Partner Links · Our Five-Elements chemistry scores never accept paid placements or sponsorships.",
      affiliate_rec: "Vibe Match",
      guide_heading: "Five-Elements Guides & Use Cases",
      guide_subtitle: "Explore K-Saju elemental pairings and relationship playbooks.",
      offerwall_title: "🎁 Free Deep Unlock — Partner Spotlight",
      offerwall_desc: "Unlock 3 Friction Triggers & Cheat Keys, 2026–2027 Monthly Calendar, and 5-Person Group Matrix right after this brief preview.",
      offerwall_wait_tpl: "Unlocking in {sec}s...",
      offerwall_ready: "Ready! Tap below to open all 3 deep insights.",
      btn_offerwall_done: "Open Deep Chemistry Insights Now",
      pass_modal_title: "Unlock Instantly on Your Device with Pass Code",
      pass_modal_sub: "One-time purchase with zero sign-up. Paste the pass code from your email receipt right here in your browser.",
      tbl_feat: "Feature",
      tbl_free: "Free ($0)",
      tbl_starter: "Starter ($5)",
      tbl_team: "Circle ($12)",
      tbl_r1: "2-Person Score + 9:16 Receipt PNG + Invite Link",
      tbl_r2: "Ad-Free + 6 Card Themes + Engraving + A4 Print",
      tbl_r3: "Up to 12-Member Matrix + Optimal Pairs + CSV",
      btn_buy_starter: "Get Starter Couple/Bestie Pass ($5)",
      btn_buy_circle: "Get Circle & Team Party Pass ($12)",
      pass_code_label: "Already have a pass code? Paste it below:",
      btn_activate_pass: "Unlock with Pass Code",
      btn_deactivate_pass: "Remove Pass",
      pass_empty_err: "Please paste your pass code first.",
      pass_fail_err: "Could not verify that pass code. Please check the characters and try again.",
      pass_ok_starter: "Starter Pass unlocked! All 6 themes and A4 print reports are ready.",
      pass_ok_circle: "Circle & Team Pass unlocked! Up to 12 members and optimal pairing are ready.",
      pass_cleared: "Pass removed from this browser.",
      footer_legal: "This service is a cultural, personality, and entertainment curation tool based on the Eastern Five Elements framework—not a medical, psychological, or legal diagnosis. It provides zero unauthenticated random chat with strangers and operates strictly via user-initiated link sharing.",
      challenge_banner_tpl: "💌 {name} sent you a Chemistry Challenge! Enter only your birthday to reveal your 2-person card in 3 seconds.",
      challenge_meta_tpl: "{name}'s Core Energy: {el} ({arch})",
      completed_banner_tpl: "🎉 {p2} replied to your Chemistry Challenge! Here is your completed 2-person card.",
      completed_meta_tpl: "{p1} × {p2} · Enter new birthdays below or tap a sample anytime to try another duo.",
      toast_sample_1: "Loaded Crush & Couple Sweet-Spark sample!",
      toast_sample_2: "Loaded 10-Yr Bestie Roast & Vibe sample!",
      toast_sample_3: "Loaded Co-Founder & Work Partner sample!",
      toast_challenge_created: "Secret invite link created! Send it to your crush, friend, or teammate.",
      toast_link_copied: "Secret invite link copied to clipboard!",
      toast_reply_copied: "Completed reply card link copied! Send it back to them.",
      toast_summary_copied: "3-line chat summary copied to clipboard!",
      toast_png_saved: "Saved 9:16 story receipt PNG to your device!",
      toast_reward_unlocked: "Unlocked! All 3 deep insights and the 5-person group matrix are now open.",
      toast_theme_locked: "Custom themes save with Starter Pass ($5). Previewing live right now!",
      toast_note_locked: "Custom engraving notes save to PNG with Starter Pass ($5).",
      toast_group_need_unlock: "Unlock Deep Insights above or activate a Pass first.",
      toast_group_limit: "Reached the member limit ({max}) for your current access tier.",
      toast_pro_required: "Optimal 2-person pairing & CSV export require Circle & Team Pass ($12).",
      toast_invalid_date: "Please enter a valid birthday (1940–2025)."
    }
  };

  var state = {
    lang: "ko",
    relationMode: "couple",
    p2Mode: "known", // known | unknown
    replyInvite: null, // decoded #p1= profile when recipient opens invite
    completedReply: null, // { p1, p2 } when #p1=...&p2=... completed reply is opened
    lastResult: null,
    selectedTheme: "classic_receipt",
    rewardUnlocked: false,
    passInfo: null, // { tier: 'starter' | 'circle', keyLast4, validatedAt }
    config: null,
    groupMembers: [],
    offerwallTimer: null,
    toastTimer: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.ko;
    return dict[key] || I18N.ko[key] || key;
  }

  function trackEvent(eventName, payload) {
    var detail = Object.assign({ pipeline: "chemisaju", event: eventName }, payload || {});
    try {
      if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
        window.AutoMintTelemetry.track(eventName, detail);
      }
    } catch (_e) {}
    try {
      window.dispatchEvent(new CustomEvent("chemisaju:telemetry", { detail: detail }));
    } catch (_e2) {}
  }

  function safeReadStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function safeWriteStorage(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_e) {}
  }

  function showToast(msg) {
    var toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function getPassTier() {
    if (!state.passInfo) return "free";
    return state.passInfo.tier === "circle" ? "circle" : "starter";
  }

  function isDeepUnlocked() {
    return state.rewardUnlocked || getPassTier() !== "free";
  }

  function parseHashParams() {
    var hash = String(window.location.hash || "").replace(/^#/, "");
    var out = {};
    if (!hash) return out;
    hash.split("&").forEach(function (part) {
      var idx = part.indexOf("=");
      if (idx > 0) {
        out[part.slice(0, idx)] = part.slice(idx + 1);
      }
    });
    return out;
  }

  function detectInitialLang(hashParams) {
    var params = new URLSearchParams(window.location.search);
    var qLang = params.get("lang");
    if (qLang === "ko" || qLang === "en") return qLang;

    var path = String(window.location.pathname || "").toLowerCase();
    if (path.indexOf("/en/") !== -1) return "en";
    if (path.indexOf("/ko/") !== -1) return "ko";

    if (hashParams && hashParams.p1 && window.ChemistryEngine) {
      var decoded = window.ChemistryEngine.decodePersonPayload(hashParams.p1);
      if (decoded && (decoded.lang === "ko" || decoded.lang === "en")) return decoded.lang;
    }

    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_e) {}

    var navLang = String((navigator && navigator.language) || "ko").toLowerCase();
    return navLang.indexOf("ko") === 0 ? "ko" : "en";
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    var map = {
      "brand-title": "brand_title",
      "brand-pill": "brand_pill",
      "nav-create": "nav_create",
      "nav-group": "nav_group",
      "nav-guide": "nav_guide",
      "btn-open-pass-modal": "btn_pass_open",
      "hero-eyebrow": "hero_eyebrow",
      "hero-title": "hero_title",
      "hero-subtitle": "hero_subtitle",
      "sample-bar-label": "sample_bar_label",
      "btn-sample-1": "btn_sample_1",
      "btn-sample-2": "btn_sample_2",
      "btn-sample-3": "btn_sample_3",
      "step-mode-label": "step_mode_label",
      "p1-heading": "p1_heading",
      "p1-name-label": "p1_name_label",
      "p1-date-label": "p1_date_label",
      "p1-time-label": "p1_time_label",
      "p1-time-unknown-txt": "time_unknown",
      "p2-heading": "p2_heading",
      "btn-p2-known": "p2_known_btn",
      "btn-p2-unknown": "p2_unknown_btn",
      "p2-name-label": "p2_name_label",
      "p2-date-label": "p2_date_label",
      "p2-time-label": "p2_time_label",
      "p2-time-unknown-txt": "time_unknown",
      "p2-invite-hint-text": "p2_invite_hint",
      "btn-create-challenge": "btn_create_challenge",
      "challenge-share-title": "challenge_share_title",
      "btn-copy-challenge-link": "btn_copy_challenge",
      "btn-native-challenge-share": "btn_native_challenge",
      "privacy-badge": "privacy_badge",
      "balance-heading": "balance_heading",
      "tiki-heading": "tiki_heading",
      "btn-copy-summary-text": "btn_copy_summary",
      "btn-reply-challenge": "btn_reply_challenge",
      "deep-heading": "deep_heading",
      "tease-1-title": "tease_1_title",
      "tease-1-desc": "tease_1_desc",
      "tease-2-title": "tease_2_title",
      "tease-2-desc": "tease_2_desc",
      "tease-3-title": "tease_3_title",
      "tease-3-desc": "tease_3_desc",
      "reward-gate-title": "reward_gate_title",
      "btn-unlock-offerwall": "btn_unlock_offerwall",
      "btn-unlock-share": "btn_unlock_share",
      "btn-open-pass-from-gate": "btn_open_pass_gate",
      "unlocked-badge": "unlocked_badge",
      "btn-print-report": "btn_print_report",
      "conflict-heading": "conflict_heading",
      "flow-heading": "flow_heading",
      "card-panel-heading": "card_panel_heading",
      "theme-label": "theme_label",
      "custom-note-label": "custom_note_label",
      "btn-download-png": "btn_download_png",
      "btn-share-png": "btn_share_png",
      "group-heading": "group_heading",
      "group-subtitle": "group_subtitle",
      "group-locked-text": "group_locked_text",
      "group-time-unknown-txt": "group_time_unknown",
      "btn-add-group-member": "btn_add_member",
      "btn-load-group-sample": "btn_load_group_sample",
      "btn-export-group-csv": "btn_export_csv",
      "btn-print-group-pdf": "btn_print_group",
      "affiliate-heading": "affiliate_heading",
      "affiliate-disclosure": "affiliate_disclosure",
      "guide-heading": "guide_heading",
      "guide-subtitle": "guide_subtitle",
      "offerwall-title": "offerwall_title",
      "offerwall-desc": "offerwall_desc",
      "btn-offerwall-complete": "btn_offerwall_done",
      "pass-modal-title": "pass_modal_title",
      "pass-modal-sub": "pass_modal_sub",
      "tbl-col-feat": "tbl_feat",
      "tbl-col-free": "tbl_free",
      "tbl-col-starter": "tbl_starter",
      "tbl-col-team": "tbl_team",
      "tbl-r1": "tbl_r1",
      "tbl-r2": "tbl_r2",
      "tbl-r3": "tbl_r3",
      "btn-buy-starter-pass": "btn_buy_starter",
      "btn-buy-circle-pass": "btn_buy_circle",
      "pass-code-label": "pass_code_label",
      "btn-activate-pass": "btn_activate_pass",
      "btn-deactivate-pass": "btn_deactivate_pass",
      "footer-legal-notice": "footer_legal"
    };

    Object.keys(map).forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = t(map[id]);
    });

    if ($("p1-name")) $("p1-name").placeholder = t("p1_name_ph");
    if ($("p2-name")) $("p2-name").placeholder = t("p2_name_ph");
    if ($("custom-note-input")) $("custom-note-input").placeholder = t("custom_note_ph");
    if ($("group-member-name")) $("group-member-name").placeholder = t("group_name_ph");
    if ($("lang-toggle")) $("lang-toggle").textContent = state.lang === "ko" ? "KR | EN" : "EN | KR";

    var modeBtns = document.querySelectorAll("#relation-mode-pills [data-mode]");
    for (var i = 0; i < modeBtns.length; i++) {
      var m = modeBtns[i].getAttribute("data-mode");
      modeBtns[i].textContent = t("mode_" + m);
    }

    var calcBtn = $("btn-calculate-chemi");
    if (calcBtn) {
      calcBtn.textContent = state.replyInvite ? t("btn_reveal_reply") : t("btn_calculate");
    }

    renderPassStatus();
    renderChallengeBanner();
    renderThemeSelector();
    if (state.lastResult) {
      renderResult(state.lastResult);
    }
    renderAffiliates();
    renderGroupMatrix();
  }

  function renderPassStatus() {
    var pill = $("pass-status-pill");
    var tier = getPassTier();
    if (pill) {
      pill.classList.toggle("is-active", tier !== "free");
      pill.textContent = tier === "circle" ? t("pass_circle") : (tier === "starter" ? t("pass_starter") : t("pass_free"));
    }
    var deact = $("btn-deactivate-pass");
    if (deact) deact.hidden = tier === "free";

    var limitPill = $("group-limit-pill");
    if (limitPill) {
      limitPill.textContent = tier === "circle"
        ? t("group_limit_12")
        : (isDeepUnlocked() ? t("group_limit_5") : t("group_limit_free"));
      limitPill.classList.toggle("is-active", isDeepUnlocked());
    }
    var lockNotice = $("group-locked-notice");
    if (lockNotice) lockNotice.hidden = isDeepUnlocked();
  }

  function renderChallengeBanner() {
    var banner = $("challenge-banner");
    if (!banner) return;
    if (state.completedReply) {
      $("challenge-banner-text").textContent = t("completed_banner_tpl")
        .replace("{p2}", state.completedReply.p2.label);
      $("challenge-banner-meta").textContent = t("completed_meta_tpl")
        .replace("{p1}", state.completedReply.p1.label)
        .replace("{p2}", state.completedReply.p2.label);
      banner.hidden = false;
      return;
    }
    if (!state.replyInvite) {
      banner.hidden = true;
      return;
    }
    var p1 = state.replyInvite.profile;
    var elMeta = window.ChemistryEngine.ELEMENT_META[p1.dayEl];
    var elLabel = state.lang === "ko" ? elMeta.ko : elMeta.en;
    var archLabel = state.lang === "ko" ? p1.archetype.ko : p1.archetype.en;

    $("challenge-banner-text").textContent = t("challenge_banner_tpl").replace("{name}", p1.label);
    $("challenge-banner-meta").textContent = t("challenge_meta_tpl")
      .replace("{name}", p1.label)
      .replace("{el}", elMeta.emoji + " " + elLabel)
      .replace("{arch}", archLabel);
    banner.hidden = false;
  }

  function setRelationMode(mode) {
    state.relationMode = mode === "bestie" ? "bestie" : (mode === "work" ? "work" : "couple");
    var btns = document.querySelectorAll("#relation-mode-pills [data-mode]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-mode") === state.relationMode);
    }
  }

  function setP2Mode(mode) {
    state.p2Mode = mode === "unknown" ? "unknown" : "known";
    var isUnknown = state.p2Mode === "unknown";
    if ($("btn-p2-known")) $("btn-p2-known").classList.toggle("is-active", !isUnknown);
    if ($("btn-p2-unknown")) $("btn-p2-unknown").classList.toggle("is-active", isUnknown);
    if ($("p2-known-fields")) $("p2-known-fields").hidden = isUnknown;
    if ($("p2-invite-hint")) $("p2-invite-hint").hidden = !isUnknown;
    if ($("btn-calculate-chemi")) $("btn-calculate-chemi").hidden = isUnknown;
    if ($("btn-create-challenge")) $("btn-create-challenge").hidden = !isUnknown;
    if (!isUnknown && $("challenge-share-box")) $("challenge-share-box").hidden = true;
  }

  function readPersonFromForm(prefix, fallbackName) {
    var nameEl = $(prefix + "-name");
    var dateEl = $(prefix + "-date");
    var timeEl = $(prefix + "-time");
    var unkEl = $(prefix + "-time-unknown");
    var label = (nameEl && nameEl.value ? nameEl.value : "").trim() || fallbackName;
    var dateStr = dateEl ? dateEl.value : "";
    var timeStr = timeEl ? timeEl.value : "12:00";
    var timeUnknown = unkEl ? unkEl.checked : true;
    return window.ChemistryEngine.buildPersonProfile(
      { date: dateStr, time: timeStr, timeUnknown: timeUnknown },
      label
    );
  }

  function renderThemeSelector() {
    var wrap = $("canvas-theme-selector");
    if (!wrap || !window.ChemistryEngine) return;
    var themes = window.ChemistryEngine.CARD_THEMES;
    var unlockedAll = getPassTier() !== "free";
    wrap.innerHTML = "";
    themes.forEach(function (th) {
      var btn = document.createElement("button");
      btn.type = "button";
      var locked = !th.free && !unlockedAll;
      btn.className = "theme-chip" + (state.selectedTheme === th.id ? " is-active" : "") + (locked ? " is-locked" : "");
      var labelSpan = document.createElement("span");
      labelSpan.textContent = state.lang === "ko" ? th.nameKo : th.nameEn;
      var tagSpan = document.createElement("span");
      tagSpan.textContent = locked ? "🔒" : "✓";
      btn.appendChild(labelSpan);
      btn.appendChild(tagSpan);
      btn.addEventListener("click", function () {
        state.selectedTheme = th.id;
        renderThemeSelector();
        if (state.lastResult) {
          var note = ($("custom-note-input") && $("custom-note-input").value) || "";
          window.ChemistryEngine.renderChemistryCardCanvas($("chemistry-canvas"), state.lastResult, state.selectedTheme, state.lang, note);
        }
        if (locked) {
          showToast(t("toast_theme_locked"));
        }
      });
      wrap.appendChild(btn);
    });
  }

  function renderResult(result) {
    state.lastResult = result;
    var isKo = state.lang === "ko";
    var CE = window.ChemistryEngine;

    if ($("score-value")) $("score-value").textContent = String(result.score);
    if ($("score-meter-fill")) $("score-meter-fill").style.width = result.score + "%";
    if ($("verdict-pill")) $("verdict-pill").textContent = isKo ? result.verdict.ko : result.verdict.en;

    // 5-Element Balance Dual Bars
    var elWrap = $("elements-balance-list");
    if (elWrap) {
      elWrap.innerHTML = "";
      CE.ELEMENTS.forEach(function (el) {
        var meta = CE.ELEMENT_META[el];
        var pctA = result.personA.elementPct[el] || 0;
        var pctB = result.personB.elementPct[el] || 0;
        var avg = Math.max(4, Math.round((pctA + pctB) / 2));

        var row = document.createElement("div");
        row.className = "el-row";

        var lbl = document.createElement("span");
        lbl.className = "el-label";
        lbl.textContent = meta.emoji + " " + (isKo ? meta.ko : meta.en);

        var track = document.createElement("div");
        track.className = "el-bar-track";
        var fill = document.createElement("div");
        fill.className = "el-bar-fill";
        fill.style.width = avg + "%";
        fill.style.backgroundColor = meta.color;
        track.appendChild(fill);

        var pct = document.createElement("span");
        pct.className = "pct-value";
        pct.textContent = pctA + "% / " + pctB + "%";

        row.appendChild(lbl);
        row.appendChild(track);
        row.appendChild(pct);
        elWrap.appendChild(row);
      });
    }

    // Tiki-Taka Badges
    var badgeWrap = $("tiki-taka-badges");
    if (badgeWrap) {
      badgeWrap.innerHTML = "";
      result.tikiTakaBadges.forEach(function (b) {
        var sp = document.createElement("span");
        sp.className = "tiki-badge tone-" + (b.tone || "rose");
        sp.textContent = isKo ? b.ko : b.en;
        badgeWrap.appendChild(sp);
      });
    }

    // 3-line story
    var storyList = $("story-lines-list");
    if (storyList) {
      storyList.innerHTML = "";
      var lines = isKo ? result.storyLines.ko : result.storyLines.en;
      lines.forEach(function (ln) {
        var li = document.createElement("li");
        li.textContent = ln;
        storyList.appendChild(li);
      });
    }

    if ($("btn-reply-challenge")) {
      $("btn-reply-challenge").hidden = !state.replyInvite;
    }

    // Deep Insights (Locked vs Unlocked)
    var unlocked = isDeepUnlocked();
    if ($("locked-tease-grid")) $("locked-tease-grid").hidden = unlocked;
    if ($("reward-unlock-card")) $("reward-unlock-card").hidden = unlocked;
    if ($("unlocked-insights-wrap")) $("unlocked-insights-wrap").hidden = !unlocked;

    if (unlocked) {
      var trigWrap = $("conflict-triggers-list");
      if (trigWrap) {
        trigWrap.innerHTML = "";
        result.conflictTriggers.forEach(function (c) {
          var box = document.createElement("div");
          box.className = "insight-item";
          var title = document.createElement("strong");
          title.textContent = isKo ? c.titleKo : c.titleEn;
          var p = document.createElement("p");
          p.style.margin = "6px 0 0";
          p.textContent = isKo ? c.triggerKo : c.triggerEn;
          var cheat = document.createElement("p");
          cheat.className = "cheat-line";
          cheat.textContent = isKo ? c.cheatKo : c.cheatEn;
          box.appendChild(title);
          box.appendChild(p);
          box.appendChild(cheat);
          trigWrap.appendChild(box);
        });
      }

      var flowWrap = $("monthly-flow-grid");
      if (flowWrap) {
        flowWrap.innerHTML = "";
        result.monthlyFlow.forEach(function (row) {
          var cell = document.createElement("div");
          cell.className = "flow-cell";
          var top = document.createElement("div");
          top.className = "flow-cell-top";
          var ym = document.createElement("span");
          ym.textContent = row.ym;
          var sc = document.createElement("span");
          sc.className = "flow-score";
          sc.textContent = row.score + (isKo ? "점" : "pt");
          top.appendChild(ym);
          top.appendChild(sc);

          var kw = document.createElement("p");
          kw.className = "flow-kw";
          kw.textContent = isKo ? row.kwKo : row.kwEn;

          var tip = document.createElement("p");
          tip.className = "flow-tip";
          tip.textContent = isKo ? row.tipKo : row.tipEn;

          cell.appendChild(top);
          cell.appendChild(kw);
          cell.appendChild(tip);
          flowWrap.appendChild(cell);
        });
      }
    }

    // Render 1080x1920 9:16 Story Card Canvas
    var note = ($("custom-note-input") && $("custom-note-input").value) || "";
    CE.renderChemistryCardCanvas($("chemistry-canvas"), result, state.selectedTheme, state.lang, note);

    renderAffiliates();
    renderPrintableSheet(result);
  }

  function renderPrintableSheet(result) {
    var sheet = $("print-chemistry-sheet");
    if (!sheet || !result) return;
    var isKo = state.lang === "ko";
    var html = [];
    html.push('<div class="print-card">');
    html.push("<h1>ChemiSaju Card — " + escapeHtml(result.personA.label) + " × " + escapeHtml(result.personB.label) + " (" + result.score + "/100)</h1>");
    html.push("<p><strong>" + escapeHtml(isKo ? result.verdict.ko : result.verdict.en) + "</strong></p>");
    html.push("<ul>");
    (isKo ? result.storyLines.ko : result.storyLines.en).forEach(function (ln) {
      html.push("<li>" + escapeHtml(ln) + "</li>");
    });
    html.push("</ul></div>");

    html.push('<div class="print-card"><h2>' + escapeHtml(t("conflict_heading")) + "</h2>");
    result.conflictTriggers.forEach(function (c) {
      html.push("<p><strong>" + escapeHtml(isKo ? c.titleKo : c.titleEn) + "</strong><br>" + escapeHtml(isKo ? c.triggerKo : c.triggerEn) + "<br><em>" + escapeHtml(isKo ? c.cheatKo : c.cheatEn) + "</em></p>");
    });
    html.push("</div>");

    html.push('<div class="print-card"><h2>' + escapeHtml(t("flow_heading")) + '</h2><div class="print-grid">');
    result.monthlyFlow.forEach(function (m) {
      html.push("<div><strong>" + escapeHtml(m.ym) + " (" + m.score + ")</strong><br><small>" + escapeHtml(isKo ? m.kwKo : m.kwEn) + "</small></div>");
    });
    html.push("</div></div>");

    if (getPassTier() === "circle" && state.groupMembers.length >= 2) {
      var mat = window.ChemistryEngine.calculateGroupMatrix(state.groupMembers, { relationMode: state.relationMode, lang: state.lang });
      html.push('<div class="print-card"><h2>' + escapeHtml(t("group_heading")) + "</h2><ul>");
      mat.optimalPairs.forEach(function (pair, idx) {
        var line = pair.b ? (pair.a + " × " + pair.b + " (" + pair.score + "/100)") : (pair.a + " (" + (isKo ? "대기" : "Solo") + ")");
        html.push("<li>" + (isKo ? "조 " : "Team ") + (idx + 1) + ": " + escapeHtml(line) + "</li>");
      });
      html.push("</ul></div>");
    }
    sheet.innerHTML = html.join("\n");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeExternalUrl(url, fallback) {
    var u = String(url || "").trim();
    if (u.indexOf("https://") === 0) return u;
    return fallback;
  }

  function renderAffiliates() {
    var wrap = $("affiliate-cards");
    if (!wrap) return;
    var cfg = state.config || {};
    var list = Array.isArray(cfg.affiliates) ? cfg.affiliates.slice() : [];
    var vibeTags = (state.lastResult && state.lastResult.vibeTags) || ["story_warmth", "k_culture"];
    var isKo = state.lang === "ko";

    list.sort(function (a, b) {
      var aScore = (a.vibe_match || []).filter(function (v) { return vibeTags.indexOf(v) !== -1; }).length;
      var bScore = (b.vibe_match || []).filter(function (v) { return vibeTags.indexOf(v) !== -1; }).length;
      return bScore - aScore;
    });

    wrap.innerHTML = "";
    list.forEach(function (aff, idx) {
      var card = document.createElement("article");
      card.className = "affiliate-card" + (idx < 2 ? " is-recommended" : "");

      var body = document.createElement("div");
      if (idx < 2) {
        var rec = document.createElement("span");
        rec.className = "rec-tag";
        rec.textContent = "✦ " + t("affiliate_rec");
        body.appendChild(rec);
      }
      var title = document.createElement("h3");
      title.textContent = isKo ? (aff.label_ko || aff.label) : aff.label;
      var desc = document.createElement("p");
      desc.style.margin = "4px 0 0";
      desc.style.color = "var(--text-secondary)";
      desc.style.fontSize = "14px";
      desc.textContent = isKo ? (aff.description_ko || aff.description) : aff.description;

      body.appendChild(title);
      body.appendChild(desc);

      var cta = document.createElement("a");
      cta.className = "btn btn-secondary";
      cta.href = safeExternalUrl(aff.url, "https://bookshop.org/");
      cta.target = "_blank";
      cta.rel = "sponsored noopener noreferrer";
      cta.textContent = (isKo ? (aff.cta_ko || aff.cta) : aff.cta) + " →";
      cta.addEventListener("click", function () {
        trackEvent("affiliate_click", { partner: aff.id });
      });

      card.appendChild(body);
      card.appendChild(cta);
      wrap.appendChild(card);
    });
  }

  function renderGroupMatrix() {
    var listWrap = $("group-member-list");
    var outWrap = $("group-matrix-output");
    if (!listWrap || !outWrap) return;

    listWrap.innerHTML = "";
    state.groupMembers.forEach(function (m, idx) {
      var chip = document.createElement("span");
      chip.className = "member-chip";
      var meta = window.ChemistryEngine.ELEMENT_META[m.dayEl];
      chip.textContent = meta.emoji + " " + m.label + " ";
      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "member-remove";
      rm.setAttribute("aria-label", "Remove");
      rm.textContent = "✕";
      rm.addEventListener("click", function () {
        state.groupMembers.splice(idx, 1);
        renderGroupMatrix();
      });
      chip.appendChild(rm);
      listWrap.appendChild(chip);
    });

    outWrap.innerHTML = "";
    if (!isDeepUnlocked()) return;
    if (state.groupMembers.length < 2) return;

    var isKo = state.lang === "ko";
    var res = window.ChemistryEngine.calculateGroupMatrix(state.groupMembers, {
      relationMode: state.relationMode,
      lang: state.lang
    });

    var scroll = document.createElement("div");
    scroll.className = "matrix-scroll";
    var table = document.createElement("table");
    table.className = "matrix-table";

    var thead = document.createElement("thead");
    var hRow = document.createElement("tr");
    hRow.appendChild(document.createElement("th"));
    res.members.forEach(function (m) {
      var th = document.createElement("th");
      th.textContent = m.label;
      hRow.appendChild(th);
    });
    thead.appendChild(hRow);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    res.members.forEach(function (m, i) {
      var tr = document.createElement("tr");
      var rowHead = document.createElement("th");
      rowHead.textContent = m.label;
      tr.appendChild(rowHead);
      res.members.forEach(function (_m2, j) {
        var td = document.createElement("td");
        td.className = "matrix-cell";
        var sc = res.matrix[i][j];
        if (sc === null) {
          td.textContent = "—";
        } else {
          td.textContent = String(sc);
          if (sc >= 86) td.classList.add("is-high");
          else if (sc >= 76) td.classList.add("is-good");
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    scroll.appendChild(table);
    outWrap.appendChild(scroll);

    var hl = document.createElement("div");
    hl.className = "pair-highlights";
    if (res.bestPair) {
      var bestBox = document.createElement("div");
      bestBox.className = "insight-item";
      bestBox.innerHTML = "<strong>💘 " + (isKo ? "환상의 찰떡 페어" : "Top Harmony Pair") + "</strong><p style='margin:6px 0 0;'>" +
        escapeHtml(res.bestPair.a) + " × " + escapeHtml(res.bestPair.b) + " — <strong>" + res.bestPair.score + "/100</strong></p>";
      hl.appendChild(bestBox);
    }
    if (res.spicyPair) {
      var spBox = document.createElement("div");
      spBox.className = "insight-item";
      spBox.innerHTML = "<strong>⚡ " + (isKo ? "불꽃 티키타카 페어" : "High-Spice Banter Pair") + "</strong><p style='margin:6px 0 0;'>" +
        escapeHtml(res.spicyPair.a) + " × " + escapeHtml(res.spicyPair.b) + " — <strong>" + res.spicyPair.score + "/100</strong></p>";
      hl.appendChild(spBox);
    }
    outWrap.appendChild(hl);

    // Circle Pass ($12) Optimal 2-person team pairing
    if (getPassTier() === "circle" && res.optimalPairs.length) {
      var optBox = document.createElement("div");
      optBox.className = "insight-item";
      optBox.style.marginTop = "12px";
      var optTitle = document.createElement("strong");
      optTitle.textContent = isKo ? "🏆 최적 2인 조 편성 추천 (팀 전체 시너지 최대화)" : "🏆 Optimal 2-Person Team Pairings";
      var optList = document.createElement("ul");
      optList.style.margin = "8px 0 0";
      res.optimalPairs.forEach(function (p, idx) {
        var li = document.createElement("li");
        li.textContent = p.b
          ? ((isKo ? "조 " : "Pair ") + (idx + 1) + ": " + p.a + " × " + p.b + " (" + p.score + "/100)")
          : ((isKo ? "대기 멤버: " : "Flex: ") + p.a);
        optList.appendChild(li);
      });
      optBox.appendChild(optTitle);
      optBox.appendChild(optList);
      outWrap.appendChild(optBox);
    }

    if (state.lastResult) renderPrintableSheet(state.lastResult);
  }

  function runCalculation(source) {
    try {
      var p1;
      if (state.replyInvite) {
        p1 = state.replyInvite.profile;
      } else {
        p1 = readPersonFromForm("p1", state.lang === "ko" ? "나" : "Me");
      }
      var p2 = readPersonFromForm("p2", state.lang === "ko" ? "상대방" : "Partner");
      var res = window.ChemistryEngine.calculateChemistry(p1, p2, {
        relationMode: state.relationMode,
        lang: state.lang
      });
      renderResult(res);
      trackEvent("tool_run", {
        source: source || "manual",
        relation_mode: state.relationMode,
        score: res.score
      });
      return res;
    } catch (_e) {
      showToast(t("toast_invalid_date"));
      return null;
    }
  }

  function runSample(num) {
    state.replyInvite = null;
    state.completedReply = null;
    if ($("person1-box")) $("person1-box").hidden = false;
    if ($("p2-mode-switch")) $("p2-mode-switch").hidden = false;
    if ($("btn-calculate-chemi")) $("btn-calculate-chemi").textContent = t("btn_calculate");
    renderChallengeBanner();
    setP2Mode("known");

    if (num === 1) {
      setRelationMode("couple");
      $("p1-name").value = state.lang === "ko" ? "지민" : "Jimin";
      $("p1-date").value = "1997-05-18";
      $("p1-time").value = "14:30";
      $("p1-time-unknown").checked = false;
      $("p1-time").disabled = false;

      $("p2-name").value = state.lang === "ko" ? "도윤" : "Doyun";
      $("p2-date").value = "1996-11-08";
      $("p2-time").value = "12:00";
      $("p2-time-unknown").checked = true;
      $("p2-time").disabled = true;
      showToast(t("toast_sample_1"));
    } else if (num === 2) {
      setRelationMode("bestie");
      $("p1-name").value = state.lang === "ko" ? "하은" : "Haeun";
      $("p1-date").value = "1995-03-14";
      $("p1-time").value = "09:15";
      $("p1-time-unknown").checked = false;
      $("p1-time").disabled = false;

      $("p2-name").value = state.lang === "ko" ? "서준" : "Seojun";
      $("p2-date").value = "1995-09-22";
      $("p2-time").value = "12:00";
      $("p2-time-unknown").checked = true;
      $("p2-time").disabled = true;
      showToast(t("toast_sample_2"));
    } else {
      setRelationMode("work");
      $("p1-name").value = state.lang === "ko" ? "태오" : "Teo";
      $("p1-date").value = "1992-08-05";
      $("p1-time").value = "10:30";
      $("p1-time-unknown").checked = false;
      $("p1-time").disabled = false;

      $("p2-name").value = state.lang === "ko" ? "유진" : "Yujin";
      $("p2-date").value = "1994-01-20";
      $("p2-time").value = "12:00";
      $("p2-time-unknown").checked = true;
      $("p2-time").disabled = true;
      showToast(t("toast_sample_3"));
    }

    runCalculation("sample_" + num);
    if ($("result-workbench") && $("result-workbench").scrollIntoView) {
      $("result-workbench").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function createChallengeInvite() {
    try {
      var p1 = readPersonFromForm("p1", state.lang === "ko" ? "나" : "Me");
      var token = window.ChemistryEngine.encodePersonPayload(p1, {
        relationMode: state.relationMode,
        lang: state.lang
      });
      var base = window.location.href.split("#")[0].split("?")[0];
      var url = base + "#p1=" + token;
      if ($("challenge-url-input")) $("challenge-url-input").value = url;
      if ($("challenge-share-box")) $("challenge-share-box").hidden = false;
      showToast(t("toast_challenge_created"));
      trackEvent("challenge_link_copy", { type: "invite_p1" });
    } catch (_e) {
      showToast(t("toast_invalid_date"));
    }
  }

  function copyTextSafe(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).catch(function () {});
    }
    return Promise.resolve();
  }

  function unlockDeepInsights(method) {
    state.rewardUnlocked = true;
    safeWriteStorage(STORAGE_REWARD, { unlocked: true, method: method, at: new Date().toISOString() });
    renderPassStatus();
    if (state.lastResult) renderResult(state.lastResult);
    renderGroupMatrix();
    showToast(t("toast_reward_unlocked"));
    trackEvent("reward_unlock", { method: method });
  }

  function openOfferwallFlow() {
    if (window.googlefc && typeof window.googlefc.showOfferwall === "function") {
      try {
        window.googlefc.showOfferwall(function () {
          unlockDeepInsights("offerwall");
        });
        return;
      } catch (_e) {}
    }

    var modal = $("offerwall-modal");
    var cdEl = $("offerwall-countdown");
    var doneBtn = $("btn-offerwall-complete");
    if (!modal || !cdEl || !doneBtn) return;

    modal.hidden = false;
    doneBtn.disabled = true;
    var sec = 5;
    cdEl.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
    if (state.offerwallTimer) clearInterval(state.offerwallTimer);
    state.offerwallTimer = setInterval(function () {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(state.offerwallTimer);
        state.offerwallTimer = null;
        cdEl.textContent = t("offerwall_ready");
        doneBtn.disabled = false;
      } else {
        cdEl.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
      }
    }, 1000);
  }

  function triggerShareUnlock() {
    var shareUrl = window.location.href.split("#")[0];
    if (state.lastResult) {
      var p1Tok = window.ChemistryEngine.encodePersonPayload(state.lastResult.personA, {
        relationMode: state.relationMode,
        lang: state.lang
      });
      shareUrl = shareUrl + "#p1=" + p1Tok;
    }
    var summary = state.lastResult
      ? ("ChemiSaju Card: " + state.lastResult.personA.label + " × " + state.lastResult.personB.label + " = " + state.lastResult.score + "/100")
      : "ChemiSaju Card — 3s Five-Elements Chemistry";

    if (navigator.share) {
      navigator.share({ title: t("brand_title"), text: summary, url: shareUrl })
        .then(function () {
          unlockDeepInsights("share");
          trackEvent("share_click", { channel: "web_share", type: "reward_unlock" });
        })
        .catch(function () {
          copyTextSafe(shareUrl).then(function () {
            unlockDeepInsights("share");
            trackEvent("share_click", { channel: "clipboard", type: "reward_unlock" });
          });
        });
    } else {
      copyTextSafe(shareUrl).then(function () {
        unlockDeepInsights("share");
        trackEvent("share_click", { channel: "clipboard", type: "reward_unlock" });
      });
    }
  }

  function validatePassCode() {
    var input = $("input-pass-code");
    var feedback = $("pass-feedback");
    if (!input || !feedback) return;
    var code = String(input.value || "").trim().toUpperCase();
    if (!code) {
      feedback.className = "pass-feedback is-err";
      feedback.textContent = t("pass_empty_err");
      feedback.hidden = false;
      return;
    }

    var cfg = state.config || {};
    var validateUrl = cfg.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var orgId = cfg.polar_organization_id || "cca3d94f-9858-49af-83e5-184756a7e4cf";

    fetch(validateUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: code, organization_id: orgId })
    })
      .then(function (resp) {
        if (!resp.ok) throw new Error("status_" + resp.status);
        return resp.json();
      })
      .then(function (data) {
        if (!data || data.status === "revoked" || data.status === "disabled") {
          throw new Error("inactive");
        }
        var prodId = String(data.benefit_id || data.product_id || "");
        var metaTier = data.meta && data.meta.tier ? String(data.meta.tier).toLowerCase() : "";
        var teamBenefits = Array.isArray(cfg.polar_team_benefit_ids) ? cfg.polar_team_benefit_ids : [];
        var tier = "starter";
        if (
          metaTier === "circle" ||
          metaTier === "team" ||
          (cfg.polar_team_product_id && prodId === cfg.polar_team_product_id) ||
          (prodId && teamBenefits.indexOf(prodId) !== -1) ||
          code.indexOf("CSPRO") === 0
        ) {
          tier = "circle";
        }

        state.passInfo = {
          tier: tier,
          keyLast4: code.slice(-4),
          validatedAt: new Date().toISOString()
        };
        safeWriteStorage(STORAGE_PASS, state.passInfo);
        feedback.className = "pass-feedback is-ok";
        feedback.textContent = tier === "circle" ? t("pass_ok_circle") : t("pass_ok_starter");
        feedback.hidden = false;
        renderPassStatus();
        renderThemeSelector();
        if (state.lastResult) renderResult(state.lastResult);
        renderGroupMatrix();
        trackEvent("pass_activate", { tier: tier, source: "polar_api" });
      })
      .catch(function () {
        feedback.className = "pass-feedback is-err";
        feedback.textContent = t("pass_fail_err");
        feedback.hidden = false;
      });
  }

  function downloadCardPng() {
    var canvas = $("chemistry-canvas");
    if (!canvas || !state.lastResult) return;
    var themeToUse = state.selectedTheme;
    var rawNote = $("custom-note-input") ? $("custom-note-input").value.trim() : "";
    if (getPassTier() === "free") {
      themeToUse = "classic_receipt";
      if (state.selectedTheme !== "classic_receipt") {
        showToast(t("toast_theme_locked"));
      } else if (rawNote) {
        showToast(t("toast_note_locked"));
      }
    }
    var note = getPassTier() !== "free" ? rawNote : "";
    window.ChemistryEngine.renderChemistryCardCanvas(canvas, state.lastResult, themeToUse, state.lang, note);

    canvas.toBlob(function (blob) {
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "chemisaju-card-9x16.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast(t("toast_png_saved"));
      trackEvent("canvas_download", { theme: themeToUse, lang: state.lang, action: "png_save" });
    }, "image/png");
  }

  function shareCardPng() {
    var canvas = $("chemistry-canvas");
    if (!canvas || !state.lastResult) return;
    var themeToUse = getPassTier() === "free" ? "classic_receipt" : state.selectedTheme;
    var note = getPassTier() !== "free" && $("custom-note-input") ? $("custom-note-input").value : "";
    window.ChemistryEngine.renderChemistryCardCanvas(canvas, state.lastResult, themeToUse, state.lang, note);

    var summary = state.lastResult.personA.label + " × " + state.lastResult.personB.label +
      " — " + state.lastResult.score + "/100 (" +
      (state.lang === "ko" ? state.lastResult.verdict.ko : state.lastResult.verdict.en) + ")";

    canvas.toBlob(function (blob) {
      if (blob && navigator.share && navigator.canShare) {
        try {
          var file = new File([blob], "chemisaju-card-9x16.png", { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], title: t("brand_title"), text: summary }).catch(function () {});
            trackEvent("canvas_download", { theme: themeToUse, lang: state.lang, action: "native_share" });
            trackEvent("share_click", { channel: "web_share_file", type: "png_share" });
            return;
          }
        } catch (_e) {}
      }
      if (navigator.share) {
        navigator.share({ title: t("brand_title"), text: summary, url: window.location.href.split("#")[0] }).catch(function () {});
        trackEvent("share_click", { channel: "web_share_url", type: "png_share" });
      } else {
        copyTextSafe(summary + " " + window.location.href.split("#")[0]).then(function () {
          showToast(t("toast_summary_copied"));
        });
        trackEvent("share_click", { channel: "clipboard", type: "png_share" });
      }
    }, "image/png");
  }

  function loadGroupSample() {
    if (!isDeepUnlocked()) {
      showToast(t("toast_group_need_unlock"));
      return;
    }
    var samples = state.lang === "ko"
      ? [
          { name: "지민", date: "1997-05-18" },
          { name: "도윤", date: "1996-11-08" },
          { name: "하은", date: "1995-03-14" },
          { name: "태오", date: "1992-08-05" }
        ]
      : [
          { name: "Jimin", date: "1997-05-18" },
          { name: "Doyun", date: "1996-11-08" },
          { name: "Haeun", date: "1995-03-14" },
          { name: "Teo", date: "1992-08-05" }
        ];
    state.groupMembers = samples.map(function (s) {
      return window.ChemistryEngine.buildPersonProfile({ date: s.date, timeUnknown: true }, s.name);
    });
    renderGroupMatrix();
  }

  function exportGroupCsv() {
    if (getPassTier() !== "circle") {
      showToast(t("toast_pro_required"));
      $("pass-modal").hidden = false;
      return;
    }
    if (state.groupMembers.length < 2) return;
    var res = window.ChemistryEngine.calculateGroupMatrix(state.groupMembers, { relationMode: state.relationMode, lang: state.lang });
    var rows = [];
    rows.push(["Member"].concat(res.members.map(function (m) { return m.label; })).join(","));
    res.members.forEach(function (m, i) {
      var cols = [m.label].concat(res.matrix[i].map(function (v) { return v === null ? "-" : String(v); }));
      rows.push(cols.join(","));
    });
    var blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "chemisaju-group-matrix.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function wireEvents() {
    if ($("lang-toggle")) {
      $("lang-toggle").addEventListener("click", function () {
        state.lang = state.lang === "ko" ? "en" : "ko";
        try { window.localStorage.setItem(STORAGE_LANG, state.lang); } catch (_e) {}
        applyLanguage();
      });
    }

    var modeWrap = $("relation-mode-pills");
    if (modeWrap) {
      modeWrap.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-mode]") : ev.target;
        if (!btn || !btn.getAttribute("data-mode")) return;
        setRelationMode(btn.getAttribute("data-mode"));
        if (state.completedReply) {
          var updated = window.ChemistryEngine.calculateChemistry(
            state.completedReply.p1,
            state.completedReply.p2,
            { relationMode: state.relationMode, lang: state.lang }
          );
          renderResult(updated);
          return;
        }
        if (state.p2Mode === "known") runCalculation("mode_switch");
      });
    }

    if ($("p1-time-unknown")) {
      $("p1-time-unknown").addEventListener("change", function () {
        if ($("p1-time")) $("p1-time").disabled = $("p1-time-unknown").checked;
      });
    }
    if ($("p2-time-unknown")) {
      $("p2-time-unknown").addEventListener("change", function () {
        if ($("p2-time")) $("p2-time").disabled = $("p2-time-unknown").checked;
      });
    }

    if ($("btn-p2-known")) $("btn-p2-known").addEventListener("click", function () { setP2Mode("known"); });
    if ($("btn-p2-unknown")) $("btn-p2-unknown").addEventListener("click", function () { setP2Mode("unknown"); });

    [1, 2, 3].forEach(function (n) {
      var b = $("btn-sample-" + n);
      if (b) b.addEventListener("click", function () { runSample(n); });
    });

    if ($("chemi-input-form")) {
      $("chemi-input-form").addEventListener("submit", function (ev) {
        ev.preventDefault();
        state.completedReply = null;
        renderChallengeBanner();
        runCalculation(state.replyInvite ? "challenge_reply" : "manual");
      });
    }

    if ($("btn-create-challenge")) {
      $("btn-create-challenge").addEventListener("click", createChallengeInvite);
    }

    if ($("btn-copy-challenge-link")) {
      $("btn-copy-challenge-link").addEventListener("click", function () {
        var url = $("challenge-url-input") ? $("challenge-url-input").value : "";
        if (!url) return;
        copyTextSafe(url).then(function () {
          showToast(t("toast_link_copied"));
          trackEvent("share_click", { channel: "clipboard", type: "invite_p1" });
        });
      });
    }

    if ($("btn-native-challenge-share")) {
      $("btn-native-challenge-share").addEventListener("click", function () {
        var url = $("challenge-url-input") ? $("challenge-url-input").value : "";
        if (!url) return;
        if (navigator.share) {
          navigator.share({ title: t("brand_title"), text: t("challenge_share_title"), url: url })
            .then(function () {
              trackEvent("share_click", { channel: "web_share", type: "invite_p1" });
            })
            .catch(function () {
              copyTextSafe(url).then(function () { showToast(t("toast_link_copied")); });
              trackEvent("share_click", { channel: "clipboard", type: "invite_p1" });
            });
        } else {
          copyTextSafe(url).then(function () { showToast(t("toast_link_copied")); });
          trackEvent("share_click", { channel: "clipboard", type: "invite_p1" });
        }
      });
    }

    if ($("btn-copy-summary-text")) {
      $("btn-copy-summary-text").addEventListener("click", function () {
        if (!state.lastResult) return;
        var r = state.lastResult;
        var isKo = state.lang === "ko";
        var badges = r.tikiTakaBadges.map(function (b) { return isKo ? b.ko : b.en; }).join(" · ");
        var txt = (isKo ? "[케미사주 카드] " : "[ChemiSaju Card] ") +
          r.personA.label + " × " + r.personB.label + " : " + r.score + "/100 (" + (isKo ? r.verdict.ko : r.verdict.en) + ")\n" +
          badges + "\n" + window.location.href.split("#")[0];
        copyTextSafe(txt).then(function () {
          showToast(t("toast_summary_copied"));
          trackEvent("challenge_link_copy", { type: "summary_text" });
          trackEvent("share_click", { channel: "clipboard", type: "summary_text" });
        });
      });
    }

    if ($("btn-reply-challenge")) {
      $("btn-reply-challenge").addEventListener("click", function () {
        if (!state.lastResult) return;
        var tA = window.ChemistryEngine.encodePersonPayload(state.lastResult.personA, { relationMode: state.relationMode, lang: state.lang });
        var tB = window.ChemistryEngine.encodePersonPayload(state.lastResult.personB, { relationMode: state.relationMode, lang: state.lang });
        var replyUrl = window.location.href.split("#")[0].split("?")[0] + "#p1=" + tA + "&p2=" + tB;
        if (navigator.share) {
          navigator.share({ title: t("brand_title"), text: state.lastResult.personA.label + " × " + state.lastResult.personB.label + " (" + state.lastResult.score + "/100)", url: replyUrl })
            .then(function () {
              trackEvent("challenge_link_copy", { type: "reply_p2" });
              trackEvent("share_click", { channel: "web_share", type: "reply_p2" });
            })
            .catch(function () {
              copyTextSafe(replyUrl).then(function () {
                showToast(t("toast_reply_copied"));
                trackEvent("challenge_link_copy", { type: "reply_p2" });
                trackEvent("share_click", { channel: "clipboard", type: "reply_p2" });
              });
            });
        } else {
          copyTextSafe(replyUrl).then(function () {
            showToast(t("toast_reply_copied"));
            trackEvent("challenge_link_copy", { type: "reply_p2" });
            trackEvent("share_click", { channel: "clipboard", type: "reply_p2" });
          });
        }
      });
    }

    if ($("custom-note-input")) {
      $("custom-note-input").addEventListener("input", function () {
        if (state.lastResult) {
          window.ChemistryEngine.renderChemistryCardCanvas($("chemistry-canvas"), state.lastResult, state.selectedTheme, state.lang, $("custom-note-input").value);
        }
      });
    }

    if ($("btn-download-png")) $("btn-download-png").addEventListener("click", downloadCardPng);
    if ($("btn-share-png")) $("btn-share-png").addEventListener("click", shareCardPng);

    if ($("btn-unlock-offerwall")) $("btn-unlock-offerwall").addEventListener("click", openOfferwallFlow);
    if ($("btn-unlock-share")) $("btn-unlock-share").addEventListener("click", triggerShareUnlock);
    if ($("btn-open-pass-from-gate")) $("btn-open-pass-from-gate").addEventListener("click", function () { $("pass-modal").hidden = false; });
    if ($("btn-open-pass-modal")) $("btn-open-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = false; });
    if ($("btn-close-pass-modal")) $("btn-close-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = true; });
    if ($("btn-close-offerwall-modal")) {
      $("btn-close-offerwall-modal").addEventListener("click", function () {
        if (state.offerwallTimer) clearInterval(state.offerwallTimer);
        $("offerwall-modal").hidden = true;
      });
    }
    if ($("btn-offerwall-complete")) {
      $("btn-offerwall-complete").addEventListener("click", function () {
        $("offerwall-modal").hidden = true;
        unlockDeepInsights("offerwall");
      });
    }

    if ($("btn-buy-starter-pass")) {
      $("btn-buy-starter-pass").addEventListener("click", function () {
        trackEvent("checkout_click", { tier: "starter_5" });
      });
    }
    if ($("btn-buy-circle-pass")) {
      $("btn-buy-circle-pass").addEventListener("click", function () {
        trackEvent("checkout_click", { tier: "circle_12" });
      });
    }
    if ($("btn-activate-pass")) $("btn-activate-pass").addEventListener("click", validatePassCode);
    if ($("btn-deactivate-pass")) {
      $("btn-deactivate-pass").addEventListener("click", function () {
        state.passInfo = null;
        try { window.localStorage.removeItem(STORAGE_PASS); } catch (_e) {}
        if ($("pass-feedback")) {
          $("pass-feedback").className = "pass-feedback is-ok";
          $("pass-feedback").textContent = t("pass_cleared");
          $("pass-feedback").hidden = false;
        }
        renderPassStatus();
        renderThemeSelector();
        if (state.lastResult) renderResult(state.lastResult);
        renderGroupMatrix();
      });
    }

    if ($("btn-print-report")) {
      $("btn-print-report").addEventListener("click", function () {
        if (state.lastResult) renderPrintableSheet(state.lastResult);
        window.print();
      });
    }

    if ($("group-member-time-unknown")) {
      $("group-member-time-unknown").addEventListener("change", function () {
        if ($("group-member-time")) $("group-member-time").disabled = $("group-member-time-unknown").checked;
      });
    }
    if ($("btn-add-group-member")) {
      $("btn-add-group-member").addEventListener("click", function () {
        if (!isDeepUnlocked()) {
          showToast(t("toast_group_need_unlock"));
          return;
        }
        var maxMembers = getPassTier() === "circle" ? 12 : 5;
        if (state.groupMembers.length >= maxMembers) {
          showToast(t("toast_group_limit").replace("{max}", String(maxMembers)));
          return;
        }
        try {
          var defaultLabel = (state.lang === "ko" ? "멤버 " : "Member ") + (state.groupMembers.length + 1);
          var name = ($("group-member-name") && $("group-member-name").value.trim()) || defaultLabel;
          var date = $("group-member-date") ? $("group-member-date").value : "";
          var time = $("group-member-time") ? $("group-member-time").value : "12:00";
          var timeUnknown = $("group-member-time-unknown") ? $("group-member-time-unknown").checked : true;
          var prof = window.ChemistryEngine.buildPersonProfile({ date: date, time: time, timeUnknown: timeUnknown }, name);
          state.groupMembers.push(prof);
          if ($("group-member-name")) $("group-member-name").value = "";
          renderGroupMatrix();
        } catch (_e) {
          showToast(t("toast_invalid_date"));
        }
      });
    }
    if ($("btn-load-group-sample")) $("btn-load-group-sample").addEventListener("click", loadGroupSample);
    if ($("btn-export-group-csv")) $("btn-export-group-csv").addEventListener("click", exportGroupCsv);
    if ($("btn-print-group-pdf")) {
      $("btn-print-group-pdf").addEventListener("click", function () {
        if (getPassTier() !== "circle") {
          showToast(t("toast_pro_required"));
          $("pass-modal").hidden = false;
          return;
        }
        if (state.lastResult) renderPrintableSheet(state.lastResult);
        window.print();
      });
    }
  }

  function applyConfig(cfg) {
    state.config = cfg || {};
    var starterUrl = safeExternalUrl(state.config.polar_starter_checkout_url, "https://polar.sh/");
    var circleUrl = safeExternalUrl(state.config.polar_team_checkout_url || state.config.polar_circle_checkout_url, "https://polar.sh/");
    if ($("btn-buy-starter-pass")) $("btn-buy-starter-pass").href = starterUrl;
    if ($("btn-buy-circle-pass")) $("btn-buy-circle-pass").href = circleUrl;
    renderAffiliates();
  }

  function init() {
    var hashParams = parseHashParams();
    state.lang = detectInitialLang(hashParams);
    var rw = safeReadStorage(STORAGE_REWARD, null);
    state.rewardUnlocked = Boolean(rw && rw.unlocked);
    state.passInfo = safeReadStorage(STORAGE_PASS, null);

    var urlParams = new URLSearchParams(window.location.search);
    var qMode = urlParams.get("mode");
    if (qMode === "couple" || qMode === "bestie" || qMode === "work") {
      setRelationMode(qMode);
    }

    wireEvents();

    // Handle #p1= Challenge / Reply Mode
    var CE = window.ChemistryEngine;
    if (hashParams.p1 && CE) {
      var dec1 = CE.decodePersonPayload(hashParams.p1);
      if (dec1) {
        setRelationMode(dec1.relationMode);
        if (hashParams.p2) {
          var dec2 = CE.decodePersonPayload(hashParams.p2);
          if (dec2) {
            state.completedReply = { p1: dec1.profile, p2: dec2.profile };
            var completed = CE.calculateChemistry(dec1.profile, dec2.profile, {
              relationMode: dec1.relationMode,
              lang: state.lang
            });
            applyLanguage();
            renderResult(completed);
            trackEvent("page_view", { lang: state.lang, mode: state.relationMode, is_challenge_reply: true, page_type: "completed_reply" });
            fetch("data/config.json").then(function (r) { return r.json(); }).then(applyConfig).catch(function () {});
            return;
          }
        }
        state.replyInvite = dec1;
        if ($("person1-box")) $("person1-box").hidden = true;
        if ($("p2-mode-switch")) $("p2-mode-switch").hidden = true;
      }
    }

    applyLanguage();
    // Run initial calculation immediately so visitors never see an empty card
    runCalculation("initial_default");

    trackEvent("page_view", {
      lang: state.lang,
      mode: state.relationMode,
      is_challenge_reply: Boolean(state.replyInvite),
      page_type: "main_studio"
    });

    fetch("data/config.json")
      .then(function (r) { return r.json(); })
      .then(applyConfig)
      .catch(function () {});
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
