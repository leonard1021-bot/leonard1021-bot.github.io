(function () {
  "use strict";

  var STORAGE_LANG = "cabinpaws_lang_v1";
  var STORAGE_PASSPORTS = "cabinpaws_passports_v1";
  var STORAGE_LICENSE = "cabinpaws_license_v1";
  var STORAGE_REWARD = "cabinpaws_reward_v1";

  var FALLBACK_AIRLINES = [
    { code: "KE", name_ko: "대한항공", name_en: "Korean Air", in_cabin_allowed: true, max_total_weight_kg: 7.0, max_sum_cm: 115, max_dims_cm: { length: 45, width: 32, height_hard: 20, height_soft_squish: 19 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["소프트백 이용 시 26cm 높이도 좌석 하단 19cm 이하로 압축 가능하면 반입 허용"], aircraft_exceptions_en: ["Soft carriers up to 26cm may board if compressible under 19cm under-seat height"], requires_airline_confirmation_flag: false },
    { code: "OZ", name_ko: "아시아나항공", name_en: "Asiana Airlines", in_cabin_allowed: true, max_total_weight_kg: 7.0, max_sum_cm: 115, max_dims_cm: { length: 45, width: 32, height_hard: 21, height_soft_squish: 21 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["32×45×21cm 기준, 소프트백은 최대 26cm까지 눌림 수납 확인 필요"], aircraft_exceptions_en: ["32x45x21cm standard; soft carriers up to 26cm need under-seat squish check"], requires_airline_confirmation_flag: false },
    { code: "7C", name_ko: "제주항공", name_en: "Jeju Air", in_cabin_allowed: true, max_total_weight_kg: 9.0, max_sum_cm: 100, max_dims_cm: { length: 37, width: 60, height_hard: 23, height_soft_squish: 23 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["기내 총중량 9kg 이하, 높이 23cm 이하 및 삼변 합 100cm 이하"], aircraft_exceptions_en: ["9kg combined cabin cap, 23cm height, and <=100cm linear sum"], requires_airline_confirmation_flag: false },
    { code: "LJ", name_ko: "진에어", name_en: "Jin Air", in_cabin_allowed: true, max_total_weight_kg: 7.0, max_sum_cm: 115, max_dims_cm: { length: 45, width: 35, height_hard: 20, height_soft_squish: 20 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["소프트 케이지 26cm 이하도 좌석 하단 20cm 압축 수납 시 허용"], aircraft_exceptions_en: ["Soft bags up to 26cm permitted if compressed under 20cm"], requires_airline_confirmation_flag: false },
    { code: "DL", name_ko: "델타항공 (Delta)", name_en: "Delta Air Lines", in_cabin_allowed: true, max_total_weight_kg: null, max_sum_cm: null, max_dims_cm: { length: 45, width: 28, height_hard: 28, height_soft_squish: 23 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["하와이·일부 국제선 및 비즈니스 플랫베드 좌석은 기내 반입 제한 — 항공사 사전 확인 필요"], aircraft_exceptions_en: ["Restricted on Hawaii routes, select international flights, and Delta One lie-flat cabins"], requires_airline_confirmation_flag: true },
    { code: "UA", name_ko: "유나이티드항공 (United)", name_en: "United Airlines", in_cabin_allowed: true, max_total_weight_kg: null, max_sum_cm: null, max_dims_cm: { length: 45, width: 28, height_hard: 19, height_soft_squish: 25.4 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["Boeing 737 MAX 좌석 하단 높이 10인치(25.4cm) 제한 — 소프트백 권장"], aircraft_exceptions_en: ["Boeing 737 MAX under-seat height limited to 10 in (25.4cm)"], requires_airline_confirmation_flag: true },
    { code: "AA", name_ko: "아메리칸항공 (American)", name_en: "American Airlines", in_cabin_allowed: true, max_total_weight_kg: null, max_sum_cm: null, max_dims_cm: { length: 45, width: 28, height_hard: 22, height_soft_squish: 25 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["일부 대서양·태평양 노선 및 플랫베드 좌석 제한 — 항공사 사전 확인 필요"], aircraft_exceptions_en: ["Flagship lie-flat seats and select transoceanic routes restrict cabin pets"], requires_airline_confirmation_flag: true },
    { code: "AC", name_ko: "에어캐나다 (Air Canada)", name_en: "Air Canada", in_cabin_allowed: true, max_total_weight_kg: null, max_sum_cm: null, max_dims_cm: { length: 40, width: 30, height_hard: 0, height_soft_squish: 19.7 }, soft_sided_only: true, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["소프트 가방 전용 · 기종별 좌석 높이 편차(19.7~26.7cm) 주의 — 항공사 사전 확인 필요"], aircraft_exceptions_en: ["Soft-sided only; under-seat height varies 7.75-10.5 in (19.7-26.7cm) by aircraft"], requires_airline_confirmation_flag: true },
    { code: "LH", name_ko: "루프트한자 (Lufthansa)", name_en: "Lufthansa", in_cabin_allowed: true, max_total_weight_kg: 8.0, max_sum_cm: 118, max_dims_cm: { length: 55, width: 40, height_hard: 23, height_soft_squish: 23 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["최대 55×40×23cm, 총중량 8kg 이하"], aircraft_exceptions_en: ["Max 55x40x23cm, 8kg combined cabin cap"], requires_airline_confirmation_flag: false },
    { code: "AF", name_ko: "에어프랑스 (Air France)", name_en: "Air France", in_cabin_allowed: true, max_total_weight_kg: 8.0, max_sum_cm: 98, max_dims_cm: { length: 46, width: 28, height_hard: 0, height_soft_squish: 24 }, soft_sided_only: true, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["소프트 가방 전용(하드케이지 금지) · 46×28×24cm · 8kg 이하"], aircraft_exceptions_en: ["Soft-sided carrier ONLY (hard carriers banned) · 46x28x24cm · 8kg max"], requires_airline_confirmation_flag: false },
    { code: "KL", name_ko: "KLM 네덜란드항공", name_en: "KLM Royal Dutch Airlines", in_cabin_allowed: true, max_total_weight_kg: 8.0, max_sum_cm: 98, max_dims_cm: { length: 46, width: 28, height_hard: 24, height_soft_squish: 24 }, soft_sided_only: false, brachycephalic_cabin_allowed: true, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["46×28×24cm, 8kg 이하 (장거리 비즈니스는 제한 — 사전 확인 필요)"], aircraft_exceptions_en: ["46x28x24cm, 8kg max (restricted in intercontinental Business Class)"], requires_airline_confirmation_flag: true },
    { code: "BA", name_ko: "영국항공 (British Airways)", name_en: "British Airways", in_cabin_allowed: false, max_total_weight_kg: 0, max_sum_cm: 0, max_dims_cm: { length: 0, width: 0, height_hard: 0, height_soft_squish: 0 }, soft_sided_only: false, brachycephalic_cabin_allowed: false, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["일반 반려동물 기내 탑승 전면 불가"], aircraft_exceptions_en: ["General pets prohibited in cabin"], requires_airline_confirmation_flag: true },
    { code: "NH", name_ko: "ANA 전일본공수", name_en: "ANA (All Nippon Airways)", in_cabin_allowed: false, max_total_weight_kg: 0, max_sum_cm: 0, max_dims_cm: { length: 0, width: 0, height_hard: 0, height_soft_squish: 0 }, soft_sided_only: false, brachycephalic_cabin_allowed: false, brachycephalic_hold_allowed: true, brachycephalic_seasonal_ban: { start_month: 5, start_day: 1, end_month: 10, end_day: 31, label_ko: "매년 5월 1일 ~ 10월 31일 코 짧은 견·묘종 화물칸 운송 전면 중단", label_en: "Snub-nosed breed cargo transport suspended May 1 – Oct 31" }, aircraft_exceptions_ko: ["기내 동반 전면 불가 · 단두종 5/1~10/31 운송 중단"], aircraft_exceptions_en: ["No cabin pets · Snub-nosed breeds suspended May 1–Oct 31"], requires_airline_confirmation_flag: false },
    { code: "JL", name_ko: "일본항공 (JAL)", name_en: "JAL (Japan Airlines)", in_cabin_allowed: false, max_total_weight_kg: 0, max_sum_cm: 0, max_dims_cm: { length: 0, width: 0, height_hard: 0, height_soft_squish: 0 }, soft_sided_only: false, brachycephalic_cabin_allowed: false, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: { start_month: 1, start_day: 1, end_month: 12, end_day: 31, label_ko: "불독·프렌치불독 등 주요 단두종 위탁 제한 및 기내 반입 불가", label_en: "Bulldog/French Bulldog cargo restrictions & no cabin pets" }, aircraft_exceptions_ko: ["기내 반입 전면 불가"], aircraft_exceptions_en: ["No general pets in cabin"], requires_airline_confirmation_flag: false },
    { code: "SQ", name_ko: "싱가포르항공", name_en: "Singapore Airlines", in_cabin_allowed: false, max_total_weight_kg: 0, max_sum_cm: 0, max_dims_cm: { length: 0, width: 0, height_hard: 0, height_soft_squish: 0 }, soft_sided_only: false, brachycephalic_cabin_allowed: false, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["일반 반려동물 기내 탑승 불가"], aircraft_exceptions_en: ["No general pets in cabin"], requires_airline_confirmation_flag: true },
    { code: "QR", name_ko: "카타르항공", name_en: "Qatar Airways", in_cabin_allowed: false, max_total_weight_kg: 0, max_sum_cm: 0, max_dims_cm: { length: 0, width: 0, height_hard: 0, height_soft_squish: 0 }, soft_sided_only: false, brachycephalic_cabin_allowed: false, brachycephalic_hold_allowed: false, brachycephalic_seasonal_ban: null, aircraft_exceptions_ko: ["일반 개·고양이 기내 동반 불가"], aircraft_exceptions_en: ["No dogs or cats in passenger cabin"], requires_airline_confirmation_flag: true }
  ];

  var FALLBACK_REGIONS = {
    JP_MAFF: { id: "JP_MAFF", name_ko: "일본 입국 (MAFF 비지정지역)", name_en: "Japan Import (MAFF Non-Designated)", min_age_days_rabies: 91 },
    EU_NON_LISTED: { id: "EU_NON_LISTED", name_ko: "유럽연합 EU (비등재국)", name_en: "European Union (Non-Listed)", min_age_days_rabies: 84 },
    KR_APQA: { id: "KR_APQA", name_ko: "대한민국 입국 (APQA)", name_en: "South Korea Entry (APQA)", min_age_days_rabies: 90 },
    US_CDC: { id: "US_CDC", name_ko: "미국 입국 (CDC 6개월령)", name_en: "US Entry (CDC 6-Month Rule)", min_age_days_rabies: 84 }
  };

  var I18N = {
    ko: {
      brand_badge: "반려동물 기내·검역 검증북",
      nav_airlines: "항공사별 규격",
      nav_quarantine: "국가별 검역 역산",
      nav_carriers: "압착 케이지 가이드",
      btn_open_pass: "패스 열기 $5+",
      hero_strip_left: "BOARDING PRE-CHECK · 16 AIRLINES · 4 QUARANTINE REGIONS",
      hero_strip_right: "서버 전송 0%",
      hero_title: "공항 탑승구 거절·검역 6개월 리셋, 출발 전에 3초 만에 막으세요",
      hero_subtitle: "환승 항공사 중 가장 깐깐한 좌석 밑 압착 높이부터, 칩·광견병 순서 오류와 출국일 역산 일정까지 한 번에 확인하세요.",
      privacy_badge: "🔒 우리 아이 마이크로칩 번호·접종 기록·여권 노트는 외부 서버로 전송되지 않고 내 브라우저에만 안전하게 저장됩니다. (항공사·검역 공개 규정 정리 도우미이며 공식 수의/법률 자문을 대신하지 않습니다)",
      sample_bar_title: "입력 없이 실제 여행 상황으로 1초 만에 테스트해보기:",
      sample_1: "🐩 4.2kg 말티즈 · 인천→파리(대한항공+에어프랑스) 19cm 압착 검증",
      sample_2: "🐶 5.5kg 프렌치불독(단두종) · 김포→제주 vs 도쿄(ANA) 운송 제한",
      sample_3: "🐱 4.8kg 고양이 · 한국→도쿄(일본 180일 역산 & 칩 순서 오류 테스트)",
      tab_cabin: "1. 기내 케이지·환승",
      tab_quarantine: "2. 검역 역산 타임라인",
      tab_passport: "3. 항공 여권 기록북",
      cabin_input_title: "우리 아이 & 케이지 · 환승 여정 입력",
      cabin_input_sub: "소프트 가방 좌석 밑으로 눌렀을 때 높이 여유와 환승 비행기 중 가장 까다로운 항공사 기준을 즉시 대조합니다.",
      lbl_pet_name: "반려동물 이름",
      lbl_species: "종류",
      opt_dog: "강아지",
      opt_cat: "고양이",
      lbl_pet_weight: "몸무게 (kg)",
      lbl_pet_height: "체고·머리 높이 (cm)",
      lbl_pet_length: "등길이 (cm)",
      lbl_brachy: "코 짧은 견·묘종(퍼그·불독·프렌치불독·시추·페르시안 등) 해당",
      lbl_carrier_type: "케이지 종류",
      opt_soft: "유연한 소프트 가방 (추천)",
      opt_hard: "단단한 하드 케이지",
      lbl_carrier_weight: "빈 가방 무게 (kg)",
      lbl_carrier_l: "길이 (cm)",
      lbl_carrier_w: "폭 (cm)",
      lbl_carrier_h: "원래 높이 (cm)",
      lbl_carrier_squish: "눌렀을 때 최소 높이 (cm)",
      lbl_travel_month: "출발 예정 월 (계절 제한 확인)",
      lbl_leg_1: "1구간 항공사 (필수)",
      lbl_leg_2: "2구간 환승 항공사 (선택)",
      lbl_leg_3: "3구간 환승 항공사 (선택)",
      lbl_compare_b: "대안 노선(경로 B)과 나란히 비교하기",
      lbl_leg_b: "비교 노선 B 항공사",
      btn_run_cabin: "3초 기내 압착·환승 검증 실행하기",
      boarding_pass_label: "기내 탑승 적합 판정표",
      svg_title: "좌석 하단 높이 vs 가방 압착 vs 아이 체고 비교",
      leg_matrix_title: "구간별 항공사 기준 교집합 요약",
      leg_gate_msg: "2~3구간 커스텀 환승 전체 비교표와 공항 바인더 인쇄는 $5 Starter 패스로 무제한 열립니다.",
      btn_unlock_starter: "$5 Starter 패스 보기",
      btn_share_card: "🎟️ 9:16 우리 아이 탑승 티켓 카드 저장 & 공유",
      btn_print_tag: "🏷️ 4개국어 비상 태그 A4 인쇄",
      share_reward_hint: "💡 탑승 티켓 카드를 저장·공유하면 캘린더 알림 파일과 4개국어 비상 태그 인쇄가 무료로 바로 열립니다.",
      accordion_terms_title: "공식 규정·서류 용어 자세히 보기 ▾",
      cabin_official_terms: "공항 탑승구 심사 시 항공사 규정에서는 코가 짧은 품종을 단두종(Brachycephalic), 다구간 환승 최소 교집합 규칙을 Weakest-Link 기준, 기내 케이지 내부 기립·회전 공간을 Stand & Turn 규정으로 표기합니다. 기종별 좌석 하단 실제 높이(예: Boeing 737 MAX 10인치 / 25.4cm, Air Canada 7.75~10.5인치)는 항공권 확정 후 항공사 고객센터에 재확인하세요.",
      quar_official_terms: "공식 서류 명칭 안내: 국제 규격 15자리 마이크로칩 (ISO 11784/11785), 광견병 항체가 혈액검사 (FAVN / RNATT >= 0.5 IU/ml), 폰 캘린더 표준 일정 파일 (RFC 5545 .ics).",
      passport_official_terms: "보관 방식 안내: 내 브라우저 전용 저장공간(LocalStorage)에만 저장되며, 백업 파일은 휴대용 표준 데이터 형식(.cabinpaws.json)과 CSV 표로 내보냅니다. 마이크로칩 15자리 표준은 ISO 11784/11785 규격입니다.",
      aff_heading_cabin: "이 판정 결과에 맞는 실전 준비 추천",
      quar_input_title: "국제 검역 순서 오류 검사 & 출국일 역산",
      quar_input_sub: "칩 등록 전에 광견병 주사를 맞혔는지 즉시 걸러내고, 일본 180일·유럽 90일·한국 0일·미국 6개월 일정을 자동 계산합니다.",
      lbl_q_region: "입국 목적지 권역",
      lbl_q_us_risk: "미국 출발 전 6개월 체류 국가 등급",
      opt_us_low: "광견병 청정·저위험국 출발 (한국·일본·유럽 등)",
      opt_us_high: "광견병 고위험국 최근 6개월 체류 이력 있음",
      lbl_q_birth: "생년월일",
      lbl_q_target: "목적지 입국 예정일",
      lbl_q_chip: "15자리 마이크로칩 등록일",
      lbl_q_r1: "광견병 1차 접종일",
      lbl_q_r2: "광견병 2차 접종일 (일본 필수)",
      lbl_q_titer_date: "항체 혈액검사 채혈일",
      lbl_q_titer_val: "광견병 항체 수치 (합격 기준: 0.5 이상)",
      btn_run_quar: "검역 순서 오류 & 역산 타임라인 계산하기",
      quar_card_eyebrow: "국제 검역 일정 역산",
      btn_fix_order: "🔄 칩 등록일 다음 날 재접종 기준으로 일정 다시 계산하기",
      cal_box_title: "📅 캘린더 자동 알림 파일 & 4개국어 비상 태그 받기",
      cal_box_desc: "3일 전 자동 알림이 포함된 내 폰 캘린더 파일을 저장해 중요한 40일 전 사전신고·접종일을 놓치지 마세요.",
      btn_export_ics: "📆 내 폰 캘린더 자동 알림 파일 받기",
      btn_reward_unlock: "🎁 무료 잠금해제 안내 보기",
      aff_heading_quar: "출국·검역 전 함께 대비하면 좋은 펫보험",
      passport_title: "우리 아이 항공 여권 기록북",
      btn_add_pet: "+ 반려동물 추가",
      passport_sub: "내 폰·브라우저 안에만 안전 저장 (서버 전송 0%). 무료 1마리, Multi-Pet Pro 패스로 다견·다묘 무제한 관리와 백업 파일을 이용할 수 있습니다.",
      lbl_p_name: "아이 이름",
      lbl_p_breed: "품종",
      lbl_p_chip_num: "15자리 동물등록 마이크로칩 번호",
      lbl_p_flight: "탑승 항공편명 (비상 태그용)",
      lbl_p_owner: "보호자 영문 성명",
      lbl_p_phone1: "비상 연락처 1 (국가번호 포함)",
      lbl_p_phone2: "비상 연락처 2 (동행/가족)",
      p_checklist_title: "출국 전 공항·서류 체크리스트",
      chk_seat: "항공사 기내 반려동물 좌석 사전 예약 및 승인 완료",
      chk_tag: "4개국어 비상 태그 출력 및 케이지 지퍼·손잡이 부착",
      chk_docs: "광견병 접종증명·항체결과지·정부 검역증명서 원본 지참",
      btn_save_passport: "현재 아이 여권 정보 저장하기",
      btn_sync_tools: "기내·검역 계산기에 불러오기",
      backup_title: "다견·다묘 여권 백업 파일 & 표 내보내기 (Pro)",
      btn_export_vault: "우리 아이 여권 백업 파일 저장",
      btn_import_vault: "여권 백업 파일 불러오기",
      btn_export_csv: "표 파일 내려받기",
      tag_preview_heading: "케이지 부착 비상 태그 & 스토리 카드",
      story_card_heading: "9:16 우리 아이 기내 탑승 티켓 카드 미리보기",
      btn_download_png: "📥 9:16 탑승 티켓 이미지 저장 & 보상 해금",
      modal_pass_title: "CabinPaws 이용권 · 전체 기능 바로 열기",
      modal_pass_sub: "결제 후 발급된 이용권 번호를 입력하면 광고·오퍼월이 즉시 제거되고 모든 환승 감사·다견 여권 기능이 브라우저에 바로 열립니다.",
      starter_desc: "광고·오퍼월 제거 + 2~3레그 다구간 환승 전체 감사 + 무제한 캘린더 파일·비상 태그 인쇄",
      pro_desc: "Starter 전체 포함 + 다견·다묘 무제한 프로필 + 항체가 장기 이력 + 여권 백업 파일·표 내보내기",
      btn_buy_starter: "$5 Starter 구매하기",
      btn_buy_pro: "$15 Multi-Pet Pro 구매하기",
      lbl_pass_code: "이용권 번호 입력하고 전체 기능 바로 열기",
      btn_activate_pass: "이용권 확인 및 열기",
      btn_deactivate_pass: "등록 해제",
      reward_modal_title: "무료 보상형 열람권 — 캘린더 파일 & 4개국어 비상 태그",
      reward_modal_desc: "아래 두 가지 방법 중 하나를 선택하면 내 폰 캘린더 자동 알림 파일과 4개국어 케이지 비상 태그 인쇄가 무료로 즉시 열립니다.",
      offerwall_title: "방법 1. 스폰서 안내 확인하고 무료 열람",
      offerwall_desc: "스폰서 파트너 안내를 확인하면 이번 세션 동안 무료로 캘린더 알림 파일과 A4 비상 태그를 내려받을 수 있습니다.",
      btn_offerwall_unlock: "스폰서 확인으로 무료 열람하기",
      share_unlock_title: "방법 2. 9:16 우리 아이 탑승 티켓 저장·공유로 열람",
      share_unlock_desc: "동행자·가족에게 탑승 준비 티켓 이미지를 공유하거나 저장하면 즉시 잠금이 해제됩니다.",
      btn_share_unlock_trigger: "🎟️ 9:16 티켓 카드 저장하고 무료 열기",
      footer_disclaimer: "본 서비스는 항공사·각국 검역 기관의 공개 가이드라인 기반 일정·규격 정리 보조 도구이며, 공식 수의학적 진단·법률 자문·탑승 보증을 대신하지 않습니다. 최종 탑승·검역 요건은 출국 전 해당 항공사 및 검역 당국에 반드시 재확인하세요.",
      pass_free: "무료 체험 중",
      pass_rewarded: "보상 해금됨",
      pass_starter: "Starter 패스 활성",
      pass_pro: "Multi-Pet Pro 활성",
      stamp_pass: "통과 가능",
      stamp_warn: "압착·체고 주의",
      stamp_danger: "탑승 불가·위험",
      q_stamp_pass: "일정 충족",
      q_stamp_warn: "기준 확인 필요",
      q_stamp_danger: "접종 무효·일정 부족",
      pass_empty_err: "이용권 번호(CPW5-... 또는 CPWPRO-...)를 입력해 주세요.",
      pass_ok_msg: "이용권이 확인되어 전체 기능이 즉시 열렸습니다!",
      pass_fail_err: "이용권 확인에 실패했습니다. 번호가 맞는지, 또는 인터넷 연결 상태를 확인한 뒤 다시 시도해 주세요.",
      pass_cleared: "등록된 이용권을 해제했습니다.",
      pro_needed_alert: "2마리 이상 등록과 백업 파일·표 내보내기는 $15 Multi-Pet Pro 패스에서 열립니다.",
      reward_unlocked_toast: "🎉 잠금이 해제되었습니다! 캘린더 알림 파일과 4개국어 비상 태그를 바로 이용할 수 있습니다."
    },
    en: {
      brand_badge: "Pet Cabin & Quarantine Guide",
      nav_airlines: "Airline Rules",
      nav_quarantine: "Quarantine Timelines",
      nav_carriers: "Squish Carriers",
      btn_open_pass: "Unlock Pass $5+",
      hero_strip_left: "BOARDING PRE-CHECK · 16 AIRLINES · 4 QUARANTINE REGIONS",
      hero_strip_right: "0% SERVER UPLOAD",
      hero_title: "Avoid Gate Rejections & 6-Month Quarantine Resets in 3 Seconds",
      hero_subtitle: "Check strictest connecting-flight under-seat squish height, microchip-before-rabies order traps, and export-date countdowns in one place.",
      privacy_badge: "🔒 Your pet's microchip number, vaccine dates, and passport notes never leave your browser. (Informational helper based on public airline & quarantine rules; not veterinary, legal, or boarding advice.)",
      sample_bar_title: "Try a real travel scenario in 1 click:",
      sample_1: "🐩 4.2kg Maltese · ICN→CDG (Korean Air + Air France) 19cm Squish",
      sample_2: "🐶 5.5kg French Bulldog (Snub-Nosed) · GMP→CJU vs Tokyo (ANA Ban)",
      sample_3: "🐱 4.8kg Cat · Korea→Tokyo (Japan 180-Day & Chip Order Trap)",
      tab_cabin: "1. Cabin & Transit",
      tab_quarantine: "2. Quarantine Clock",
      tab_passport: "3. Pet Passport",
      cabin_input_title: "Pet, Carrier & Connecting Flights",
      cabin_input_sub: "Compare soft carrier under-seat squish clearance against the strictest airline rule across all connecting flight legs.",
      lbl_pet_name: "Pet Name",
      lbl_species: "Species",
      opt_dog: "Dog",
      opt_cat: "Cat",
      lbl_pet_weight: "Pet Weight (kg)",
      lbl_pet_height: "Shoulder/Head Height (cm)",
      lbl_pet_length: "Back Length (cm)",
      lbl_brachy: "Snub-nosed breed (Pug, Bulldog, French Bulldog, Shih Tzu, Persian, etc.)",
      lbl_carrier_type: "Carrier Type",
      opt_soft: "Soft-Sided Carrier (Recommended)",
      opt_hard: "Hard-Sided Kennel",
      lbl_carrier_weight: "Empty Carrier Weight (kg)",
      lbl_carrier_l: "Length (cm)",
      lbl_carrier_w: "Width (cm)",
      lbl_carrier_h: "Uncompressed Height (cm)",
      lbl_carrier_squish: "Min Squished Height (cm)",
      lbl_travel_month: "Travel Month (Seasonal Ban Check)",
      lbl_leg_1: "Flight Leg 1 (Required)",
      lbl_leg_2: "Connecting Leg 2 (Optional)",
      lbl_leg_3: "Connecting Leg 3 (Optional)",
      lbl_compare_b: "Compare side-by-side with Route B",
      lbl_leg_b: "Route B Airline",
      btn_run_cabin: "Run 3-Second Cabin & Squish Check",
      boarding_pass_label: "CABIN COMPATIBILITY PASS",
      svg_title: "Under-Seat Limit vs Carrier Squish vs Pet Height",
      leg_matrix_title: "Strictest Limit Across All Connecting Flights",
      leg_gate_msg: "Full 2-3 leg custom transit audit matrices & airport binder printing unlock with the $5 Starter Pass.",
      btn_unlock_starter: "View $5 Starter Pass",
      btn_share_card: "🎟️ Save & Share 9:16 Pet Boarding Card",
      btn_print_tag: "🏷️ Print 4-Language Emergency Tag (A4)",
      share_reward_hint: "💡 Saving or sharing your 9:16 boarding card unlocks the phone calendar reminder file and 4-language emergency tag for free.",
      accordion_terms_title: "View official regulatory & document terms ▾",
      cabin_official_terms: "Official airline & airport terms: Snub-nosed breeds are listed as Brachycephalic; multi-leg strictest rules follow the Weakest-Link principle; and cabin cage standing clearance refers to Stand & Turn compliance. Always re-confirm exact under-seat dimensions for your aircraft (e.g., Boeing 737 MAX 10 in / 25.4 cm, Air Canada 7.75–10.5 in) with the airline after booking.",
      quar_official_terms: "Official document terms: Standard 15-digit microchip (ISO 11784/11785), rabies antibody blood test (FAVN / RNATT >= 0.5 IU/ml), and standard phone calendar file (RFC 5545 .ics).",
      passport_official_terms: "Storage details: Saved exclusively in your browser's LocalStorage with portable backups exported in standard .cabinpaws.json and CSV formats. 15-digit microchips follow ISO 11784/11785 standards.",
      aff_heading_cabin: "Contextual Gear & Care Options for This Verdict",
      quar_input_title: "Quarantine Order Trap & Reverse Timeline",
      quar_input_sub: "Catch microchip-before-rabies order traps instantly and map Japan 180-day, EU 90-day, Korea 0-day, and US 6-month dates.",
      lbl_q_region: "Destination Quarantine Region",
      lbl_q_us_risk: "6-Month Travel History Before US Arrival",
      opt_us_low: "Rabies-free / low-risk country (Korea, Japan, EU, etc.)",
      opt_us_high: "Visited a CDC high-risk rabies country in past 6 months",
      lbl_q_birth: "Pet Birth Date",
      lbl_q_target: "Target Arrival Date",
      lbl_q_chip: "15-Digit Microchip Implant Date",
      lbl_q_r1: "1st Rabies Shot Date",
      lbl_q_r2: "2nd Rabies Shot Date (Required for Japan)",
      lbl_q_titer_date: "Antibody Blood Draw Date",
      lbl_q_titer_val: "Rabies Antibody Result (Pass >= 0.5)",
      btn_run_quar: "Check Order & Calculate Timeline",
      quar_card_eyebrow: "QUARANTINE TIMELINE CHECK",
      btn_fix_order: "🔄 Recalculate Timeline Using Valid Shot After Microchip",
      cal_box_title: "📅 Phone Calendar Reminders & 4-Language Cage Tag",
      cal_box_desc: "Save a phone calendar reminder file with 3-day advance alerts so you never miss the 40-day notice or booster window.",
      btn_export_ics: "📆 Download Phone Calendar Reminder File",
      btn_reward_unlock: "🎁 Free Unlock Options",
      aff_heading_quar: "Pre-Trip Pet Health Coverage",
      passport_title: "Pet Flight Passport Book",
      btn_add_pet: "+ Add Pet",
      passport_sub: "Saved privately on your device only (0% server upload). Free for 1 pet; Multi-Pet Pro unlocks unlimited pets & portable backup files.",
      lbl_p_name: "Pet Name",
      lbl_p_breed: "Breed",
      lbl_p_chip_num: "Standard 15-Digit Pet Microchip Number",
      lbl_p_flight: "Flight Code (For Cage Tag)",
      lbl_p_owner: "Owner Full Name (English)",
      lbl_p_phone1: "Emergency Phone 1 (With Country Code)",
      lbl_p_phone2: "Emergency Phone 2 (Co-Traveler)",
      p_checklist_title: "Pre-Departure Airport & Paperwork Checklist",
      chk_seat: "Airline in-cabin pet seat reserved and confirmed",
      chk_tag: "4-language emergency cage tag printed & attached",
      chk_docs: "Original rabies certificate, blood titer report & export cert packed",
      btn_save_passport: "Save Pet Passport Locally",
      btn_sync_tools: "Load Into Cabin & Quarantine Tools",
      backup_title: "Save & Restore Pet Passport Backup / Sheet (Pro)",
      btn_export_vault: "Save Pet Passport Backup",
      btn_import_vault: "Restore Passport Backup",
      btn_export_csv: "Download Checklist Sheet",
      tag_preview_heading: "4-Language Emergency Cage Tag & Story Card",
      story_card_heading: "9:16 Pet Boarding Card Preview",
      btn_download_png: "📥 Save 9:16 Card & Unlock Free Tools",
      modal_pass_title: "CabinPaws Pass — Unlock Full Features",
      modal_pass_sub: "Enter your pass code after checkout to remove sponsor prompts and unlock multi-leg audits & unlimited pet passports.",
      starter_desc: "Ad-free + full 2-3 leg transit matrices + unlimited calendar reminder files & A4 cage tags",
      pro_desc: "All Starter features + unlimited pet profiles + antibody history + portable backup & checklist sheet",
      btn_buy_starter: "Get $5 Starter Pass",
      btn_buy_pro: "Get $15 Multi-Pet Pro",
      lbl_pass_code: "Enter Your Pass Code to Unlock Full Features",
      btn_activate_pass: "Verify & Unlock",
      btn_deactivate_pass: "Clear Pass",
      reward_modal_title: "Free Rewarded Unlock — Calendar File & A4 Cage Tag",
      reward_modal_desc: "Choose either option below to unlock your phone calendar reminder file and 4-language emergency cage tag for free.",
      offerwall_title: "Option 1. Confirm Sponsor Message to Unlock",
      offerwall_desc: "Review a brief sponsor prompt to unlock unlimited downloads for this browser session.",
      btn_offerwall_unlock: "Unlock Free via Sponsor",
      share_unlock_title: "Option 2. Save or Share Your 9:16 Pet Boarding Card",
      share_unlock_desc: "Save or share your pet's 9:16 boarding summary image with family or co-travelers to unlock immediately.",
      btn_share_unlock_trigger: "🎟️ Save 9:16 Card & Unlock Now",
      footer_disclaimer: "CabinPaws Atlas is an informational planning tool based on publicly available airline and quarantine guidelines. It does not replace veterinary diagnosis, legal advice, or airline boarding guarantees. Always confirm final requirements with your airline and quarantine authorities before travel.",
      pass_free: "Free Tier",
      pass_rewarded: "Reward Unlocked",
      pass_starter: "Starter Pass Active",
      pass_pro: "Multi-Pet Pro Active",
      stamp_pass: "CLEAR TO BOARD",
      stamp_warn: "SQUISH / HEIGHT RISK",
      stamp_danger: "NOT ELIGIBLE",
      q_stamp_pass: "ON TRACK",
      q_stamp_warn: "CHECK DATES",
      q_stamp_danger: "INVALID / DELAY RISK",
      pass_empty_err: "Please enter your pass code (CPW5-... or CPWPRO-...).",
      pass_ok_msg: "Pass verified! Full features are now unlocked in your browser.",
      pass_fail_err: "Could not verify pass code. Please check the code and your internet connection, then try again.",
      pass_cleared: "Saved pass removed from this browser.",
      pro_needed_alert: "Unlimited multi-pet profiles and portable backup exports require the $15 Multi-Pet Pro Pass.",
      reward_unlocked_toast: "🎉 Unlocked! Calendar reminder file and 4-language A4 cage tag are ready."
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

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search || "");
    var q = params.get("lang");
    if (q === "ko" || q === "en") return q;
    try {
      var saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_) {}
    var nav = (navigator.language || "ko").toLowerCase();
    return nav.indexOf("ko") === 0 ? "ko" : "en";
  }

  var state = {
    lang: detectInitialLang(),
    config: window.CABINPAWS_CONFIG || {},
    airlines: FALLBACK_AIRLINES.slice(),
    airlinesMap: {},
    regionsMap: Object.assign({}, FALLBACK_REGIONS),
    activeTab: "cabin",
    activeSample: null,
    rewardUnlocked: Boolean(safeReadStorage(STORAGE_REWARD, false)),
    license: safeReadStorage(STORAGE_LICENSE, null),
    lastCabinResult: null,
    lastCompareResult: null,
    lastQuarResult: null,
    passports: safeReadStorage(STORAGE_PASSPORTS, null),
    activePetIndex: 0
  };

  if (!Array.isArray(state.passports) || state.passports.length === 0) {
    state.passports = [{
      id: "pet_default_1",
      name: "콩이",
      species: "dog",
      breed: "Maltese",
      is_brachycephalic: false,
      birth_date: "2023-05-10",
      weight_kg: 4.2,
      height_cm: 23,
      length_cm: 31,
      microchip_number: "410100012345678",
      microchip_date: "2023-07-01",
      rabies_v1_date: "2023-07-15",
      rabies_v2_date: "2023-08-16",
      titer_draw_date: "2026-09-25",
      titer_iu_ml: 1.84,
      flight_code: "KE901 / AF267",
      owner_name: "KIM SANGHYUK",
      phone_1: "+82-10-0000-0000",
      phone_2: "+82-10-1111-2222",
      preferred_carrier: { type: "soft", l: 43, w: 27, h: 24, squish_h: 19, kg: 1.3 },
      checklist: { airline_pet_seat_reserved: true, carrier_tag_attached: false, quarantine_docs_printed: false }
    }];
  }

  function rebuildMaps() {
    var amap = {};
    state.airlines.forEach(function (a) { amap[a.code] = a; });
    state.airlinesMap = amap;
  }
  rebuildMaps();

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

  function hasRewardOrStarter() {
    return hasStarter() || state.rewardUnlocked;
  }

  function emitCustomTelemetry(subEvent, meta) {
    try {
      window.dispatchEvent(new CustomEvent("cabinpaws:telemetry", {
        detail: Object.assign({ event: subEvent, pipeline_id: "cabinpawsatlas" }, meta || {})
      }));
    } catch (_) {}
  }

  function trackCanonical(eventType) {
    try {
      if (window.AutoMintTelemetry && typeof window.AutoMintTelemetry.track === "function") {
        window.AutoMintTelemetry.track(eventType);
      }
    } catch (_) {}
  }

  function showToast(msg) {
    var toast = $("sample-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val) el.textContent = val;
    }
    var toggle = $("lang-toggle");
    if (toggle) toggle.textContent = state.lang === "ko" ? "KO | EN" : "EN | 한국어";
    var navAir = $("nav-airlines");
    var navQuar = $("nav-quarantine");
    var navCar = $("nav-carriers");
    if (navAir) navAir.href = state.lang === "ko" ? "airlines/korean-air-19cm-pet-carrier-ko.html" : "airlines/korean-air-19cm-pet-carrier.html";
    if (navQuar) navQuar.href = state.lang === "ko" ? "quarantine/japan-180-day-pet-quarantine-calculator-ko.html" : "quarantine/japan-180-day-pet-quarantine-calculator.html";
    if (navCar) navCar.href = state.lang === "ko" ? "carriers/sleepypod-air-19cm-squish-fit-ko.html" : "carriers/sleepypod-air-19cm-squish-fit.html";
    populateAirlineSelects();
    populateRegionSelect();
    renderPassStatus();
  }

  function populateAirlineSelects() {
    var selectIds = ["in-leg-1", "in-leg-2", "in-leg-3", "in-leg-b"];
    selectIds.forEach(function (sid, idx) {
      var sel = $(sid);
      if (!sel) return;
      var prev = sel.value;
      sel.innerHTML = "";
      if (idx === 1 || idx === 2) {
        var noneOpt = document.createElement("option");
        noneOpt.value = "";
        noneOpt.textContent = state.lang === "ko" ? "— 선택 안 함 (직항) —" : "— None (Direct) —";
        sel.appendChild(noneOpt);
      }
      state.airlines.forEach(function (a) {
        var opt = document.createElement("option");
        opt.value = a.code;
        var capLabel = a.in_cabin_allowed
          ? (a.max_total_weight_kg ? a.max_total_weight_kg + "kg · " + a.max_dims_cm.height_soft_squish + "cm" : a.max_dims_cm.height_soft_squish + "cm")
          : (state.lang === "ko" ? "기내 불가" : "No Cabin");
        opt.textContent = (state.lang === "ko" ? a.name_ko : a.name_en) + " (" + a.code + " · " + capLabel + ")";
        sel.appendChild(opt);
      });
      if (prev) sel.value = prev;
      else if (sid === "in-leg-1") sel.value = "KE";
      else if (sid === "in-leg-2") sel.value = "AF";
      else if (sid === "in-leg-b") sel.value = "NH";
    });
  }

  function populateRegionSelect() {
    var sel = $("q-region");
    if (!sel) return;
    var prev = sel.value || "JP_MAFF";
    var opts = [
      { id: "JP_MAFF", ko: "일본 입국 (180일 대기 + 40일 전 사전신고)", en: "Japan Import (180-Day Wait + 40-Day Notice)" },
      { id: "EU_NON_LISTED", ko: "유럽연합 EU (30일 후 채혈 + 90일 대기)", en: "EU Entry (30d Post-Shot Draw + 90-Day Wait)" },
      { id: "KR_APQA", ko: "대한민국 입국 (24개월 내 항체가 충족 시 0일 대기)", en: "South Korea Entry (0-Day Wait w/ 24m Titer)" },
      { id: "US_CDC", ko: "미국 입국 (생후 6개월+ · 칩 선행 · 온라인 신고서)", en: "US Entry (6+ Months · Microchip · CDC Form)" }
    ];
    sel.innerHTML = "";
    opts.forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = state.lang === "ko" ? o.ko : o.en;
      sel.appendChild(opt);
    });
    sel.value = prev;
  }

  function renderPassStatus() {
    var pill = $("pass-status-pill");
    if (pill) {
      pill.classList.toggle("is-paid", hasStarter() || state.rewardUnlocked);
      if (hasPro()) pill.textContent = t("pass_pro");
      else if (hasStarter()) pill.textContent = t("pass_starter");
      else if (state.rewardUnlocked) pill.textContent = t("pass_rewarded");
      else pill.textContent = t("pass_free");
    }
    var cfg = state.config || {};
    var buyStarter = $("btn-buy-starter-pass");
    var buyPro = $("btn-buy-pro-pass");
    if (buyStarter && cfg.checkout_starter_url) buyStarter.href = cfg.checkout_starter_url;
    if (buyPro && cfg.checkout_pro_url) buyPro.href = cfg.checkout_pro_url;
    var offerSlot = $("adsense-offerwall-slot");
    if (offerSlot && hasStarter()) offerSlot.hidden = true;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    var tabs = ["cabin", "quarantine", "passport"];
    tabs.forEach(function (tb) {
      var btn = $("tab-btn-" + tb);
      var panel = $("panel-" + tb);
      var isAct = tb === tabName;
      if (btn) {
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", isAct ? "true" : "false");
      }
      if (panel) panel.hidden = !isAct;
    });
  }

  function renderSquishSvg(result) {
    var svg = $("squish-svg-diagram");
    if (!svg) return;
    var maxScale = Math.max(32, result.effectiveMaxHeightCm || 0, result.carrierHeightCm || 0, result.petHeightCm || 0) + 4;
    var chartBottom = 225;
    var chartHeight = 175;
    function barY(cm) {
      var h = Math.max(0, (cm / maxScale) * chartHeight);
      return chartBottom - h;
    }
    function barH(cm) {
      return Math.max(4, (cm / maxScale) * chartHeight);
    }

    var effH = result.effectiveMaxHeightCm || 0;
    var cageH = result.carrierHeightCm || 0;
    var squishH = result.effectiveInCabin ? Math.min(cageH, effH || result.carrierSquishCm) : result.carrierSquishCm;
    var petH = result.petHeightCm || 0;

    var bar3Color = result.squishFitOk ? "#15803D" : "#DC2626";
    var bar4Color = result.standTurnRisk ? "#D97706" : "#2563EB";
    var limitY = barY(effH);

    var labels = state.lang === "ko"
      ? ["항공사 한계", "가방 원래 높이", "눌린 후 높이", "아이 체고(머리)"]
      : ["Seat Limit", "Bag Original", "Squished Bag", "Pet Height"];

    var bars = [
      { x: 55, cm: effH, color: "#1E3A5F", label: labels[0] },
      { x: 200, cm: cageH, color: "#64748B", label: labels[1] },
      { x: 345, cm: squishH, color: bar3Color, label: labels[2] },
      { x: 490, cm: petH, color: bar4Color, label: labels[3] }
    ];

    var svgHtml = '<rect x="0" y="0" width="640" height="280" fill="#F8FAFC" rx="10" />';
    svgHtml += '<line x1="30" y1="' + chartBottom + '" x2="615" y2="' + chartBottom + '" stroke="#CBD5E1" stroke-width="2" />';
    if (effH > 0) {
      svgHtml += '<line x1="30" y1="' + limitY.toFixed(1) + '" x2="615" y2="' + limitY.toFixed(1) + '" stroke="#1E3A5F" stroke-width="2" stroke-dasharray="6 5" />';
      svgHtml += '<text x="610" y="' + Math.max(18, limitY - 6).toFixed(1) + '" text-anchor="end" fill="#1E3A5F" font-size="12" font-weight="700">' + effH + 'cm MAX</text>';
    }

    bars.forEach(function (b) {
      var y = barY(b.cm);
      var h = barH(b.cm);
      svgHtml += '<rect x="' + b.x + '" y="' + y.toFixed(1) + '" width="88" height="' + h.toFixed(1) + '" rx="8" fill="' + b.color + '" />';
      svgHtml += '<text x="' + (b.x + 44) + '" y="' + Math.max(18, y - 7).toFixed(1) + '" text-anchor="middle" fill="' + b.color + '" font-size="14" font-weight="800">' + b.cm + 'cm</text>';
      svgHtml += '<text x="' + (b.x + 44) + '" y="252" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="700">' + b.label + '</text>';
    });
    svg.innerHTML = svgHtml;

    var deltaEl = $("svg-delta-summary");
    if (deltaEl) {
      if (!result.effectiveInCabin) {
        deltaEl.textContent = state.lang === "ko" ? "기내 반입 불가 노선 포함" : "In-cabin not allowed";
      } else {
        var sqText = state.lang === "ko"
          ? ("압착 " + result.squishCompressionCm + "cm · 체고 여유 " + (result.petHeightDeltaCm >= 0 ? "+" : "") + result.petHeightDeltaCm + "cm")
          : ("Squish " + result.squishCompressionCm + "cm · Headroom " + (result.petHeightDeltaCm >= 0 ? "+" : "") + result.petHeightDeltaCm + "cm");
        deltaEl.textContent = sqText;
      }
    }
  }

  function renderAffiliates(containerId, contextType) {
    var box = $(containerId);
    if (!box) return;
    var list = (state.config && Array.isArray(state.config.affiliates)) ? state.config.affiliates.slice() : [];
    list = list.filter(function (item) { return item && item.enabled !== false; });
    list.sort(function (a, b) {
      var aScore = a.placement === contextType ? 0 : 1;
      var bScore = b.placement === contextType ? 0 : 1;
      return aScore - bScore;
    });
    var chosen = list.slice(0, 3);
    box.innerHTML = "";
    chosen.forEach(function (aff) {
      var card = document.createElement("div");
      card.className = "affiliate-card";
      var title = state.lang === "ko" ? (aff.label_ko || aff.label) : aff.label;
      var desc = state.lang === "ko" ? (aff.description_ko || aff.description) : aff.description;
      var cta = state.lang === "ko" ? (aff.cta_ko || aff.cta) : aff.cta;
      card.innerHTML =
        '<div><span class="affiliate-tag">PARTNER</span>' +
        '<h4 class="affiliate-title"></h4>' +
        '<p class="affiliate-desc"></p></div>' +
        '<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer sponsored" data-automint-event="affiliate_click"></a>';
      card.querySelector(".affiliate-title").textContent = title;
      card.querySelector(".affiliate-desc").textContent = desc;
      var link = card.querySelector("a");
      link.href = aff.url || "https://www.chewy.com/";
      link.textContent = cta;
      card.querySelector("a").addEventListener("click", function () {
        emitCustomTelemetry("affiliate_click", { partner_id: aff.id });
      });
      box.appendChild(card);
    });
  }

  function readCabinInputs() {
    var legs = [$("in-leg-1").value];
    if ($("in-leg-2").value) legs.push($("in-leg-2").value);
    if ($("in-leg-3").value) legs.push($("in-leg-3").value);
    return {
      petName: $("in-pet-name").value.trim() || "Pet",
      species: $("in-pet-species").value,
      petWeightKg: parseFloat($("in-pet-weight").value || "0"),
      petHeightCm: parseFloat($("in-pet-height").value || "0"),
      petLengthCm: parseFloat($("in-pet-length").value || "0"),
      isBrachycephalic: $("in-pet-brachy").checked,
      carrierType: $("in-carrier-type").value,
      carrierWeightKg: parseFloat($("in-carrier-weight").value || "0"),
      carrierLengthCm: parseFloat($("in-carrier-l").value || "0"),
      carrierWidthCm: parseFloat($("in-carrier-w").value || "0"),
      carrierHeightCm: parseFloat($("in-carrier-h").value || "0"),
      carrierSquishCm: parseFloat($("in-carrier-squish").value || "0"),
      travelMonth: parseInt($("in-travel-month").value || "7", 10),
      legs: legs
    };
  }

  function runCabinAudit(skipTelemetry) {
    var input = readCabinInputs();
    var res = window.CabinPawsEngine.auditFlightJourney(input, state.airlinesMap);
    state.lastCabinResult = res;

    var cmpToggle = $("in-compare-toggle");
    var cmpWrap = $("compare-route-b-wrap");
    var cmpOut = $("compare-b-result");
    if (cmpWrap) cmpWrap.hidden = !(cmpToggle && cmpToggle.checked);
    if (cmpToggle && cmpToggle.checked && $("in-leg-b").value) {
      var inputB = Object.assign({}, input, { legs: [$("in-leg-b").value] });
      var resB = window.CabinPawsEngine.auditFlightJourney(inputB, state.airlinesMap);
      state.lastCompareResult = resB;
      if (cmpOut) {
        cmpOut.hidden = false;
        cmpOut.className = "alert-box is-" + resB.status;
        var bName = state.lang === "ko" ? resB.legs[0].name_ko : resB.legs[0].name_en;
        var bMsg = (state.lang === "ko" ? resB.reasonsKo : resB.reasonsEn).join(" ");
        cmpOut.textContent = (state.lang === "ko" ? "비교 노선 B (" + bName + "): " : "Route B (" + bName + "): ") + bMsg;
      }
    } else if (cmpOut) {
      cmpOut.hidden = true;
      state.lastCompareResult = null;
    }

    $("cabin-route-headline").textContent = res.legCodes.join(" → ");
    var stamp = $("cabin-stamp-badge");
    stamp.className = "stamp-badge stamp-" + res.status;
    stamp.textContent = t("stamp_" + res.status);

    var wLimitText = res.effectiveMaxWeightKg === null
      ? (state.lang === "ko" ? "좌석 수납 기준" : "Under-seat fit")
      : (res.effectiveMaxWeightKg + "kg");
    var metrics = [
      {
        label: state.lang === "ko" ? "총중량 (아이+가방)" : "Total Weight",
        val: res.totalWeightKg + "kg",
        sub: (state.lang === "ko" ? "한계 " : "Max ") + wLimitText
      },
      {
        label: state.lang === "ko" ? "좌석 밑 허용 높이" : "Max Squish Height",
        val: res.effectiveInCabin ? (res.effectiveMaxHeightCm + "cm") : (state.lang === "ko" ? "불가" : "Blocked"),
        sub: res.effectiveSoftOnly ? (state.lang === "ko" ? "소프트 전용" : "Soft Only") : (state.lang === "ko" ? "하드·소프트" : "Soft/Hard")
      },
      {
        label: state.lang === "ko" ? "가방 압착 필요량" : "Bag Compression",
        val: res.squishCompressionCm + "cm",
        sub: res.carrierHeightCm + " → " + res.effectiveMaxHeightCm + "cm"
      },
      {
        label: state.lang === "ko" ? "체고 여유 (서서 돌기)" : "Pet Headroom",
        val: (res.petHeightDeltaCm >= 0 ? "+" : "") + res.petHeightDeltaCm + "cm",
        sub: state.lang === "ko" ? ("아이 체고 " + res.petHeightCm + "cm") : ("Pet " + res.petHeightCm + "cm")
      }
    ];
    $("cabin-metrics-row").innerHTML = metrics.map(function (m) {
      return '<div class="metric-box"><div class="metric-label">' + escapeHtml(m.label) + '</div><div class="metric-val tabular">' + escapeHtml(m.val) + '</div><div class="metric-sub tabular">' + escapeHtml(m.sub) + '</div></div>';
    }).join("");

    var alertsBox = $("cabin-alerts-list");
    alertsBox.innerHTML = "";
    var msgs = state.lang === "ko" ? res.reasonsKo : res.reasonsEn;
    msgs.forEach(function (msg) {
      var div = document.createElement("div");
      div.className = "alert-box is-" + res.status;
      div.textContent = msg;
      alertsBox.appendChild(div);
    });
    res.brachyWarnings.forEach(function (bw) {
      var div = document.createElement("div");
      div.className = "alert-box is-" + (bw.type === "seasonal_ban" ? "danger" : "warn");
      div.textContent = state.lang === "ko" ? bw.ko : bw.en;
      alertsBox.appendChild(div);
    });
    var acNotes = state.lang === "ko" ? res.aircraftNotesKo : res.aircraftNotesEn;
    if (acNotes.length > 0) {
      var noteDiv = document.createElement("div");
      noteDiv.className = "alert-box";
      noteDiv.textContent = "✈️ " + acNotes.join(" / ");
      alertsBox.appendChild(noteDiv);
    }

    renderSquishSvg(res);

    var legBox = $("leg-matrix-list");
    legBox.innerHTML = "";
    var showAllLegs = res.legs.length <= 1 || hasStarter() || state.activeSample === 1;
    res.legs.forEach(function (leg, idx) {
      var row = document.createElement("div");
      var isWeak = (leg.code === res.weightLimitingLeg || leg.code === res.heightLimitingLeg || leg.code === res.softLimitingLeg || !leg.in_cabin_allowed);
      row.className = "leg-row" + (isWeak ? " is-weakest" : "");
      var legName = state.lang === "ko" ? leg.name_ko : leg.name_en;
      var wCapLabel = leg.max_total_weight_kg
        ? (leg.max_total_weight_kg + "kg")
        : (state.lang === "ko" ? "좌석 수납 기준" : "Under-seat fit");
      var hCapVal = (input.carrierType === "hard" && !leg.soft_sided_only)
        ? leg.max_dims_cm.height_hard
        : leg.max_dims_cm.height_soft_squish;
      var dimText = !leg.in_cabin_allowed
        ? (state.lang === "ko" ? "기내 탑승 불가" : "Cabin Not Permitted")
        : (wCapLabel + " · " + hCapVal + "cm" + (leg.soft_sided_only ? (state.lang === "ko" ? " · 소프트 전용" : " · Soft Only") : ""));
      if (!showAllLegs && idx > 0) {
        dimText = state.lang === "ko" ? "🔒 Starter 패스로 전체 환승 비교표 열기" : "🔒 Unlock full leg matrix with Starter Pass";
      }
      row.innerHTML = '<strong>' + (idx + 1) + '. ' + escapeHtml(legName) + ' (' + escapeHtml(leg.code) + ')</strong><span class="tabular">' + escapeHtml(dimText) + '</span>';
      legBox.appendChild(row);
    });
    $("leg-pro-gate-banner").hidden = showAllLegs;

    var routeBlocked = !res.effectiveInCabin || res.seasonalBanLegs.length > 0;
    var compareBlocked = Boolean(state.lastCompareResult && (!state.lastCompareResult.effectiveInCabin || state.lastCompareResult.seasonalBanLegs.length > 0));
    var ctx = (routeBlocked || compareBlocked) ? "cabin_blocked" : "squish_warning";
    renderAffiliates("affiliate-cards-cabin", ctx);
    syncPrintTagAndCanvas();
    if (!skipTelemetry) emitCustomTelemetry("audit_run", { legs: res.legCodes.join(",") });
  }

  function runQuarantineAudit(skipTelemetry) {
    var regionId = $("q-region").value;
    $("q-us-risk-wrap").hidden = regionId !== "US_CDC";
    var input = {
      regionId: regionId,
      usRiskLevel: $("q-us-risk").value,
      birthDate: $("q-birth-date").value,
      targetDate: $("q-target-date").value,
      chipDate: $("q-chip-date").value,
      rabies1Date: $("q-rabies1-date").value,
      rabies2Date: $("q-rabies2-date").value,
      titerDate: $("q-titer-date").value,
      titerIuMl: parseFloat($("q-titer-val").value || "0.5")
    };
    var res = window.CabinPawsEngine.auditQuarantineTimeline(input, state.regionsMap);
    state.lastQuarResult = res;

    $("quar-region-headline").textContent = state.lang === "ko" ? res.region.name_ko : res.region.name_en;
    var stamp = $("quar-stamp-badge");
    stamp.className = "stamp-badge stamp-" + res.status;
    stamp.textContent = t("q_stamp_" + res.status);

    var alertsBox = $("quar-alerts-list");
    alertsBox.innerHTML = "";
    var msgs = state.lang === "ko" ? res.alertsKo : res.alertsEn;
    msgs.forEach(function (m) {
      var div = document.createElement("div");
      div.className = "alert-box is-" + res.status;
      div.textContent = m;
      alertsBox.appendChild(div);
    });

    $("quar-fix-wrap").hidden = !res.orderError;

    var list = $("quar-milestones-list");
    list.innerHTML = "";
    res.milestones.forEach(function (ms) {
      var item = document.createElement("div");
      item.className = "timeline-item" + (ms.ok ? "" : " is-err");
      item.innerHTML = '<div class="timeline-date tabular"></div><div><div class="timeline-title"></div><div class="timeline-desc"></div></div>';
      item.querySelector(".timeline-date").textContent = ms.date;
      item.querySelector(".timeline-title").textContent = state.lang === "ko" ? ms.titleKo : ms.titleEn;
      item.querySelector(".timeline-desc").textContent = state.lang === "ko" ? ms.descKo : ms.descEn;
      list.appendChild(item);
    });

    renderAffiliates("affiliate-cards-quarantine", "quarantine_prep");
    syncPrintTagAndCanvas();
    if (!skipTelemetry) emitCustomTelemetry("quarantine_check", { region: regionId });
  }

  function applyOrderFixSimulation() {
    if (!state.lastQuarResult || !state.lastQuarResult.suggestedFix) return;
    var fix = state.lastQuarResult.suggestedFix;
    $("q-rabies1-date").value = fix.rabies1Date;
    if (fix.rabies2Date) $("q-rabies2-date").value = fix.rabies2Date;
    $("q-titer-date").value = fix.titerDate;
    runQuarantineAudit(false);
    showToast(state.lang === "ko"
      ? ("칩 이식 후 재접종(" + fix.rabies1Date + ") 기준으로 일정을 다시 계산했습니다! 대기 완료일: " + fix.earliestArrivalDate)
      : ("Recalculated from valid post-microchip shot (" + fix.rabies1Date + ")! Wait finishes: " + fix.earliestArrivalDate));
  }

  function renderPassportUI() {
    var tabsWrap = $("pet-tabs");
    tabsWrap.innerHTML = "";
    state.passports.forEach(function (p, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pet-pill" + (idx === state.activePetIndex ? " is-active" : "");
      btn.textContent = (p.species === "cat" ? "🐱 " : "🐶 ") + (p.name || "Pet " + (idx + 1));
      btn.addEventListener("click", function () {
        state.activePetIndex = idx;
        renderPassportUI();
      });
      tabsWrap.appendChild(btn);
    });

    var pet = state.passports[state.activePetIndex] || state.passports[0];
    $("p-name").value = pet.name || "";
    $("p-breed").value = pet.breed || "";
    $("p-chip-num").value = pet.microchip_number || "";
    $("p-flight-code").value = pet.flight_code || "";
    $("p-owner-name").value = pet.owner_name || "";
    $("p-phone-1").value = pet.phone_1 || "";
    $("p-phone-2").value = pet.phone_2 || "";
    $("p-chk-seat").checked = Boolean(pet.checklist && pet.checklist.airline_pet_seat_reserved);
    $("p-chk-tag").checked = Boolean(pet.checklist && pet.checklist.carrier_tag_attached);
    $("p-chk-docs").checked = Boolean(pet.checklist && pet.checklist.quarantine_docs_printed);
    updateChipFeedback();
    syncPrintTagAndCanvas();
  }

  function updateChipFeedback() {
    var res = window.CabinPawsEngine.validateMicrochip15($("p-chip-num").value);
    var fb = $("p-chip-feedback");
    if (!fb) return;
    if (res.state === "empty") {
      fb.style.color = "var(--text-muted)";
      fb.textContent = state.lang === "ko" ? "숫자 15자리를 입력하면 형식을 바로 확인합니다." : "Enter 15 digits to verify format.";
    } else if (res.state === "valid") {
      fb.style.color = "var(--status-pass)";
      fb.textContent = state.lang === "ko" ? "✓ 15자리 국제 규격 숫자 형식이 올바릅니다." : "✓ Valid 15-digit microchip format.";
    } else {
      fb.style.color = "var(--status-warn)";
      fb.textContent = state.lang === "ko"
        ? ("현재 " + res.length + "자리입니다. 15자리 숫자인지 확인해 주세요 (저장은 가능합니다).")
        : ("Currently " + res.length + " digits. Please verify 15-digit format.");
    }
  }

  function saveCurrentPassport() {
    var pet = state.passports[state.activePetIndex] || state.passports[0];
    pet.name = $("p-name").value.trim() || "Pet";
    pet.breed = $("p-breed").value.trim();
    pet.microchip_number = $("p-chip-num").value.trim();
    pet.flight_code = $("p-flight-code").value.trim();
    pet.owner_name = $("p-owner-name").value.trim();
    pet.phone_1 = $("p-phone-1").value.trim();
    pet.phone_2 = $("p-phone-2").value.trim();
    pet.weight_kg = parseFloat($("in-pet-weight").value || pet.weight_kg || "4.2");
    pet.height_cm = parseFloat($("in-pet-height").value || pet.height_cm || "23");
    pet.length_cm = parseFloat($("in-pet-length").value || pet.length_cm || "31");
    pet.microchip_date = $("q-chip-date").value || pet.microchip_date;
    pet.rabies_v1_date = $("q-rabies1-date").value || pet.rabies_v1_date;
    pet.rabies_v2_date = $("q-rabies2-date").value || pet.rabies_v2_date;
    pet.titer_draw_date = $("q-titer-date").value || pet.titer_draw_date;
    pet.titer_iu_ml = parseFloat($("q-titer-val").value || pet.titer_iu_ml || "0.5");
    pet.checklist = {
      airline_pet_seat_reserved: $("p-chk-seat").checked,
      carrier_tag_attached: $("p-chk-tag").checked,
      quarantine_docs_printed: $("p-chk-docs").checked
    };
    safeWriteStorage(STORAGE_PASSPORTS, state.passports);
    renderPassportUI();
    showToast(state.lang === "ko" ? ("'" + pet.name + "' 항공 여권 기록을 이 브라우저에 안전하게 저장했습니다.") : ("Saved '" + pet.name + "' passport locally."));
  }

  function syncPrintTagAndCanvas() {
    var pet = state.passports[state.activePetIndex] || state.passports[0];
    var petName = $("in-pet-name").value.trim() || pet.name || "Kong-i";
    var weight = $("in-pet-weight").value || pet.weight_kg || "4.2";
    var chip = $("p-chip-num").value || pet.microchip_number || "410100012345678";
    var flight = $("p-flight-code").value || pet.flight_code || "KE901 / AF267";
    var owner = $("p-owner-name").value || pet.owner_name || "OWNER";
    var p1 = $("p-phone-1").value || pet.phone_1 || "";
    var p2 = $("p-phone-2").value || pet.phone_2 || "";

    var preview = $("tag-preview-details");
    if (preview) {
      preview.innerHTML =
        "<div><strong>Pet:</strong> " + escapeHtml(petName) + " (" + escapeHtml(weight) + "kg)</div>" +
        "<div class='tabular'><strong>Microchip:</strong> " + escapeHtml(chip) + "</div>" +
        "<div class='tabular'><strong>Flight:</strong> " + escapeHtml(flight) + "</div>" +
        "<div class='tabular'><strong>Owner:</strong> " + escapeHtml(owner) + " · " + escapeHtml(p1) + (p2 ? " / " + escapeHtml(p2) : "") + "</div>";
    }

    var printEl = $("print-tag-content");
    if (printEl) {
      var res = state.lastCabinResult;
      var qRes = state.lastQuarResult;
      var routeTxt = res ? res.legCodes.join(" → ") : flight;
      var qTxt = qRes ? (qRes.summaryDday || "-") : "-";
      printEl.innerHTML =
        '<div class="print-tag-box">' +
          '<div class="tag-header-4lang">LIVE ANIMAL · 살아있는 반려동물 · 動物輸送中 (生きている動物) · ANIMAL VIVANT</div>' +
          '<div class="print-grid-2" style="margin-top:10px; font-size:13px;">' +
            '<div><strong>PET / 반려동물:</strong> ' + escapeHtml(petName) + ' (' + escapeHtml(weight) + 'kg)<br><strong>BREED / 품종:</strong> ' + escapeHtml(pet.breed || "-") + '</div>' +
            '<div class="tabular"><strong>MICROCHIP / 칩번호:</strong> ' + escapeHtml(chip) + '<br><strong>FLIGHT / 항공편:</strong> ' + escapeHtml(flight) + ' (' + escapeHtml(routeTxt) + ')</div>' +
          '</div>' +
          '<div style="margin-top:8px; font-size:12.5px;" class="tabular"><strong>EMERGENCY CONTACT / 비상 연락처:</strong> ' + escapeHtml(owner) + ' · ' + escapeHtml(p1) + (p2 ? ' / ' + escapeHtml(p2) : '') + '</div>' +
          '<div style="margin-top:8px; padding:8px; border:1px solid #CBD5E1; font-size:11.5px;">' +
            '<strong>CARE &amp; SAFETY NOTICE:</strong> Do not open unless emergency. Water/food only if instructed by caregiver.<br>' +
            '임의 개방 금지 · 물/간식은 보호자 안내 시에만 급여 · 緊急時以外開放禁止 (水・おやつ確認) · Ne pas ouvrir sauf urgence.' +
          '</div>' +
        '</div>' +
        '<div class="print-cut-line">✂️ --- Fold / Cut Here (케이지 지퍼·손잡이 부착용 2단 접이) --- ✂️</div>' +
        '<div class="print-tag-box">' +
          '<h3 style="margin:0 0 8px 0;">AIRPORT &amp; QUARANTINE FINAL CHECKLIST</h3>' +
          '<div style="font-size:12.5px; line-height:1.7;">' +
            '☐ Airline In-Cabin Pet Reservation Confirmed (' + escapeHtml(routeTxt) + ')<br>' +
            '☐ Soft Carrier Compression &amp; Stand-Turn Checked (' + (res ? escapeHtml(res.effectiveMaxHeightCm) + 'cm max' : '') + ')<br>' +
            '☐ 15-Digit Microchip Scanned &amp; Matches Certificates (' + escapeHtml(chip) + ')<br>' +
            '☐ Rabies Vaccine, Blood Test (&gt;=0.5 IU/ml) &amp; Export Health Certificate Originals Packed (Key Date: ' + escapeHtml(qTxt) + ')' +
          '</div>' +
        '</div>';
    }

    drawBoardingCanvas(petName, weight);
  }

  function drawBoardingCanvas(petName, weight) {
    var canvas = $("boarding-card-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var w = 1080;
    var h = 1920;

    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, w, h);

    // Top 280px Navy Header
    ctx.fillStyle = "#1E3A5F";
    ctx.fillRect(0, 0, w, 280);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("CABINPAWS ATLAS", 72, 115);
    ctx.font = "600 28px sans-serif";
    ctx.fillStyle = "#BFDBFE";
    ctx.fillText("PET BOARDING & QUARANTINE PRE-CHECK", 72, 175);
    ctx.fillText(new Date().toISOString().slice(0, 10), 72, 225);

    // Middle 920px White Card
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(60, 320, 960, 1040);
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 4;
    ctx.strokeRect(60, 320, 960, 1040);

    var res = state.lastCabinResult;
    var qRes = state.lastQuarResult;
    var st = res ? res.status : "pass";
    var badgeBg = st === "pass" ? "#F0FDF4" : (st === "warn" ? "#FFFBEB" : "#FEF2F2");
    var badgeFg = st === "pass" ? "#15803D" : (st === "warn" ? "#D97706" : "#DC2626");

    ctx.fillStyle = "#0F172A";
    ctx.font = "bold 56px sans-serif";
    ctx.fillText(petName + " · " + weight + "kg", 110, 420);

    ctx.fillStyle = "#1E3A5F";
    ctx.font = "bold 42px sans-serif";
    ctx.fillText(res ? res.legCodes.join("  →  ") : "KE → AF", 110, 500);

    // Status Stamp Pill
    ctx.fillStyle = badgeBg;
    ctx.fillRect(110, 545, 520, 90);
    ctx.strokeStyle = badgeFg;
    ctx.lineWidth = 4;
    ctx.strokeRect(110, 545, 520, 90);
    ctx.fillStyle = badgeFg;
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(t("stamp_" + st), 145, 603);

    // Specs Lines
    ctx.fillStyle = "#334155";
    ctx.font = "600 32px sans-serif";
    var maxW = res && res.effectiveMaxWeightKg ? (res.effectiveMaxWeightKg + " kg") : "Under-Seat Fit";
    var maxH = res ? (res.effectiveMaxHeightCm + " cm" + (res.effectiveSoftOnly ? " SOFT ONLY" : "")) : "19 cm";
    ctx.fillText("Strictest Weight Cap:  " + maxW, 110, 720);
    ctx.fillText("Under-Seat Height:    " + maxH, 110, 785);
    ctx.fillText("Pet Headroom Delta:   " + (res ? ((res.petHeightDeltaCm >= 0 ? "+" : "") + res.petHeightDeltaCm + " cm") : "-4 cm"), 110, 850);
    ctx.fillText("Quarantine Status:    " + (qRes ? t("q_stamp_" + qRes.status) : "Checked"), 110, 915);
    if (qRes && qRes.summaryDday) {
      ctx.fillText("Key Readiness Date:   " + qRes.summaryDday, 110, 980);
    }

    // Dashed divider
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(90, 1060);
    ctx.lineTo(990, 1060);
    ctx.strokeStyle = "#CBD5E1";
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#64748B";
    ctx.font = "600 26px sans-serif";
    ctx.fillText("0% Server Upload · Calculated privately in browser", 110, 1140);
    ctx.fillText("Always re-confirm final aircraft & entry docs before flight.", 110, 1190);

    // Bottom Passport Mist Footer + Barcode Graphic
    ctx.fillStyle = "#EFF6FF";
    ctx.fillRect(60, 1420, 960, 420);
    ctx.fillStyle = "#1E3A5F";
    for (var i = 0; i < 42; i++) {
      var barW = (i % 3 === 0) ? 14 : ((i % 2 === 0) ? 8 : 4);
      ctx.fillRect(110 + i * 20, 1480, barW, 140);
    }
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("leonard1021-bot.github.io/cabinpawsatlas", 110, 1710);
    ctx.fillStyle = "#334155";
    ctx.font = "600 26px sans-serif";
    ctx.fillText("16 Airlines · 4 Quarantine Regions · 4-Language Cage Tag", 110, 1765);
  }

  function unlockViaReward(source) {
    state.rewardUnlocked = true;
    safeWriteStorage(STORAGE_REWARD, true);
    renderPassStatus();
    if ($("reward-modal")) $("reward-modal").hidden = true;
    trackCanonical("reward_unlock");
    emitCustomTelemetry("reward_unlock", { source: source });
    showToast(t("reward_unlocked_toast"));
  }

  function downloadBlob(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function handleShareOrSaveCard() {
    var canvas = $("boarding-card-canvas");
    if (canvas) {
      var dataUrl = canvas.toDataURL("image/png");
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = "cabinpaws-boarding-card-9x16.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    var res = state.lastCabinResult;
    var summary = "CabinPaws Atlas: " + ($("in-pet-name").value || "Pet") + " (" + (res ? res.legCodes.join("->") : "") + ")";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(function () {});
    }
    trackCanonical("share_click");
    emitCustomTelemetry("share_click", { card: "9x16_png" });
    unlockViaReward("share_card");
  }

  function handleExportIcs() {
    if (!hasRewardOrStarter()) {
      $("reward-modal").hidden = false;
      return;
    }
    if (!state.lastQuarResult) runQuarantineAudit(true);
    var petName = $("in-pet-name").value.trim() || "Pet";
    var regLabel = state.lang === "ko" ? state.lastQuarResult.region.name_ko : state.lastQuarResult.region.name_en;
    var ics = window.CabinPawsEngine.buildIcsCalendar(state.lastQuarResult.milestones, petName, regLabel, state.lang);
    downloadBlob("cabinpaws-quarantine-schedule.ics", ics, "text/calendar;charset=utf-8");
    emitCustomTelemetry("ics_export", { region: state.lastQuarResult.regionId });
  }

  function handlePrintTag() {
    if (!hasRewardOrStarter()) {
      $("reward-modal").hidden = false;
      return;
    }
    syncPrintTagAndCanvas();
    emitCustomTelemetry("print_tag", {});
    window.print();
  }

  function runSample(num) {
    state.activeSample = num;
    var btns = document.querySelectorAll(".sample-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].id === "btn-sample-" + num);
    }
    if (num === 1) {
      switchTab("cabin");
      $("in-pet-name").value = state.lang === "ko" ? "콩이" : "Kong-i";
      $("in-pet-species").value = "dog";
      $("in-pet-weight").value = "4.2";
      $("in-pet-height").value = "23";
      $("in-pet-length").value = "31";
      $("in-pet-brachy").checked = false;
      $("in-carrier-type").value = "soft";
      $("in-carrier-weight").value = "1.3";
      $("in-carrier-l").value = "43";
      $("in-carrier-w").value = "27";
      $("in-carrier-h").value = "24";
      $("in-carrier-squish").value = "19";
      $("in-leg-1").value = "KE";
      $("in-leg-2").value = "AF";
      $("in-leg-3").value = "";
      $("in-compare-toggle").checked = false;
      runCabinAudit(false);
      showToast(state.lang === "ko" ? "샘플 1 로드 완료: 대한항공(7kg·19cm) + 에어프랑스(소프트 전용) 교집합을 확인하세요." : "Sample 1 loaded: Korean Air (7kg/19cm) + Air France (Soft Only).");
    } else if (num === 2) {
      switchTab("cabin");
      $("in-pet-name").value = state.lang === "ko" ? "뭉치" : "Mungchi";
      $("in-pet-species").value = "dog";
      $("in-pet-weight").value = "5.5";
      $("in-pet-height").value = "26";
      $("in-pet-length").value = "33";
      $("in-pet-brachy").checked = true;
      $("in-carrier-type").value = "soft";
      $("in-carrier-weight").value = "1.2";
      $("in-carrier-l").value = "42";
      $("in-carrier-w").value = "26";
      $("in-carrier-h").value = "23";
      $("in-carrier-squish").value = "21";
      $("in-travel-month").value = "7";
      $("in-leg-1").value = "KE";
      $("in-leg-2").value = "";
      $("in-leg-3").value = "";
      $("in-compare-toggle").checked = true;
      $("in-leg-b").value = "NH";
      runCabinAudit(false);
      showToast(state.lang === "ko" ? "샘플 2 로드 완료: 대한항공 김포→제주 vs ANA 도쿄(5/1~10/31 단두종 운송 중단) 비교!" : "Sample 2 loaded: Korean Air GMP-CJU vs ANA Tokyo May-Oct Snub-Nosed Ban!");
    } else if (num === 3) {
      switchTab("quarantine");
      $("in-pet-name").value = state.lang === "ko" ? "나비" : "Nabi";
      $("in-pet-species").value = "cat";
      $("in-pet-weight").value = "4.8";
      $("in-pet-height").value = "22";
      $("in-pet-length").value = "32";
      $("in-pet-brachy").checked = false;
      $("q-region").value = "JP_MAFF";
      $("q-birth-date").value = "2024-03-10";
      $("q-target-date").value = "2027-04-15";
      $("q-rabies1-date").value = "2026-08-10";
      $("q-chip-date").value = "2026-08-25";
      $("q-rabies2-date").value = "";
      $("q-titer-date").value = "2026-09-25";
      $("q-titer-val").value = "1.84";
      runCabinAudit(true);
      runQuarantineAudit(false);
      showToast(state.lang === "ko" ? "샘플 3 로드 완료: 칩 등록(8/25) 전 광견병 접종(8/10) 순서 오류가 감지되었습니다!" : "Sample 3 loaded: Rabies shot (Aug 10) before microchip (Aug 25) order trap detected!");
    }
    emitCustomTelemetry("sample_click", { sample: num });
  }

  function validatePolarLicense() {
    var input = $("input-pass-code");
    var fb = $("pass-feedback");
    if (!input || !fb) return;
    var code = String(input.value || "").trim().toUpperCase();
    if (!code) {
      fb.className = "pass-feedback is-err";
      fb.textContent = t("pass_empty_err");
      fb.hidden = false;
      return;
    }

    var cfg = state.config || {};
    var validateUrl = cfg.polar_validate_url || "https://api.polar.sh/v1/customer-portal/license-keys/validate";
    var activateUrl = cfg.polar_activate_url || "https://api.polar.sh/v1/customer-portal/license-keys/activate";
    var orgId = String(cfg.polar_organization_id || cfg.polar_org_id || "cca3d94f-9858-49af-83e5-184756a7e4cf").trim();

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

    var validatePayload = orgId ? { key: code, organization_id: orgId } : { key: code };
    var activatePayload = orgId
      ? { key: code, organization_id: orgId, label: "CabinPaws Browser" }
      : { key: code, label: "CabinPaws Browser" };
    postJson(validateUrl, validatePayload)
      .catch(function () {
        return postJson(activateUrl, activatePayload);
      })
      .then(function (data) {
        if (!data || data.status === "revoked" || data.status === "disabled" || data.status === "expired") {
          throw new Error("inactive");
        }
        var tier = "starter";
        var prodId = String(data.benefit_id || data.product_id || "");
        var metaTier = data.meta && data.meta.tier ? String(data.meta.tier).toLowerCase() : "";
        if (metaTier === "pro" || code.indexOf("CPWPRO-") === 0 || (cfg.polar_pro_product_id && prodId === cfg.polar_pro_product_id)) {
          tier = "pro";
        }
        state.license = {
          tier: tier,
          keyLast4: code.slice(-4),
          validatedAt: new Date().toISOString()
        };
        safeWriteStorage(STORAGE_LICENSE, state.license);
        fb.className = "pass-feedback is-ok";
        fb.textContent = t("pass_ok_msg");
        fb.hidden = false;
        renderPassStatus();
        runCabinAudit(true);
        emitCustomTelemetry("pass_activated", { tier: tier });
      })
      .catch(function () {
        fb.className = "pass-feedback is-err";
        fb.textContent = t("pass_fail_err");
        fb.hidden = false;
      });
  }

  function applyQueryDeepLinks() {
    var params = new URLSearchParams(window.location.search || "");
    var sample = params.get("sample");
    var airline = params.get("airline");
    var tab = params.get("tab");
    var region = params.get("region");

    if (sample === "1" || sample === "2" || sample === "3") {
      runSample(parseInt(sample, 10));
      return;
    }
    if (airline && state.airlinesMap[airline.toUpperCase()]) {
      switchTab("cabin");
      $("in-leg-1").value = airline.toUpperCase();
      $("in-leg-2").value = "";
      $("in-leg-3").value = "";
      runCabinAudit(true);
    }
    if (region && state.regionsMap[region]) {
      $("q-region").value = region;
    }
    if (tab === "quarantine" || tab === "passport" || tab === "cabin") {
      switchTab(tab);
    }
  }

  function bindEvents() {
    $("lang-toggle").addEventListener("click", function () {
      state.lang = state.lang === "ko" ? "en" : "ko";
      try { window.localStorage.setItem(STORAGE_LANG, state.lang); } catch (_) {}
      applyStaticI18n();
      runCabinAudit(true);
      runQuarantineAudit(true);
      renderPassportUI();
    });

    ["cabin", "quarantine", "passport"].forEach(function (tb) {
      $("tab-btn-" + tb).addEventListener("click", function () { switchTab(tb); });
    });

    $("btn-sample-1").addEventListener("click", function () { runSample(1); });
    $("btn-sample-2").addEventListener("click", function () { runSample(2); });
    $("btn-sample-3").addEventListener("click", function () { runSample(3); });

    $("in-compare-toggle").addEventListener("change", function () { runCabinAudit(true); });
    $("btn-run-cabin-audit").addEventListener("click", function () { runCabinAudit(false); });
    $("btn-run-quarantine").addEventListener("click", function () { runQuarantineAudit(false); });
    $("q-region").addEventListener("change", function () { runQuarantineAudit(true); });
    $("btn-fix-order").addEventListener("click", applyOrderFixSimulation);

    $("btn-share-card").addEventListener("click", handleShareOrSaveCard);
    $("btn-download-png").addEventListener("click", handleShareOrSaveCard);
    $("btn-share-unlock-trigger").addEventListener("click", handleShareOrSaveCard);
    $("btn-export-ics").addEventListener("click", handleExportIcs);
    $("btn-print-tag-cabin").addEventListener("click", handlePrintTag);
    $("btn-print-tag-passport").addEventListener("click", handlePrintTag);

    $("btn-open-reward-modal").addEventListener("click", function () { $("reward-modal").hidden = false; });
    $("btn-close-reward-modal").addEventListener("click", function () { $("reward-modal").hidden = true; });
    $("btn-offerwall-unlock").addEventListener("click", function () { unlockViaReward("offerwall"); });

    $("btn-open-pass-modal").addEventListener("click", function () {
      $("pass-modal").hidden = false;
      emitCustomTelemetry("pass_modal_open", {});
    });
    var openPassLinks = document.querySelectorAll("[data-open-pass]");
    for (var i = 0; i < openPassLinks.length; i++) {
      openPassLinks[i].addEventListener("click", function () {
        $("pass-modal").hidden = false;
        emitCustomTelemetry("pass_modal_open", {});
      });
    }
    $("btn-close-pass-modal").addEventListener("click", function () { $("pass-modal").hidden = true; });
    $("btn-activate-pass").addEventListener("click", validatePolarLicense);
    $("input-pass-code").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        validatePolarLicense();
      }
    });
    $("btn-deactivate-pass").addEventListener("click", function () {
      state.license = null;
      try { window.localStorage.removeItem(STORAGE_LICENSE); } catch (_) {}
      $("pass-feedback").className = "pass-feedback is-ok";
      $("pass-feedback").textContent = t("pass_cleared");
      $("pass-feedback").hidden = false;
      renderPassStatus();
      runCabinAudit(true);
    });

    $("p-chip-num").addEventListener("input", updateChipFeedback);
    $("btn-save-passport").addEventListener("click", saveCurrentPassport);
    $("btn-sync-to-tools").addEventListener("click", function () {
      var pet = state.passports[state.activePetIndex] || state.passports[0];
      $("in-pet-name").value = pet.name || "";
      if (pet.species === "cat" || pet.species === "dog") $("in-pet-species").value = pet.species;
      $("in-pet-brachy").checked = Boolean(pet.is_brachycephalic);
      $("in-pet-weight").value = pet.weight_kg || 4.2;
      $("in-pet-height").value = pet.height_cm || 23;
      $("in-pet-length").value = pet.length_cm || 31;
      if (pet.microchip_date) $("q-chip-date").value = pet.microchip_date;
      if (pet.rabies_v1_date) $("q-rabies1-date").value = pet.rabies_v1_date;
      if (pet.rabies_v2_date) $("q-rabies2-date").value = pet.rabies_v2_date;
      if (pet.titer_draw_date) $("q-titer-date").value = pet.titer_draw_date;
      if (pet.titer_iu_ml) $("q-titer-val").value = pet.titer_iu_ml;
      runCabinAudit(true);
      runQuarantineAudit(true);
      switchTab("cabin");
    });

    $("btn-add-pet").addEventListener("click", function () {
      if (!hasPro() && state.passports.length >= 1) {
        showToast(t("pro_needed_alert"));
        $("pass-modal").hidden = false;
        return;
      }
      state.passports.push({
        id: "pet_" + Date.now(),
        name: state.lang === "ko" ? ("반려동물 " + (state.passports.length + 1)) : ("Pet " + (state.passports.length + 1)),
        species: "dog",
        breed: "",
        weight_kg: 4.5,
        height_cm: 22,
        length_cm: 30,
        microchip_number: "",
        flight_code: "",
        owner_name: "",
        phone_1: "",
        phone_2: "",
        checklist: { airline_pet_seat_reserved: false, carrier_tag_attached: false, quarantine_docs_printed: false }
      });
      state.activePetIndex = state.passports.length - 1;
      safeWriteStorage(STORAGE_PASSPORTS, state.passports);
      renderPassportUI();
    });

    $("btn-export-vault").addEventListener("click", function () {
      if (!hasPro()) {
        showToast(t("pro_needed_alert"));
        $("pass-modal").hidden = false;
        return;
      }
      var payload = JSON.stringify({ version: "1.0", exported_at: new Date().toISOString(), pets: state.passports }, null, 2);
      downloadBlob("my-pets.cabinpaws.json", payload, "application/json");
    });

    $("input-import-vault").addEventListener("change", function (ev) {
      if (!hasPro()) {
        showToast(t("pro_needed_alert"));
        $("pass-modal").hidden = false;
        return;
      }
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var pets = window.CabinPawsEngine.parsePassportVaultText(reader.result);
          state.passports = pets;
          state.activePetIndex = 0;
          safeWriteStorage(STORAGE_PASSPORTS, pets);
          renderPassportUI();
          showToast(state.lang === "ko" ? ("여권 백업 파일에서 " + pets.length + "마리 기록을 복원했습니다.") : ("Restored " + pets.length + " pet records."));
        } catch (_) {
          showToast(state.lang === "ko" ? "유효한 여권 백업 파일이 아닙니다." : "Invalid passport backup file.");
        }
      };
      reader.readAsText(file);
    });

    $("btn-export-csv").addEventListener("click", function () {
      if (!hasPro()) {
        showToast(t("pro_needed_alert"));
        $("pass-modal").hidden = false;
        return;
      }
      var csv = window.CabinPawsEngine.buildPassportCsv(state.passports);
      downloadBlob("cabinpaws-passport-checklist.csv", csv, "text/csv;charset=utf-8");
    });
  }

  function hydrateRemoteData() {
    if (window.location.protocol === "file:") return;
    fetch("v1/airline_quarantine_rules.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        if (Array.isArray(data.airlines) && data.airlines.length >= 16) {
          state.airlines = data.airlines;
          rebuildMaps();
          populateAirlineSelects();
          runCabinAudit(true);
        }
        if (Array.isArray(data.quarantine_regions) && data.quarantine_regions.length >= 4) {
          var rmap = {};
          data.quarantine_regions.forEach(function (reg) { rmap[reg.id] = reg; });
          state.regionsMap = rmap;
          runQuarantineAudit(true);
        }
      })
      .catch(function () {});

    fetch("data/config.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg) return;
        state.config = Object.assign({}, state.config, cfg);
        renderPassStatus();
        runCabinAudit(true);
      })
      .catch(function () {});
  }

  function init() {
    applyStaticI18n();
    bindEvents();
    runCabinAudit(true);
    runQuarantineAudit(true);
    renderPassportUI();
    applyQueryDeepLinks();
    hydrateRemoteData();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
