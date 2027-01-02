(function () {
  "use strict";

  var CFG = window.MNC_CONFIG || {};
  var API_BASE = String(CFG.api_base_url || "https://automint-telemetry.automintlabs.workers.dev").replace(/\/+$/, "");
  var DEVICE_KEY = "mncbranding.device_id.v1";
  var AUTH_KEY = "mncbranding.auth.v1";
  var LEAD_SESSION_KEY = "mncbranding.lead_session.v1";
  var READER_PREFS_KEY = "mncbranding.reader_prefs.v1";
  var INQUIRY_DRAFT_KEY = "mncbranding.inquiry_draft.v1";
  var CLINIC_DRAFT_KEY = "clinicDraft";
  var SRC_TAG_KEY = "mncbranding.src_tag.v1";
  var CHECKOUT_PENDING_KEY = "mncbranding.checkout_pending.v1";

  var PAIN_VOL_MAP = {
    naming_trademark: "vol1",
    detail_copy: "vol2",
    pricing_margin: "vol3",
    core_execution: "vol1",
  };

  var VOL0_CHECKLIST_CATALOG = [
    { key: "01.0", ch: 0, vol: "vol1", chapter: "Vol.1 · 1장 고객 결핍 해부", label: "우리 브랜드의 3초 한 줄 설명 초안 적기" },
    { key: "01.1", ch: 0, vol: "vol1", chapter: "Vol.1 · 2장 One-Line Core 공식", label: "경쟁사 대신 우리를 고르는 1가지 이유 고정" },
    { key: "01.2", ch: 0, vol: "vol1", chapter: "Vol.1 · 5장 Hook-Core-Proof", label: "상세페이지 첫 줄의 회사 자랑 문구 삭제" },
    { key: "02.0", ch: 1, vol: "vol1", chapter: "Vol.1 · 4장 무경쟁 카테고리 재정의", label: "타겟 고객을 '단 1명의 구체적 상황'으로 좁히기" },
    { key: "02.1", ch: 1, vol: "vol2", chapter: "Vol.2 · 3장 브랜드 언어 사전", label: "추상 형용사(최고·혁신·프리미엄) 3개 지우기" },
    { key: "02.2", ch: 1, vol: "vol1", chapter: "Vol.1 · 3장 네이밍 대조 구조", label: "상표 거절 위험 단어 키프리스 조회 점검" },
    { key: "03.0", ch: 2, vol: "vol2", chapter: "Vol.2 · 2장 85:12:3 컬러 황금비", label: "메인 컬러를 4색 이내(85:12:3)로 잠그기" },
    { key: "03.1", ch: 2, vol: "vol2", chapter: "Vol.2 · 4장 1클릭 선체험 Trigger", label: "로그인 전 10초 만에 맛볼 체험 요소 배치" },
    { key: "03.2", ch: 2, vol: "vol2", chapter: "Vol.2 · 5장 모바일 360px 리듬", label: "모바일 360px 화면에서 가로 깨짐 0px 검수" },
    { key: "04.0", ch: 3, vol: "vol3", chapter: "Vol.3 · 1장 할인 없는 가격 결정권", label: "상시 할인 배지 대신 정찰 비교 세트 구성" },
    { key: "04.1", ch: 3, vol: "vol3", chapter: "Vol.3 · 2장 창업자 서사와 세계관", label: "단순 스펙이 아닌 창업 원칙 1줄 고정하기" },
    { key: "04.2", ch: 3, vol: "vol2", chapter: "Vol.2 · 1장 감각과 가격 프리미엄", label: "과장 후기 대신 실물 증거·비교표 배치" },
    { key: "05.0", ch: 4, vol: "vol3", chapter: "Vol.3 · 3장 4단 수익 계단", label: "무료 입구에서 소액·합본으로 잇는 다음 버튼 배치" },
    { key: "05.1", ch: 4, vol: "vol3", chapter: "Vol.3 · 4장 광고비 0원 집객 루프", label: "쇼츠·칼럼과 무료 진단 입구 연결하기" },
    { key: "05.2", ch: 4, vol: "vol3", chapter: "Vol.3 · 5장 브랜드 금지 헌법", label: "안 맞는 고객 거절 기준(Anti-Fit) 3줄 명시" },
  ];

  var VOLUME_SYLLABUS = {
    vol1: {
      badge: "VOL.1 · BEGINNER (CORE)",
      title: "초급편: 본질과 한 줄 정의",
      price: "$15 (약 20,900원 · 1회 결제 평생 소장)",
      chapters: [
        "01. 브랜드의 출발점은 상품 스펙이 아니라 고객의 결핍이다",
        "02. 3초 안에 각인되는 One-Line Core 공식",
        "03. 기억에 남는 네이밍과 태그라인의 대조 구조",
        "04. 경쟁 없는 시장을 여는 카테고리 재정의 기술",
        "05. 상세페이지 첫 화면 3문장 Hook-Core-Proof",
        "06. 1페이지 브랜드 Core 헌법 실전 워크시트",
      ],
      deliverables: "3초 한 줄 정의 문장 + 무경쟁 카테고리 이름표 + A4 1페이지 Core 헌법",
    },
    vol2: {
      badge: "VOL.2 · INTERMEDIATE (MELT)",
      title: "중급편: 시각·언어 감각",
      price: "$15 (약 20,900원 · 1회 결제 평생 소장)",
      chapters: [
        "01. 감각이 왜 가격 프리미엄을 만드는가",
        "02. Apple × Braun 85:12:3 컬러 황금비와 빼기의 법칙",
        "03. 유치한 AI 티를 지우는 브랜드 언어 사전",
        "04. 경계심을 녹이는 1클릭 선체험 Melt Trigger 3단계",
        "05. 모바일 360px 타이포와 엄지손가락 터치 리듬",
        "06. 비주얼·버벌 디자인 명세서 실전 워크시트",
      ],
      deliverables: "85:12:3 브랜드 컬러 규격 + 금지어/권장어 사전 + 360px 전환 명세서",
    },
    vol3: {
      badge: "VOL.3 · ADVANCED (MONOLITH)",
      title: "심화편: 가격 결정권과 팬덤",
      price: "$15 (약 20,900원 · 1회 결제 평생 소장)",
      chapters: [
        "01. 할인 쿠폰 없이 제값을 받는 가격 결정권 설계",
        "02. 스펙을 이기는 창업자의 서사와 브랜드 세계관",
        "03. 무료 미끼-입문-핵심-고가 4단 수익 계단",
        "04. 광고비 0원 쇼츠·칼럼 무인 집객 플라이휠",
        "05. 브랜드 품격을 지키는 금지 헌법 (Anti-Goals)",
        "06. 90일 무명 사업 스케일업 마스터플랜",
      ],
      deliverables: "할인 없는 가격 결정표 + 4단 수익 계단 설계도 + 90일 실행 로드맵",
    },
    master: {
      badge: "BEST CHOICE · ALL-IN-ONE MASTER",
      title: "초·중·심화 3권 합본 마스터 패스",
      price: "$35 (단권 3권 $45 대비 $10 즉시 절약)",
      chapters: [
        "Vol.1 초급편(Core 본질) 6장 + 워크시트 전편",
        "Vol.2 중급편(Melt 감각) 6장 + 워크시트 전편",
        "Vol.3 심화편(Monolith 수익 계단) 6장 + 워크시트 전편",
        "전용 보안 웹 리더 평생 열람 (최대 2대 기기 지원)",
        "3중 유출 감식 코드가 적용된 개인 암호화 PDF 3종",
        "향후 개정판 챕터 및 실전 사례 자동 무료 업데이트",
      ],
      deliverables: "Vol.1~3 전권 + 평생 웹 리더 + 개인 암호화 PDF 3종",
    },
  };

  var WORKSHEET_BLUEPRINTS = {
    vol1: {
      title: "A4 1페이지 Core 헌법 4칸 양식 (빈 양식 미리보기)",
      cols: [
        { label: "01. 단 1명의 고객", hint: "나이·성별이 아닌 구체적 하루 상황 1명" },
        { label: "02. 결정적 불편 순간", hint: "기존 대안 때문에 가장 답답해하는 3초" },
        { label: "03. 우리만의 해결 메커니즘", hint: "경쟁사 대신 우리를 고르는 한 줄 이유" },
        { label: "04. 절대 안 쓰는 표현 3가지", hint: "추상 형용사·허위 할인 금지 목록" },
      ],
    },
    vol2: {
      title: "85:12:3 비주얼 · 언어 교정표 양식 (빈 양식 미리보기)",
      cols: [
        { label: "배경 85% 지정색", hint: "Warm Stone #F6F4F0 / Obsidian #0A0A0A" },
        { label: "타이포 12% 고대비", hint: "Dark Ink #1D1D1F / Light #F5F5F7" },
        { label: "포인트 3% 1색", hint: "Gianduja Bronze #9E6B43 1색 고정" },
        { label: "추상 형용사 대체 문장", hint: "'최고·혁신' 삭제 후 생활 결과 문장 대입" },
      ],
    },
    vol3: {
      title: "할인 없는 4단 수익 계단 빈 설계도 (빈 양식 미리보기)",
      cols: [
        { label: "1단 무료 입구(0원)", hint: "무로그인 10초 체험 · Vol.0 미니북" },
        { label: "2단 입문 단건($15)", hint: "구독 없는 1회 결제로 핵심 실전 검증" },
        { label: "3단 합본/확장($35)", hint: "3부작 전권 + 암호화 PDF 평생 소장" },
        { label: "4단 전담 구축(Track A~C)", hint: "1:1 협업 착수 시 도서 결제액 100% 차감" },
      ],
    },
  };

  function buildCheckoutReassuranceHtml(isLight) {
    var cls = isLight ? "checkout-reassure-strip is-light" : "checkout-reassure-strip";
    return (
      '<div class="' + cls + '">' +
      "<div><strong>01. 1회 단건 결제 (정기구독 0%)</strong>국내외 겸용 Visa·Master·Apple Pay 지원, 카드사 자동 원화 환산 청구(Vol.1~3 각 $15 약 20,900원 / 합본 $35 약 48,500원, 숨은 비용 0원).</div>" +
      "<div><strong>02. 10초 즉시 열람</strong>결제 완료 화면 및 Polar 영수증 메일의 MNC1- / MNCALL- 키 1줄 붙여넣기로 즉시 열람(최대 2대 기기).</div>" +
      "<div><strong>03. 분실·기기변경 무료 복구</strong>영수증 키 분실·기기 초기화 시 이메일 접수 24시간 내 무료 재발급 지원.</div>" +
      "</div>"
    );
  }

  var YT_EPISODE_BRIDGE_MAP = {
    yt_ep01: {
      headline: "[EP.01 쇼츠에서 오셨군요] 로고 300만 원 대신 먼저 확인할 5가지 질문 — 이메일 없이 1장 먼저 맛보기",
      bullets: ["로고보다 먼저 '왜 옆집 말고 우리를 사야 하는가' 1문장 고정", "타겟 1명·불편 순간·해결 방식 3칸 즉시 대입", "Vol.0 무료 1장에서 외주 실패 5원인 확인"],
      preset: { who: "로고·인스타 리뉴얼을 앞둔 1인 브랜드 대표", pain: "외주 시안에 수백만 원을 쓰고도 고객이 3초 만에 이탈할 때", how: "예쁜 포장지보다 '왜 옆집 말고 우리를 사야 하는가' 한 줄 기준부터 고정하는", sample: "b2b" },
    },
    yt_ep02: {
      headline: "[EP.02 쇼츠에서 오셨군요] 2030 전체 타겟 함정에서 빠져나오는 단 1명 타겟 기준 — 1장 먼저 맛보기",
      bullets: ["모두에게 좋다는 말은 누구의 아픔도 모른다는 자백", "잠 못 드는 단 1명의 구체적 시간·장소 특정하기", "Core 조립기 1번 칸에 단 1명 대입 테스트"],
      preset: { who: "재택근무 중 오후 집중력이 급격히 떨어지는 1인 기획자", pain: "모두에게 다 팔려다 아무에게도 기억되지 못하고 가격만 비교당할 때", how: "단 한 명의 구체적인 불편 순간만 정확히 찌르는 뾰족한 해결로", sample: "cafe" },
    },
    yt_ep03: {
      headline: "[EP.03 쇼츠에서 오셨군요] 돌멩이와 설탕물 대신 페레로 로쉐 2단 구조 세우기 — 1장 먼저 맛보기",
      bullets: ["기술만 믿는 돌멩이, 감성만 붓는 설탕물 탈출", "중심의 단단한 본질(Core) × 겉을 녹이는 감각(Melt)", "내 사업의 Core와 Melt 3칸 한 줄 연결"],
      preset: { who: "기술력은 좋은데 고객에게 매력이 안 전해지는 소규모 제조 대표", pain: "스펙 설명만 늘어놓아 딱딱하고 낯설게 보일 때", how: "단단한 본질의 핵 위에 고객 경계심을 녹이는 1초 선체험을 얹는", sample: "b2b" },
    },
    yt_ep04: {
      headline: "[EP.04 쇼츠에서 오셨군요] 1등 상세페이지 복붙과 할인 노예 탈출 기준 — 1장 먼저 맛보기",
      bullets: ["1등을 따라 하면 짝퉁 취급받으며 천 원 할인 싸움만 남음", "업계의 당연한 관행 1가지를 정반대로 뒤집어 선언하기", "할인 없는 차별 기준 1줄 만들기"],
      preset: { who: "1등 업체와 비슷한 상품명으로 최저가 경쟁에 갇힌 스토어 셀러", pain: "조금만 올려도 안 팔려서 결국 천 원씩 깎아주는 할인 노예가 될 때", how: "1등이 당연시하는 불편 관행 하나를 정반대로 뒤집어 새 기준을 선언하는", sample: "beauty" },
    },
    yt_ep05: {
      headline: "[EP.05 쇼츠에서 오셨군요] 회원가입 장벽 대신 1초 만에 실력을 보여주는 구조 — 1장 먼저 맛보기",
      bullets: ["방문자 90%는 로그인·인증 장벽 앞에서 3초 만에 창을 닫음", "가입 요구 전에 1초 만에 실력을 맛보게 하는 무료 입구 설계", "무이메일 10초 체험 구조 바로 대입"],
      preset: { who: "홈페이지 유입은 있는데 회원가입 화면에서 전부 이탈하는 온라인 서비스", pain: "신뢰도 쌓이기 전에 이름·이메일·인증부터 요구해 90%가 나갈 때", how: "가입 장벽을 치우고 1초 만에 핵심 실력을 먼저 맛보게 하는", sample: "b2b" },
    },
    yt_ep06: {
      headline: "[EP.06 쇼츠에서 오셨군요] 유치한 AI 티와 무지개 색감을 지우는 85:12:3 기준 — 1장 먼저 맛보기",
      bullets: ["이모지 남발·무지개 색감·둥근 박스가 신뢰를 깎는 이유", "85% 뉴트럴 × 12% 고대비 × 3% 1색 0px 직선 원칙", "AI 티 없는 인간 언어 Core 조립"],
      preset: { who: "제품 품질은 좋은데 사이트가 급조한 AI처럼 보이는 브랜드", pain: "무지개 배너와 뻔한 형용사 때문에 싸구려처럼 취급받을 때", how: "단 2가지 기본색과 0px 직선 여백, 구체적 상황 한 문장으로 신뢰를 세우는", sample: "beauty" },
    },
    yt_ep07: {
      headline: "[EP.07 쇼츠에서 오셨군요] 상세페이지 첫 3문장 Hook-Core-Proof 공식 — 1장 먼저 맛보기",
      bullets: ["자기 자랑 10줄 대신 첫 줄에 고객의 아픔부터 찌르기", "Hook(아픔) - Core(해결) - Proof(증거) 3문장 순서", "내 상세페이지 첫 문장 바로 조립하기"],
      preset: { who: "상세페이지 첫 줄에 회사 연혁과 원료 자랑부터 적어둔 셀러", pain: "방문자가 3초 안에 내 문제가 풀리는지 몰라 바로 뒤로가기 누를 때", how: "첫 줄에 불편을 찌르고 둘째 줄 해결책, 셋째 줄 실물 증거만 남기는", sample: "b2b" },
    },
    yt_ep08: {
      headline: "[EP.08 쇼츠에서 오셨군요] 만년 2등 가격표를 벗는 새 카테고리 1번 선언법 — 1장 먼저 맛보기",
      bullets: ["기존 업종 이름표 아래에선 평생 1등 대용품 취급", "고객이 얻는 결과 기준으로 무경쟁 새 카테고리 이름 붙이기", "나만의 카테고리 한 줄 선언하기"],
      preset: { who: "포화된 시장에 늦게 들어가 2등 가격표만 받는 후발 창업자", pain: "1등보다 10% 싸게 팔아도 늘 저렴이 대용품으로만 비교당할 때", how: "기존 업종 이름표를 떼고 고객 결과 중심의 새 카테고리 1번을 선언하는", sample: "cafe" },
    },
    yt_ep09: {
      headline: "[EP.09 쇼츠에서 오셨군요] 방문자 90% 이탈을 막는 무가입 선체험 흐름 — 1장 먼저 맛보기",
      bullets: ["초면에 지갑부터 달라는 입력 폼은 즉시 이탈을 부름", "10초 미리보기 후 자연스럽게 리드로 이어지는 2단 흐름", "선체험 중심 한 줄 구조 적용"],
      preset: { who: "광고비로 모은 방문자가 결제 버튼 구경도 못 하고 나가는 1인 기업", pain: "실력을 보여주기도 전에 복잡한 신청서부터 내밀어 이탈할 때", how: "10초 브라우저 맛보기로 신뢰를 먼저 증명한 뒤 다음 버튼을 여는", sample: "b2b" },
    },
    yt_ep10: {
      headline: "[EP.10 쇼츠에서 오셨군요] 구독 피로 시대에 첫 유료 결제를 여는 단건 패스 구조 — 1장 먼저 맛보기",
      bullets: ["월 자동결제 해지 스트레스 때문에 첫 결제가 막히는 시대", "정기구독 0% · 1회 결제 평생 소장 패스로 결제 장벽 부수기", "단건 패스 Core 문구 설계"],
      preset: { who: "매월 정기구독을 걸었다가 해지 불안 때문에 결제율이 낮은 디지털 상품", pain: "고객이 결제창에서 '또 자동결제 낚시 아냐?' 하며 창을 닫을 때", how: "정기구독 없는 1회 단건 평생 패스로 첫 결제 장벽을 깨는", sample: "b2b" },
    },
    yt_ep11: {
      headline: "[EP.11 쇼츠에서 오셨군요] 경쟁사가 6개월 안에 못 베끼는 창업자 서사 짓기 — 1장 먼저 맛보기",
      bullets: ["스펙과 상세페이지는 48시간이면 그대로 복제됨", "'왜 이 일을 죽어도 하는가' 창업자의 태도와 원칙 고정", "우리만의 절대 원칙 한 줄 적기"],
      preset: { who: "공들여 만든 상품을 경쟁사가 똑같이 베껴 반값에 올려서 막막한 대표", pain: "기능과 디자인만으로는 더 이상 방어가 안 되고 가격만 깎일 때", how: "누구도 흉내 낼 수 없는 창업자의 집요한 기준과 태도로 팬덤을 묶는", sample: "cafe" },
    },
    yt_ep12: {
      headline: "[EP.12 쇼츠에서 오셨군요] 광고비 수도꼭지 대신 마르지 않는 콘텐츠 우물 파기 — 1장 먼저 맛보기",
      bullets: ["유료 광고는 돈 잠그면 즉시 마르는 수도꼭지", "고객의 고통을 찌르는 쇼츠·칼럼이 24시간 일하는 우물 구조", "콘텐츠-무료체험-결제 연결 문장 작성"],
      preset: { who: "광고비를 하루만 꺼도 주문이 0건으로 떨어져 불안한 자영업 대표", pain: "매달 플랫폼에 월세 내듯 광고비만 태우고 남는 자산이 없을 때", how: "고객 고통을 찌르는 칼럼과 쇼츠가 24시간 무료 체험으로 데려오는", sample: "beauty" },
    },
    yt_ep13: {
      headline: "[EP.13 쇼츠에서 오셨군요] 무료 맛보기에서 유료 결제로 이어지는 4단 수익 계단 — 1장 먼저 맛보기",
      bullets: ["첫 화면부터 50만 원짜리 내밀면 99%가 도망감", "무료 공감 -> 0원 자각 -> $15 소액 검증 -> $35/$150만+ 확장", "4단 계단 입구 문장 조립하기"],
      preset: { who: "무료로 퍼주자니 돈이 안 되고 비싼 걸 바로 팔자니 안 팔리는 대표", pain: "초면 고객에게 고가 상품을 내밀어 대화 자체가 끊길 때", how: "무료 체험으로 문제를 자각시키고 소액 단건에서 고가까지 4단 계단으로 올리는", sample: "b2b" },
    },
    yt_ep14: {
      headline: "[EP.14 쇼츠에서 오셨군요] 브랜드 단가와 품격을 지키는 절대 금지 헌법 — 1장 먼저 맛보기",
      bullets: ["할 것보다 '절대 안 할 것'을 먼저 정해야 단가가 올라감", "진상·저단가 의뢰를 거르는 Anti-Fit 3줄 기준 세우기", "우리 브랜드 금지 원칙 1줄 고정"],
      preset: { who: "매출 욕심에 안 맞는 의뢰까지 다 받다가 지쳐버린 스튜디오 대표", pain: "기준 없이 잡화점처럼 다 팔다 보니 전문성과 단가가 동시에 무너질 때", how: "절대 하지 않을 기준과 사양하는 의뢰를 먼저 못 박아 품격을 지키는", sample: "b2b" },
    },
    yt_ep15: {
      headline: "[EP.15 쇼츠에서 오셨군요] 로고부터 고치다 꼬인 브랜딩 순서 3단계 바로잡기 — 1장 먼저 맛보기",
      bullets: ["감각 부족이 아니라 '본질 -> 감각 -> 수익' 순서 오류", "1번 Core 한 줄 고정, 2번 85:12:3 감각, 3번 4단 수익 계단", "오늘 밤 1번 한 줄부터 즉시 완성"],
      preset: { who: "로고와 인스타부터 손대다 순서가 꼬여 제자리걸음인 초기 창업자", pain: "매일 할 일은 많은데 매출로 연결되는 한 줄 기준이 안 잡힐 때", how: "한 줄 본질 고정, 감각 통일, 수익 계단 3단계 순서로 바로잡는", sample: "cafe" },
    },
    yt_ep16: {
      headline: "[EP.16 쇼츠에서 오셨군요] 상세페이지 첫 줄 회사 자랑 대신 3초 이탈 막는 공식 — 바로 적용하기",
      bullets: ["고객은 '우리 회사 연혁'이 아니라 '내 문제가 오늘 풀리는가'만 봄", "첫 줄 공급자 주어('저희')를 고객의 아픈 상황으로 교체", "Core 조립기로 3초 첫 문장 즉시 완성"],
      preset: { who: "상세페이지 첫 줄에 원료와 회사 자랑부터 적어둔 스마트스토어 대표", pain: "광고 타고 들어온 손님이 스크롤도 안 내리고 3초 만에 나갈 때", how: "회사 자랑을 지우고 고객의 답답한 상황과 즉시 해결 1문장만 남기는", sample: "beauty" },
    },
    yt_ep17: {
      headline: "[EP.17 쇼츠에서 오셨군요] 할인 쿠폰 중독을 끊고 정가 신뢰를 지키는 방법 — 바로 적용하기",
      bullets: ["오늘만 반값 특가가 반복되면 단골도 다음 세일만 기다림", "단품 할인 대신 세트 구성과 환불 약속으로 비교 기준 세우기", "할인 없는 가치 문장 조립"],
      preset: { who: "주문이 뜸할 때마다 불안해서 할인 쿠폰부터 꺼내는 쇼핑몰 대표", pain: "할인을 걸수록 마진은 마르고 세일 안 하면 주문이 멈출 때", how: "단품 가격을 지키는 대신 합리적 세트 구성과 확실한 약속으로 설득하는", sample: "cafe" },
    },
    yt_ep18: {
      headline: "[EP.18 쇼츠에서 오셨군요] 지명·재료명 상표 거절을 피하는 1분 네이밍 기준 — 바로 적용하기",
      bullets: ["'100% 리얼 제주 수제청'은 누구나 써야 해서 특허청 거절 1순위", "재료명 앞에 반전 조어와 고객 결과 키워드 붙이기", "네이밍 방향과 Core 문장 함께 고정"],
      preset: { who: "간판과 패키지 다 준비했다가 상표권 거절 통지서를 받을 뻔한 예비 창업자", pain: "지역명과 원재료만 합친 이름이라 독점 등록이 막힐 때", how: "설명어 대신 고유 조어와 구체적 해결 상황을 짝지어 식별력을 세우는", sample: "cafe" },
    },
    yt_ep19: {
      headline: "[EP.19 쇼츠에서 오셨군요] 오픈마켓 최저가 쟁탈전에서 내 브랜드로 넘어오는 공식 — 바로 적용하기",
      bullets: ["플랫폼 검색창은 최저가만 남기지만 자사 기준 문장은 팬을 남김", "상품명 앞 내 브랜드 고정 + 첫 화면 자사 해결 공식 통일", "스마트스토어-자사 전환 문장 조립"],
      preset: { who: "스마트스토어·쿠팡에서 500원 더 싼 경쟁사 때문에 마진이 사라지는 셀러", pain: "택배만 하루 종일 싸는데 내 브랜드로 다시 찾아오는 단골이 없을 때", how: "검색 키워드 유입은 챙기되 첫 화면에 우리만의 사용 기준을 박아 팬을 만드는", sample: "b2b" },
    },
    yt_ep20: {
      headline: "[EP.20 쇼츠에서 오셨군요] 리뷰 0개 신제품이 가짜 후기 없이 결제하게 만드는 구조 — 바로 적용하기",
      bullets: ["가짜 체험단 칭찬은 고객이 0.5초 만에 눈치채고 불신함", "구매 전 실력을 직접 확인하는 10초 선체험·무료 미리보기 배치", "신뢰 증거 한 줄 만들기"],
      preset: { who: "제품은 자신 있는데 아직 초기 리뷰가 적어 결제 전환이 막막한 대표", pain: "가짜 리뷰를 사자니 찝찝하고 그냥 두자니 손님이 망설일 때", how: "결제 전에 실력을 직접 체감하는 10초 맛보기와 정직한 기준으로 안심시키는", sample: "beauty" },
    },
    yt_ep21: {
      headline: "[EP.21 쇼츠에서 오셨군요] 조회수 100 정체를 깨고 사이트 클릭까지 부르는 3초 질문 — 바로 적용하기",
      bullets: ["화려한 편집보다 첫 3초 질문이 누구의 고민을 찌르는지가 핵심", "영상과 웹 착지 화면의 메시지를 1:1로 일치시키기", "영상 주제와 이어지는 Core 한 줄 고정"],
      preset: { who: "밤새워 쇼츠·릴스 편집해 올려도 조회수가 두 자릿수에서 멈춘 창업자", pain: "영상을 예쁘게 만들어도 내 고객의 오늘 고민과 안 맞아서 스와이프될 때", how: "첫 3초 공감 질문으로 멈추게 하고 웹 1초 체험으로 바로 연결하는", sample: "b2b" },
    },
    yt_ep22: {
      headline: "[EP.22 쇼츠에서 오셨군요] '가격 협의 가능'이 부르는 저단가·지인 할인 거절 기준 — 바로 적용하기",
      bullets: ["가격을 숨길수록 깎아달라는 문의만 몰리고 우량 고객은 떠남", "3단 정찰 트랙과 안 맞는 의뢰 경계선을 먼저 공개하기", "내 서비스 Core·단가 기준 세우기"],
      preset: { who: "지인 소개나 외주 문의마다 '조금만 빼주세요' 흥정에 지친 1인 전문가", pain: "'가격 협의 가능' 문구 때문에 저단가·무한 수정 문의만 몰릴 때", how: "3단계 정찰 트랙과 정중히 사양하는 기준을 먼저 공개해 제값을 지키는", sample: "b2b" },
    },
    yt_ep23: {
      headline: "[EP.23 쇼츠에서 오셨군요] 추가 원가 없이 동네 싸구려 티를 벗는 85:12:3 빼기 — 바로 적용하기",
      bullets: ["고급스러움은 금박 추가가 아니라 색과 장식을 빼는 기술", "85% 여백 × 12% 고대비 글자 × 3% 1색 포인트 원칙", "브랜드 톤과 한 줄 Core 정렬"],
      preset: { who: "정성껏 만든 제품이 패키지·웹 디자인 때문에 싸구려처럼 보여 속상한 대표", pain: "예쁜 색과 장식을 다 넣을수록 오히려 촌스럽고 AI로 만든 티가 날 때", how: "불필요한 장식을 85% 덜어내고 1가지 포인트 컬러와 직선 여백만 남기는", sample: "beauty" },
    },
    yt_ep24: {
      headline: "[EP.24 쇼츠에서 오셨군요] 1회성 손님을 단골로 묶는 4단 수익 계단 연결법 — 바로 적용하기",
      bullets: ["물건만 보내고 인사가 끝나면 다음 주문도 신규 광고비로 사와야 함", "첫 구매 직후 다음 단계(리필·합본·심화)로 올라가는 다리 놓기", "재방문 연결 문장 설계"],
      preset: { who: "신규 주문은 가끔 들어오지만 두 번 다시 찾는 단골이 안 쌓이는 스토어", pain: "1회성 판매로 끝나 매달 처음부터 낯선 고객을 데려와야 할 때", how: "첫 구매 직후 다음 단계 문제를 해결해 주는 4단 계단 브릿지를 놓는", sample: "cafe" },
    },
    yt_ep25: {
      headline: "[EP.25 쇼츠에서 오셨군요] 1인 대표 번아웃을 끝내는 24시간 자가진단·필터 시스템 — 바로 적용하기",
      bullets: ["기준이 사이트에 안 적혀 있으면 모든 손님이 카톡으로 물어봄", "10초 진단·FAQ·트랙 기준표가 먼저 설명하고 걸러주는 구조", "혼자서도 지치지 않는 한 줄 기준 세우기"],
      preset: { who: "혼자 상담·CS·작업까지 다 떠안다 번아웃 직전에 몰린 1인 기업 대표", pain: "똑같은 가격·일정 질문에 하루 종일 답장하느라 본업을 못 할 때", how: "사이트의 10초 자가진단과 명확한 기준표가 설명과 필터링을 대신하게 만드는", sample: "b2b" },
    },
    yt_ep26: {
      headline: "[EP.26 A vs B 누수 진단] 상세페이지 첫 줄 회사 연혁 자랑 vs 3초 문제 직격 — 1초 점검",
      bullets: ["손님은 10년 노하우가 아니라 '오늘 내 불편이 풀리는가'만 봄", "첫 화면 3초 이해도 1위 누수 구멍 즉시 진단", "Vol.1 2장·5장 처방과 무료 1장 미리보기 연결"],
      preset: { who: "상세페이지 첫 줄에 브랜드 연혁과 원료 자랑부터 적어둔 셀러", pain: "방문자가 3초 안에 무엇을 해결하는 곳인지 몰라 이탈할 때", how: "첫 줄에 고객의 아픔을 찌르고 해결 한 줄과 실물 증거만 남기는", sample: "b2b" },
      leakSample: "seller",
    },
    yt_ep27: {
      headline: "[EP.27 A vs B 누수 진단] 주말 20% 반짝 세일 vs 할인 없는 기준가 선언 — 1초 점검",
      bullets: ["할인 쿠폰이 반복될수록 단골도 다음 세일만 기다림", "가격 방어력 점수 측정 및 정찰 비교 세트 처방", "Vol.3 1장·3장 마진 보호 구조 즉시 확인"],
      preset: { who: "주문이 뜸할 때마다 20% 반짝 세일 쿠폰부터 꺼내는 셀러", pain: "세일이 끝나면 주문이 0건으로 뚝 끊기고 마진이 녹을 때", how: "단품 정가는 지키고 비교 기준 세트와 확실한 약속으로 설득하는", sample: "cafe" },
      leakSample: "seller",
    },
    yt_ep28: {
      headline: "[EP.28 A vs B 누수 진단] 어려운 영어 조어 vs 검색창에 치는 일상어 — 1초 점검",
      bullets: ["발음도 안 되는 영문 조어는 검색 유입과 입소문을 막음", "첫 화면 3초 인지력 및 상표·네이밍 누수 진단", "Vol.1 3장 네이밍 대조 구조 바로 매핑"],
      preset: { who: "있어 보이는 외국어 이니셜로 상호를 지었다가 유입이 막힌 창업자", pain: "고객이 이름을 못 외워 재검색도 입소문도 안 날 때", how: "고유 브랜드명 옆에 고객이 쓰는 일상 업종 꼬리표를 짝짓는", sample: "cafe" },
      leakSample: "solo",
    },
    yt_ep29: {
      headline: "[EP.29 A vs B 누수 진단] 유행 파스텔 5색 vs 85:12:3 4색 잠금 — 1초 점검",
      bullets: ["색과 장식을 더할수록 동네 전단지·AI 급조 티가 남", "색·톤 통일감(85:12:3) 누수 진단 및 빼기 공식", "Vol.2 2장·3장 비주얼·언어 교정표 연결"],
      preset: { who: "제품 품질은 좋은데 사이트와 패키지 색감이 산만해 보이는 대표", pain: "파스텔 5색을 다 쓰다 오히려 신뢰가 떨어지고 싼 티가 날 때", how: "85% 여백과 12% 고대비, 3% 단일 포인트로 단가 신뢰를 올리는", sample: "beauty" },
      leakSample: "seller",
    },
    yt_ep30: {
      headline: "[EP.30 A vs B 누수 진단] 체험단 리뷰 100개 vs 과정·실사용 증거 1개 — 1초 점검",
      bullets: ["복붙 체험단 칭찬은 0.5초 만에 광고로 걸러짐", "증거·신뢰 장치 누수 진단 및 10초 선체험 처방", "Vol.1 5장 + Vol.2 4장 즉시 매칭"],
      preset: { who: "초기 리뷰가 적어 가짜 체험단이라도 돌려야 하나 고민하는 대표", pain: "뻔한 칭찬 후기 대신 초면 고객의 의심을 녹일 방법이 막막할 때", how: "결제 전 10초 선체험과 정직한 제작 과정·기준표를 앞에 세우는", sample: "beauty" },
      leakSample: "seller",
    },
    yt_ep31: {
      headline: "[EP.31 A vs B 누수 진단] 스펙 줄줄 나열 vs A vs B 손실 비교 3초 훅 — 1초 점검",
      bullets: ["제품 스펙 자랑으로 시작하면 1초 만에 스와이프됨", "영상 3초 훅과 웹 1초 누수 진단 메시지 일치시키기", "Vol.1 2장 + Vol.2 4장 처방 연결"],
      preset: { who: "릴스·쇼츠에 제품 장점만 나열했다가 조회수가 멈춘 1인 셀러", pain: "영상 클릭과 사이트 체류 시간이 전혀 연결되지 않을 때", how: "A vs B 손실 대비로 멈추게 하고 1초 자가진단으로 잇는", sample: "b2b" },
      leakSample: "seller",
    },
    yt_ep32: {
      headline: "[EP.32 A vs B 누수 진단] 플랫폼 수수료 종속 vs 이메일·자사 리더 직결 — 1초 점검",
      bullets: ["오픈마켓·공구만 돌리면 내 고객 명단이 0명으로 남음", "재방문·리드 연결 루프 누수 진단", "Vol.3 3장·4장 무인 자산 연결 설계"],
      preset: { who: "수수료 내며 오픈마켓에만 의존하다 단골이 안 쌓이는 셀러", pain: "플랫폼 알고리즘이 바뀔 때마다 매출이 휘청거릴 때", how: "무료 가이드와 이메일 리더 입구로 자사 고객 자산을 쌓는", sample: "seller" },
      leakSample: "seller",
    },
    yt_ep33: {
      headline: "[EP.33 A vs B 누수 진단] 포트폴리오 30장 vs 거절 기준 3줄 — 1초 점검",
      bullets: ["아무 의뢰나 다 받겠다고 쓸수록 최저가 흥정만 몰림", "증거·신뢰 및 가격 방어력 1초 진단", "Vol.3 5장 Anti-Fit 금지 헌법 연결"],
      preset: { who: "포트폴리오를 다 보여줘도 단가 깎자는 문의만 들어오는 B2B 대표", pain: "맞지 않는 의뢰인 때문에 본업과 마진이 무너질 때", how: "정중히 사양하는 기준 3줄과 3단 정찰 트랙을 먼저 공개하는", sample: "b2b" },
      leakSample: "solo",
    },
    yt_ep34: {
      headline: "[EP.34 A vs B 누수 진단] 새벽 1시 카톡 응대 vs 자가진단 필터 — 1초 점검",
      bullets: ["기준이 사이트에 안 적혀 있으면 모든 손님이 카톡으로 질문함", "재방문·리드 필터링 누수 점수 진단", "Vol.3 3장·4장 24시간 자동 필터 처방"],
      preset: { who: "똑같은 가격·일정 카톡 답변에 하루를 다 쓰는 1인 대표", pain: "새벽까지 CS에 시달리느라 정작 상품 개발을 못 할 때", how: "사이트의 1초 진단기와 예상 범위 시뮬레이터가 먼저 걸러주는", sample: "b2b" },
      leakSample: "solo",
    },
    yt_ep35: {
      headline: "[EP.35 A vs B 누수 진단] 택배 상자 1개 끝 vs 4단 수익 계단 — 1초 점검",
      bullets: ["첫 구매 후 다음 단계가 없으면 매달 0에서 다시 광고비 지출", "재방문·리드 연결 루프 종합 점수 확인", "Vol.3 3장·4장 4단 수익 계단 처방"],
      preset: { who: "단발성 주문은 있지만 재구매와 상위 상품 연결이 없는 대표", pain: "매달 새로운 손님만 사 와야 해서 광고비 부담이 커질 때", how: "무료 진단 → $15 소액 → 합본 → 1:1 4단 계단으로 잇는", sample: "cafe" },
      leakSample: "seller",
    },
  };

  var PARTNERSHIP_FIT_MAP = {
    "track-a": {
      title: "Track A · Core 본질 & 3초 카피 스프린트",
      duration: "1~2주",
      week1: "1주차 착수 산출물: 경쟁 공백 포지셔닝 초안 + 3초 한 줄 정의 3안 + Hook-Core-Proof 도입부",
      presetTrack: "Core 본질·카피 스프린트",
      presetBudget: "150~300만 원 미만 (Core 스프린트)",
    },
    "track-b": {
      title: "Track B · 브랜드 BI & Apple·Braun급 웹 아키텍처 리빌딩",
      duration: "3~5주",
      week1: "1주차 착수 산출물: 85:12:3 비주얼 규격서 + 첫 화면(Above-the-Fold) 반응형 와이어프레임",
      presetTrack: "BI·웹 아키텍처 리빌딩",
      presetBudget: "300~700만 원 (BI·웹 리빌딩)",
    },
    "track-c": {
      title: "Track C · 컴퍼니빌딩 & 무인 수익 플라이휠 구축",
      duration: "6주+",
      week1: "1주차 착수 산출물: 4단 수익 계단 아키텍처 + 무료 입구→유료 전환 D1·텔레그램 자동화 청사진",
      presetTrack: "컴퍼니빌딩·수익 플라이휠",
      presetBudget: "700만 원 이상 (컴퍼니빌딩)",
    },
  };

  var SPECIMEN_DATA = {
    constitution: {
      eyebrow: "실물 예시 01 · A4 1페이지 브랜드 헌법",
      title: "대표와 디자이너가 매번 흔들리지 않게 고정하는 1장 기준서",
      desc: "어떤 광고 문구를 쓸지, 어떤 시안을 거절할지 3초 만에 판단하는 브랜드 운영 헌법입니다.",
      items: [
        { k: "01. 3초 한 줄 정의", v: "[핵심 고객 1명]이 [가장 아픈 상황]일 때 [우리만의 방식]으로 해결하는 브랜드" },
        { k: "02. 절대 금지 3조", v: "추상 형용사(최고/혁신) 금지 · 근거 없는 상시 할인 배지 금지 · 무지개 색감 금지" },
        { k: "03. 페레로 로쉐 기준", v: "하단 Core(약속·문제해결·가격구조) × 상단 Melt(85:12:3 절제미·1초 선체험)" },
      ],
    },
    wireframe: {
      eyebrow: "실물 예시 02 · Hook-Core-Proof 와이어프레임",
      title: "방문자가 3초 만에 스크롤을 내리게 만드는 첫 화면 설계도",
      desc: "모바일 360px 기준 시선 흐름과 터치 동선을 1px 직각 그리드로 미리 확정합니다.",
      items: [
        { k: "01. HOOK (0~3초)", v: "방문자의 현재 아픔과 비교 기준을 찌르는 단 1줄 헤드라인 + 10초 미리보기" },
        { k: "02. CORE (3~10초)", v: "경쟁사 대비 달라지는 3가지 구조적 차이 + 무료 자가점검 체험" },
        { k: "03. PROOF (10초+)", v: "허위 후기 대신 실제 작동 사례 + 24시간 회신 약속 및 다음 행동 버튼" },
      ],
    },
    ladder: {
      eyebrow: "실물 예시 03 · 4단 수익 계단 설계도",
      title: "무료로 실력을 증명하고 할인 없이 제값을 받는 수익 연결 구조",
      desc: "단발성 유입으로 끝나지 않고 무료→소액→합본→1:1 프로젝트까지 자연스럽게 이어집니다.",
      items: [
        { k: "01. 입구(무료)", v: "쇼츠/칼럼 유입 -> 가입 없는 10초 체험 & Vol.0 무료 리드 자석" },
        { k: "02. 검증(소액 단권)", v: "$15 단권 패스로 결제 마찰 제거 후 문제 해결 체감" },
        { k: "03. 확장(합본·파트너십)", v: "$35 합본 패스 및 1:1 전담 구축 트랙으로 자연스러운 연결" },
      ],
    },
  };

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
    syncTimer: null,
    upsellTab: "master",
    state_dummy: 0,
    checkoutPendingUntil: 0,
    deviceId: getOrCreateDeviceId(),
  };

  try {
    var pendingRaw = Number(sessionStorage.getItem(CHECKOUT_PENDING_KEY) || "0");
    if (pendingRaw > Date.now()) state.checkoutPendingUntil = pendingRaw;
  } catch (_) {}

  function loadReaderPrefs() {
    try {
      var raw = JSON.parse(localStorage.getItem(READER_PREFS_KEY) || "null");
      return raw && typeof raw === "object" ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function saveReaderPrefs(patch) {
    var cur = loadReaderPrefs();
    var next = Object.assign({}, cur, patch || {});
    try {
      localStorage.setItem(READER_PREFS_KEY, JSON.stringify(next));
    } catch (_) {}
    return next;
  }

  function resolveSourceTag() {
    var q = new URLSearchParams(window.location.search || "");
    var raw = (q.get("src") || q.get("utm_content") || q.get("utm_source") || "").trim();
    if (raw) {
      try { sessionStorage.setItem(SRC_TAG_KEY, raw); } catch (_) {}
      return raw;
    }
    try {
      var saved = sessionStorage.getItem(SRC_TAG_KEY);
      if (saved) return saved;
    } catch (_) {}
    return "direct";
  }

  function appendCustomerEmailToUrl(baseUrl, email) {
    var cleanBase = String(baseUrl || "").trim();
    var cleanEmail = String(email || "").trim();
    if (!cleanBase || cleanBase === "#" || !cleanEmail || cleanEmail.indexOf("@") === -1) return cleanBase;
    var sep = cleanBase.indexOf("?") !== -1 ? "&" : "?";
    return cleanBase + sep + "customer_email=" + encodeURIComponent(cleanEmail);
  }

  function getActiveLeadEmail() {
    var sess = loadLeadSession();
    var unlockEl = $("unlock-email");
    var leadEl = $("lead-email-input");
    return (
      (sess && sess.email) ||
      (unlockEl && unlockEl.value.trim()) ||
      (leadEl && leadEl.value.trim()) ||
      ""
    );
  }

  function applyCheckoutEmailPrefill() {
    if (!CFG.checkout_urls) return;
    var email = getActiveLeadEmail();
    document.querySelectorAll("a[data-checkout]").forEach(function (anchor) {
      var tier = anchor.getAttribute("data-checkout") || "master";
      var base = CFG.checkout_urls[tier] || CFG.checkout_urls.master || "";
      if (!base) return;
      anchor.href = appendCustomerEmailToUrl(base, email);
    });
  }

  function updateTrilogyDiagBadge() {
    var sess = loadLeadSession();
    var recTier = TIER_META[sess.recTier] ? sess.recTier : "";
    document.querySelectorAll("[data-tier-card]").forEach(function (card) {
      var tier = card.getAttribute("data-tier-card") || "";
      var matched = Boolean(recTier && tier === recTier);
      card.classList.toggle("is-diag-recommended", matched);
    });
    document.querySelectorAll("[data-tier-badge]").forEach(function (badge) {
      var tier = badge.getAttribute("data-tier-badge") || "";
      badge.classList.toggle("hidden", !recTier || tier !== recTier);
    });
  }

  function collectVol0Checks() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i += 1) {
        var k = localStorage.key(i);
        if (k && k.indexOf("mnc.chk.vol0.") === 0 && localStorage.getItem(k) === "1") {
          out.push(k.slice("mnc.chk.vol0.".length));
        }
      }
    } catch (_) {}
    out.sort();
    return out.slice(0, 30);
  }

  function applyVol0ChecksToDom(checksArr) {
    if (!Array.isArray(checksArr)) return;
    var cleanSet = {};
    checksArr.forEach(function (item) {
      var k = String(item || "").trim();
      if (!k) return;
      cleanSet[k] = true;
      try {
        localStorage.setItem("mnc.chk.vol0." + k, "1");
      } catch (_) {}
    });
    document.querySelectorAll("[data-chk-key]").forEach(function (inp) {
      var fullKey = inp.getAttribute("data-chk-key") || "";
      if (fullKey.indexOf("mnc.chk.vol0.") === 0) {
        var shortK = fullKey.slice("mnc.chk.vol0.".length);
        if (cleanSet[shortK]) inp.checked = true;
      }
    });
  }

  function computeVol0ChecklistGap() {
    var checksDone = collectVol0Checks();
    var doneMap = {};
    checksDone.forEach(function (k) { doneMap[k] = true; });
    var volCounts = { vol1: 0, vol2: 0, vol3: 0 };
    var missingItems = [];
    VOL0_CHECKLIST_CATALOG.forEach(function (item) {
      if (!doneMap[item.key]) {
        volCounts[item.vol] = (volCounts[item.vol] || 0) + 1;
        missingItems.push(item);
      }
    });
    var primaryVol = "vol1";
    if (volCounts.vol3 >= volCounts.vol1 && volCounts.vol3 >= volCounts.vol2) primaryVol = "vol3";
    else if (volCounts.vol2 >= volCounts.vol1) primaryVol = "vol2";
    var gapChapters = missingItems
      .filter(function (it) { return it.vol === primaryVol; })
      .map(function (it) { return it.chapter; })
      .filter(function (v, idx, arr) { return arr.indexOf(v) === idx; })
      .slice(0, 2);
    return {
      total: VOL0_CHECKLIST_CATALOG.length,
      done: checksDone.length,
      remaining: Math.max(0, VOL0_CHECKLIST_CATALOG.length - checksDone.length),
      primaryVol: primaryVol,
      volCounts: volCounts,
      gapChapters: gapChapters,
      nextItem: missingItems[0] || null,
    };
  }

  function syncLeadStateToCloud() {
    var sess = loadLeadSession();
    if (!sess.revisitToken) return;
    if (state.syncTimer) clearTimeout(state.syncTimer);
    state.syncTimer = setTimeout(function () {
      var cur = loadLeadSession();
      if (!cur.revisitToken) return;
      var checksNow = collectVol0Checks();
      var corePayload = Object.assign({}, cur.coreDraft || {}, {
        vol0_checks: checksNow.length ? checksNow : (cur.vol0Checks || []),
      });
      fetch(API_BASE + "/v1/mnc/lead-state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          revisit_token: cur.revisitToken,
          chapter_idx: Number(cur.chapterIdx || 0),
          diag_tier: cur.recTier || "",
          diag_counts: cur.diagCounts || {},
          core_draft: corePayload,
          last_checkout_source: cur.lastCheckoutSource || "",
        }),
      }).catch(function () {});
    }, 1200);
  }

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

  function renderUpsellTabContent(tabKey) {
    var syl = VOLUME_SYLLABUS[tabKey] || VOLUME_SYLLABUS.master;
    var targetCheckout = tabKey === "master" ? "master" : tabKey;
    var rawUrl = (CFG.checkout_urls && CFG.checkout_urls[targetCheckout]) || "#branding-trilogy";
    var emailUrl = appendCustomerEmailToUrl(rawUrl, getActiveLeadEmail());
    var chList = syl.chapters.map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");
    var ctaLabel = tabKey === "master" ? "3권 합본 마스터 패스 열기 ($35 · $10 할인)" : syl.title + " 바로 열기 ($15)";
    return (
      '<div style="font-size:0.74rem;letter-spacing:0.1em;color:#D4A378;font-weight:700;">' + esc(syl.badge) + "</div>" +
      '<div style="font-size:1.05rem;font-weight:800;color:#FFFFFF;margin:4px 0;">' + esc(syl.title) + " · " + esc(syl.price) + "</div>" +
      '<ul class="toc-mini" style="margin:8px 0 12px;">' + chList + "</ul>" +
      '<div style="font-size:0.84rem;color:#D4A378;font-weight:600;margin-bottom:12px;">완독 후 손에 남는 결과물: ' + esc(syl.deliverables) + "</div>" +
      '<a class="btn btn-primary btn-sm" data-checkout="' + esc(targetCheckout) + '" href="' + esc(emailUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ctaLabel) + "</a>"
    );
  }

  function renderUpsellBridgeHtml() {
    var sess = loadLeadSession();
    var recTier = TIER_META[sess.recTier] ? sess.recTier : "vol1";
    var meta = TIER_META[recTier];
    var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
    var recUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy", getActiveLeadEmail());
    var artPrefix = getArticleHrefPrefix();
    var artLinks = meta.articles
      .map(function (a) {
        return '<li><a href="' + esc(artPrefix + a.slug) + '">' + esc(a.title) + "</a></li>";
      })
      .join("");
    var activeTab = VOLUME_SYLLABUS[state.upsellTab] ? state.upsellTab : "master";
    var coreWho = sess.coreDraft && sess.coreDraft.who ? String(sess.coreDraft.who).trim() : "";
    var contextNote = coreWho
      ? "저장된 핵심 고객 초안 [" + coreWho + "] 기준 · "
      : "";
    var diagNote = sess.checkedCount ? "자가진단 " + sess.checkedCount + "/7 해당 · " : "";
    var chkGap = computeVol0ChecklistGap();
    var gapNoteHtml = chkGap.remaining > 0
      ? '<div style="margin:10px 0 12px;padding:10px 12px;background:#161618;border-left:3px solid #9E6B43;font-size:0.84rem;color:#E5E5E7;">' +
        "<strong>Vol.0에서 " + chkGap.remaining + "개 점검 항목이 아직 비어 있습니다</strong>" +
        (chkGap.gapChapters.length ? " — " + esc(chkGap.gapChapters.join(" · ")) + " 워크시트로 바로 채우세요." : "") +
        "</div>"
      : "";
    var tabsHtml = [
      { k: "vol1", lbl: "Vol.1 초급($15)" },
      { k: "vol2", lbl: "Vol.2 중급($15)" },
      { k: "vol3", lbl: "Vol.3 심화($15)" },
      { k: "master", lbl: "3권 합본 BEST($35)" },
    ].map(function (t) {
      var cls = t.k === activeTab ? "upsell-tab-btn is-active" : "upsell-tab-btn";
      return '<button type="button" class="' + cls + '" data-upsell-tab="' + t.k + '">' + esc(t.lbl) + "</button>";
    }).join("");

    return (
      '<div id="upsell-bridge-card" class="upsell-bridge">' +
      '<span class="eyebrow">NEXT STEP · 무료 맛보기 후 전체 열기</span>' +
      '<h3 style="font-size:1.25rem;margin-bottom:8px;">무료 미니북 완독자 맞춤 안내 — 추천 우선순위: ' + esc(meta.label) + "</h3>" +
      "<p>" + esc(contextNote + diagNote + meta.bottleneck) + " 단권 3권($45) 대비 <strong>$10 즉시 절약되는 3권 합본($35)</strong>으로 전권 워크시트를 평생 소장하세요.</p>" +
      gapNoteHtml +
      '<div class="upsell-compare-tabs" role="tablist" aria-label="브랜딩 북 3권 비교">' + tabsHtml + "</div>" +
      '<div id="upsell-tab-panel" class="upsell-tab-panel">' + renderUpsellTabContent(activeTab) + "</div>" +
      '<div class="upsell-trust-strip">' +
      "<span>01. Polar 단건 결제 (정기구독 없음)</span>" +
      "<span>02. MNC1-/MNCALL- 키 복사</span>" +
      "<span>03. 1줄 붙여넣기 후 최대 2대 기기 평생 열람</span>" +
      "</div>" +
      '<div style="margin:14px 0 4px;padding:12px 14px;background:#161618;border-left:2px solid #9E6B43;">' +
      '<div style="font-size:0.76rem;color:#D4A378;font-weight:700;margin-bottom:6px;">내 진단(' + esc(meta.shortLabel) + ') 연동 추천 칼럼 2편</div>' +
      '<ul style="margin:0;padding-left:18px;font-size:0.86rem;display:flex;flex-direction:column;gap:4px;">' + artLinks + "</ul></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
      '<a class="btn btn-primary" data-checkout="master" data-checkout-source="vol0_upsell_bridge" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">합본으로 한 번에 완성하기 ($35 · $10 할인)</a>' +
      '<a class="btn" style="background:#1C1C1E;color:#FFFFFF;border-color:#3A3834;" data-checkout="' + esc(recTier) + '" data-checkout-source="vol0_upsell_rec" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(meta.shortLabel) + ' 추천권 바로 열기 ($15)</a>' +
      '<a class="btn" style="background:transparent;color:#FFFFFF;border-color:rgba(255,255,255,0.28);" href="#core-builder">3초 한 줄 Core 조립하기</a>' +
      '<button type="button" class="btn" style="background:transparent;color:#D4A378;border-color:rgba(212,163,120,0.45);" data-open-inquiry="upsell-bridge">1:1 스튜디오 직접 진단 요청</button>' +
      "</div></div>"
    );
  }

  function renderInlineChapterBridge(chIdx) {
    var gap = computeVol0ChecklistGap();
    var targetVol = gap.primaryVol || "vol1";
    var chMap = {
      0: { vol: "vol1", label: "Vol.1 초급편 · 1장/2장" },
      1: { vol: "vol1", label: "Vol.1 초급편 · 3장/4장" },
      2: { vol: "vol2", label: "Vol.2 중급편 · 2장/4장" },
      3: { vol: "vol3", label: "Vol.3 심화편 · 1장/2장" },
    };
    var mapped = chMap[chIdx] || { vol: targetVol, label: "Vol.1~3 실전 워크시트" };
    var volUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[mapped.vol]) || "#branding-trilogy", getActiveLeadEmail());
    var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
    var srcTag = "vol0_inline_ch" + String(chIdx + 1);
    return (
      '<div id="inline-chapter-upsell" class="inline-chapter-upsell">' +
      '<div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;color:#9E6B43;margin-bottom:4px;">IN-CHAPTER NEXT STEP · 이 장에서 바로 이어지는 실전 빈 양식 미리보기</div>' +
      '<div style="font-weight:700;margin-bottom:8px;">아직 체크하지 못한 항목이 ' + gap.remaining + "개 남아 있습니다 — " + esc(mapped.label) + "에서 빈 양식을 바로 채우실 수 있습니다.</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm" data-inline-preview-vol="' + esc(mapped.vol) + '">빈 양식 미리보기 열기</button>' +
      '<a class="btn btn-dark btn-sm" data-checkout="' + esc(mapped.vol) + '" data-checkout-source="' + esc(srcTag) + '" href="' + esc(volUrl) + '" target="_blank" rel="noopener noreferrer">해당 권수 바로 열기 ($15)</a>' +
      '<a class="btn btn-primary btn-sm" data-checkout="master" data-checkout-source="' + esc(srcTag + "_master") + '" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 패스 ($35)</a>' +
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
    saveReaderPrefs({ visitedChapters: state.visitedChapters });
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

    var tocMini = $("toc-upsell-mini");
    if (tocMini) {
      if (book.id === "vol0") {
        var sessMini = loadLeadSession();
        var recKeyMini = TIER_META[sessMini.recTier] ? sessMini.recTier : "vol1";
        var recLblMini = TIER_META[recKeyMini].shortLabel;
        var masterMiniUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
        var miniHeadline = pct >= 100
          ? "Vol.0 완독 완료 · 3권 합본 $10 절약 열기"
          : (pct >= 50
            ? "절반 이상 읽으셨습니다 · " + recLblMini + " 미리 보기"
            : "Vol.0 핵심 파악 중 (" + pct + "%) · 완독 후 실전 양식 연결");
        var miniBtnHtml = pct >= 100
          ? '<a class="btn btn-primary btn-sm" style="width:100%;margin-top:8px;" data-checkout="master" href="' + esc(masterMiniUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 패스 ($35) ›</a>'
          : '<a class="btn btn-dark btn-sm" style="width:100%;margin-top:8px;" href="#branding-trilogy">3부작 목차·가격 미리 보기 ›</a>';
        tocMini.innerHTML =
          '<div style="font-size:0.68rem;font-weight:700;letter-spacing:0.08em;color:#9E6B43;margin-bottom:4px;">NEXT STEP · ' + pct + "%</div>" +
          '<div style="font-weight:700;">' + esc(miniHeadline) + "</div>" +
          miniBtnHtml;
        tocMini.classList.remove("hidden");
      } else {
        tocMini.classList.add("hidden");
      }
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
      if (book.id === "vol0") {
        if (state.chapterIdx === chapters.length - 1) {
          pageHtml += renderUpsellBridgeHtml();
        } else {
          pageHtml += renderInlineChapterBridge(state.chapterIdx);
        }
      }
      if (box) box.innerHTML = pageHtml;
      if (navBar) {
        navBar.classList.remove("hidden");
        var isLastChap = state.chapterIdx >= chapters.length - 1;
        if ($("btn-prev-chapter")) $("btn-prev-chapter").disabled = state.chapterIdx <= 0;
        var nextBtn = $("btn-next-chapter");
        if (nextBtn) {
          nextBtn.disabled = false;
          if (isLastChap) {
            if (book.id === "vol0") {
              nextBtn.textContent = "완독 완료 · 내 맞춤 3부작 확인하기 ›";
              nextBtn.setAttribute("data-complete-action", "upsell");
            } else if (book.id === "vol3") {
              nextBtn.textContent = "1:1 스튜디오 협업 점검하기 ›";
              nextBtn.setAttribute("data-complete-action", "inquiry");
            } else {
              nextBtn.textContent = "다음 권으로 이어 읽기 ›";
              nextBtn.setAttribute("data-complete-action", "next-vol");
            }
          } else {
            nextBtn.textContent = "다음 챕터 ›";
            nextBtn.removeAttribute("data-complete-action");
          }
        }
        if ($("reader-page-indicator")) {
          $("reader-page-indicator").textContent =
            "PAGE " + String(state.chapterIdx + 1).padStart(2, "0") + " / " + String(chapters.length).padStart(2, "0");
        }
      }
    }
    applyCheckoutEmailPrefill();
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
    var syl = VOLUME_SYLLABUS[vol] || VOLUME_SYLLABUS.vol1;
    var meta = TIER_META[vol] || TIER_META.vol1;
    var blueprint = WORKSHEET_BLUEPRINTS[vol] || WORKSHEET_BLUEPRINTS.vol1;
    var sess = loadLeadSession();
    var isDiagRec = Boolean(sess.recTier && sess.recTier === vol);
    var recBadgeHtml = isDiagRec
      ? '<div class="tier-rec-badge" style="margin-bottom:10px;">내 자가진단 우선 추천 권수</div>'
      : "";
    var buyUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[vol]) || "#", getActiveLeadEmail());
    var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#", getActiveLeadEmail());
    var chHtml = syl.chapters.map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");
    var bpCellsHtml = blueprint.cols.map(function (col) {
      return '<div class="worksheet-blueprint-cell"><strong>' + esc(col.label) + "</strong><span>" + esc(col.hint) + "</span></div>";
    }).join("");
    var artPrefix = getArticleHrefPrefix();
    var artLinksHtml = meta.articles.map(function (a) {
      return '<a class="link-chevron" style="font-size:0.84rem;" href="' + esc(artPrefix + a.slug) + '">' + esc(a.title) + ' <span class="chev" aria-hidden="true">›</span></a>';
    }).join("");

    var chkGapLocked = computeVol0ChecklistGap();
    var lockedGapCnt = (chkGapLocked.volCounts && chkGapLocked.volCounts[vol]) || 0;
    var lockedGapHtml = lockedGapCnt > 0
      ? '<div style="margin:10px 0;padding:10px 12px;background:#FFFFFF;border-left:3px solid #9E6B43;font-size:0.84rem;"><strong>Vol.0에서 이 권수와 연결된 ' + lockedGapCnt + "개 체크 항목이 아직 비어 있습니다.</strong> 아래 실전 양식으로 바로 채워보세요.</div>"
      : "";

    emptyEl.innerHTML =
      '<div style="padding:16px 4px;">' +
      '<div class="teaser-fade-box">' +
      recBadgeHtml +
      '<span class="eyebrow">' + esc(info.badge) + "</span>" +
      "<h2>" + esc(info.title) + "</h2>" +
      '<p style="margin:10px 0;">' + esc(info.teaser) + "</p>" +
      lockedGapHtml +
      '<div style="margin:14px 0;padding:12px 14px;background:#FFFFFF;border:1px solid rgba(29,29,31,0.12);">' +
      '<strong style="font-size:0.82rem;color:#1D1D1F;display:block;margin-bottom:6px;">공개 6장 목차 미리보기</strong>' +
      '<ul style="margin:0;padding-left:18px;font-size:0.84rem;color:#6E6E73;line-height:1.65;">' + chHtml + "</ul></div>" +
      '<div class="worksheet-blueprint-box">' +
      '<strong style="font-size:0.82rem;color:#1D1D1F;display:block;">책에 수록된 실전 빈 양식 미리보기 — ' + esc(blueprint.title) + "</strong>" +
      '<div class="worksheet-blueprint-grid">' + bpCellsHtml + "</div>" +
      "</div>" +
      '<p style="font-size:0.9rem;font-weight:700;color:#9E6B43;margin:0;">' + esc(info.outcome) + "</p>" +
      '<div class="teaser-fade-mask"></div>' +
      "</div>" +
      '<div style="text-align:center;padding:8px 12px 24px;">' +
      '<p class="muted-text" style="max-width:580px;margin:0 auto 12px;">정품 소장자 전용 보안 열람 구간입니다. 회원가입 없이 1초 라이선스 키 열람(최대 2대 기기) + 개인 암호화 PDF 소장이 즉시 연결됩니다.</p>' +
      buildCheckoutReassuranceHtml(true) +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;">' +
      '<a class="btn btn-dark" data-checkout="' + esc(vol) + '" data-checkout-source="locked_notice_' + esc(vol) + '" href="' + esc(buyUrl) + '" target="_blank" rel="noopener noreferrer">이 권 정품 패스 구매하고 전문 읽기 ($15)</a>' +
      '<a class="btn btn-primary" data-checkout="master" data-checkout-source="locked_notice_master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">초·중·심화 3권 합본으로 전권 열기 ($35 · $10 절약)</a>' +
      '<button type="button" class="btn" data-open-inquiry="reader-locked">직접 적용이 버겁다면 1:1 스튜디오 진단 요청</button>' +
      "</div>" +
      '<div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(29,29,31,0.12);display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">' +
      '<span class="muted-text" style="font-size:0.82rem;">관련 실전 칼럼 먼저 읽기:</span>' + artLinksHtml +
      "</div></div></div>";
    applyCheckoutEmailPrefill();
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
    var hasPaidAuth = false;
    try {
      var authSaved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      hasPaidAuth = Boolean(authSaved && authSaved.key);
    } catch (_) {}

    if (!sess.email && !sess.revisitToken && !sess.coreDraft && !sess.recTier && !hasPaidAuth) {
      banner.classList.add("hidden");
      return;
    }

    var stage = sess.convertedStage || (hasPaidAuth ? "PAID" : "LEAD");
    if (hasPaidAuth && stage !== "PAID") stage = "PAID";

    var eyebrowEl = $("revisit-eyebrow");
    var resumeBtn = $("btn-revisit-resume");
    var coreBtn = $("btn-revisit-core");
    var optinBtn = $("btn-revisit-optin");
    var inquiryBtn = $("btn-revisit-inquiry");
    var trilogyBtn = $("btn-revisit-trilogy");

    if (stage === "PAID") {
      if (eyebrowEl) eyebrowEl.textContent = "VERIFIED OWNER · 정품 독자 환영";
      summaryEl.textContent = "정품 독자님 환영합니다 — Vol.1~3 보안 워크시트 열람 가능 (1:1 협업 시 도서 결제액 100% 착수 크레딧)";
      if (resumeBtn) {
        resumeBtn.textContent = "보안 북 리더에서 유료 권 열기";
        resumeBtn.classList.remove("hidden");
      }
      if (coreBtn) {
        coreBtn.textContent = "내 Core 초안 다듬기";
        coreBtn.classList.remove("hidden");
      }
      if (optinBtn) optinBtn.classList.add("hidden");
      if (inquiryBtn) {
        inquiryBtn.textContent = "1:1 진단 요청 (구매액 100% 착수 크레딧)";
        inquiryBtn.classList.remove("hidden");
      }
      if (trilogyBtn) trilogyBtn.classList.add("hidden");
    } else if (stage === "INQUIRY") {
      if (eyebrowEl) eyebrowEl.textContent = "PARTNERSHIP DESK · 접수 검토 중";
      summaryEl.textContent = "협업 문의가 접수되어 총괄 디렉터가 검토 중입니다";
      if (resumeBtn) {
        resumeBtn.textContent = "Vol.0 / Core 초안 확인";
        resumeBtn.classList.remove("hidden");
      }
      if (coreBtn) coreBtn.classList.add("hidden");
      if (optinBtn) optinBtn.classList.add("hidden");
      if (inquiryBtn) inquiryBtn.classList.add("hidden");
      if (trilogyBtn) {
        trilogyBtn.textContent = "3부작 합본 선행 학습($35)";
        trilogyBtn.setAttribute("data-checkout", "master");
        trilogyBtn.classList.remove("hidden");
      }
    } else {
      if (eyebrowEl) eyebrowEl.textContent = "WELCOME BACK · SESSION RESTORED";
      var chIdxNum = Number(sess.chapterIdx) || 0;
      var chNum = String(chIdxNum + 1).padStart(2, "0");
      var pctNum = Math.min(100, Math.round(((chIdxNum + 1) / 5) * 100));
      var recKey = TIER_META[sess.recTier] ? sess.recTier : "";
      var recLabel = (recKey && TIER_META[recKey].shortLabel) || "Vol.1 초급";
      var parts = ["다시 오셨군요 — Vol.0 · Ch." + chNum + "/05 (진도 " + pctNum + "%)"];
      if (recKey) parts.push("진단 추천: " + recLabel);
      summaryEl.textContent = parts.join(" · ");
      if (resumeBtn) {
        resumeBtn.textContent = "직전 챕터 이어 읽기";
        resumeBtn.classList.remove("hidden");
      }
      if (coreBtn) {
        coreBtn.textContent = "내 Core 초안 수정";
        coreBtn.classList.remove("hidden");
      }
      if (optinBtn) {
        optinBtn.classList.toggle("hidden", Boolean(sess.marketingOptIn) || !sess.revisitToken);
      }
      if (inquiryBtn) {
        inquiryBtn.textContent = "1:1 스튜디오 진단";
        inquiryBtn.classList.remove("hidden");
      }
      if (trilogyBtn) {
        trilogyBtn.textContent = recKey ? recLabel + "·합본 열기 ($15~$35)" : "추천권·합본 열기 ($15~$35)";
        trilogyBtn.setAttribute("data-checkout", "master");
        trilogyBtn.setAttribute("target", "_blank");
        trilogyBtn.setAttribute("rel", "noopener noreferrer");
        trilogyBtn.classList.remove("hidden");
      }
    }
    banner.classList.remove("hidden");
    applyCheckoutEmailPrefill();
    renderRevisitWorkbench();
  }

  function renderRevisitWorkbench() {
    var wb = $("lead-revisit-workbench");
    if (!wb) return;
    var sess = loadLeadSession();
    var hasPaidAuth = false;
    try {
      var authSaved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      hasPaidAuth = Boolean(authSaved && authSaved.key);
    } catch (_) {}
    if (!sess.email && !sess.revisitToken && !hasPaidAuth) {
      wb.classList.add("hidden");
      return;
    }

    var stage = sess.convertedStage || (hasPaidAuth ? "PAID" : "LEAD");
    if (hasPaidAuth && stage !== "PAID") stage = "PAID";
    var emailShow = sess.email || "";
    if ($("wb-email-badge")) {
      $("wb-email-badge").textContent = emailShow ? emailShow : "브라우저 저장 세션";
    }
    if ($("wb-headline")) {
      $("wb-headline").textContent =
        stage === "PAID"
          ? "정품 독자 작업실 — Vol.1~3 보안 워크시트 열람 가능"
          : "내 브랜드 실행 현황과 이어보기 링크가 준비되었습니다";
    }

    var chIdx = Number(sess.chapterIdx || 0);
    var chNum = String(chIdx + 1).padStart(2, "0");
    var chPct = Math.min(100, Math.round(((chIdx + 1) / 5) * 100));
    if ($("wb-progress-text")) $("wb-progress-text").textContent = "Ch." + chNum + " / 05 (" + chPct + "%)";

    var gap = computeVol0ChecklistGap();
    if ($("wb-checklist-text")) $("wb-checklist-text").textContent = "완료 " + gap.done + " / " + gap.total + "개";
    if ($("wb-checklist-next")) {
      $("wb-checklist-next").textContent = gap.nextItem
        ? "다음 실행 1개: " + gap.nextItem.label
        : "모든 실전 점검 항목을 완료하셨습니다.";
    }

    var core = sess.coreDraft || {};
    var hasCore = Boolean(core.who || core.pain || core.how);
    if ($("wb-core-text")) {
      $("wb-core-text").textContent = hasCore
        ? [core.who || "-", core.pain || "-", core.how || "-"].join(" / ")
        : "아직 3초 한 줄 Core 초안이 비어 있습니다. 3칸만 채워보세요.";
    }
    if ($("btn-wb-core")) {
      $("btn-wb-core").textContent = hasCore ? "Core 초안 다듬기" : "3초 만에 한 줄 잡기";
    }

    var recKey = TIER_META[sess.recTier] ? sess.recTier : (gap.primaryVol || "vol1");
    var recMeta = TIER_META[recKey] || TIER_META.vol1;
    var recUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recKey]) || "#branding-trilogy", getActiveLeadEmail());
    var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
    if ($("wb-next-desc") && $("wb-next-actions")) {
      if (stage === "PAID") {
        $("wb-next-desc").textContent = "정품 소장 확인됨 · 1:1 구축 의뢰 시 도서 결제액 100% 착수 크레딧 차감 대상";
        $("wb-next-actions").innerHTML =
          '<a class="btn btn-primary btn-sm" href="#secure-book-reader">유료 권수 바로 열기</a>' +
          '<button type="button" class="btn btn-sm" data-open-inquiry="workbench-paid">1:1 진단 요청 (100% 차감)</button>';
      } else {
        $("wb-next-desc").textContent = "진단·체크리스트 우선 추천: " + recMeta.label;
        $("wb-next-actions").innerHTML =
          '<a class="btn btn-dark btn-sm" data-checkout="' + esc(recKey) + '" data-checkout-source="workbench_rec" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(recMeta.shortLabel) + " ($15)</a>" +
          '<a class="btn btn-primary btn-sm" data-checkout="master" data-checkout-source="workbench_master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 ($35)</a>' +
          '<button type="button" class="btn btn-sm" data-open-inquiry="workbench-lead">1:1 진단 요청</button>';
      }
    }

    wb.classList.remove("hidden");
    applyCheckoutEmailPrefill();
  }

  function setupRevisitWorkbench() {
    if ($("btn-wb-resume")) {
      $("btn-wb-resume").addEventListener("click", function () {
        if ($("btn-revisit-resume")) $("btn-revisit-resume").click();
      });
    }
    if ($("btn-wb-checklist")) {
      $("btn-wb-checklist").addEventListener("click", function () {
        var sess = loadLeadSession();
        if (state.booksCache.vol0) {
          setActiveVolButton("vol0");
          renderBook(state.booksCache.vol0, state.watermark, state.pdfSecurity, false, Number(sess.chapterIdx || 0));
          if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if ($("btn-revisit-resume")) {
          $("btn-revisit-resume").click();
        }
      });
    }
    if ($("btn-wb-core")) {
      $("btn-wb-core").addEventListener("click", function () {
        if ($("core-builder")) $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
        if ($("core-who")) $("core-who").focus();
      });
    }
    if ($("btn-wb-switch-email")) {
      $("btn-wb-switch-email").addEventListener("click", function () {
        if ($("lead-email-input")) {
          $("lead-email-input").value = "";
          $("lead-email-input").focus();
        }
        if ($("lead-form")) $("lead-form").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    if ($("btn-wb-resend-access")) {
      $("btn-wb-resend-access").addEventListener("click", function () {
        var btn = $("btn-wb-resend-access");
        var st = $("wb-resend-status");
        var sess = loadLeadSession();
        if (!sess.email && !sess.revisitToken) {
          if (st) st.textContent = "먼저 위 입력창에서 무료 미니북 열람 이메일을 등록해 주세요.";
          return;
        }
        btn.disabled = true;
        if (st) st.textContent = "현재 작업 현황과 이어보기 링크를 메일로 보내는 중입니다...";
        fetch(API_BASE + "/v1/mnc/resend-access", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: sess.email || "",
            revisit_token: sess.revisitToken || "",
          }),
        })
          .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
          .then(function (res) {
            btn.disabled = false;
            if (st) st.textContent = (res.data && res.data.message) || "등록된 이메일이라면 작업 현황과 이어보기 링크를 발송했습니다.";
          })
          .catch(function () {
            btn.disabled = false;
            if (st) st.textContent = "네트워크 지연이 발생했습니다. 잠시 후 다시 시도해 주세요.";
          });
      });
    }
  }

  function applyDiagCountsToDom(diagCounts, skipSync) {
    var list = $("diag-list");
    if (!list || !diagCounts || typeof diagCounts !== "object") return;
    var rem = {
      vol1: Number(diagCounts.vol1 || 0),
      vol2: Number(diagCounts.vol2 || 0),
      vol3: Number(diagCounts.vol3 || 0),
    };
    list.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
      var t = cb.getAttribute("data-tier");
      if (rem[t] > 0) {
        cb.checked = true;
        rem[t] -= 1;
      } else {
        cb.checked = false;
      }
    });
    if (typeof window.__mncRenderDiagSummary === "function") {
      window.__mncRenderDiagSummary(Boolean(skipSync));
    }
  }

  function applyCoreDraftToDom(coreDraft, skipSync) {
    if (!coreDraft || typeof coreDraft !== "object") return;
    if ($("core-who") && coreDraft.who !== undefined) $("core-who").value = String(coreDraft.who || "");
    if ($("core-pain") && coreDraft.pain !== undefined) $("core-pain").value = String(coreDraft.pain || "");
    if ($("core-how") && coreDraft.how !== undefined) $("core-how").value = String(coreDraft.how || "");
    if (typeof window.__mncRefreshCorePreview === "function") {
      window.__mncRefreshCorePreview(Boolean(skipSync), coreDraft.sample);
    }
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
        var savedChapter =
          typeof res.data.last_chapter_idx === "number" && res.data.last_chapter_idx > 0
            ? res.data.last_chapter_idx
            : (Number(sess.chapterIdx) || 0);
        var mergedCore = res.data.core_draft && (res.data.core_draft.who || res.data.core_draft.pain || res.data.core_draft.how)
          ? res.data.core_draft
          : sess.coreDraft;
        var remoteChecks = (res.data.core_draft && Array.isArray(res.data.core_draft.vol0_checks)) ? res.data.core_draft.vol0_checks : [];
        var mergedChecksMap = {};
        collectVol0Checks().forEach(function (k) { mergedChecksMap[k] = true; });
        remoteChecks.forEach(function (k) { mergedChecksMap[String(k)] = true; });
        var mergedChecks = Object.keys(mergedChecksMap).sort().slice(0, 30);
        if (mergedChecks.length) applyVol0ChecksToDom(mergedChecks);

        var mergedCounts = res.data.diag_counts && typeof res.data.diag_counts === "object"
          ? res.data.diag_counts
          : sess.diagCounts;
        var checkedTotal = mergedCounts
          ? Number(mergedCounts.vol1 || 0) + Number(mergedCounts.vol2 || 0) + Number(mergedCounts.vol3 || 0)
          : Number(sess.checkedCount || 0);

        saveLeadSession({
          email: res.data.email,
          vol: "vol0",
          chapterIdx: savedChapter,
          revisitToken: res.data.revisit_token || token,
          recTier: recTier,
          diagCounts: mergedCounts || {},
          checkedCount: checkedTotal,
          coreDraft: mergedCore || undefined,
          vol0Checks: mergedChecks,
          marketingOptIn: Boolean(res.data.marketing_opt_in),
          convertedStage: String(res.data.converted_stage || sess.convertedStage || "LEAD"),
          revisitCount: Number(res.data.revisit_count || 0),
        });

        if (mergedCounts) applyDiagCountsToDom(mergedCounts, true);
        if (mergedCore) applyCoreDraftToDom(mergedCore, true);
        updateTrilogyDiagBadge();
        applyCheckoutEmailPrefill();
        if (typeof window.__mncRefreshInquiryBrief === "function") window.__mncRefreshInquiryBrief();

        state.booksCache.vol0 = res.data.book;
        if ($("lead-email-input") && !$("lead-email-input").value) $("lead-email-input").value = res.data.email;
        if ($("unlock-email") && !$("unlock-email").value) $("unlock-email").value = res.data.email;
        setActiveVolButton("vol0");
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true, savedChapter);
        renderRevisitBanner();
        track("revisit_return");
        if (statusEl) statusEl.textContent = "복원 완료 (" + res.data.email + "). 직전 읽던 챕터부터 이어서 열람됩니다.";
        if (opts && opts.optinHint && $("btn-revisit-optin") && !$("btn-revisit-optin").classList.contains("hidden")) {
          $("btn-revisit-optin").classList.add("is-optin-highlighted");
          if ($("revisit-banner")) $("revisit-banner").scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (opts && opts.scrollToReader && $("secure-book-reader")) {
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
        source: source || resolveSourceTag() || "web",
        marketing_opt_in: marketingOptIn,
        diag_tier: sess.recTier || "",
        diag_count: Number(sess.checkedCount || 0),
        diag_counts: sess.diagCounts || {},
        core_draft: Object.assign({}, sess.coreDraft || {}, {
          vol0_checks: collectVol0Checks().length ? collectVol0Checks() : (sess.vol0Checks || []),
        }),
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
        var prevSess = loadLeadSession();
        var srvDiagTier = res.data.diag_tier || prevSess.recTier || "";
        var srvCounts = res.data.diag_counts && typeof res.data.diag_counts === "object" ? res.data.diag_counts : prevSess.diagCounts;
        var srvTotal = srvCounts
          ? Number(srvCounts.vol1 || 0) + Number(srvCounts.vol2 || 0) + Number(srvCounts.vol3 || 0)
          : Number(prevSess.checkedCount || 0);
        var srvCore = res.data.core_draft && (res.data.core_draft.who || res.data.core_draft.pain || res.data.core_draft.how)
          ? res.data.core_draft
          : prevSess.coreDraft;
        var srvChecks = (res.data.core_draft && Array.isArray(res.data.core_draft.vol0_checks)) ? res.data.core_draft.vol0_checks : [];
        var leadChecksMap = {};
        collectVol0Checks().forEach(function (k) { leadChecksMap[k] = true; });
        srvChecks.forEach(function (k) { leadChecksMap[String(k)] = true; });
        var leadMergedChecks = Object.keys(leadChecksMap).sort().slice(0, 30);
        if (leadMergedChecks.length) applyVol0ChecksToDom(leadMergedChecks);

        var hadLocalCore = Boolean(prevSess.coreDraft && (prevSess.coreDraft.who || prevSess.coreDraft.pain || prevSess.coreDraft.how));
        var hadLocalCounts = Boolean(prevSess.checkedCount);

        saveLeadSession({
          email: email,
          vol: "vol0",
          chapterIdx: Number(res.data.last_chapter_idx || 0),
          revisitToken: res.data.revisit_token || prevSess.revisitToken || "",
          marketingOptIn: Boolean(res.data.marketing_opt_in),
          convertedStage: String(res.data.converted_stage || prevSess.convertedStage || "LEAD"),
          diag_tier: srvDiagTier,
          recTier: srvDiagTier,
          diagCounts: srvCounts || {},
          checkedCount: srvTotal,
          coreDraft: srvCore || undefined,
          vol0Checks: leadMergedChecks,
          revisitCount: Number(res.data.revisit_count || prevSess.revisitCount || 0),
        });
        if (!hadLocalCounts && srvCounts && srvTotal > 0) applyDiagCountsToDom(srvCounts, true);
        if (!hadLocalCore && srvCore) applyCoreDraftToDom(srvCore, true);
        updateTrilogyDiagBadge();
        if (typeof window.__mncRefreshInquiryBrief === "function") window.__mncRefreshInquiryBrief();
        applyCheckoutEmailPrefill();
        setActiveVolButton("vol0");
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true, Number(res.data.last_chapter_idx || 0));
        renderRevisitBanner();
        if (statusEl) statusEl.textContent = "인증 완료. 전용 북 리더가 펼쳐지며 무료 미니북(Vol.0)이 열렸습니다.";
        track("tool_run");
        if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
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
        saveLeadSession({ email: email, convertedStage: "PAID" });
        applyCheckoutEmailPrefill();
        renderRevisitBanner();
        state.booksCache[targetVol] = res.data.book;
        setActiveVolButton(targetVol);
        renderBook(res.data.book, res.data.watermark, res.data.pdf_security, true);
        var isMasterKey = (res.data.allowed_volumes && res.data.allowed_volumes.length === 3) || String(key || "").toUpperCase().indexOf("MNCALL") === 0;
        if (isMasterKey && $("reader-auth-badge")) {
          $("reader-auth-badge").textContent = "합본 마스터 인증됨 — Vol.1·2·3 자유 열람 (" + email + ")";
        }
        showToast(isMasterKey ? "합본 마스터 인증됨 — Vol.1·2·3 자유 열람이 열렸습니다." : "정품 인증 완료. 전용 북 리더가 열렸습니다.");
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

    function computeAndRender(skipSync) {
      var counts = { vol1: 0, vol2: 0, vol3: 0 };
      list.querySelectorAll("input[type=checkbox]:checked").forEach(function (cb) {
        var t = cb.getAttribute("data-tier");
        if (counts[t] !== undefined) counts[t] += 1;
      });
      var total = counts.vol1 + counts.vol2 + counts.vol3;
      if (total === 0) {
        out.innerHTML = "";
        saveLeadSession({ checkedCount: 0, diagCounts: counts, recTier: "" });
        updateTrilogyDiagBadge();
        renderRevisitBanner();
        if (typeof window.__mncRefreshInquiryBrief === "function") window.__mncRefreshInquiryBrief();
        if (!skipSync) syncLeadStateToCloud();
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
      updateTrilogyDiagBadge();
      renderRevisitBanner();
      if (typeof window.__mncRefreshInquiryBrief === "function") window.__mncRefreshInquiryBrief();
      if (state.currentBook && state.currentBook.id === "vol0") {
        renderBookSpread(null);
      }

      var recUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy", getActiveLeadEmail());
      var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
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
      if (!skipSync) syncLeadStateToCloud();
    }

    window.__mncRenderDiagSummary = computeAndRender;
    list.addEventListener("change", function () { computeAndRender(false); });
    var initSess = loadLeadSession();
    if (initSess.diagCounts && initSess.checkedCount) {
      applyDiagCountsToDom(initSess.diagCounts, true);
    } else {
      updateTrilogyDiagBadge();
    }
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

    function renderCoreUpsellBridge(who, pain, how) {
      var bridgeEl = $("core-upsell-bridge");
      if (!bridgeEl) return;
      var filledCount = (who ? 1 : 0) + (pain ? 1 : 0) + (how ? 1 : 0);
      if (filledCount < 2) {
        bridgeEl.classList.add("hidden");
        bridgeEl.innerHTML = "";
        return;
      }
      var curSess = loadLeadSession();
      var recTier = TIER_META[curSess.recTier] ? curSess.recTier : "";
      var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
      var recBtnHtml = "";
      if (recTier) {
        var recUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recTier]) || "#branding-trilogy", getActiveLeadEmail());
        recBtnHtml =
          '<a class="btn btn-sm" data-checkout="' + esc(recTier) + '" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">' +
          esc(TIER_META[recTier].shortLabel) + " 추천권 바로 열기 ($15)</a>";
      }
      var whoDisplay = who || "핵심 고객";
      bridgeEl.innerHTML =
        '<span class="eyebrow" style="margin-bottom:6px;">NEXT STEP · 방금 만드신 한 줄 문장 기준 추천 챕터</span>' +
        "<h4>방금 잡으신 [" + esc(whoDisplay) + "] 대상 한 줄 Core는 출발점입니다.</h4>" +
        '<p class="muted-text" style="color:#D2D2D7;line-height:1.7;">이제 이 문장을 상세페이지 첫 3문장(<strong>Vol.1 · 5장</strong>)과 할인 없는 가격 결정표(<strong>Vol.3 · 1장</strong>)까지 실전 워크시트로 완성하세요.</p>' +
        buildCheckoutReassuranceHtml(false) +
        '<div class="core-upsell-actions">' +
        recBtnHtml +
        '<a class="btn btn-primary btn-sm" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3권 합본 마스터 패스 ($35 · $10 절약)</a>' +
        '<button type="button" class="btn btn-sm" data-open-inquiry="core-builder">1:1 스튜디오에 초안 점검받기</button>' +
        "</div>";
      bridgeEl.classList.remove("hidden");
      applyCheckoutEmailPrefill();
    }

    function updatePreview(skipSave, sampleOverride) {
      if (sampleOverride && CORE_SAMPLES[sampleOverride]) {
        activeSample = sampleOverride;
      }
      var who = whoEl.value.trim();
      var pain = painEl.value.trim();
      var how = howEl.value.trim();
      var sampleObj = CORE_SAMPLES[activeSample] || CORE_SAMPLES.cafe;
      beforeEl.textContent = sampleObj.before;
      afterEl.textContent = buildSentence(who, pain, how);
      renderCoreUpsellBridge(who, pain, how);
      if (!skipSave) {
        saveLeadSession({
          coreDraft: { who: who, pain: pain, how: how, sample: activeSample },
        });
        renderRevisitBanner();
        if (typeof window.__mncRefreshInquiryBrief === "function") window.__mncRefreshInquiryBrief();
        syncLeadStateToCloud();
      }
      if (who && pain && how && !trackedBuilt) {
        trackedBuilt = true;
        track("core_draft_built");
      }
    }
    window.__mncRefreshCorePreview = updatePreview;

    var sess = loadLeadSession();
    var pendingClinicDraft = null;
    try {
      var rawClinic = localStorage.getItem(CLINIC_DRAFT_KEY);
      if (rawClinic) pendingClinicDraft = JSON.parse(rawClinic);
    } catch (_) {}
    if (pendingClinicDraft && pendingClinicDraft.rawText) {
      if (!whoEl.value && pendingClinicDraft.whoHint) whoEl.value = pendingClinicDraft.whoHint;
      if (!painEl.value && pendingClinicDraft.painHint) painEl.value = pendingClinicDraft.painHint;
      if (!howEl.value && pendingClinicDraft.howHint) howEl.value = pendingClinicDraft.howHint;
      if (beforeEl && pendingClinicDraft.rawText) beforeEl.textContent = pendingClinicDraft.rawText;
      try { localStorage.removeItem(CLINIC_DRAFT_KEY); } catch (_) {}
      updatePreview(false);
    } else if (sess.coreDraft) {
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
      coreTrilogy.href = appendCustomerEmailToUrl(CFG.checkout_urls.master, getActiveLeadEmail());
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
      if (Date.now() < Number(state.checkoutPendingUntil || 0)) return;
      if (curtain && state.watermark) curtain.classList.remove("hidden");
    });
    window.addEventListener("focus", function () {
      if (Date.now() < Number(state.checkoutPendingUntil || 0)) {
        var authPaid = false;
        try {
          var a = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
          authPaid = Boolean(a && a.key);
        } catch (_) {}
        if (!authPaid) {
          openUnlockPanel(true);
        }
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && Date.now() >= Number(state.checkoutPendingUntil || 0) && curtain && state.watermark) {
        curtain.classList.remove("hidden");
      }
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
      .slice(0, 8)
      .map(function (a) {
        var catHtml = a.category_label
          ? '<span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;color:#9E6B43;">' + esc(a.category_label) + "</span>"
          : "";
        return (
          '<a class="article-link-card" href="./articles/' + esc(a.slug) + '.html">' +
          catHtml +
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

  function openUnlockPanel(showGuide) {
    var panel = $("reader-unlock-panel");
    var toggleBtn = $("btn-toggle-unlock-bar");
    var guide = $("checkout-return-guide");
    if (panel) panel.classList.remove("hidden");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", "true");
      var sp = toggleBtn.querySelector("span");
      if (sp) sp.textContent = "라이선스 키 입력 창 닫기";
    }
    if (guide && showGuide) guide.classList.remove("hidden");
  }

  function setupKeyRecoveryWidget() {
    var toggleBtn = $("btn-toggle-unlock-bar");
    var panel = $("reader-unlock-panel");
    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", function () {
        var isHidden = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !isHidden);
        toggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
        var sp = toggleBtn.querySelector("span");
        if (sp) {
          sp.textContent = isHidden
            ? "라이선스 키 입력 창 닫기"
            : "이미 3부작 패스를 구매하셨나요? 라이선스 키 입력 열기";
        }
      });
    }
    var recToggle = $("btn-toggle-key-recovery");
    var recRow = $("key-recovery-form-row");
    if (recToggle && recRow) {
      recToggle.addEventListener("click", function () {
        recRow.classList.toggle("hidden");
        if (!recRow.classList.contains("hidden") && $("recovery-email-input") && !$("recovery-email-input").value) {
          var leadEm = getActiveLeadEmail();
          if (leadEm) $("recovery-email-input").value = leadEm;
        }
      });
    }
    var recBtn = $("btn-recover-key");
    if (recBtn) {
      recBtn.addEventListener("click", function () {
        var inp = $("recovery-email-input");
        var st = $("key-recovery-status");
        var em = (inp && inp.value || "").trim().toLowerCase();
        if (!em || em.indexOf("@") === -1) {
          if (st) st.textContent = "결제 시 입력한 올바른 이메일 주소를 입력해 주세요.";
          if (inp) inp.focus();
          return;
        }
        recBtn.disabled = true;
        if (st) st.textContent = "구매 기록 확인 및 안내 메일을 발송하는 중입니다...";
        fetch(API_BASE + "/v1/mnc/recover-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: em }),
        })
          .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
          .then(function (res) {
            recBtn.disabled = false;
            if (st) st.textContent = (res.data && res.data.message) || "등록된 구매 이메일이라면 라이선스 키 안내 메일을 발송했습니다.";
          })
          .catch(function () {
            recBtn.disabled = false;
            if (st) st.textContent = "일시적인 연결 지연이 발생했습니다. 잠시 후 다시 시도해 주세요.";
          });
      });
    }
  }

  function setupTrilogyRoiCalculator() {
    var root = $("trilogy-roi-calculator");
    if (!root) return;
    var inputEl = $("roi-unit-price");
    var outEl = $("roi-calc-output");
    var TRILOGY_KRW = 48500;

    function updateRoi(priceVal) {
      var unit = Math.max(1000, Number(priceVal) || 35000);
      var orders = Math.max(1, Math.ceil(TRILOGY_KRW / unit));
      if (outEl) {
        outEl.innerHTML =
          "3권 합본 마스터 패스($35 ≈ 48,500원)는 고객 단 <strong>" +
          esc(String(orders)) +
          "건</strong>만 할인 없이 제값에 팔아도 100% 회수됩니다. 1:1 협업(Track A~C) 의뢰 시 도서 결제액 전액 차감으로 실질 비용은 0원이 됩니다.";
      }
    }

    root.querySelectorAll("[data-roi-price]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = Number(btn.getAttribute("data-roi-price") || 35000);
        if (inputEl) inputEl.value = String(p);
        root.querySelectorAll("[data-roi-price]").forEach(function (b) {
          b.classList.toggle("is-active", Number(b.getAttribute("data-roi-price")) === p);
        });
        updateRoi(p);
      });
    });

    if (inputEl) {
      inputEl.addEventListener("input", function () {
        var val = Number(inputEl.value || 35000);
        root.querySelectorAll("[data-roi-price]").forEach(function (b) {
          b.classList.toggle("is-active", Number(b.getAttribute("data-roi-price")) === val);
        });
        updateRoi(val);
      });
    }
    updateRoi(inputEl ? inputEl.value : 35000);
  }

  function setupLeakAudit() {
    var wrap = $("leak-audit-wrap");
    var panel = $("leak-audit-panel");
    var toggleBtn = $("btn-leak-audit-toggle");
    var axisList = $("leak-axis-list");
    var resultEl = $("leak-audit-result");
    if (!panel || !axisList || !resultEl) return;

    var LEAK_AXES = [
      {
        idx: 0,
        title: "01. 첫 화면 3초 이해도",
        vol: "vol1",
        chapters: ["Vol.1 · 2장: 3초 안에 각인되는 One-Line Core 공식", "Vol.1 · 5장: 상세페이지 첫 화면 3문장 Hook-Core-Proof"],
        before: "회사 연혁·원료 자랑만 보여 방문자가 무엇을 파는지 몰라 3초 만에 이탈하는 상태",
        after: "고객의 아픔 1줄 + 해결 1줄 + 증거 1줄이 첫 화면 3초 안에 바로 읽히는 상태",
      },
      {
        idx: 1,
        title: "02. 할인 없는 가격 방어력",
        vol: "vol3",
        chapters: ["Vol.3 · 1장: 할인 쿠폰 없이 제값을 받는 가격 결정권 설계", "Vol.3 · 3장: 무료 미끼-입문-핵심-고가 4단 수익 계단"],
        before: "주문이 뜸할 때마다 할인 쿠폰과 세일을 반복해 마진이 계속 마르는 상태",
        after: "단품 정가는 지키고 단권 vs 합본 비교 기준과 약속으로 제값을 받는 상태",
      },
      {
        idx: 2,
        title: "03. 색·톤 통일감 (85:12:3)",
        vol: "vol2",
        chapters: ["Vol.2 · 2장: Apple × Braun 85:12:3 컬러 황금비와 빼기의 법칙", "Vol.2 · 3장: 유치한 AI 티를 지우는 브랜드 언어 사전"],
        before: "무지개 색감·유치한 이모지·AI 상투어 때문에 촌스럽고 싸구려처럼 보이는 상태",
        after: "85:12:3 절제 컬러와 0px 직각 그리드, 인간 언어로 신뢰 단가가 올라간 상태",
      },
      {
        idx: 3,
        title: "04. 증거·신뢰 장치",
        vol: "vol2",
        chapters: ["Vol.1 · 5장: Hook-Core-Proof 3문장 설계", "Vol.2 · 4장: 경계심을 녹이는 1클릭 선체험 Melt Trigger 3단계"],
        before: "가짜 체험단·뻔한 칭찬 후기만 있어 초면 고객이 결제 직전에 망설이는 상태",
        after: "무로그인 10초 선체험과 실물 비교 근거가 먼저 실력을 증명해 안심시키는 상태",
      },
      {
        idx: 4,
        title: "05. 재방문·리드 연결 루프",
        vol: "vol3",
        chapters: ["Vol.3 · 3장: 무료 미끼-입문-핵심-고가 4단 수익 계단", "Vol.3 · 4장: 광고비 0원 쇼츠·아티클 무인 집객 플라이휠"],
        before: "단발성 판매나 플랫폼 수수료에 묶여 다음 달에도 새 광고비만 태우는 상태",
        after: "무료 진단 → 이메일 미니북 → 단권/합본 → 1:1 트랙으로 자산이 쌓이는 상태",
      },
    ];

    var LEAK_SAMPLES = {
      seller: { label: "스마트스토어 셀러 예시", checks: [false, false, true, false, false] },
      solo: { label: "1인 서비스·강사 예시", checks: [true, false, false, true, false] },
    };

    var trackedLeakRun = false;

    function openPanel() {
      panel.classList.remove("hidden");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "true");
        toggleBtn.textContent = "1초 브랜드 누수 진단기 닫기";
      }
    }
    window.__mncOpenLeakAudit = openPanel;

    function computeAndRender(shouldTrack) {
      var boxes = Array.prototype.slice.call(axisList.querySelectorAll("[data-leak-axis]"));
      var score = 0;
      var missing = [];
      boxes.forEach(function (cb, i) {
        var ax = LEAK_AXES[i];
        if (!ax) return;
        if (cb.checked) score += 20;
        else missing.push(ax);
      });
      var topLeak = missing[0] || LEAK_AXES[1];
      var recVol = topLeak.vol;
      var recMeta = TIER_META[recVol] || TIER_META.vol1;
      var recUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recVol]) || "#branding-trilogy", getActiveLeadEmail());
      var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "#branding-trilogy", getActiveLeadEmail());
      var chListHtml = topLeak.chapters.map(function (c) {
        return "<li>" + esc(c) + "</li>";
      }).join("");
      var leakStatusText = missing.length
        ? "가장 큰 이탈 구멍 1위: " + topLeak.title + " (" + missing.length + "개 축 누수 감지)"
        : "5개 기준이 모두 잡혀 있습니다 — 이제 " + topLeak.title + " 심화 다지기를 점검하세요.";

      resultEl.innerHTML =
        '<div class="leak-score-bar">' +
        '<div><span style="font-size:0.74rem;letter-spacing:0.1em;color:#D4A378;font-weight:700;">BRAND LEAK SCORE</span>' +
        '<div style="font-size:1.35rem;font-weight:800;">현재 브랜드 방어 점수: ' + score + " / 100점</div></div>" +
        '<div style="font-size:0.86rem;color:#F5F5F7;font-weight:600;">' + esc(leakStatusText) + "</div></div>" +
        '<div class="leak-compare-grid">' +
        '<div class="leak-compare-cell is-before">' +
        '<span class="eyebrow" style="color:var(--ink-muted);margin-bottom:4px;">BEFORE · 지금 새고 있는 지점</span>' +
        "<p style='margin:0;'>" + esc(topLeak.before) + "</p></div>" +
        '<div class="leak-compare-cell is-after">' +
        '<span class="eyebrow" style="margin-bottom:4px;">AFTER · 기준이 잡힌 상태</span>' +
        "<p style='margin:0;font-weight:600;'>" + esc(topLeak.after) + "</p></div>" +
        "</div>" +
        '<div class="leak-rx-box">' +
        '<div style="font-size:0.76rem;font-weight:700;letter-spacing:0.08em;color:#9E6B43;margin-bottom:4px;">이 누수 1칸을 오늘 메우는 정확한 처방 (' + esc(recMeta.label) + ")</div>" +
        '<ul style="margin:4px 0 0;padding-left:18px;font-size:0.88rem;line-height:1.65;">' + chListHtml + "</ul>" +
        '<div class="leak-actions-row">' +
        '<a class="btn btn-dark btn-sm" data-checkout="' + esc(recVol) + '" data-checkout-source="leak_audit_' + esc(recVol) + '" href="' + esc(recUrl) + '" target="_blank" rel="noopener noreferrer">이 약점 1권만 바로 처방받기 ($15)</a>' +
        '<a class="btn btn-primary btn-sm" data-checkout="master" data-checkout-source="leak_audit_master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3개 누수 한 번에 막는 합본 마스터 패스 ($35 · $10 할인)</a>' +
        '<button type="button" class="btn btn-sm" id="btn-leak-to-vol0">Vol.0 무료 미니북으로 1단계 먼저 받기</button>' +
        '<button type="button" class="btn btn-sm" id="btn-leak-share-copy">내 브랜드 진단 요약 카드 복사하기</button>' +
        "</div></div>";

      if ($("btn-leak-to-vol0")) {
        $("btn-leak-to-vol0").addEventListener("click", function () {
          if ($("lead-form")) $("lead-form").scrollIntoView({ behavior: "smooth", block: "center" });
          if ($("lead-email-input")) $("lead-email-input").focus();
        });
      }
      if ($("btn-leak-share-copy")) {
        $("btn-leak-share-copy").addEventListener("click", function () {
          var shareUrl = (CFG.base_url || window.location.origin + window.location.pathname).replace(/\/+$/, "") + "/?src=share_audit#leak-audit-wrap";
          var cardTxt =
            "[멜트앤코어 1초 브랜드 누수 진단]\n" +
            "방어 점수: " + score + "/100점\n" +
            "가장 큰 이탈 구멍: " + topLeak.title + "\n" +
            "추천 처방: " + topLeak.chapters.join(" / ") + "\n" +
            "무료 1초 진단해보기: " + shareUrl;
          track("share_click");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cardTxt).then(function () {
              showToast("진단 요약 카드와 공유 링크가 복사되었습니다.");
            }).catch(function () {
              showToast("진단 요약 카드가 준비되었습니다.");
            });
          } else {
            showToast("진단 요약 카드가 준비되었습니다.");
          }
        });
      }
      applyCheckoutEmailPrefill();
      if (shouldTrack && !trackedLeakRun) {
        trackedLeakRun = true;
        track("tool_run");
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var isHidden = panel.classList.contains("hidden");
        if (isHidden) {
          openPanel();
          computeAndRender(true);
        } else {
          panel.classList.add("hidden");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.textContent = "안 팔리는 이유 vs 팔리는 기준 · 1초 브랜드 누수 진단기 열기 ›";
        }
      });
    }

    panel.querySelectorAll("[data-leak-sample]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var skey = btn.getAttribute("data-leak-sample") || "seller";
        var smp = LEAK_SAMPLES[skey] || LEAK_SAMPLES.seller;
        openPanel();
        panel.querySelectorAll("[data-leak-sample]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-leak-sample") === skey);
        });
        axisList.querySelectorAll("[data-leak-axis]").forEach(function (cb, i) {
          cb.checked = Boolean(smp.checks[i]);
        });
        computeAndRender(true);
        showToast(smp.label + " 기준 누수 진단을 완료했습니다.");
      });
    });

    axisList.addEventListener("change", function () {
      computeAndRender(true);
    });

    window.__mncRunLeakSample = function (skey) {
      var targetBtn = panel.querySelector('[data-leak-sample="' + (skey || "seller") + '"]');
      if (targetBtn) targetBtn.click();
      else {
        openPanel();
        computeAndRender(true);
      }
      if (wrap) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  function setupShortsBridgeAndInstantPreview() {
    var bridge = $("yt-shorts-bridge");
    var bridgeText = $("yt-shorts-bridge-text");
    var bridgeSummary = $("yt-shorts-bridge-summary");
    var applyCoreBtn = $("btn-yt-bridge-apply-core");
    var srcTag = resolveSourceTag().toLowerCase();
    var bridgeEntry = YT_EPISODE_BRIDGE_MAP[srcTag] || null;
    if (bridge && bridgeText && bridgeEntry) {
      var headlineStr = typeof bridgeEntry === "string" ? bridgeEntry : bridgeEntry.headline;
      bridgeText.textContent = headlineStr;
      if (bridgeSummary && bridgeEntry.bullets && bridgeEntry.bullets.length) {
        bridgeSummary.innerHTML = "<ul>" + bridgeEntry.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
        bridgeSummary.classList.remove("hidden");
      }
      if (applyCoreBtn && bridgeEntry.preset) {
        applyCoreBtn.classList.remove("hidden");
        applyCoreBtn.addEventListener("click", function () {
          var p = bridgeEntry.preset;
          if ($("core-who")) $("core-who").value = p.who || "";
          if ($("core-pain")) $("core-pain").value = p.pain || "";
          if ($("core-how")) $("core-how").value = p.how || "";
          if (typeof window.__mncRefreshCorePreview === "function") {
            window.__mncRefreshCorePreview(false, p.sample || "cafe");
          }
          track("tool_run");
          if ($("core-builder")) $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
          showToast("에피소드 핵심 공식이 3초 Core 조립기에 즉시 채워졌습니다.");
        });
      }
      bridge.classList.remove("hidden");
    }

    var toggleBtn = $("btn-vol0-instant-toggle");
    var panel = $("vol0-instant-panel");
    var trackedPreview = false;

    function openInstantPanel() {
      if (!panel) return;
      panel.classList.remove("hidden");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "true");
        toggleBtn.textContent = "미리보기 닫기";
      }
      if (!trackedPreview) {
        trackedPreview = true;
        track("tool_run");
      }
    }

    var q = new URLSearchParams(window.location.search || "");
    if (q.get("open") === "leak_audit") {
      setTimeout(function () {
        if (typeof window.__mncRunLeakSample === "function") {
          window.__mncRunLeakSample((bridgeEntry && bridgeEntry.leakSample) || "seller");
        }
      }, 120);
    } else if (q.get("open") === "preview" && bridgeEntry) {
      openInstantPanel();
      if (bridge) {
        setTimeout(function () {
          bridge.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }

    if ($("btn-yt-bridge-leak-audit")) {
      $("btn-yt-bridge-leak-audit").addEventListener("click", function () {
        if (typeof window.__mncRunLeakSample === "function") {
          window.__mncRunLeakSample((bridgeEntry && bridgeEntry.leakSample) || "seller");
        }
      });
    }

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", function () {
        var isHidden = panel.classList.contains("hidden");
        if (isHidden) {
          openInstantPanel();
        } else {
          panel.classList.add("hidden");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.textContent = "이메일 입력 전, Vol.0 핵심 1장 먼저 보기 ›";
        }
      });
    }

    if ($("btn-yt-bridge-preview")) {
      $("btn-yt-bridge-preview").addEventListener("click", function () {
        openInstantPanel();
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    if ($("btn-yt-bridge-focus")) {
      $("btn-yt-bridge-focus").addEventListener("click", function () {
        if ($("lead-form")) $("lead-form").scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("lead-email-input")) $("lead-email-input").focus();
      });
    }

    if ($("btn-vol0-instant-cta")) {
      $("btn-vol0-instant-cta").addEventListener("click", function () {
        if ($("lead-form")) $("lead-form").scrollIntoView({ behavior: "smooth", block: "center" });
        if ($("lead-email-input")) $("lead-email-input").focus();
      });
    }
  }

  function setupPartnershipExtras() {
    var fitRoot = $("partnership-fit-finder");
    var fitResult = $("fit-finder-result");
    if (fitRoot && fitResult) {
      fitRoot.querySelectorAll("[data-fit-track]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-fit-track") || "track-a";
          var info = PARTNERSHIP_FIT_MAP[key];
          if (!info) return;
          fitRoot.querySelectorAll("[data-fit-track]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-fit-track") === key);
          });
          document.querySelectorAll("[data-track-card]").forEach(function (card) {
            card.classList.toggle("is-recommended-fit", card.getAttribute("data-track-card") === key);
          });
          document.querySelectorAll("[data-track-badge]").forEach(function (badge) {
            badge.classList.toggle("hidden", badge.getAttribute("data-track-badge") !== key);
          });
          fitResult.innerHTML =
            '<div style="flex:1 1 320px;">' +
            '<div style="font-size:0.74rem;letter-spacing:0.1em;color:#D4A378;font-weight:700;">RECOMMENDED FIT · 예상 기간 ' + esc(info.duration) + "</div>" +
            '<strong style="display:block;color:#FFFFFF;font-size:1.02rem;margin:4px 0;">' + esc(info.title) + "</strong>" +
            '<div class="muted-text">' + esc(info.week1) + "</div></div>" +
            '<button type="button" class="btn btn-primary btn-sm" data-open-inquiry="' + esc(key) + '" data-preset-track="' + esc(info.presetTrack) + '" data-preset-budget="' + esc(info.presetBudget) + '" data-preset-pain="' + esc(btn.textContent.trim()) + '">이 트랙으로 바로 문의하기</button>';
          fitResult.classList.remove("hidden");
        });
      });
    }

    var specWrap = $("deliverable-specimen-tabs");
    var specPanel = $("deliverable-specimen-panel");
    if (specWrap && specPanel) {
      function renderSpecimen(key) {
        var data = SPECIMEN_DATA[key] || SPECIMEN_DATA.constitution;
        specWrap.querySelectorAll("[data-specimen]").forEach(function (b) {
          var active = b.getAttribute("data-specimen") === key;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        var cells = data.items.map(function (it) {
          return '<div class="specimen-kv"><strong>' + esc(it.k) + '</strong><span style="color:#E5E5E7;">' + esc(it.v) + "</span></div>";
        }).join("");
        specPanel.innerHTML =
          '<span class="eyebrow" style="margin-bottom:4px;">' + esc(data.eyebrow) + "</span>" +
          '<h4 style="color:#FFFFFF;font-size:1.1rem;margin:0 0 6px;">' + esc(data.title) + "</h4>" +
          '<p class="muted-text">' + esc(data.desc) + "</p>" +
          '<div class="specimen-grid">' + cells + "</div>";
      }
      specWrap.querySelectorAll("[data-specimen]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          renderSpecimen(btn.getAttribute("data-specimen") || "constitution");
        });
      });
      renderSpecimen("constitution");
    }
  }

  function setupScopeEstimator() {
    var root = $("b2b-scope-estimator");
    if (!root) return;

    var assetLabelMap = {
      empty: "아직 브랜드 초안 없음(백지)",
      stalled: "로고·상품은 있으나 전환 정체",
      scale: "사이트·유입·수익 자동화 필요",
    };
    var goalMetaMap = {
      "track-a": {
        track: "Track A · 1~2주",
        presetTrack: "Core 본질·카피 스프린트",
        budget: "150만~300만 원 미만",
        presetBudget: "150~300만 원 미만 (Core 스프린트)",
        split: "착수 50% / 최종 50%",
        week1: "경쟁 공백 선언문 + 3초 한 줄 정의",
      },
      "track-b": {
        track: "Track B · 3~5주",
        presetTrack: "BI·웹 아키텍처 리빌딩",
        budget: "300만~700만 원",
        presetBudget: "300~700만 원 (BI·웹 리빌딩)",
        split: "착수 40% / 중간 30% / 최종 30%",
        week1: "85:12:3 비주얼 규격서 + 첫 화면 와이어프레임",
      },
      "track-c": {
        track: "Track C · 6주+",
        presetTrack: "컴퍼니빌딩·수익 플라이휠",
        budget: "700만 원 이상",
        presetBudget: "700만 원 이상 (컴퍼니빌딩)",
        split: "착수 40% / 중간 30% / 최종 30%",
        week1: "4단 수익 계단 청사진 + 자동화 파이프라인 설계",
      },
    };
    var stageByAsset = {
      empty: "런칭 준비 중",
      stalled: "운영 중(매출 정체)",
      scale: "리브랜딩·확장",
    };

    var paidDetected = false;
    try {
      var authSaved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      var k = authSaved && authSaved.key ? String(authSaved.key).trim().toUpperCase() : "";
      paidDetected = Boolean(loadLeadSession().convertedStage === "PAID" || (k && (/^MNC(1|2|3|ALL)/.test(k) || k.length >= 8)));
    } catch (_) {}

    var scopeState = {
      asset: "stalled",
      goal: "track-a",
      book: paidDetected ? "master" : "none",
    };

    function syncAndRender() {
      root.querySelectorAll("[data-scope-asset]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-scope-asset") === scopeState.asset);
      });
      root.querySelectorAll("[data-scope-goal]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-scope-goal") === scopeState.goal);
      });
      root.querySelectorAll("[data-scope-book]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-scope-book") === scopeState.book);
      });
      var gm = goalMetaMap[scopeState.goal] || goalMetaMap["track-a"];
      if ($("scope-res-track")) $("scope-res-track").textContent = gm.track;
      if ($("scope-res-budget")) $("scope-res-budget").textContent = gm.budget;
      if ($("scope-res-split")) $("scope-res-split").textContent = gm.split;
      if ($("scope-res-week1")) $("scope-res-week1").textContent = gm.week1;
      if ($("scope-res-credit")) {
        if (scopeState.book === "master") {
          $("scope-res-credit").textContent = "3부작 합본($35 ≈ 48,500원) 착수금에서 100% 전액 차감 적용";
        } else if (scopeState.book === "single") {
          $("scope-res-credit").textContent = "단권($15 ≈ 20,900원) 착수금에서 100% 전액 차감 적용";
        } else {
          $("scope-res-credit").textContent = "미소장 (도서 $15/$35 선행 구매 후 의뢰 시 착수금 100% 차감)";
        }
      }
    }

    root.querySelectorAll("[data-scope-asset]").forEach(function (b) {
      b.addEventListener("click", function () {
        scopeState.asset = b.getAttribute("data-scope-asset") || "stalled";
        syncAndRender();
      });
    });
    root.querySelectorAll("[data-scope-goal]").forEach(function (b) {
      b.addEventListener("click", function () {
        scopeState.goal = b.getAttribute("data-scope-goal") || "track-a";
        syncAndRender();
      });
    });
    root.querySelectorAll("[data-scope-book]").forEach(function (b) {
      b.addEventListener("click", function () {
        scopeState.book = b.getAttribute("data-scope-book") || "none";
        syncAndRender();
      });
    });

    if ($("btn-scope-to-inquiry")) {
      $("btn-scope-to-inquiry").addEventListener("click", function () {
        var gm = goalMetaMap[scopeState.goal] || goalMetaMap["track-a"];
        var painTxt = (assetLabelMap[scopeState.asset] || "") + " · " + gm.track + " (" + gm.split + ")";
        track("tool_run");
        if (typeof window.__mncOpenInquiryDrawer === "function") {
          window.__mncOpenInquiryDrawer(null, {
            track: scopeState.goal,
            stage: stageByAsset[scopeState.asset] || "운영 중(매출 정체)",
            presetTrack: gm.presetTrack,
            presetBudget: gm.presetBudget,
            painPreset: painTxt,
          });
        }
      });
    }
    syncAndRender();
  }

  function setupClinicWidget() {
    var root = document.querySelector("[data-clinic-widget]") || $("clinic-widget");
    if (!root) return;
    var inputEl = root.querySelector("[data-clinic-input]") || $("clinic-input");
    var runBtn = root.querySelector("[data-clinic-run]") || $("btn-clinic-run");
    var outEl = root.querySelector("[data-clinic-result]") || $("clinic-result");
    if (!inputEl || !outEl) return;

    var CLINIC_SAMPLES = {
      naming: "100% 리얼 제주감귤 수제청",
      copy: "자, 오늘 소개해 드릴 저희 제품은 최고의 혁신적인 퀄리티와 감동을 선사합니다",
      discount: "원가 59,000원 -> 오늘만 무조건 50% 특가 29,500원",
      lowprice: "디자인 외주 가격 협의 가능, 최저가로 무조건 맞춰드립니다",
      place: "안녕하세요 정직과 신뢰로 보답하는 OO스튜디오입니다. 최고의 서비스로 모시겠습니다.",
      hiddenprice: "기본 9,900원부터! (실제 사용 필수 옵션 선택 시 +29,000원 추가, 오늘 마감 임박)",
    };

    function analyzeText(raw) {
      var text = String(raw || "").trim();
      if (!text) {
        outEl.innerHTML = '<div class="clinic-result-box"><strong>문장이나 브랜드명을 먼저 입력하거나 위 샘플 버튼을 눌러보세요.</strong></div>';
        return;
      }
      var alerts = [];
      var fixes = [];
      var detectedPain = "detail_copy";
      if (/100%|리얼|수제|제주|원조|명품/.test(text) && text.length <= 28) {
        detectedPain = "naming_trademark";
        alerts.push("특허청에서 '누구나 쓰는 평범한 단어'라며 거절하는 이유(성질표시·지명·일반명사 결합)에 해당할 위험이 높습니다.");
        fixes.push("지명·재료명 앞에 상반된 조어나 고객 결과 키워드를 붙여 키프리스 무료 조회부터 확인하세요.");
      }
      if (/스타일|st\b|명품급|OO풍|공식\s*대체|특허\s*성분/i.test(text)) {
        detectedPain = "naming_trademark";
        alerts.push("타인 등록 상표나 유명 브랜드 혼용 위험 표현('스타일·OO풍·공식 대체')이 감지되어 내용증명·판매중지 위험이 있습니다.");
        fixes.push("타사 상표 키워드를 즉시 삭제하고 키프리스 조회를 거친 고유 일상어와 실측 규격 표현으로 교체하세요.");
      }
      if (/저희|당사|최고|프리미엄|혁신|정성/.test(text)) {
        detectedPain = "detail_copy";
        alerts.push("공급자 주어('저희')와 추상 형용사('최고/프리미엄/혁신적')가 포함되어 방문자가 3초 안에 이탈할 가능성이 큽니다.");
        fixes.push("주어를 '고객의 아픈 순간'으로 바꾸고 Hook-Core-Proof 3문장 구조로 교체하세요.");
      }
      if (/안녕하세요|보답하는|모시겠습니다|정직과\s*신뢰|방문을\s*환영/.test(text)) {
        detectedPain = "detail_copy";
        alerts.push("플레이스·첫 화면 인사말 이탈 문구('안녕하세요·정직과 신뢰로 보답하는')가 포함되어 핵심 정보가 가려지고 3초 이탈을 부릅니다.");
        fixes.push("인사말을 지우고 고객의 시간과 문제를 찌르는 첫 줄(대상·해결·정찰 기준)로 교체하세요.");
      }
      if (/원가|특가|무조건|50%|할인|오늘만/.test(text)) {
        detectedPain = "pricing_margin";
        alerts.push("근거 없는 상시 정가 할인은 표시광고법 위반 위험과 '원래 싼 제품'이라는 신뢰 하락을 부릅니다.");
        fixes.push("단품 할인 대신 비교 기준 가격 세우기(세트 구성)와 환불 보장으로 가격 저항을 낮추세요.");
      }
      if (/부터|추가\s*요금|별도\s*청구|필수\s*옵션|마감\s*임박|남은\s*수량/.test(text)) {
        detectedPain = "pricing_margin";
        alerts.push("결제 직전에 추가금이 붙어 보이는 숨은 옵션 가격표(순차공개 가격) 또는 가짜 마감 압박 표현이 감지되었습니다.");
        fixes.push("총 지불 금액과 실제 포함 항목을 첫 줄에 정직하게 명시해 신뢰 이탈과 규제 리스크를 없애세요.");
      }
      if (/선사합니다|경험해\s*보세요|완벽한\s*선택|솔루션|극대화|어떠신가요|혁신적인\s*퀄리티|감동을/.test(text)) {
        detectedPain = "detail_copy";
        alerts.push("AI로 급하게 뽑은 티가 나는 뻔한 상투어('선사합니다·혁신적인·솔루션·경험해 보세요')가 감지되었습니다. 고객은 0.5초 만에 성의 없는 광고글로 인식해 이탈합니다.");
        fixes.push("'선사합니다'를 지우고 실제 고객이 제품 쓰기 직전에 겪는 불편한 시간·장소·숫자 문장으로 고쳐 쓰세요.");
      }
      if (/협의\s*가능|최저가\s*보장|무료\s*시안|최저가로|맞춰드립니다/.test(text)) {
        detectedPain = "pricing_margin";
        alerts.push("저단가·무한 수정 진상 의뢰를 부르는 '가격 협의 가능/최저가' 함정 표현이 포함되어 있습니다.");
        fixes.push("예산 기준을 숨기지 말고 3단계 정찰 트랙과 결과물 범위부터 투명하게 고정하세요.");
      }
      if (/치료|완치|질병\s*예방|의학적\s*효능|재생\s*효과|아토피\s*개선|다이어트\s*확실|주름\s*제거|모발\s*생성/.test(text)) {
        detectedPain = "detail_copy";
        alerts.push("식약처 과대광고(질병 치료·완치·의학적 효능 오인) 행정처분 및 판매 정지 위험 표현이 포함되어 있습니다.");
        fixes.push("의학적 단정 표현을 빼고 보습감·제형·식감·사용 후 일상 루틴 변화 중심의 안전한 고객 경험 문장으로 우회하세요.");
      }
      if (!alerts.length) {
        detectedPain = "core_execution";
        alerts.push("치명적 금기어는 감지되지 않았습니다. 이제 '누가 + 언제 + 어떻게' 3초 한 줄 구조를 더 날카롭게 다듬어 보세요.");
        fixes.push("고객이 실제로 검색하는 구체적 상황 동사를 첫 8자 안에 배치하면 체류 시간이 올라갑니다.");
      }
      var homePrefix = window.location.pathname.indexOf("/articles/") !== -1 ? "../" : "./";
      var slugMatch = (window.location.pathname || "").match(/\/([^\/]+)\.html$/);
      var pageSlug = (slugMatch && slugMatch[1]) ? slugMatch[1].replace(/[^a-z0-9_-]/gi, "") : "clinic";
      var vol0HandoffUrl = homePrefix + "index.html?pain=" + encodeURIComponent(detectedPain) + "&src=clinic_" + encodeURIComponent(pageSlug) + "#free-minibook";
      var recVol = PAIN_VOL_MAP[detectedPain] || "vol1";
      var recVolUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls[recVol]) || (homePrefix + "index.html#branding-trilogy"), getActiveLeadEmail());
      var masterVolUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || (homePrefix + "index.html#branding-trilogy"), getActiveLeadEmail());
      var summaryTxt = "[멜트앤코어 10초 클리닉 진단]\n입력: " + text + "\n진단: " + alerts.join(" ") + "\n처방: " + fixes.join(" ");
      outEl.innerHTML =
        '<div class="clinic-result-box">' +
        '<strong style="display:block;color:#9E6B43;margin-bottom:6px;">10초 브라우저 자가점검 결과 (서버 전송 0%)</strong>' +
        '<p style="margin:0 0 8px;">' + esc(alerts.join(" ")) + "</p>" +
        '<p style="margin:0 0 12px;font-weight:600;">처방: ' + esc(fixes.join(" ")) + "</p>" +
        '<div class="clinic-actions-row">' +
        '<button type="button" class="btn btn-sm" data-clinic-copy>진단 결과 요약 복사</button>' +
        '<a class="btn btn-dark btn-sm" href="' + esc(vol0HandoffUrl) + '">이 진단 들고 무료 미니북 Vol.0 받기</a>' +
        '<button type="button" class="btn btn-primary btn-sm" data-clinic-to-core>3초 Core 조립기에서 바로 고쳐쓰기</button>' +
        '<a class="btn btn-sm" data-checkout="' + esc(recVol) + '" data-checkout-source="clinic_' + esc(recVol) + '" href="' + esc(recVolUrl) + '" target="_blank" rel="noopener noreferrer">이 약점 해결 단권 열기 ($15)</a>' +
        '<a class="btn btn-sm" data-checkout="master" data-checkout-source="clinic_master" href="' + esc(masterVolUrl) + '" target="_blank" rel="noopener noreferrer">3부작 합본 마스터 패스 ($35)</a>' +
        "</div></div>";
      var copyBtn = outEl.querySelector("[data-clinic-copy]");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryTxt).then(function () {
              showToast("진단 결과 요약이 클립보드에 복사되었습니다.");
            }).catch(function () {});
          }
        });
      }
      var toCoreBtn = outEl.querySelector("[data-clinic-to-core]");
      if (toCoreBtn) {
        toCoreBtn.addEventListener("click", function () {
          try {
            localStorage.setItem(
              CLINIC_DRAFT_KEY,
              JSON.stringify({
                rawText: text,
                painCategory: detectedPain,
                whoHint: "",
                painHint: "기존 문구('" + text.slice(0, 24) + "') 때문에 고객이 망설일 때",
                howHint: fixes[0] || "",
              })
            );
          } catch (_) {}
          if ($("core-builder")) {
            if ($("core-pain") && !$("core-pain").value) $("core-pain").value = "기존 문구('" + text.slice(0, 24) + "') 때문에 고객이 망설일 때";
            if ($("core-how") && !$("core-how").value) $("core-how").value = fixes[0] || "";
            if ($("core-before-text")) $("core-before-text").textContent = text;
            if (typeof window.__mncRefreshCorePreview === "function") window.__mncRefreshCorePreview(false);
            $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.location.href = homePrefix + "index.html#core-builder";
          }
        });
      }
      track("tool_run");
    }

    root.querySelectorAll("[data-clinic-sample]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-clinic-sample") || "";
        if (CLINIC_SAMPLES[key]) {
          inputEl.value = CLINIC_SAMPLES[key];
          root.querySelectorAll("[data-clinic-sample]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-clinic-sample") === key);
          });
          analyzeText(inputEl.value);
        }
      });
    });

    if (runBtn) {
      runBtn.addEventListener("click", function () {
        analyzeText(inputEl.value);
      });
    }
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
    var liveBriefEl = $("inquiry-live-brief");
    var lastDoneSummary = "";

    var TRACK_META_MAP = {
      "Core 본질·카피 스프린트": {
        budget: "150~300만 원 미만 (Core 스프린트)",
        duration: "1~2주",
        split: "착수 50% / 최종 50%",
        week1: "경쟁 공백 선언문 + 3초 한 줄 정의",
      },
      "BI·웹 아키텍처 리빌딩": {
        budget: "300~700만 원 (BI·웹 리빌딩)",
        duration: "3~5주",
        split: "착수 40% / 중간 30% / 최종 30%",
        week1: "85:12:3 비주얼 규격서 + 첫 화면 와이어프레임",
      },
      "컴퍼니빌딩·수익 플라이휠": {
        budget: "700만 원 이상 (컴퍼니빌딩)",
        duration: "6주+",
        split: "착수 40% / 중간 30% / 최종 30%",
        week1: "4단 수익 계단 청사진 + 자동화 설계",
      },
      "브랜딩 북 단체·강연·기타": {
        budget: "자체 실행 우선 (미니북/3부작 문의)",
        duration: "일정 조율",
        split: "세금계산서·법인카드 지원",
        week1: "목적·인원 확인 후 24시간 내 맞춤 견적 회신",
      },
    };

    function isPaidReaderVerified() {
      var sess = loadLeadSession();
      if (sess.convertedStage === "PAID") return true;
      try {
        var savedAuth = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
        var k = savedAuth && savedAuth.key ? String(savedAuth.key).trim().toUpperCase() : "";
        return Boolean(k && (/^MNC(1|2|3|ALL)/.test(k) || k.length >= 8));
      } catch (_) {
        return false;
      }
    }

    function normalizeInquiryUrl(raw) {
      var v = String(raw || "").trim();
      if (!v) return "";
      if (!/^https?:\/\//i.test(v)) return "https://" + v;
      return v;
    }

    var drawerState = {
      step: 1,
      track: "Core 본질·카피 스프린트",
      stage: "런칭 준비 중",
      budget: "150~300만 원 미만 (Core 스프린트)",
      timeline: "즉시(2주 내)",
      budgetDirty: false,
      painPreset: "",
    };

    function refreshDraftRecoveryPill() {
      var pill = $("inquiry-draft-pill");
      if (!pill) return;
      var sess = loadLeadSession();
      var draft = loadInquiryDraft();
      var hasDraft = Boolean(draft && (String(draft.name || "").trim() || String(draft.message || "").trim() || String(draft.url || "").trim()));
      pill.classList.toggle("hidden", !hasDraft || sess.convertedStage === "INQUIRY");
    }

    function updateTrackHint() {
      var hintEl = $("inquiry-track-hint");
      var meta = TRACK_META_MAP[drawerState.track];
      if (!hintEl || !meta) return;
      hintEl.textContent = "예상 기간 " + meta.duration + " · 분할 정산 " + meta.split + " · 1주차: " + meta.week1;
    }

    function syncSelfServeCallout() {
      var box = $("inquiry-selfserve-callout");
      if (!box) return;
      var curBudget = ($("inq-budget") && $("inq-budget").value) || drawerState.budget || "";
      if (curBudget.indexOf("자체 실행 우선") === -1) {
        box.classList.add("hidden");
        return;
      }
      var homePrefix = window.location.pathname.indexOf("/articles/") !== -1 ? "../" : "./";
      var masterUrl = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.master) || "https://buy.polar.sh/polar_cl_lXMy0xdx9t2OIZIEZeHiIvekdwH4k0HWLmNJT2HtHyd", getActiveLeadEmail());
      var vol1Url = appendCustomerEmailToUrl((CFG.checkout_urls && CFG.checkout_urls.vol1) || "https://buy.polar.sh/polar_cl_gqDVxuGOsNyvXZLMkGw2pVaPLI2W0x6paElvS3OigqF", getActiveLeadEmail());
      box.innerHTML =
        "<strong style='color:#D4A378;display:block;margin-bottom:4px;'>150만 원 미만 예산이라면 지금 바로 셀프 워크시트로 시작하실 수 있습니다</strong>" +
        "<div>브랜딩 북($15~$35)으로 먼저 본질·카피를 세우시면, 추후 1:1 의뢰 시 도서 결제액 100%를 착수금에서 차감해 드립니다.</div>" +
        '<div class="inquiry-selfserve-actions">' +
        '<a class="btn btn-primary btn-sm" data-checkout="master" href="' + esc(masterUrl) + '" target="_blank" rel="noopener noreferrer">3부작 합본 패스 ($35 · $10 할인)</a>' +
        '<a class="btn btn-sm" data-checkout="vol1" href="' + esc(vol1Url) + '" target="_blank" rel="noopener noreferrer">Vol.1 초급 단권 ($15)</a>' +
        '<a class="btn btn-sm" href="' + esc(homePrefix + "index.html#free-minibook") + '">Vol.0 무료 먼저 열기</a>' +
        "</div>";
      box.classList.remove("hidden");
      applyCheckoutEmailPrefill();
    }

    function loadInquiryDraft() {
      try {
        var raw = JSON.parse(localStorage.getItem(INQUIRY_DRAFT_KEY) || "null");
        return raw && typeof raw === "object" ? raw : null;
      } catch (_) {
        return null;
      }
    }

    function saveInquiryDraft() {
      try {
        localStorage.setItem(
          INQUIRY_DRAFT_KEY,
          JSON.stringify({
            step: drawerState.step,
            track: drawerState.track,
            stage: drawerState.stage,
            budget: drawerState.budget,
            timeline: drawerState.timeline,
            url: ($("inq-url") && $("inq-url").value) || "",
            name: ($("inq-name") && $("inq-name").value) || "",
            contact: ($("inq-contact") && $("inq-contact").value) || "",
            message: ($("inq-message") && $("inq-message").value) || "",
            painPreset: drawerState.painPreset || "",
          })
        );
      } catch (_) {}
      refreshDraftRecoveryPill();
    }

    function syncChipGroup(attr, value) {
      backdrop.querySelectorAll("[" + attr + "]").forEach(function (btn) {
        var matched = btn.getAttribute(attr) === value;
        btn.classList.toggle("is-selected", matched);
        btn.setAttribute("aria-pressed", matched ? "true" : "false");
      });
    }

    function renderLiveBrief() {
      if (!liveBriefEl) return;
      var sess = loadLeadSession();
      var core = sess.coreDraft || {};
      var coreSummary = core.who || core.pain || core.how
        ? [core.who || "-", core.pain || "-", core.how || "-"].join(" / ")
        : "작성 전 (무료 미니북 하단에서 조립 가능)";
      var diagSummary = sess.checkedCount
        ? sess.checkedCount + "/7 해당 · 우선 추천 " + ((TIER_META[sess.recTier] && TIER_META[sess.recTier].shortLabel) || "Vol.1")
        : "미진단";
      var paidLine = isPaidReaderVerified()
        ? '<div style="color:#D4A378;font-weight:700;margin-top:4px;">정품 소장 독자 확인됨 (프로젝트 착수 시 도서 결제액 100% 크레딧 차감 대상)</div>'
        : "";
      var painLine = drawerState.painPreset
        ? "<div>사전 선택 병목: " + esc(drawerState.painPreset) + "</div>"
        : "";
      liveBriefEl.innerHTML =
        "<strong>10초 사전 브리핑 요약 (문의 접수 시 자동 첨부)</strong>" +
        "<div>선택 트랙: " + esc(drawerState.track) + " · 단계: " + esc(drawerState.stage) + "</div>" +
        "<div>예산/일정: " + esc(($("inq-budget") && $("inq-budget").value) || drawerState.budget) + " · " + esc(drawerState.timeline) + "</div>" +
        painLine +
        "<div>연동된 3초 Core 초안: " + esc(coreSummary) + "</div>" +
        "<div>연동된 자가진단: " + esc(diagSummary) + "</div>" +
        paidLine;
    }
    window.__mncRefreshInquiryBrief = renderLiveBrief;

    function setStep(num) {
      drawerState.step = num === 2 ? 2 : 1;
      if (step1El) step1El.classList.toggle("hidden", drawerState.step !== 1);
      if (step2El) step2El.classList.toggle("hidden", drawerState.step !== 2);
      if (progressEl) progressEl.setAttribute("data-inquiry-progress", String(drawerState.step));
      if (stepInd1) stepInd1.classList.toggle("is-active", drawerState.step === 1);
      if (stepInd2) stepInd2.classList.toggle("is-active", drawerState.step === 2);
      if (statusEl) statusEl.textContent = "";
      saveInquiryDraft();
      renderLiveBrief();
    }

    function applyPreset(trigger, directOpts) {
      var ctx = (trigger && trigger.getAttribute("data-open-inquiry")) || (directOpts && directOpts.track) || "";
      var presetTrack = (trigger && trigger.getAttribute("data-preset-track")) || (directOpts && directOpts.presetTrack) || "";
      var presetBudget = (trigger && trigger.getAttribute("data-preset-budget")) || (directOpts && directOpts.presetBudget) || "";
      var presetStage = (directOpts && directOpts.stage) || "";
      var presetPain = (trigger && trigger.getAttribute("data-preset-pain")) || (directOpts && directOpts.painPreset) || "";
      if (presetPain) {
        drawerState.painPreset = presetPain;
      }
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
      if (presetStage) {
        drawerState.stage = presetStage;
        syncChipGroup("data-stage-chip", presetStage);
      }
      if (presetBudget) {
        drawerState.budget = presetBudget;
        drawerState.budgetDirty = false;
        syncChipGroup("data-budget-tier", presetBudget);
      } else if (TRACK_META_MAP[drawerState.track]) {
        drawerState.budget = TRACK_META_MAP[drawerState.track].budget;
        drawerState.budgetDirty = false;
        syncChipGroup("data-budget-tier", drawerState.budget);
      }
      if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
      updateTrackHint();
      syncSelfServeCallout();
      saveInquiryDraft();
      renderLiveBrief();
    }

    var savedDraft = loadInquiryDraft();
    if (savedDraft) {
      if (savedDraft.track) drawerState.track = savedDraft.track;
      if (savedDraft.stage) drawerState.stage = savedDraft.stage;
      if (savedDraft.budget) drawerState.budget = savedDraft.budget;
      if (savedDraft.timeline) drawerState.timeline = savedDraft.timeline;
      if (savedDraft.step === 2) drawerState.step = 2;
      syncChipGroup("data-track-chip", drawerState.track);
      syncChipGroup("data-stage-chip", drawerState.stage);
      syncChipGroup("data-budget-tier", drawerState.budget);
      syncChipGroup("data-timeline-chip", drawerState.timeline);
      if ($("inq-type")) $("inq-type").value = drawerState.track;
      if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
      if ($("inq-url") && savedDraft.url) $("inq-url").value = savedDraft.url;
      if ($("inq-name") && savedDraft.name) $("inq-name").value = savedDraft.name;
      if ($("inq-contact") && savedDraft.contact) $("inq-contact").value = savedDraft.contact;
      if ($("inq-message") && savedDraft.message) $("inq-message").value = savedDraft.message;
      if (savedDraft.painPreset) drawerState.painPreset = savedDraft.painPreset;
    }
    refreshDraftRecoveryPill();
    var sessInit = loadLeadSession();
    if ($("inq-contact") && !$("inq-contact").value && sessInit.email) {
      $("inq-contact").value = sessInit.email;
    }
    updateTrackHint();
    syncSelfServeCallout();
    renderLiveBrief();

    function openDrawer(trigger, directOpts) {
      if (doneCard) doneCard.classList.add("hidden");
      form.classList.remove("hidden");
      setStep(drawerState.step || 1);
      if (trigger || directOpts) {
        setStep(1);
        applyPreset(trigger, directOpts);
      } else {
        renderLiveBrief();
      }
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
        if (!drawerState.budgetDirty && TRACK_META_MAP[drawerState.track]) {
          drawerState.budget = TRACK_META_MAP[drawerState.track].budget;
          syncChipGroup("data-budget-tier", drawerState.budget);
          if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
        }
        updateTrackHint();
        syncSelfServeCallout();
        saveInquiryDraft();
        renderLiveBrief();
      });
    });

    backdrop.querySelectorAll("[data-stage-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.stage = btn.getAttribute("data-stage-chip") || "";
        syncChipGroup("data-stage-chip", drawerState.stage);
        saveInquiryDraft();
        renderLiveBrief();
      });
    });

    backdrop.querySelectorAll("[data-budget-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.budget = btn.getAttribute("data-budget-tier") || "";
        drawerState.budgetDirty = true;
        syncChipGroup("data-budget-tier", drawerState.budget);
        if ($("inq-budget")) $("inq-budget").value = drawerState.budget;
        syncSelfServeCallout();
        saveInquiryDraft();
        renderLiveBrief();
      });
    });

    backdrop.querySelectorAll("[data-timeline-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        drawerState.timeline = btn.getAttribute("data-timeline-chip") || "";
        syncChipGroup("data-timeline-chip", drawerState.timeline);
        saveInquiryDraft();
        renderLiveBrief();
      });
    });

    if ($("inq-url")) {
      $("inq-url").addEventListener("blur", function () {
        $("inq-url").value = normalizeInquiryUrl($("inq-url").value);
        saveInquiryDraft();
      });
    }

    ["inq-url", "inq-budget", "inq-name", "inq-contact", "inq-message"].forEach(function (fid) {
      var el = $(fid);
      if (el) {
        el.addEventListener("input", function () {
          if (fid === "inq-budget") {
            drawerState.budgetDirty = true;
            drawerState.budget = el.value;
            syncSelfServeCallout();
          }
          saveInquiryDraft();
          renderLiveBrief();
        });
      }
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

    backdrop.querySelectorAll("[data-inq-template]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-inq-template") || "preset";
        var msgEl = $("inq-message");
        if (!msgEl) return;
        var tplMap = {
          bounce:
            "1) 현재 상황: 상세페이지·사이트 첫 화면에서 고객이 3초 만에 이탈하는 편입니다.\n" +
            "2) 해결 목표: 고객의 아픔을 찌르는 3초 한 줄 정의와 신뢰 증거 구조를 새로 고정하고 싶습니다.\n" +
            "3) 요청 사항: 현재 페이지 기준 1차 병목 진단과 적절한 작업 범위를 제안받고 싶습니다.",
          rebrand:
            "1) 현재 상황: 제품/서비스 실력은 있으나 화면 디자인과 톤이 정리되지 않아 제값을 받기 어렵습니다.\n" +
            "2) 해결 목표: 단정한 85:12:3 기준과 모바일 360px 신뢰 웹 구조로 리빌딩하고 싶습니다.\n" +
            "3) 요청 사항: 기존 자산을 살리면서 착수 가능한 트랙·일정을 확인하고 싶습니다.",
          flywheel:
            "1) 현재 상황: 유료 광고나 단발성 판매에 의존해 매번 새 고객을 데려와야 하는 구조입니다.\n" +
            "2) 해결 목표: 무료 입구 → 소액/합본 → 1:1 문의까지 자연스럽게 이어지는 수익 계단을 구축하고 싶습니다.\n" +
            "3) 요청 사항: 무인 리드 수집과 자동 후속 안내 설계 가능 범위를 문의합니다.",
        };
        if (key === "preset") {
          var presetCtx = drawerState.painPreset || drawerState.track || "브랜드 본질·전환 개선";
          msgEl.value =
            "1) 사전 선택 조건: " + presetCtx + "\n" +
            "2) 현재 가장 시급한 문제: 방문자가 우리 핵심 가치를 3초 안에 이해하고 다음 단계로 넘어가게 만들고 싶습니다.\n" +
            "3) 기대하는 1차 결과: 1주차 산출물 기준과 분할 정산 가능 일정을 확인하고 싶습니다.";
        } else if (tplMap[key]) {
          msgEl.value = tplMap[key];
        }
        saveInquiryDraft();
        renderLiveBrief();
        msgEl.focus();
      });
    });

    if ($("inquiry-draft-pill")) {
      $("inquiry-draft-pill").addEventListener("click", function () {
        openDrawer(null, null);
      });
    }

    if ($("btn-print-inquiry-brief")) {
      $("btn-print-inquiry-brief").addEventListener("click", function () {
        var sheet = $("core-print-sheet");
        if (!sheet) return;
        var summaryTxt = lastDoneSummary || ($("inquiry-done-summary") && $("inquiry-done-summary").textContent) || "";
        sheet.innerHTML =
          '<div style="font-size:10pt;color:#9E6B43;font-weight:700;letter-spacing:0.12em;">MELT &amp; CORE LAB · INQUIRY CONFIRMATION</div>' +
          '<h1 style="margin:6px 0 14px;font-size:18pt;">1:1 협업 문의 접수 확인서</h1>' +
          '<pre style="white-space:pre-wrap;font-family:inherit;font-size:11pt;line-height:1.7;margin:0;">' + esc(summaryTxt) + "</pre>";
        document.body.classList.add("is-printing-core-sheet");
        var cleanup = function () {
          document.body.classList.remove("is-printing-core-sheet");
        };
        window.addEventListener("afterprint", cleanup, { once: true });
        setTimeout(cleanup, 3000);
        window.print();
      });
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest("[data-open-inquiry]") : null;
      if (trigger) {
        e.preventDefault();
        openDrawer(trigger, null);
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
    if ($("btn-copy-inquiry-brief")) {
      $("btn-copy-inquiry-brief").addEventListener("click", function () {
        var txt = lastDoneSummary || ($("inquiry-done-summary") && $("inquiry-done-summary").textContent) || "";
        if (!txt) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            showToast("접수 브리핑 요약이 클립보드에 복사되었습니다.");
          }).catch(function () {
            showToast("요약 문장을 직접 선택해 복사해 주세요.");
          });
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var submitBtn = $("btn-submit-inquiry");
      var name = ($("inq-name") && $("inq-name").value || "").trim();
      var contact = ($("inq-contact") && $("inq-contact").value || "").trim();
      var inquiryType = (($("inq-type") && $("inq-type").value) || drawerState.track || "프로젝트 및 협업 문의").trim();
      var budgetRaw = ($("inq-budget") && $("inq-budget").value || drawerState.budget || "").trim();
      var urlRaw = normalizeInquiryUrl($("inq-url") && $("inq-url").value || "");
      if ($("inq-url")) $("inq-url").value = urlRaw;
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
      if (drawerState.painPreset) prefixes.push("[선택 병목: " + drawerState.painPreset + "]");
      var sess = loadLeadSession();
      var paidVerified = isPaidReaderVerified();
      if (paidVerified) {
        prefixes.push("[정품 3부작 소장 독자 · 착수 크레딧 대상]");
      }
      if (sess.checkedCount) {
        prefixes.push("[자가진단: " + sess.checkedCount + "/7 · 추천 " + (sess.recTier || "vol1") + "]");
      }
      var coreLine = "";
      if (sess.coreDraft && (sess.coreDraft.who || sess.coreDraft.pain || sess.coreDraft.how)) {
        coreLine =
          (sess.coreDraft.who || "-") + " / " +
          (sess.coreDraft.pain || "-") + " / " +
          (sess.coreDraft.how || "-");
        prefixes.push("[3초 Core 초안: " + coreLine + "]");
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
          var code = String(res.data.inquiry_code || "INQ-CONFIRMED");
          if ($("inquiry-done-code")) $("inquiry-done-code").textContent = code;
          lastDoneSummary =
            "[MELT & CORE 협업 문의 접수 요약]\n" +
            "접수번호: " + code + "\n" +
            "트랙: " + inquiryType + "\n" +
            "예산/일정: " + budgetTimeline + "\n" +
            "성함/회사: " + name + "\n" +
            "연락처: " + contact + "\n" +
            (urlRaw ? "[참고 URL] " + urlRaw + "\n" : "") +
            (coreLine ? "[연동된 Core 초안] " + coreLine + "\n" : "") +
            (paidVerified ? "[정품 소장 우대] 도서 결제액 100% 착수 크레딧 적용 대상\n" : "") +
            "과제: " + rawMessage;
          if ($("inquiry-done-summary")) $("inquiry-done-summary").textContent = lastDoneSummary;
          if ($("inquiry-done-credit-badge")) {
            $("inquiry-done-credit-badge").classList.toggle("hidden", !paidVerified);
          }
          try {
            localStorage.removeItem(INQUIRY_DRAFT_KEY);
          } catch (_) {}
          refreshDraftRecoveryPill();
          var curSess = loadLeadSession();
          if (curSess.convertedStage !== "PAID") {
            saveLeadSession({ convertedStage: "INQUIRY" });
            renderRevisitBanner();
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
    applyCheckoutEmailPrefill();

    document.addEventListener("click", function (e) {
      var target = e.target && e.target.closest ? e.target.closest("[data-checkout]") : null;
      if (target) {
        state.checkoutPendingUntil = Date.now() + 1800000;
        try {
          sessionStorage.setItem(CHECKOUT_PENDING_KEY, String(state.checkoutPendingUntil));
        } catch (_) {}
        var chkSrc = target.getAttribute("data-checkout-source") || ("checkout_" + (target.getAttribute("data-checkout") || "master"));
        saveLeadSession({ lastCheckoutSource: chkSrc });
        syncLeadStateToCloud();
        var href = target.getAttribute("href") || "";
        if (href.indexOf("buy.polar.sh") === -1) {
          track("checkout_click");
        }
      }
    });

    var prefs = loadReaderPrefs();
    if (prefs.paperTheme && $("reader-shell")) {
      $("reader-shell").classList.remove("theme-paper", "theme-white", "theme-night");
      $("reader-shell").classList.add(prefs.paperTheme);
      state.paperTheme = prefs.paperTheme;
      document.querySelectorAll("[data-paper-theme]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-paper-theme") === prefs.paperTheme);
      });
    }
    if (prefs.fontSize && $("reader-viewport")) {
      $("reader-viewport").classList.remove("font-sm", "font-md", "font-lg");
      $("reader-viewport").classList.add(prefs.fontSize);
      document.querySelectorAll("[data-font]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-font") === prefs.fontSize);
      });
    }
    if (prefs.viewMode === "paged" || prefs.viewMode === "scroll") {
      state.viewMode = prefs.viewMode;
      document.querySelectorAll("[data-view-mode]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-view-mode") === state.viewMode);
      });
    }
    if (prefs.visitedChapters && typeof prefs.visitedChapters === "object") {
      state.visitedChapters = prefs.visitedChapters;
    }

    setupLeakAudit();
    setupShortsBridgeAndInstantPreview();
    setupDiagnosis();
    setupCoreBuilder();
    setupSecurityGuards();
    setupKeyRecoveryWidget();
    setupTrilogyRoiCalculator();
    renderArticlesPreview();
    setupRevealChoreography();
    setupPartnershipExtras();
    setupScopeEstimator();
    setupClinicWidget();
    setupInquiryDrawer();
    setupRevisitWorkbench();
    renderRevisitBanner();

    var hasSavedAuth = false;
    try {
      var saved = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      if (saved && saved.email && saved.key) {
        hasSavedAuth = true;
        if ($("unlock-email")) $("unlock-email").value = saved.email;
        if ($("unlock-key")) $("unlock-key").value = saved.key;
      }
    } catch (_) {}

    var q = new URLSearchParams(window.location.search);
    var revisitParam = q.get("revisit");
    var checkoutParam = q.get("checkout");
    var stepParam = q.get("step");
    var openParam = q.get("open");
    var trackParam = q.get("track");
    var stageParam = q.get("stage");
    var optinHintParam = q.get("optin_hint");
    var painParam = q.get("pain");

    if (revisitParam) {
      restoreFromRevisitToken(revisitParam, {
        scrollToReader: checkoutParam !== "success" && stepParam !== "d2" && window.location.hash !== "#core-builder" && window.location.hash !== "#clinic-entry" && openParam !== "inquiry",
        optinHint: optinHintParam === "1",
      });
    }

    if (checkoutParam === "success") {
      state.checkoutPendingUntil = 0;
      try { sessionStorage.removeItem(CHECKOUT_PENDING_KEY); } catch (_) {}
      openUnlockPanel(false);
      if ($("checkout-success-banner")) $("checkout-success-banner").classList.remove("hidden");
      if ($("reader-unlock-bar")) $("reader-unlock-bar").classList.add("is-highlighted");
      var sessEmail = loadLeadSession().email || "";
      if (!hasSavedAuth && sessEmail && $("unlock-email") && !$("unlock-email").value) {
        $("unlock-email").value = sessEmail;
      }
      var qVol = (q.get("vol") || "").toLowerCase();
      if (["vol1", "vol2", "vol3"].indexOf(qVol) !== -1) {
        setActiveVolButton(qVol);
      }
      var qKey = (q.get("license_key") || "").trim();
      if (qKey && $("unlock-key") && !$("unlock-key").value) {
        $("unlock-key").value = qKey;
      }
      if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth" });
      if ($("unlock-key")) $("unlock-key").focus();
    } else if (openParam === "inquiry" && typeof window.__mncOpenInquiryDrawer === "function") {
      setTimeout(function () {
        window.__mncOpenInquiryDrawer(null, { track: trackParam || "", stage: stageParam || "" });
      }, 180);
    } else if (stepParam === "d2" || window.location.hash === "#core-builder") {
      if ($("core-builder")) {
        setTimeout(function () {
          $("core-builder").scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    } else if (optinHintParam === "1" && !revisitParam) {
      if ($("btn-revisit-optin") && !$("btn-revisit-optin").classList.contains("hidden")) {
        $("btn-revisit-optin").classList.add("is-optin-highlighted");
      }
      if ($("revisit-banner")) $("revisit-banner").scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (painParam && $("diag-list")) {
      var painTierMap = { naming_trademark: "vol1", detail_copy: "vol2", pricing_margin: "vol3", core_execution: "vol1" };
      var targetPainTier = painTierMap[painParam] || "";
      if (targetPainTier) {
        $("diag-list").querySelectorAll('input[data-tier="' + targetPainTier + '"]').forEach(function (cb) {
          cb.checked = true;
        });
        if (typeof window.__mncRenderDiagSummary === "function") window.__mncRenderDiagSummary(true);
      }
      $("diag-list").scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (window.location.hash === "#clinic-entry") {
      if ($("clinic-widget")) {
        $("clinic-widget").scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (typeof window.__mncRunLeakSample === "function") {
        setTimeout(function () { window.__mncRunLeakSample("seller"); }, 120);
      }
    }

    window.addEventListener("hashchange", function () {
      if (window.location.hash === "#clinic-entry") {
        if ($("clinic-widget")) {
          $("clinic-widget").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (typeof window.__mncRunLeakSample === "function") {
          window.__mncRunLeakSample("seller");
        }
      }
    });

    if ($("btn-revisit-resume")) {
      $("btn-revisit-resume").addEventListener("click", function () {
        var sess = loadLeadSession();
        var chIdx = Number(sess.chapterIdx) || 0;
        if (sess.convertedStage === "PAID" && (state.booksCache.vol1 || state.booksCache.vol2 || state.booksCache.vol3)) {
          var paidVol = state.booksCache.vol1 ? "vol1" : (state.booksCache.vol2 ? "vol2" : "vol3");
          setActiveVolButton(paidVol);
          renderBook(state.booksCache[paidVol], state.watermark, state.pdfSecurity, true, 0);
          if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (sess.convertedStage === "PAID" && $("unlock-email") && $("unlock-email").value && $("unlock-key") && $("unlock-key").value) {
          unlockPaidVolume("vol1", $("unlock-email").value.trim(), $("unlock-key").value.trim());
          if ($("secure-book-reader")) $("secure-book-reader").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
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

    if ($("btn-revisit-optin")) {
      $("btn-revisit-optin").addEventListener("click", function () {
        var sess = loadLeadSession();
        if (!sess.revisitToken) return;
        var optBtn = $("btn-revisit-optin");
        optBtn.disabled = true;
        fetch(API_BASE + "/v1/mnc/optin-upgrade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ revisit_token: sess.revisitToken }),
        })
          .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
          .then(function (res) {
            optBtn.disabled = false;
            if (!res.ok || !res.data.ok) {
              showToast("구독 설정 변경 중 오류가 발생했습니다.");
              return;
            }
            saveLeadSession({ marketingOptIn: true });
            renderRevisitBanner();
            showToast("실전 워크북·칼럼 후속 안내 구독이 켜졌습니다.");
          })
          .catch(function () {
            optBtn.disabled = false;
            showToast("네트워크 지연으로 다시 시도해 주세요.");
          });
      });
    }

    var leadForm = $("lead-form");
    if (leadForm) {
      leadForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var em = ($("lead-email-input").value || "").trim();
        var src = resolveSourceTag() || "direct";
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
          if ($("free-minibook")) $("free-minibook").scrollIntoView({ behavior: "smooth" });
          return;
        }
        var em = ($("unlock-email").value || "").trim();
        var key = ($("unlock-key").value || "").trim();
        if (em && key) {
          unlockPaidVolume(vol, em, key);
        } else {
          openUnlockPanel(false);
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
        saveReaderPrefs({ fontSize: cls });
        document.querySelectorAll("[data-font]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-font") === cls);
        });
      });
    });

    document.querySelectorAll("[data-view-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.viewMode = btn.getAttribute("data-view-mode") || "paged";
        saveReaderPrefs({ viewMode: state.viewMode });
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
        saveReaderPrefs({ paperTheme: th });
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
          syncLeadStateToCloud();
        }
      });
    }
    if ($("btn-next-chapter")) {
      $("btn-next-chapter").addEventListener("click", function () {
        var btn = $("btn-next-chapter");
        var action = btn.getAttribute("data-complete-action");
        if (action === "upsell") {
          var bridge = $("upsell-bridge-card") || document.querySelector(".upsell-bridge");
          if (bridge) bridge.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (action === "next-vol" && state.currentBook) {
          var nextVol = state.currentBook.id === "vol1" ? "vol2" : "vol3";
          var targetBtn = document.querySelector('[data-vol="' + nextVol + '"]');
          if (targetBtn) targetBtn.click();
          return;
        }
        if (action === "inquiry" && typeof window.__mncOpenInquiryDrawer === "function") {
          window.__mncOpenInquiryDrawer(null, { track: "track-c" });
          return;
        }
        if (state.currentBook && state.chapterIdx < (state.currentBook.chapters || []).length - 1) {
          state.chapterIdx += 1;
          saveLeadSession({ chapterIdx: state.chapterIdx });
          renderRevisitBanner();
          renderBookSpread("next");
          syncLeadStateToCloud();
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
          saveReaderPrefs({ viewMode: state.viewMode });
          document.querySelectorAll("[data-view-mode]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-view-mode") === state.viewMode);
          });
          renderBookSpread(dir);
          syncLeadStateToCloud();
        }
      });
    }

    if ($("reader-content")) {
      $("reader-content").addEventListener("click", function (e) {
        var tabBtn = e.target && e.target.closest ? e.target.closest("[data-upsell-tab]") : null;
        if (tabBtn) {
          var key = tabBtn.getAttribute("data-upsell-tab") || "master";
          state.upsellTab = key;
          $("reader-content").querySelectorAll("[data-upsell-tab]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-upsell-tab") === key);
          });
          var panel = $("upsell-tab-panel");
          if (panel) panel.innerHTML = renderUpsellTabContent(key);
        }
        var inlineBtn = e.target && e.target.closest ? e.target.closest("[data-inline-preview-vol]") : null;
        if (inlineBtn) {
          var targetVol = inlineBtn.getAttribute("data-inline-preview-vol") || "vol1";
          var volBtn = document.querySelector('[data-vol="' + targetVol + '"]');
          if (volBtn) volBtn.click();
        }
      });
      $("reader-content").addEventListener("change", function (e) {
        var inp = e.target && e.target.matches && e.target.matches("[data-chk-key]") ? e.target : null;
        if (!inp) return;
        try {
          localStorage.setItem(inp.getAttribute("data-chk-key"), inp.checked ? "1" : "0");
        } catch (_) {}
        saveLeadSession({ vol0Checks: collectVol0Checks() });
        renderRevisitWorkbench();
        syncLeadStateToCloud();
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
        syncLeadStateToCloud();
      } else if (e.key === "ArrowLeft" && state.chapterIdx > 0) {
        state.chapterIdx -= 1;
        saveLeadSession({ chapterIdx: state.chapterIdx });
        renderRevisitBanner();
        renderBookSpread("prev");
        syncLeadStateToCloud();
      } else if (e.key === "Escape" && state.fullscreen) {
        state.fullscreen = false;
        document.body.classList.remove("reader-fullscreen");
        if ($("btn-toggle-fullscreen")) $("btn-toggle-fullscreen").textContent = "집중 독서 모드";
      }
    });
  });
})();
