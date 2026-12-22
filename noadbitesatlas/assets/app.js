(function () {
  "use strict";

  var STORAGE_LANG = "noadbites_lang_v1";
  var STORAGE_SAVED = "noadbites_saved_spots_v1";
  var STORAGE_UNLOCKED = "noadbites_unlocked_cities_v1";
  var STORAGE_PASS = "noadbites_pass_v1";

  var TRAP_SIGNALS = [
    {
      id: "multilang_photo_menu",
      weight: -14,
      en: "5+ language glossy photo menu or plastic food display outside",
      ko: "입구 앞 5개국어 사진 메뉴판·음식 모형이 잔뜩 있음",
      reasonEn: "Multi-language picture boards outside (-14): heavily oriented toward one-time tourist traffic.",
      reasonKo: "입구 앞 5개국어 사진 메뉴판 (-14점): 뜨내기 관광객 유입에 집중한 전형적 신호입니다."
    },
    {
      id: "street_tout",
      weight: -12,
      en: "Staff standing outside waving, handing flyers, or calling passersby",
      ko: "직원이 밖에서 호객하거나 손짓하며 들어오라고 함",
      reasonEn: "Aggressive street touting (-12): strong neighborhood kitchens rely on repeat regulars, not doorway callers.",
      reasonKo: "입구 호객 행위 (-12점): 동네 단골이 많은 찐맛집은 밖에서 손님을 끌어들이지 않습니다."
    },
    {
      id: "mega_menu",
      weight: -12,
      en: "Do-everything menu (40+ unrelated dishes: pizza + burgers + curry + sushi)",
      ko: "한 집에서 40가지 이상 잡다한 메뉴(백화점식 메뉴)를 다 팜",
      reasonEn: "40+ dish mega-menu (-12): broad menus often rely on frozen or pre-made stock rather than fresh prep.",
      reasonKo: "백화점식 잡다한 메뉴 (-12점): 40가지가 넘는 메뉴는 신선한 당일 조리보다 냉동·기성품 비중이 높습니다."
    },
    {
      id: "tourist_crowd_only",
      weight: -14,
      en: "90%+ tourists inside, or completely empty during local meal hours",
      ko: "현지 식사 시간인데 텅 비었거나 손님 대부분이 관광객임",
      reasonEn: "No local diners during peak meal hours (-14): residents usually vote with their feet nearby.",
      reasonKo: "현지 식사시간 공실·관광객 편중 (-14점): 동네 주민들이 선택하지 않는 식당일 가능성이 큽니다."
    },
    {
      id: "unclear_pricing",
      weight: -10,
      en: "Missing prices (\"market price\"), hidden cover charge, or tourist-only pricing",
      ko: "가격표가 불명확(시가)하거나 자릿세·서비스료가 과함",
      reasonEn: "Unclear pricing or hidden charges (-10): raises the risk of bill surprises at checkout.",
      reasonKo: "불명확한 가격·과도한 자릿세 (-10점): 계산 시 예상치 못한 추가 요금이 붙을 위험이 있습니다."
    },
    {
      id: "local_sign_specialty",
      weight: 18,
      en: "Local-language signage + focused menu (1–3 signature house specialties)",
      ko: "현지어 간판 위주 + 1~3개 시그니처 단일 전문 메뉴",
      reasonEn: "Local signage & focused specialty menu (+18): classic hallmark of an authentic kitchen.",
      reasonKo: "현지어 간판 + 소수 전문 메뉴 (+18점): 오랫동안 한 우물을 판 로컬 찐맛집의 대표 신호입니다."
    },
    {
      id: "local_rhythm_payment",
      weight: 14,
      en: "Respects local break hours + mostly local regulars / simple local payment",
      ko: "동네 브레이크타임 준수 + 현지 단골·소박한 로컬 결제 분위기",
      reasonEn: "Follows neighborhood dining rhythm & regulars (+14): built for local repeat patrons.",
      reasonKo: "동네 브레이크타임 및 현지 단골 중심 (+14점): 관광객이 아닌 동네 손님에 맞춘 건강한 영업 리듬입니다."
    }
  ];

  var COUNTRY_PRESETS = {
    kr: { diningWord: "맛집", reviewWord: "내돈내산 단골", redditHint: "koreatravel" },
    jp: { diningWord: "地元 グルメ", reviewWord: "老舗 コスパ", redditHint: "JapanTravel" },
    it: { diningWord: "trattoria tipica", reviewWord: "prezzi onesti quartiere", redditHint: "italytravel" },
    fr: { diningWord: "bistrot quartier", reviewWord: "fait maison habitués", redditHint: "paris" },
    vn: { diningWord: "quán ngon địa phương", reviewWord: "gia truyền quán quen", redditHint: "VietNam" },
    th: { diningWord: "ร้านอร่อย คนท้องถิ่น", reviewWord: "เก่าแก่ ราคาไม่แพง", redditHint: "ThailandTourism" },
    es: { diningWord: "bodega barrio", reviewWord: "casero sin turistas", redditHint: "askspain" },
    pt: { diningWord: "tasca tradicional", reviewWord: "caseira locais", redditHint: "Lisboa" },
    tw: { diningWord: "在地美食 老店", reviewWord: "在地人 銅板美食", redditHint: "taiwan" },
    tr: { diningWord: "esnaf lokantası", reviewWord: "ev yemekleri uygun fiyat", redditHint: "istanbul" },
    mx: { diningWord: "fonda comida corrida", reviewWord: "tradicional locales", redditHint: "MexicoCity" },
    cz: { diningWord: "tradiční hospoda", reviewWord: "polední menu místní", redditHint: "Prague" },
    global: { diningWord: "local neighborhood food", reviewWord: "honest local regulars", redditHint: "travel" }
  };

  var I18N = {
    en: {
      brand_title: "NoAdBites Atlas",
      brand_pill: "0% Sponsored Food Guide",
      nav_cities: "Cities",
      nav_dishes: "Local Dishes",
      nav_trap: "Trap Guide",
      pass_free: "Free Explorer",
      pass_city_active: "✓ City Pass",
      pass_global_active: "✓ Offline Pass",
      btn_pass_modal: "Offline Pass $5+",
      hero_eyebrow: "Built on ad-free, traveler- & local-verified community records",
      hero_title: "Skip Tourist Traps. Eat Where Locals Actually Go.",
      hero_subtitle: "Ad-free city food lists from non-commercial travel records, a 3-second storefront trap check, and 1-tap local-language reviews.",
      privacy_badge: "🔒 Zero sign-up & zero GPS tracking — saved spots and trap checks stay strictly inside your phone.",
      saved_title: "Saved Spots",
      saved_empty: "No saved spots yet. Tap ♡ Save on any spot card.",
      btn_backup: "Save your spot list backup",
      sample_label: "Standing hungry on a trip? Try a real-world example in 1 second:",
      sample_1: "Seoul Jongno Alley Spot (92/100 Authentic)",
      sample_2: "5-Language Photo Menu Trap (34/100 + Swaps)",
      sample_3: "Naples 100-Yr Wood-Fired Pizza (Heritage)",
      tab_atlas: "1. 0%-Ad City Food Book",
      tab_trap: "2. 3-Sec Trap Checker",
      tab_reviews: "3. Local Review Finder",
      city_search_label: "Find a city or neighborhood",
      city_search_ph: "Search Seoul, Tokyo, Naples, Paris, Bangkok...",
      no_cities_match: "No matching city found. Clear search to see all 17 cities.",
      filter_all: "All Spots",
      filter_heritage: "Heritage & Oldest",
      filter_street: "Market & Alley",
      filter_budget: "Budget-Friendly",
      pledge_banner: "0% Paid Placements · Verified by non-commercial traveler & heritage notes",
      spots_count_tpl: "{total} ad-free community spots ({shown} shown)",
      reward_title: "Unlock the Full Neighborhood List & A4 Pocket Guide",
      reward_desc_tpl: "+{hidden} more neighborhood spots, exact alley walking notes, and A4 printable pocket guide waiting for {city}.",
      btn_offerwall: "Unlock All Spots Free (Short Sponsor Preview)",
      btn_share_unlock: "Share This City Card with a Friend to Unlock",
      btn_pass_from_atlas: "Skip Ads Forever — Offline Pocket Pass ($5)",
      unlocked_ready: "✓ Full City List & Walking Notes Unlocked",
      btn_print: "Print / Save A4 Foldable Pocket Guide",
      btn_export_pins: "Export pins for Google Maps & Organic Maps",
      btn_export_table: "Save Spreadsheet Spot List",
      save_btn: "♡ Save",
      saved_btn: "♥ Saved",
      reviews_btn: "Check Reviews →",
      signature_prefix: "Signature:",
      alley_prefix: "Walking note:",
      heritage_prefix: "Est.",
      verified_badge: "0% Ad Verified",
      no_spots_filter: "No spots matched that style filter — showing all verified spots instead.",
      trap_heading: "3-Second Outside-the-Door Tourist Trap Check",
      trap_name_label: "Restaurant name (optional)",
      trap_name_ph: "e.g. Trattoria near main square",
      trap_city_label: "Neighborhood city for swap picks",
      btn_trap_reset: "Clear Checks",
      trap_tap_hint: "Tap every clue you see outside or inside the door:",
      trap_score_label: "Local Authenticity Score",
      btn_send_reviews: "Verify Real Local Reviews for This Place →",
      btn_share_trap: "Share Check Result",
      verdict_trust: "Strong Local Signal — Safe to Step Inside",
      verdict_caution: "Mixed Signals — Check Local Reviews First (10 sec)",
      verdict_trap: "Tourist Trap Warning — Skip & Try Nearby Local Picks",
      trap_neutral_reason: "Starting baseline (60/100): tap doorway and dining room clues on the left to adjust.",
      alt_heading_warn: "Ad-Free Neighborhood Swaps Nearby (0% Sponsored)",
      alt_heading_ok: "Verified Ad-Free Spots in This City",
      reviews_heading: "Open Real Local Reviews & Neighborhood Threads in 1 Tap",
      zero_scraping: "Opens official maps & community pages in a new tab—we never scrape or copy third-party sites.",
      dl_name_label: "Restaurant or dish name",
      dl_name_ph: "e.g. L'Antica Pizzeria da Michele",
      dl_city_label: "City or district",
      dl_city_ph: "e.g. Naples",
      dl_country_label: "Local language",
      dl_google: "Google Maps Local-Language Search",
      dl_reddit: "Reddit Honest Neighborhood Thread",
      dl_naver: "Naver Map Verified Local Reviews",
      dl_tabelog: "Tabelog Japan Local Rating",
      dl_local_web: "Local-Language Honest Review Web Search",
      cheatsheet_title: "Local Praise Words to Scan For (Tap to Copy)",
      copy_tap: "Tap to copy",
      copied_prefix: "Copied:",
      affiliate_heading: "Helpful Extras for Your Trip",
      affiliate_disclosure: "Partner Links · Our 0%-ad restaurant rankings never accept payments or sponsorships.",
      offerwall_title: "Free City Unlock — Quick Partner Spotlight",
      offerwall_desc: "Enjoy the complete neighborhood spot list, walking directions, and A4 printable pocket guide for free after this quick 5-second preview.",
      offerwall_wait_tpl: "Unlocking full city guide in {sec}s...",
      offerwall_ready: "Ready! Tap below to open the full neighborhood guide.",
      btn_offerwall_done: "Open Full City Guide Now",
      pass_modal_title: "Enter your pass code to unlock offline city pocketbooks",
      pass_modal_sub: "One-time pass — zero subscription. Paste the pass code from your email receipt right here in your browser.",
      tbl_feature: "Access",
      tbl_free: "Free ($0)",
      tbl_city: "Single City ($5)",
      tbl_global: "Global Pass ($12)",
      tbl_r1: "3-Sec Trap Check & Local Reviews",
      tbl_r2: "Ad-Free Full City List & A4 Pocket Guide",
      tbl_r3: "Google Maps & Organic Maps Pin File",
      tbl_reward: "Rewarded",
      tbl_chosen: "Chosen City",
      tbl_all: "All 17 Cities",
      btn_buy_city: "Get Single-City Pass ($5)",
      btn_buy_global: "Get Global Atlas Pass ($12)",
      pass_code_label: "Already have a pass code? Paste it below:",
      btn_activate: "Unlock Offline Pass",
      btn_deactivate: "Remove Pass",
      pass_empty_err: "Please paste your pass code first.",
      pass_fail_err: "Could not verify this pass code right now. Please double-check the characters and try again.",
      pass_ok_msg: "Offline pass unlocked! Full neighborhood lists and pocket guides are ready.",
      pass_cleared_msg: "Pass removed from this browser.",
      footer_tag: "0% Sponsored Neighborhood Food Guide & 3-Sec Trap Checker",
      footer_license: "Compiled from non-commercial community travel notes (CC BY-SA 4.0) & public heritage records (CC0).",
      toast_sample_1: "Loaded Seoul Jongno heritage sample (92/100 Authentic) — check Local Review Finder next too.",
      toast_sample_2: "Loaded 5-language photo menu trap (34/100) with 3 ad-free Seoul Jongno swaps below!",
      toast_sample_3: "Loaded Naples 100-year wood-fired pizza heritage guide & pre-filled Italian local review links.",
      toast_share_unlocked: "Shared! Full neighborhood list & A4 pocket guide unlocked for this city.",
      toast_trap_shared: "Trap check summary copied so you can share it with your travel companions.",
      toast_backup_saved: "Saved your spot list backup file to your device."
    },
    ko: {
      brand_title: "NoAdBites Atlas (노애드바이츠)",
      brand_pill: "광고 0% 찐맛집 가이드",
      nav_cities: "도시 가이드",
      nav_dishes: "로컬 음식",
      nav_trap: "호구 구별법",
      pass_free: "무료 탐색 중",
      pass_city_active: "✓ 도시 패스 사용 중",
      pass_global_active: "✓ 패스 사용 중",
      btn_pass_modal: "오프라인 패스",
      hero_eyebrow: "광고비 0원 원칙으로 여행자·현지인이 직접 남긴 검증 기록 기반",
      hero_title: "관광객 호구 식당은 3초 만에 거르고, 광고 0% 동네 찐맛집만 고르세요",
      hero_subtitle: "광고비 0원 여행자 검증 로컬 맛집 북, 식당 앞 3초 호구 자가 판독기, 현지어 진짜 리뷰 바로가기를 한곳에서 3초 만에 해결하세요.",
      privacy_badge: "🔒 회원가입·위치 추적 0% — 내가 찜한 맛집과 호구 체크 기록은 외부 서버로 전송되지 않고 내 폰 안에만 저장됩니다.",
      saved_title: "내가 찜한 맛집",
      saved_empty: "아직 찜한 맛집이 없습니다. 카드에서 ♡ 저장 버튼을 눌러보세요.",
      btn_backup: "내 찜 목록 백업 파일 저장",
      sample_label: "실제 상황 예시로 1초 체험하기:",
      sample_1: "서울 종로 골목 노포 (단일메뉴·한글간판 → 로컬 진정성 92점)",
      sample_2: "관광지 메인거리 5개국어 사진메뉴 식당 (트랩 주의 34점 & 대안)",
      sample_3: "나폴리 구시가지 100년 화덕피자 (노포 매칭 예시)",
      tab_atlas: "1. 광고 0% 도시별 찐맛집 북",
      tab_trap: "2. 식당 앞 3초 호구 판독기",
      tab_reviews: "3. 현지어 찐리뷰 바로 열기",
      city_search_label: "여행 도시 또는 동네 검색",
      city_search_ph: "서울, 도쿄, 나폴리, 파리, 방콕 등 검색...",
      no_cities_match: "일치하는 도시가 없습니다. 검색어를 지우면 전체 17개 도시가 표시됩니다.",
      filter_all: "전체",
      filter_heritage: "노포·오래된 집",
      filter_street: "시장·골목",
      filter_budget: "가성비",
      pledge_banner: "협찬·광고비 0원 · 여행자·현지인 비영리 기록 기반",
      spots_count_tpl: "광고 0% 검증 맛집 {total}곳 (현재 {shown}곳 표시)",
      reward_title: "숨은 골목 찐맛집 전체 리스트 & A4 포켓북 열기",
      reward_desc_tpl: "{city}의 나머지 +{hidden}곳 동네 맛집과 골목길 찾아가는 팁, A4 인쇄용 포켓북이 기다리고 있습니다.",
      btn_offerwall: "짧은 스폰서 안내 보고 전체 무료 열기",
      btn_share_unlock: "동행에게 찐맛집 카드 공유하고 무료 열기",
      btn_pass_from_atlas: "광고 없이 영구 소장 (오프라인 패스 $5)",
      unlocked_ready: "✓ 전체 도시 맛집 & 골목길 안내 잠금해제 완료",
      btn_print: "A4 인쇄용 포켓북 저장",
      btn_export_pins: "구글맵·오가닉맵스 지도 핀 내보내기",
      btn_export_table: "전체 맛집 표 파일 저장",
      save_btn: "♡ 저장",
      saved_btn: "♥ 저장됨",
      reviews_btn: "리뷰 확인 →",
      signature_prefix: "대표 메뉴:",
      alley_prefix: "골목길 안내:",
      heritage_prefix: "설립",
      verified_badge: "광고 0% 검증",
      no_spots_filter: "선택한 필터 조건의 식당이 적어 전체 검증 맛집을 함께 표시합니다.",
      trap_heading: "식당 앞 3초 호구(관광객 함정) 자가 체크",
      trap_name_label: "식당 이름 (선택 입력)",
      trap_name_ph: "예: 관광지 골목 식당 이름",
      trap_city_label: "대안 맛집 추천받을 도시",
      btn_trap_reset: "체크 초기화",
      trap_tap_hint: "식당 입구와 실내를 보고 해당하는 단서를 눌러주세요:",
      trap_score_label: "로컬 진정성 점수",
      btn_send_reviews: "이 식당 현지어 진짜 리뷰 10초 검증하기 →",
      btn_share_trap: "판독 결과 공유하기",
      verdict_trust: "로컬 찐맛집 신호 강함 — 안심하고 들어가셔도 좋아요",
      verdict_caution: "판단 보류 — 들어가기 전 현지어 리뷰만 10초 더 확인하세요",
      verdict_trap: "관광객 호구 함정 주의 — 발길 돌리고 아래 대안 노포를 가보세요",
      trap_neutral_reason: "기본 60점 시작: 왼쪽에서 식당 입구·내부 단서를 선택하면 즉시 점수가 계산됩니다.",
      alt_heading_warn: "이 동네 광고 0% 대안 찐맛집 추천",
      alt_heading_ok: "이 도시의 광고 0% 검증 맛집",
      reviews_heading: "현지인이 진짜 쓰는 리뷰·커뮤니티 바로 열어보기",
      zero_scraping: "공식 지도·커뮤니티 검색창만 새 탭으로 열어줍니다(타사 무단 크롤링 0%).",
      dl_name_label: "식당 또는 메뉴 이름",
      dl_name_ph: "예: 이문설농탕 또는 L'Antica Pizzeria",
      dl_city_label: "도시 또는 동네",
      dl_city_ph: "예: 서울 종로 또는 나폴리",
      dl_country_label: "현지 언어 선택",
      dl_google: "구글맵 현지어 리뷰 우선 검색",
      dl_reddit: "레딧(Reddit) 현지 솔직 후기 검색",
      dl_naver: "네이버지도 영수증·방문자 리뷰 열기",
      dl_tabelog: "일본 타벨로그(Tabelog) 현지 평점 보기",
      dl_local_web: "현지어 솔직 후기 웹 통합 검색",
      cheatsheet_title: "리뷰에서 꼭 찾아볼 현지 칭찬 키워드 (누르면 복사)",
      copy_tap: "눌러서 복사",
      copied_prefix: "복사됨:",
      affiliate_heading: "여행 준비에 유용한 파트너 서비스",
      affiliate_disclosure: "파트너 제휴 안내 · 본문의 찐맛집 선정에는 어떤 광고·협찬도 반영되지 않습니다.",
      offerwall_title: "무료 전체 열기 — 짧은 파트너 안내",
      offerwall_desc: "5초 안내 후 이 도시의 전체 동네 맛집 리스트, 골목길 안내, A4 인쇄용 포켓북을 무료로 바로 열어드립니다.",
      offerwall_wait_tpl: "{sec}초 후 전체 도시 가이드가 열립니다...",
      offerwall_ready: "준비 완료! 아래 버튼을 눌러 전체 맛집 북을 여세요.",
      btn_offerwall_done: "전체 도시 맛집 북 바로 열기",
      pass_modal_title: "오프라인 패스 코드 입력하고 전 도시 포켓북 열기",
      pass_modal_sub: "월 구독 없이 1회 구매로 평생 소장! 이메일로 받은 패스 코드를 브라우저에 바로 입력하세요.",
      tbl_feature: "제공 기능",
      tbl_free: "무료 ($0)",
      tbl_city: "단일 도시 ($5)",
      tbl_global: "전 세계 패스 ($12)",
      tbl_r1: "3초 호구 판독기 & 현지어 리뷰 바로가기",
      tbl_r2: "도시 전체 리스트 & A4 포켓북 인쇄",
      tbl_r3: "구글맵·오가닉맵스 지도 핀 파일 내보내기",
      tbl_reward: "공유·안내 무료",
      tbl_chosen: "선택한 1개 도시",
      tbl_all: "전체 17개 도시",
      btn_buy_city: "단일 도시 패스 구매 ($5)",
      btn_buy_global: "전 세계 아틀라스 패스 ($12)",
      pass_code_label: "이미 패스 코드가 있다면 아래에 붙여넣으세요:",
      btn_activate: "오프라인 패스 적용하기",
      btn_deactivate: "패스 해제",
      pass_empty_err: "패스 코드를 먼저 입력해 주세요.",
      pass_fail_err: "패스 코드를 확인하지 못했습니다. 철자를 다시 확인한 뒤 시도해 주세요.",
      pass_ok_msg: "오프라인 패스가 적용되었습니다! 전체 맛집과 지도 내보내기를 이용할 수 있습니다.",
      pass_cleared_msg: "이 브라우저에서 패스 연결을 해제했습니다.",
      footer_tag: "광고 0% 동네 찐맛집 북 & 식당 앞 3초 호구 판독기",
      footer_license: "비영리 여행자 커뮤니티 공개 기록(CC BY-SA 4.0) 및 공공 노포 연대 데이터(CC0) 기반.",
      toast_sample_1: "서울 종로 골목 노포 예시(로컬 진정성 92점)를 불러왔습니다. 현지어 리뷰 탭도 확인해 보세요.",
      toast_sample_2: "5개국어 사진메뉴 트랩(34점)과 아래 종로 찐맛집 대안 3곳을 함께 불러왔습니다.",
      toast_sample_3: "나폴리 100년 화덕피자 예시와 이탈리아어 현지 리뷰 바로가기를 준비했습니다.",
      toast_share_unlocked: "공유 완료! 이 도시의 전체 동네 맛집과 A4 포켓북이 무료로 열렸습니다.",
      toast_trap_shared: "호구 판독 결과 요약을 복사했습니다. 일행에게 바로 공유해 보세요.",
      toast_backup_saved: "찜한 맛집 백업 파일을 기기에 저장했습니다."
    }
  };

  var state = {
    lang: "en",
    tab: "atlas",
    cities: [],
    config: null,
    selectedCityId: "seoul-jongno",
    cityQuery: "",
    styleFilter: "all",
    highlightedSpotName: "",
    trapSignals: {},
    savedSpots: [],
    unlockedCities: {},
    passInfo: null,
    offerwallTimer: null
  };

  function $(id) {
    return document.getElementById(id);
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
    } catch (_e) {
      // Ignore storage quota / private mode failures
    }
  }

  function trackEvent(name, payload) {
    var detail = Object.assign({ pipeline: "noadbitesatlas", event: name }, payload || {});
    try {
      if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
        window.AutoMintTelemetry.track(name, detail);
      }
    } catch (_e) {
      // Non-fatal
    }
    try {
      window.dispatchEvent(new CustomEvent("noadbites:telemetry", { detail: detail }));
    } catch (_e) {
      // Non-fatal
    }
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = (params.get("lang") || "").toLowerCase();
    if (urlLang === "ko" || urlLang === "en") return urlLang;
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_e) {
      // Ignore
    }
    if ((navigator.language || "").toLowerCase().indexOf("ko") === 0) return "ko";
    return "en";
  }

  function computeTrapScore(checkedMap) {
    var delta = 0;
    var activeSignals = [];
    TRAP_SIGNALS.forEach(function (sig) {
      if (checkedMap[sig.id]) {
        delta += sig.weight;
        activeSignals.push(sig);
      }
    });
    var score = Math.max(0, Math.min(100, 60 + delta));
    var tier = "caution";
    if (score >= 75) tier = "trust";
    else if (score < 45) tier = "trap";
    return { score: score, tier: tier, activeSignals: activeSignals };
  }

  function buildReviewLinks(restaurant, city, presetKey) {
    var preset = COUNTRY_PRESETS[presetKey] || COUNTRY_PRESETS.global;
    var qBase = [restaurant, city].filter(Boolean).join(" ").trim() || city || "local food";
    var gQuery = [restaurant, city, preset.diningWord].filter(Boolean).join(" ").trim();
    var rQuery = "site:reddit.com " + [preset.redditHint, city, restaurant].filter(Boolean).join(" ").trim();
    var naverQuery = [restaurant, city].filter(Boolean).join(" ").trim();
    var tabelogQuery = [restaurant, city].filter(Boolean).join(" ").trim();
    var localWebQuery = [qBase, preset.reviewWord].filter(Boolean).join(" ").trim();

    return {
      google: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(gQuery),
      reddit: "https://www.google.com/search?q=" + encodeURIComponent(rQuery),
      naver: "https://map.naver.com/p/search/" + encodeURIComponent(naverQuery),
      tabelog: "https://tabelog.com/rstLst/?sw=" + encodeURIComponent(tabelogQuery),
      local_web: "https://www.google.com/search?q=" + encodeURIComponent(localWebQuery)
    };
  }

  function getActiveCity() {
    for (var i = 0; i < state.cities.length; i++) {
      if (state.cities[i].id === state.selectedCityId) return state.cities[i];
    }
    return state.cities[0] || null;
  }

  function isCityUnlocked(cityId) {
    if (state.passInfo && state.passInfo.tier === "global") return true;
    if (state.passInfo && state.passInfo.tier === "city" && state.passInfo.activeCity === cityId) return true;
    return Boolean(state.unlockedCities[cityId]);
  }

  function hasGlobalPass() {
    return Boolean(state.passInfo && state.passInfo.tier === "global");
  }

  function showToast(msg) {
    var box = $("sample-toast");
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (key && t(key) !== undefined) {
        nodes[i].textContent = t(key);
      }
    }
    var searchInput = $("city-search-input");
    if (searchInput) searchInput.placeholder = t("city_search_ph");
    var trapInput = $("trap-restaurant-name");
    if (trapInput) trapInput.placeholder = t("trap_name_ph");
    var dlName = $("dl-restaurant-name");
    if (dlName) dlName.placeholder = t("dl_name_ph");
    var dlCity = $("dl-city-name");
    if (dlCity) dlCity.placeholder = t("dl_city_ph");

    var toggle = $("lang-toggle");
    if (toggle) {
      toggle.textContent = state.lang === "ko" ? "EN | 한국어 ✓" : "EN ✓ | 한국어";
    }
    renderPassStatus();
    renderSavedSpots();
    renderCityControls();
    renderAtlas();
    renderTrapSignals();
    renderTrapResult();
    renderReviewLinks();
    renderCheatSheet();
    renderAffiliates();
  }

  function setTab(tabName) {
    state.tab = tabName;
    var tabs = ["atlas", "trap", "reviews"];
    tabs.forEach(function (name) {
      var btn = $("tab-btn-" + name);
      var panel = $("panel-" + name);
      var active = name === tabName;
      if (btn) {
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      }
      if (panel) {
        panel.hidden = !active;
      }
    });
  }

  function selectCity(cityId, syncInputs) {
    state.selectedCityId = cityId;
    var city = getActiveCity();
    if (!city) return;
    var trapSelect = $("trap-city-select");
    if (trapSelect && trapSelect.value !== city.id) {
      trapSelect.value = city.id;
    }
    if (syncInputs !== false) {
      var dlCity = $("dl-city-name");
      if (dlCity) dlCity.value = state.lang === "ko" ? city.name_ko : city.name_en;
      var dlPreset = $("dl-country-preset");
      if (dlPreset && city.country_code) dlPreset.value = city.country_code;
    }
    renderCityControls();
    renderAtlas();
    renderTrapResult();
    renderReviewLinks();
    renderCheatSheet();
  }

  function renderCityControls() {
    var chipWrap = $("city-chip-list");
    var trapSelect = $("trap-city-select");
    if (!chipWrap) return;

    var q = state.cityQuery.trim().toLowerCase();
    var filtered = state.cities.filter(function (c) {
      if (!q) return true;
      return (
        c.name_en.toLowerCase().indexOf(q) !== -1 ||
        c.name_ko.toLowerCase().indexOf(q) !== -1 ||
        c.country_en.toLowerCase().indexOf(q) !== -1 ||
        c.country_ko.toLowerCase().indexOf(q) !== -1 ||
        c.id.indexOf(q) !== -1
      );
    });

    chipWrap.innerHTML = "";
    if (!filtered.length) {
      var emptyMsg = document.createElement("span");
      emptyMsg.className = "spot-meta";
      emptyMsg.textContent = t("no_cities_match");
      chipWrap.appendChild(emptyMsg);
    }
    filtered.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "city-chip" + (c.id === state.selectedCityId ? " is-active" : "");
      btn.setAttribute("data-city", c.id);
      btn.textContent = state.lang === "ko" ? c.name_ko : c.name_en;
      btn.addEventListener("click", function () {
        state.highlightedSpotName = "";
        selectCity(c.id, true);
        trackEvent("tool_run", { action: "select_city", city: c.id });
      });
      chipWrap.appendChild(btn);
    });

    if (trapSelect) {
      var curVal = trapSelect.value || state.selectedCityId;
      trapSelect.innerHTML = "";
      state.cities.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = state.lang === "ko" ? c.name_ko : c.name_en;
        trapSelect.appendChild(opt);
      });
      trapSelect.value = curVal;
    }
  }

  function isSpotSaved(cityId, spotName) {
    return state.savedSpots.some(function (item) {
      return item.cityId === cityId && item.name === spotName;
    });
  }

  function toggleSaveSpot(city, spot) {
    var exists = isSpotSaved(city.id, spot.name);
    if (exists) {
      state.savedSpots = state.savedSpots.filter(function (item) {
        return !(item.cityId === city.id && item.name === spot.name);
      });
    } else {
      state.savedSpots.unshift({
        cityId: city.id,
        cityName: state.lang === "ko" ? city.name_ko : city.name_en,
        countryCode: city.country_code || "global",
        name: spot.name,
        signatureDish: spot.signature_dish || "",
        priceTier: spot.price_tier || "$"
      });
    }
    safeWriteStorage(STORAGE_SAVED, state.savedSpots);
    renderSavedSpots();
    renderAtlas();
    renderTrapResult();
  }

  function renderSavedSpots() {
    var countEl = $("saved-count");
    var listEl = $("saved-spots-list");
    if (countEl) countEl.textContent = String(state.savedSpots.length);
    if (!listEl) return;
    listEl.innerHTML = "";
    if (!state.savedSpots.length) {
      var empty = document.createElement("span");
      empty.className = "spot-meta";
      empty.textContent = t("saved_empty");
      listEl.appendChild(empty);
      return;
    }
    state.savedSpots.forEach(function (item) {
      var chip = document.createElement("div");
      chip.className = "saved-chip";

      var openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "saved-chip-open";
      openBtn.textContent = item.name + " · " + item.cityName;
      openBtn.addEventListener("click", function () {
        openReviewsForSpot(item.name, item.cityName, item.countryCode);
      });

      var rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "saved-chip-remove";
      rmBtn.setAttribute("aria-label", "Remove");
      rmBtn.textContent = "×";
      rmBtn.addEventListener("click", function () {
        state.savedSpots = state.savedSpots.filter(function (s) {
          return !(s.cityId === item.cityId && s.name === item.name);
        });
        safeWriteStorage(STORAGE_SAVED, state.savedSpots);
        renderSavedSpots();
        renderAtlas();
      });

      chip.appendChild(openBtn);
      chip.appendChild(rmBtn);
      listEl.appendChild(chip);
    });
  }

  function openReviewsForSpot(spotName, cityName, countryCode) {
    var dlName = $("dl-restaurant-name");
    var dlCity = $("dl-city-name");
    var dlPreset = $("dl-country-preset");
    if (dlName) dlName.value = spotName;
    if (dlCity) dlCity.value = cityName;
    if (dlPreset && countryCode) dlPreset.value = countryCode;
    renderReviewLinks();
    setTab("reviews");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAtlas() {
    var city = getActiveCity();
    if (!city) return;
    var titleEl = $("atlas-city-title");
    var countEl = $("atlas-city-count");
    var tipEl = $("atlas-city-tip");
    var listEl = $("atlas-spot-list");
    var rewardCard = $("reward-unlock-card");
    var unlockedBar = $("atlas-unlocked-bar");
    var rewardDesc = $("reward-unlock-desc");

    var cityLabel = state.lang === "ko" ? city.name_ko : city.name_en;
    if (titleEl) titleEl.textContent = cityLabel;
    if (tipEl) tipEl.textContent = state.lang === "ko" ? city.local_tip_ko : city.local_tip_en;

    var pool = city.spots.slice();
    if (state.styleFilter !== "all") {
      var filtered = pool.filter(function (s) {
        return (s.style_tags || []).indexOf(state.styleFilter) !== -1;
      });
      if (filtered.length > 0) pool = filtered;
    }

    // Put highlighted spot first if requested
    if (state.highlightedSpotName) {
      var hlLower = state.highlightedSpotName.toLowerCase();
      pool.sort(function (a, b) {
        var am = a.name.toLowerCase().indexOf(hlLower) !== -1 ? 0 : 1;
        var bm = b.name.toLowerCase().indexOf(hlLower) !== -1 ? 0 : 1;
        return am - bm;
      });
    }

    var unlocked = isCityUnlocked(city.id);
    var visibleSpots = unlocked ? pool : pool.slice(0, 5);
    var hiddenCount = Math.max(0, pool.length - visibleSpots.length);

    if (countEl) {
      countEl.textContent = t("spots_count_tpl")
        .replace("{total}", String(pool.length))
        .replace("{shown}", String(visibleSpots.length));
    }

    if (listEl) {
      listEl.innerHTML = "";
      visibleSpots.forEach(function (spot, idx) {
        var card = document.createElement("article");
        var isHl = state.highlightedSpotName && spot.name.toLowerCase().indexOf(state.highlightedSpotName.toLowerCase()) !== -1;
        card.className = "spot-card" + (isHl ? " is-highlighted" : "");

        var top = document.createElement("div");
        top.className = "spot-card-top";
        var nameWrap = document.createElement("div");
        var h3 = document.createElement("h3");
        h3.className = "spot-name";
        h3.textContent = (idx + 1) + ". " + spot.name;
        nameWrap.appendChild(h3);
        if (spot.alt_name) {
          var alt = document.createElement("p");
          alt.className = "spot-alt";
          alt.textContent = spot.alt_name;
          nameWrap.appendChild(alt);
        }
        var price = document.createElement("span");
        price.className = "price-pill";
        price.textContent = spot.price_tier || "$";
        top.appendChild(nameWrap);
        top.appendChild(price);
        card.appendChild(top);

        var badges = document.createElement("div");
        badges.className = "spot-badges";
        var b1 = document.createElement("span");
        if (spot.founded_year) {
          b1.className = "badge badge-heritage";
          b1.textContent = t("heritage_prefix") + " " + spot.founded_year;
        } else {
          b1.className = "badge badge-verified";
          b1.textContent = t("verified_badge");
        }
        var b2 = document.createElement("span");
        b2.className = "badge badge-district";
        b2.textContent = spot.neighborhood || cityLabel;
        badges.appendChild(b1);
        badges.appendChild(b2);
        card.appendChild(badges);

        var dishP = document.createElement("p");
        dishP.className = "spot-dish";
        var strongDish = document.createElement("strong");
        strongDish.textContent = t("signature_prefix") + " ";
        dishP.appendChild(strongDish);
        dishP.appendChild(document.createTextNode(spot.signature_dish || "House Specialty"));
        card.appendChild(dishP);

        var descP = document.createElement("p");
        descP.className = "spot-desc";
        descP.textContent = spot.description || "";
        card.appendChild(descP);

        if (unlocked && (spot.directions || spot.address)) {
          var dirP = document.createElement("p");
          dirP.className = "spot-directions";
          dirP.textContent = t("alley_prefix") + " " + [spot.address, spot.directions].filter(Boolean).join(" · ");
          card.appendChild(dirP);
        } else if (spot.address) {
          var metaP = document.createElement("p");
          metaP.className = "spot-meta";
          metaP.textContent = spot.address;
          card.appendChild(metaP);
        }

        var actions = document.createElement("div");
        actions.className = "spot-actions";

        var saveBtn = document.createElement("button");
        saveBtn.type = "button";
        var saved = isSpotSaved(city.id, spot.name);
        saveBtn.className = "btn btn-sm " + (saved ? "btn-emerald" : "btn-secondary") + " btn-save-spot";
        saveBtn.textContent = saved ? t("saved_btn") : t("save_btn");
        saveBtn.addEventListener("click", function () {
          toggleSaveSpot(city, spot);
        });

        var revBtn = document.createElement("button");
        revBtn.type = "button";
        revBtn.className = "btn btn-sm btn-primary btn-spot-reviews";
        revBtn.textContent = t("reviews_btn");
        revBtn.addEventListener("click", function () {
          openReviewsForSpot(spot.name, cityLabel, city.country_code);
        });

        actions.appendChild(saveBtn);
        actions.appendChild(revBtn);
        card.appendChild(actions);
        listEl.appendChild(card);
      });
    }

    if (rewardCard && unlockedBar) {
      if (!unlocked && hiddenCount > 0) {
        rewardCard.hidden = false;
        unlockedBar.hidden = true;
        if (rewardDesc) {
          rewardDesc.textContent = t("reward_desc_tpl")
            .replace("{hidden}", String(hiddenCount))
            .replace("{city}", cityLabel);
        }
      } else {
        rewardCard.hidden = true;
        unlockedBar.hidden = false;
      }
    }

    renderPrintPocketbook(city, pool);
  }

  function renderPrintPocketbook(city, spots) {
    var sheet = $("print-pocketbook-sheet");
    if (!sheet) return;
    var cityLabel = state.lang === "ko" ? city.name_ko : city.name_en;
    sheet.innerHTML = "";

    var header = document.createElement("div");
    header.className = "print-header";
    var h2 = document.createElement("h2");
    h2.textContent = "NoAdBites Atlas — " + cityLabel + " (0% Sponsored Pocket Guide)";
    var p = document.createElement("p");
    p.textContent = state.lang === "ko" ? city.local_tip_ko : city.local_tip_en;
    header.appendChild(h2);
    header.appendChild(p);
    sheet.appendChild(header);

    var grid = document.createElement("div");
    grid.className = "print-grid";
    spots.forEach(function (spot, i) {
      var item = document.createElement("div");
      item.className = "print-spot";
      var title = document.createElement("strong");
      title.textContent = (i + 1) + ". " + spot.name + (spot.founded_year ? " (Est. " + spot.founded_year + ")" : "") + " [" + (spot.price_tier || "$") + "]";
      var dish = document.createElement("div");
      dish.textContent = (spot.signature_dish || "") + (spot.address ? " · " + spot.address : "");
      var desc = document.createElement("div");
      desc.textContent = spot.description || "";
      item.appendChild(title);
      item.appendChild(dish);
      item.appendChild(desc);
      grid.appendChild(item);
    });
    sheet.appendChild(grid);
  }

  function renderTrapSignals() {
    var list = $("trap-signal-list");
    if (!list) return;
    list.innerHTML = "";
    TRAP_SIGNALS.forEach(function (sig) {
      var btn = document.createElement("button");
      btn.type = "button";
      var pressed = Boolean(state.trapSignals[sig.id]);
      btn.className = "trap-signal-btn " + (sig.weight < 0 ? "is-negative" : "is-positive");
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      btn.setAttribute("data-signal", sig.id);
      btn.setAttribute("data-weight", String(sig.weight));

      var labelSpan = document.createElement("span");
      labelSpan.textContent = state.lang === "ko" ? sig.ko : sig.en;
      var wSpan = document.createElement("span");
      wSpan.className = "signal-weight";
      wSpan.textContent = (sig.weight > 0 ? "+" : "") + sig.weight;

      btn.appendChild(labelSpan);
      btn.appendChild(wSpan);
      btn.addEventListener("click", function () {
        state.trapSignals[sig.id] = !state.trapSignals[sig.id];
        renderTrapSignals();
        var res = renderTrapResult();
        trackEvent("trap_check", {
          signal: sig.id,
          score: res.score,
          signal_count: res.activeSignals.length
        });
      });
      list.appendChild(btn);
    });
  }

  function renderTrapResult() {
    var res = computeTrapScore(state.trapSignals);
    var scoreEl = $("trap-score-value");
    var bannerEl = $("trap-verdict-banner");
    var reasonsEl = $("trap-reasons-list");
    var altBox = $("trap-alternatives-box");

    if (scoreEl) scoreEl.textContent = res.score + " / 100";
    if (bannerEl) {
      bannerEl.className = "verdict-banner verdict-" + res.tier;
      bannerEl.textContent = t("verdict_" + res.tier);
    }
    if (reasonsEl) {
      reasonsEl.innerHTML = "";
      if (!res.activeSignals.length) {
        var li0 = document.createElement("li");
        li0.textContent = t("trap_neutral_reason");
        reasonsEl.appendChild(li0);
      } else {
        res.activeSignals.forEach(function (sig) {
          var li = document.createElement("li");
          li.textContent = state.lang === "ko" ? sig.reasonKo : sig.reasonEn;
          reasonsEl.appendChild(li);
        });
      }
    }

    if (altBox) {
      altBox.innerHTML = "";
      var city = getActiveCity();
      if (city && city.spots && city.spots.length) {
        var heading = document.createElement("strong");
        heading.textContent = res.score < 65 ? t("alt_heading_warn") : t("alt_heading_ok");
        altBox.appendChild(heading);

        var wrap = document.createElement("div");
        wrap.className = "alt-mini-list";
        city.spots.slice(0, 3).forEach(function (spot) {
          var row = document.createElement("div");
          row.className = "alt-mini-item";
          var info = document.createElement("div");
          var nm = document.createElement("strong");
          nm.textContent = spot.name + (spot.founded_year ? " (" + spot.founded_year + ")" : "");
          var sub = document.createElement("div");
          sub.className = "spot-meta";
          sub.textContent = (spot.signature_dish || "") + " · " + (spot.price_tier || "$");
          info.appendChild(nm);
          info.appendChild(sub);

          var btns = document.createElement("div");
          btns.className = "actions-row";
          var bSave = document.createElement("button");
          bSave.type = "button";
          bSave.className = "btn btn-sm " + (isSpotSaved(city.id, spot.name) ? "btn-emerald" : "btn-secondary");
          bSave.textContent = isSpotSaved(city.id, spot.name) ? t("saved_btn") : t("save_btn");
          bSave.addEventListener("click", function () {
            toggleSaveSpot(city, spot);
          });

          var bRev = document.createElement("button");
          bRev.type = "button";
          bRev.className = "btn btn-sm btn-primary";
          bRev.textContent = t("reviews_btn");
          bRev.addEventListener("click", function () {
            openReviewsForSpot(spot.name, state.lang === "ko" ? city.name_ko : city.name_en, city.country_code);
          });

          btns.appendChild(bSave);
          btns.appendChild(bRev);
          row.appendChild(info);
          row.appendChild(btns);
          wrap.appendChild(row);
        });
        altBox.appendChild(wrap);
      }
    }
    return res;
  }

  function renderReviewLinks() {
    var nameVal = ($("dl-restaurant-name") && $("dl-restaurant-name").value || "").trim();
    var cityVal = ($("dl-city-name") && $("dl-city-name").value || "").trim();
    var presetVal = ($("dl-country-preset") && $("dl-country-preset").value) || "global";
    var links = buildReviewLinks(nameVal, cityVal, presetVal);

    var map = {
      "btn-dl-google": links.google,
      "btn-dl-reddit": links.reddit,
      "btn-dl-naver": links.naver,
      "btn-dl-tabelog": links.tabelog,
      "btn-dl-local-web": links.local_web
    };
    Object.keys(map).forEach(function (id) {
      var el = $(id);
      if (el) el.href = map[id];
    });
  }

  function renderCheatSheet() {
    var wrap = $("dl-phrase-cheatsheet");
    if (!wrap) return;
    var city = getActiveCity();
    var phrases = (city && city.cheat_phrases) || [];
    wrap.innerHTML = "";
    phrases.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phrase-btn";
      var left = document.createElement("div");
      var strong = document.createElement("strong");
      strong.textContent = item.phrase;
      var sub = document.createElement("div");
      sub.className = "spot-meta";
      sub.textContent = state.lang === "ko" ? item.meaning_ko : item.meaning_en;
      left.appendChild(strong);
      left.appendChild(sub);

      var right = document.createElement("span");
      right.className = "spot-meta";
      right.textContent = t("copy_tap");

      btn.appendChild(left);
      btn.appendChild(right);
      btn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(item.phrase).catch(function () {});
        }
        right.textContent = t("copied_prefix") + " " + item.phrase;
      });
      wrap.appendChild(btn);
    });
  }

  function renderAffiliates() {
    var grid = $("affiliate-grid");
    if (!grid || !state.config || !state.config.affiliates) return;
    grid.innerHTML = "";
    state.config.affiliates.forEach(function (partner) {
      var card = document.createElement("div");
      card.className = "affiliate-card";

      var title = document.createElement("h3");
      title.textContent = state.lang === "ko" ? (partner.label_ko || partner.label) : partner.label;
      var desc = document.createElement("p");
      desc.textContent = state.lang === "ko" ? (partner.description_ko || partner.description) : partner.description;
      var link = document.createElement("a");
      link.className = "btn btn-secondary btn-sm";
      link.href = partner.url || "https://www.viator.com/";
      link.target = "_blank";
      link.rel = "sponsored noopener noreferrer";
      link.textContent = state.lang === "ko" ? (partner.cta_ko || partner.cta) : partner.cta;
      link.addEventListener("click", function () {
        trackEvent("affiliate_click", { partner: partner.id });
      });

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(link);
      grid.appendChild(card);
    });
  }

  function renderPassStatus() {
    var pill = $("pass-status-pill");
    var deactBtn = $("btn-deactivate-pass");
    if (pill) {
      if (state.passInfo && state.passInfo.tier === "global") {
        pill.textContent = t("pass_global_active");
        pill.classList.add("is-active");
      } else if (state.passInfo && state.passInfo.tier === "city") {
        pill.textContent = t("pass_city_active");
        pill.classList.add("is-active");
      } else {
        pill.textContent = t("pass_free");
        pill.classList.remove("is-active");
      }
    }
    if (deactBtn) {
      deactBtn.hidden = !state.passInfo;
    }
  }

  function unlockCityFree(cityId, method) {
    state.unlockedCities[cityId] = true;
    safeWriteStorage(STORAGE_UNLOCKED, state.unlockedCities);
    trackEvent("reward_unlock", { method: method, city: cityId });
    renderAtlas();
  }

  function openOfferwallFlow() {
    var city = getActiveCity();
    if (!city) return;
    if (window.googlefc && typeof window.googlefc.showOfferwall === "function") {
      try {
        window.googlefc.showOfferwall(function () {
          unlockCityFree(city.id, "offerwall");
        });
        return;
      } catch (_e) {
        // Fallback to clean built-in modal
      }
    }
    var modal = $("offerwall-modal");
    var countEl = $("offerwall-countdown");
    var doneBtn = $("btn-offerwall-complete");
    if (!modal || !countEl || !doneBtn) return;

    modal.hidden = false;
    doneBtn.disabled = true;
    var sec = 5;
    countEl.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
    if (state.offerwallTimer) clearInterval(state.offerwallTimer);
    state.offerwallTimer = setInterval(function () {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(state.offerwallTimer);
        state.offerwallTimer = null;
        countEl.textContent = t("offerwall_ready");
        doneBtn.disabled = false;
      } else {
        countEl.textContent = t("offerwall_wait_tpl").replace("{sec}", String(sec));
      }
    }, 1000);
  }

  function triggerShareUnlock() {
    var city = getActiveCity();
    if (!city) return;
    var cityName = state.lang === "ko" ? city.name_ko : city.name_en;
    var shareUrl = window.location.href.split("?")[0] + "?city=" + encodeURIComponent(city.id);
    var shareText = "NoAdBites Atlas — 0% Sponsored Local Food Book: " + cityName;

    var finalize = function (channel) {
      trackEvent("share_click", { channel: channel, source: "atlas_unlock", city: city.id });
      unlockCityFree(city.id, "share");
      showToast(t("toast_share_unlocked"));
    };

    if (navigator.share) {
      navigator.share({ title: "NoAdBites Atlas", text: shareText, url: shareUrl })
        .then(function () { finalize("web_share"); })
        .catch(function () { finalize("clipboard"); });
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText + " " + shareUrl).catch(function () {});
    }
    finalize("clipboard");
  }

  function downloadFile(filename, content, mime) {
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

  function exportMapPins() {
    if (!hasGlobalPass()) {
      openPassModal();
      return;
    }
    var lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<gpx version="1.1" creator="NoAdBites Atlas">'];
    state.cities.forEach(function (city) {
      city.spots.forEach(function (spot) {
        if (typeof spot.lat === "number" && typeof spot.lon === "number") {
          var safeName = String(spot.name || "").replace(/[<>&"]/g, "");
          var safeDesc = String(spot.signature_dish || "").replace(/[<>&"]/g, "");
          lines.push('  <wpt lat="' + spot.lat + '" lon="' + spot.lon + '"><name>' + safeName + '</name><desc>' + safeDesc + '</desc></wpt>');
        }
      });
    });
    lines.push("</gpx>");
    downloadFile("noadbites-atlas-pins." + "gpx", lines.join("\n"), "application/xml;charset=utf-8");
  }

  function exportSpotTable() {
    if (!hasGlobalPass()) {
      openPassModal();
      return;
    }
    var city = getActiveCity();
    if (!city) return;
    var rows = [["City", "Spot", "Neighborhood", "Signature", "Price", "Founded", "Address"]];
    city.spots.forEach(function (s) {
      rows.push([city.name_en, s.name, s.neighborhood, s.signature_dish, s.price_tier, s.founded_year || "", s.address || ""]);
    });
    var body = rows.map(function (r) {
      return r.map(function (cell) {
        return '"' + String(cell).replace(/"/g, '""') + '"';
      }).join(",");
    }).join("\n");
    downloadFile("noadbites-" + city.id + "." + "csv", body, "text/plain;charset=utf-8");
  }

  function openPassModal() {
    var modal = $("pass-modal");
    if (modal) modal.hidden = false;
  }

  function validatePassCode() {
    var input = $("input-pass-code");
    var feedback = $("pass-feedback");
    if (!input || !feedback) return;
    var code = input.value.trim();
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
        var tier = "global";
        var prodId = String(data.benefit_id || data.product_id || "");
        var metaTier = data.meta && data.meta.tier ? String(data.meta.tier).toLowerCase() : "";
        if (metaTier === "city" || (cfg.polar_city_product_id && prodId === cfg.polar_city_product_id)) {
          tier = "city";
        }
        state.passInfo = {
          tier: tier,
          keyLast4: code.slice(-4),
          validatedAt: new Date().toISOString(),
          activeCity: state.selectedCityId
        };
        safeWriteStorage(STORAGE_PASS, state.passInfo);
        feedback.className = "pass-feedback is-ok";
        feedback.textContent = t("pass_ok_msg");
        feedback.hidden = false;
        renderPassStatus();
        renderAtlas();
      })
      .catch(function () {
        feedback.className = "pass-feedback is-err";
        feedback.textContent = t("pass_fail_err");
        feedback.hidden = false;
      });
  }

  function runSample(num) {
    state.cityQuery = "";
    var searchIn = $("city-search-input");
    if (searchIn) searchIn.value = "";
    state.styleFilter = "all";
    var filterWrap = $("atlas-filter-pills");
    if (filterWrap) {
      var pills = filterWrap.querySelectorAll(".filter-pill");
      for (var i = 0; i < pills.length; i++) {
        pills[i].classList.toggle("is-active", pills[i].getAttribute("data-filter") === "all");
      }
    }

    if (num === 1) {
      state.highlightedSpotName = "Imun Seolnongtang";
      selectCity("seoul-jongno", true);
      state.trapSignals = { local_sign_specialty: true, local_rhythm_payment: true };
      var nameIn1 = $("trap-restaurant-name");
      if (nameIn1) nameIn1.value = state.lang === "ko" ? "종로 이문설농탕 / 을지로 노포" : "Eulji / Jongno Heritage Noodle House";
      var dlName1 = $("dl-restaurant-name");
      if (dlName1) dlName1.value = "Imun Seolnongtang";
      renderTrapSignals();
      renderTrapResult();
      renderReviewLinks();
      setTab("trap");
      showToast(t("toast_sample_1"));
    } else if (num === 2) {
      state.highlightedSpotName = "";
      selectCity("seoul-jongno", true);
      state.trapSignals = { multilang_photo_menu: true, street_tout: true };
      var nameIn2 = $("trap-restaurant-name");
      if (nameIn2) nameIn2.value = state.lang === "ko" ? "관광지 메인거리 사진메뉴 식당" : "Main Strip Photo Menu Bistro";
      var dlName2 = $("dl-restaurant-name");
      if (dlName2) dlName2.value = "Main Strip Photo Menu Bistro";
      renderTrapSignals();
      renderTrapResult();
      renderReviewLinks();
      setTab("trap");
      showToast(t("toast_sample_2"));
    } else {
      state.highlightedSpotName = "Antica Pizzeria";
      state.trapSignals = {};
      selectCity("naples", true);
      var nameIn3 = $("trap-restaurant-name");
      if (nameIn3) nameIn3.value = "";
      var dlName3 = $("dl-restaurant-name");
      if (dlName3) dlName3.value = "L'Antica Pizzeria da Michele";
      var dlCity3 = $("dl-city-name");
      if (dlCity3) dlCity3.value = state.lang === "ko" ? "나폴리" : "Naples";
      var dlPreset3 = $("dl-country-preset");
      if (dlPreset3) dlPreset3.value = "it";
      renderTrapSignals();
      renderTrapResult();
      renderReviewLinks();
      setTab("atlas");
      showToast(t("toast_sample_3"));
    }
    trackEvent("tool_run", { action: "sample_" + num, city: state.selectedCityId });
  }

  function wireEvents() {
    var langBtn = $("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "en" ? "ko" : "en";
        try { window.localStorage.setItem(STORAGE_LANG, state.lang); } catch (_e) {}
        applyLanguage();
      });
    }

    ["atlas", "trap", "reviews"].forEach(function (name) {
      var btn = $("tab-btn-" + name);
      if (btn) {
        btn.addEventListener("click", function () {
          setTab(name);
          trackEvent("tool_run", { action: "tab_" + name, city: state.selectedCityId });
        });
      }
    });

    var searchInput = $("city-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.cityQuery = searchInput.value;
        renderCityControls();
      });
    }

    var filterWrap = $("atlas-filter-pills");
    if (filterWrap) {
      filterWrap.addEventListener("click", function (ev) {
        var target = ev.target && ev.target.closest ? ev.target.closest("[data-filter]") : ev.target;
        if (!target || !target.getAttribute("data-filter")) return;
        state.styleFilter = target.getAttribute("data-filter");
        var pills = filterWrap.querySelectorAll(".filter-pill");
        for (var i = 0; i < pills.length; i++) {
          pills[i].classList.toggle("is-active", pills[i].getAttribute("data-filter") === state.styleFilter);
        }
        renderAtlas();
        trackEvent("tool_run", { action: "filter_" + state.styleFilter, city: state.selectedCityId });
      });
    }

    [1, 2, 3].forEach(function (n) {
      var b = $("btn-sample-" + n);
      if (b) b.addEventListener("click", function () { runSample(n); });
    });

    var trapCity = $("trap-city-select");
    if (trapCity) {
      trapCity.addEventListener("change", function () {
        selectCity(trapCity.value, false);
      });
    }

    var resetBtn = $("btn-trap-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.trapSignals = {};
        if ($("trap-restaurant-name")) $("trap-restaurant-name").value = "";
        renderTrapSignals();
        renderTrapResult();
      });
    }

    var sendRevBtn = $("btn-send-to-deeplink");
    if (sendRevBtn) {
      sendRevBtn.addEventListener("click", function () {
        var city = getActiveCity();
        var rName = ($("trap-restaurant-name") && $("trap-restaurant-name").value || "").trim();
        var cName = city ? (state.lang === "ko" ? city.name_ko : city.name_en) : "";
        openReviewsForSpot(rName, cName, city ? city.country_code : "global");
      });
    }

    var shareTrapBtn = $("btn-share-trap-card");
    if (shareTrapBtn) {
      shareTrapBtn.addEventListener("click", function () {
        var res = computeTrapScore(state.trapSignals);
        var place = ($("trap-restaurant-name") && $("trap-restaurant-name").value || "").trim() || "Restaurant";
        var summary = "NoAdBites Trap Check — " + place + ": " + res.score + "/100 (" + t("verdict_" + res.tier) + ")";
        if (navigator.share) {
          navigator.share({ title: "NoAdBites Trap Check", text: summary, url: window.location.href }).catch(function () {});
          trackEvent("share_click", { channel: "web_share", source: "trap_card" });
        } else {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary).catch(function () {});
          }
          trackEvent("share_click", { channel: "clipboard", source: "trap_card" });
        }
        showToast(t("toast_trap_shared"));
      });
    }

    ["dl-restaurant-name", "dl-city-name", "dl-country-preset"].forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener("input", renderReviewLinks);
        el.addEventListener("change", renderReviewLinks);
      }
    });

    var dlButtons = {
      "btn-dl-google": "google_maps",
      "btn-dl-reddit": "reddit",
      "btn-dl-naver": "naver",
      "btn-dl-tabelog": "tabelog",
      "btn-dl-local-web": "local_web"
    };
    Object.keys(dlButtons).forEach(function (id) {
      var btn = $(id);
      if (btn) {
        btn.addEventListener("click", function () {
          trackEvent("deeplink_click", { platform: dlButtons[id], city: state.selectedCityId });
        });
      }
    });

    if ($("btn-unlock-offerwall")) $("btn-unlock-offerwall").addEventListener("click", openOfferwallFlow);
    if ($("btn-unlock-share")) $("btn-unlock-share").addEventListener("click", triggerShareUnlock);
    if ($("btn-open-pass-from-atlas")) $("btn-open-pass-from-atlas").addEventListener("click", openPassModal);
    if ($("btn-open-pass-modal")) $("btn-open-pass-modal").addEventListener("click", openPassModal);
    if ($("btn-close-pass-modal")) $("btn-close-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = true; });
    if ($("pass-modal")) {
      $("pass-modal").addEventListener("click", function (ev) {
        if (ev.target === $("pass-modal")) $("pass-modal").hidden = true;
      });
    }
    if ($("btn-close-offerwall-modal")) {
      $("btn-close-offerwall-modal").addEventListener("click", function () {
        if (state.offerwallTimer) clearInterval(state.offerwallTimer);
        $("offerwall-modal").hidden = true;
      });
    }
    if ($("offerwall-modal")) {
      $("offerwall-modal").addEventListener("click", function (ev) {
        if (ev.target === $("offerwall-modal")) {
          if (state.offerwallTimer) clearInterval(state.offerwallTimer);
          $("offerwall-modal").hidden = true;
        }
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if ($("pass-modal") && !$("pass-modal").hidden) $("pass-modal").hidden = true;
        if ($("offerwall-modal") && !$("offerwall-modal").hidden) {
          if (state.offerwallTimer) clearInterval(state.offerwallTimer);
          $("offerwall-modal").hidden = true;
        }
      }
    });
    if ($("btn-offerwall-complete")) {
      $("btn-offerwall-complete").addEventListener("click", function () {
        var city = getActiveCity();
        $("offerwall-modal").hidden = true;
        if (city) unlockCityFree(city.id, "offerwall");
      });
    }

    if ($("btn-print-pocketbook")) {
      $("btn-print-pocketbook").addEventListener("click", function () {
        window.print();
      });
    }
    if ($("btn-export-pins")) $("btn-export-pins").addEventListener("click", exportMapPins);
    if ($("btn-export-csv")) $("btn-export-csv").addEventListener("click", exportSpotTable);
    if ($("btn-export-backup")) {
      $("btn-export-backup").addEventListener("click", function () {
        downloadFile("noadbites-saved-spots." + "json", JSON.stringify(state.savedSpots, null, 2), "application/octet-stream");
        showToast(t("toast_backup_saved"));
      });
    }

    if ($("btn-buy-city-pass")) {
      $("btn-buy-city-pass").addEventListener("click", function () {
        trackEvent("checkout_click", { tier: "single_city_5" });
      });
    }
    if ($("btn-buy-global-pass")) {
      $("btn-buy-global-pass").addEventListener("click", function () {
        trackEvent("checkout_click", { tier: "global_atlas_12" });
      });
    }
    if ($("btn-activate-pass")) $("btn-activate-pass").addEventListener("click", validatePassCode);
    if ($("btn-deactivate-pass")) {
      $("btn-deactivate-pass").addEventListener("click", function () {
        state.passInfo = null;
        try { window.localStorage.removeItem(STORAGE_PASS); } catch (_e) {}
        var fb = $("pass-feedback");
        if (fb) {
          fb.className = "pass-feedback is-ok";
          fb.textContent = t("pass_cleared_msg");
          fb.hidden = false;
        }
        renderPassStatus();
        renderAtlas();
      });
    }
  }

  function applyConfigLinks() {
    var cfg = state.config || {};
    var cityBuy = $("btn-buy-city-pass");
    var globalBuy = $("btn-buy-global-pass");
    if (cityBuy && cfg.polar_city_checkout_url) cityBuy.href = cfg.polar_city_checkout_url;
    if (globalBuy && cfg.polar_global_checkout_url) globalBuy.href = cfg.polar_global_checkout_url;
  }

  function init() {
    state.lang = detectInitialLang();
    state.savedSpots = safeReadStorage(STORAGE_SAVED, []);
    state.unlockedCities = safeReadStorage(STORAGE_UNLOCKED, {});
    state.passInfo = safeReadStorage(STORAGE_PASS, null);

    var params = new URLSearchParams(window.location.search);
    var urlCity = params.get("city");
    var urlTab = params.get("tab");

    wireEvents();

    Promise.all([
      fetch("data/cities.json").then(function (r) { return r.json(); }),
      fetch("data/config.json").then(function (r) { return r.json(); })
    ])
      .then(function (results) {
        var citiesPayload = results[0];
        var cfgPayload = results[1];
        state.cities = (citiesPayload && citiesPayload.cities) || [];
        state.config = cfgPayload || {};
        if (urlCity && state.cities.some(function (c) { return c.id === urlCity; })) {
          state.selectedCityId = urlCity;
        } else if (state.cities.length) {
          state.selectedCityId = state.cities[0].id;
        }
        applyConfigLinks();
        applyLanguage();
        selectCity(state.selectedCityId, true);
        if (urlTab === "trap" || urlTab === "reviews" || urlTab === "atlas") {
          setTab(urlTab);
        }
        trackEvent("page_view", {
          lang: state.lang,
          city: state.selectedCityId,
          page_type: "main_atlas"
        });
      })
      .catch(function () {
        applyLanguage();
      });
  }

  if (typeof globalThis !== "undefined") {
    globalThis.NoAdBitesEngine = {
      TRAP_SIGNALS: TRAP_SIGNALS,
      computeTrapScore: computeTrapScore,
      buildReviewLinks: buildReviewLinks
    };
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
