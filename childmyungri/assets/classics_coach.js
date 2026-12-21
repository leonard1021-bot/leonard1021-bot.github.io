(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ClassicsCoach = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var DAY_MASTER_METAPHOR = {
    갑: { image: "곧게 뻗는 아름드리 소나무", core: "자존심과 성장 욕구가 뚜렷한 리더형", praise: "스스로 목표를 정하고 성취할 때 눈이 빛납니다.", hurt: "비교당하거나 억지로 꺾으려 하면 마음의 문을 닫습니다." },
    을: { image: "유연하게 뻗어 나가는 야생화·덩굴", core: "적응력이 뛰어나고 관계·분위기에 민감한 전략가형", praise: "작은 시도와 끈기를 알아봐 줄 때 놀랍게 자랍니다.", hurt: "거칠게 몰아세우면 겉으로는 순응해도 속으로 지칩니다." },
    병: { image: "세상을 비추는 한낮의 태양", core: "솔직하고 에너지가 넘치며 감정이 얼굴에 드러나는 표현형", praise: "무대·발표·칭찬이 있을 때 천재성이 폭발합니다.", hurt: "감정을 무시하거나 어두운 규칙만 강요하면 의욕이 꺼집니다." },
    정: { image: "어둠을 밝히는 정교한 촛불", core: "섬세하고 집중력이 깊으며 자기 세계가 확실한 장인형", praise: "한 가지에 깊이 몰입할 시간을 줄 때 빛납니다.", hurt: "갑작스러운 재촉과 산만한 환경에 쉽게 예민해집니다." },
    무: { image: "묵직하게 자리를 지키는 큰 산", core: "신뢰감이 두텁고 한번 마음먹으면 흔들리지 않는 포용형", praise: "충분한 설명과 납득이 되면 누구보다 듬직하게 해냅니다.", hurt: "변덕스럽게 규칙이 바뀌면 불신하고 버티기에 들어갑니다." },
    기: { image: "씨앗을 품어 키우는 비옥한 텃밭", core: "실속 있고 눈치가 빠르며 돌봄·정리에 능한 실무형", praise: "차근차근 쌓아 올리는 과정 자체를 칭찬해 주세요.", hurt: "허황된 기대나 무리한 경쟁에 놓이면 불안이 커집니다." },
    경: { image: "단련될수록 강해지는 원석과 강철", core: "옳고 그름이 분명하고 승부욕·결단력이 강한 개척형", praise: "명확한 기준과 공정한 도전을 주면 끝까지 해냅니다.", hurt: "애매한 감정 호소나 불공정한 대우에는 강하게 반발합니다." },
    신: { image: "섬세하게 세공된 보석과 조각칼", core: "자존심이 높고 완벽주의와 미적·언어 감각이 뛰어난 예민형", praise: "디테일한 실력과 깔끔한 결과를 인정받을 때 자부심을 느낍니다.", hurt: "공개적인 망신이나 훈계에는 오래 상처를 품습니다." },
    임: { image: "넓게 흐르며 모든 것을 담는 큰 바다", core: "지혜롭고 통찰력이 깊으며 호기심이 무한한 탐구형", praise: "왜 그런지 원리를 스스로 찾게 두면 영재성을 보입니다.", hurt: "단순 암기나 틀에 박힌 반복만 시키면 무기력해집니다." },
    계: { image: "구석구석 스며드는 맑은 봄비", core: "감수성이 풍부하고 직관과 상상력이 뛰어난 아이디어형", praise: "아이의 엉뚱한 질문을 진지하게 받아줄 때 창의력이 큽니다.", hurt: "차갑고 단정적인 말투에는 금세 위축되어 속마음을 숨깁니다." },
  };

  var GYEOK_MODERN = {
    "비견격": "자기 주도·독립 그릇 — 남을 따라가기보다 자기만의 영역과 페이스를 지킬 때 크게 성장하는 유형입니다.",
    "겁재격": "경쟁·승부사 그릇 — 또래와의 선의의 경쟁, 팀 프로젝트, 스포츠·도전 과제에서 잠재력이 깨어납니다.",
    "식신격": "탐구·창작·장인 그릇 — 자기가 좋아하는 한 우물을 깊게 파서 전문 기술·콘텐츠·요리·연구로 대성합니다.",
    "상관격": "표현·언어·혁신 그릇 — 말과 글, 기획, 예술, 문제 해결에서 틀을 깨는 천재적 발상이 돋보입니다.",
    "편재격": "실전·사업·공간확장 그릇 — 책상 위 이론보다 체험, 프로젝트, 경제 감각, 폭넓은 인맥에서 두각을 나타냅니다.",
    "정재격": "신용·체계·축적 그릇 — 성실한 루틴, 꼼꼼한 관리, 안정적인 전문직·재무·연구 분야에서 신뢰를 쌓습니다.",
    "편관격": "리더·돌파·책임 그릇 — 어려운 과제나 위기 상황에서 책임감을 발휘하며 조직을 이끄는 카리스마가 있습니다.",
    "정관격": "원칙·명예·질서 그릇 — 규칙과 약속을 중시하고 학업·사회적 신뢰·공직/전문 트랙에서 모범이 됩니다.",
    "편인격": "직관·특수재능·통찰 그릇 — 남들이 못 보는 틈새와 원리를 꿰뚫는 기획자·개발자·예술가 기질이 강합니다.",
    "정인격": "학문·문서·배려 그릇 — 글을 읽고 이해하며 사람을 품는 힘이 크고, 교육·연구·자격 트랙에 강점이 있습니다.",
  };

  function getElSummary(chart) {
    var sorted = Object.keys(chart.elementPct).sort(function (a, b) {
      return chart.elementPct[b] - chart.elementPct[a];
    });
    return { strongest: sorted[0], weakest: sorted[sorted.length - 1] };
  }

  function buildFiveClassics(chart) {
    var dm = chart.dayMaster;
    var meta = DAY_MASTER_METAPHOR[dm.ko] || DAY_MASTER_METAPHOR["갑"];
    var elSum = getElSummary(chart);
    var gyeok = chart.gyeokguk;
    var y = chart.yongsin;

    return [
      {
        book: "1. 《연해자평(淵海子平)》 — 타고난 뼈대와 일간(日干) 성정",
        classical: "일간 " + dm.ko + "(" + dm.hanja + ", " + dm.el + dm.elHanja + ")은(는) 명리 뼈대의 뿌리로서, 월지 " + chart.pillars.month.branch.ko + "(" + chart.pillars.month.branch.hanja + ")의 계절 기운을 받아 " + y.strength + "의 체질을 형성합니다.",
        modern: "비유하자면 '" + meta.image + "'입니다. " + meta.core + "이라서, 2020년대 한국 학원가처럼 남들과 똑같은 속도로 몰아붙이기보다 '" + meta.praise + "'",
      },
      {
        book: "2. 《자평진전(子平眞詮)》 — 월령 격국(格局)과 사회적 그릇",
        classical: "월령에서 투출·정립된 격국은 '" + gyeok + "'으로, 평생 사회와 부딪히며 빚어가는 그릇의 형태를 결정합니다.",
        modern: GYEOK_MODERN[gyeok] || "자기만의 고유한 강점이 분명해 조기 진로 탐색보다 강점 몰입이 효과적인 그릇입니다.",
      },
      {
        book: "3. 《궁통보감(窮通寶鑑)》 — 계절 조후(調候)와 아이의 정서 온도",
        classical: "출생 계절의 한난조습(寒暖燥濕)은 '" + y.seasonClimate + "' 상태로, 시급히 온도를 맞춰주는 조후 용신(用神)은 '" + y.yongsin + "'입니다.",
        modern: y.seasonClimate.indexOf("한랭") !== -1
          ? "마음속에 차분함이 깊은 대신 감정이 얼어붙기 쉬워, 부모의 따뜻한 눈맞춤과 칭찬('화'의 온기)이 성적보다 먼저인 아이입니다."
          : y.seasonClimate.indexOf("조열") !== -1
          ? "에너지와 열정이 뜨거운 대신 조급함·욱함이 올라오기 쉬워, 부모가 감정의 '시원한 물(수)'처럼 한 박자 늦춰주는 여유가 약입니다."
          : "계절 온도가 비교적 온화해, 극단적 통제보다 규칙적인 생활 리듬만 잡아주어도 스스로 균형을 잘 찾습니다.",
      },
      {
        book: "4. 《적천수(滴天髓)》 — 오행 기세(氣勢) 균형과 고집 다루기",
        classical: "오행 중 '" + elSum.strongest + "' 기운이 " + chart.elementPct[elSum.strongest] + "%로 가장 강하고 '" + elSum.weakest + "' 기운(" + chart.elementPct[elSum.weakest] + "%)이 가장 약해, 기세의 흐름을 거스르지 않고 설기(洩氣)·보완해야 합니다.",
        modern: "가장 강한 '" + elSum.strongest + "' 기질이 아이의 재능이자 동시에 고집의 원인입니다. 억지로 고치려 하면 반발하므로, 약한 '" + elSum.weakest + "' 기운(놀이·대화·생활습관)을 자연스럽게 섞어 기세를 흘려보내야 합니다.",
      },
      {
        book: "5. 《삼명통회(三命通會)》 — 특수 물상과 현대적 재능",
        classical: "원국 내 지지 합·충(" + (chart.interactions.branchRelations.join(", ") || "안정형 순환") + ")과 지장간 암장 기운이 아이의 숨은 재능 스펙트럼을 만듭니다.",
        modern: chart.interactions.branchRelations.length > 0
          ? "원국에 역동적인 합·충 변화가 있어 한 곳에 가만히 앉아 있기보다 직접 움직이고 경험할 때 두뇌 회전이 빨라지는 실전형 재능이 보입니다."
          : "원국의 흐름이 비교적 고르게 이어져, 한 번 잡은 좋은 습관이 중·고등학교 이후 큰 누적 실력으로 폭발하는 대기만성형입니다.",
      },
    ];
  }

  function analyzeParentChildMatch(childChart, parentChart) {
    var cdm = childChart.dayMaster;
    var pdm = parentChart.dayMaster;
    var cMeta = DAY_MASTER_METAPHOR[cdm.ko] || DAY_MASTER_METAPHOR["갑"];
    var pMeta = DAY_MASTER_METAPHOR[pdm.ko] || DAY_MASTER_METAPHOR["갑"];

    var relationDesc = "";
    var conflictTrigger = "";
    var parentMustChange = "";
    var score = 78;

    if (cdm.el === pdm.el) {
      score = 80;
      relationDesc = "부모와 아이가 같은 '" + cdm.el + "' 기운(비겁 관계)을 공유합니다. 말하지 않아도 속마음을 잘 이해하는 단짝이 될 수 있습니다.";
      conflictTrigger = "둘 다 자존심과 자기 방식이 똑같이 세서, 사소한 규칙 하나로 '누가 이기나' 기싸움으로 번지기 쉽습니다.";
      parentMustChange = "아이를 내 분신처럼 통제하려 들지 말고, 하루 1개는 아이에게 선택권을 완전히 넘겨주세요.";
    } else if (
      (pdm.el === "목" && cdm.el === "화") ||
      (pdm.el === "화" && cdm.el === "토") ||
      (pdm.el === "토" && cdm.el === "금") ||
      (pdm.el === "금" && cdm.el === "수") ||
      (pdm.el === "수" && cdm.el === "목")
    ) {
      score = 91;
      relationDesc = "부모(" + pdm.ko + ")가 아이(" + cdm.ko + ")를 자연스럽게 생(生)해주는 상생 구조입니다. 부모의 지지가 아이의 재능으로 바로 연결됩니다.";
      conflictTrigger = "부모가 너무 앞장서서 다 챙겨주면 아이의 자생력이 약해지거나, 반대로 부모가 지칠 때 서운함이 폭발할 수 있습니다.";
      parentMustChange = "도와주되 대신 해주는 것은 줄이고, 아이가 스스로 실패하고 해결할 시간 15분을 매일 지켜주세요.";
    } else if (
      (pdm.el === "목" && cdm.el === "토") ||
      (pdm.el === "토" && cdm.el === "수") ||
      (pdm.el === "수" && cdm.el === "화") ||
      (pdm.el === "화" && cdm.el === "금") ||
      (pdm.el === "금" && cdm.el === "목")
    ) {
      score = 72;
      relationDesc = "부모(" + pdm.el + ")가 아이(" + cdm.el + ")를 다듬고 제어(剋)하는 긴장 구조입니다. 기준을 잘 세워주는 장점이 있지만 압박감도 큽니다.";
      conflictTrigger = "부모는 '아이 잘되라고' 훈육하지만, 아이 입장에서는 " + cMeta.hurt + "로 직격탄을 맞기 쉽습니다.";
      parentMustChange = "지적하기 전에 먼저 '네 생각은 어때?'를 1번 묻고, 잔소리 문장을 절반으로 줄여야 아이가 성장합니다.";
    } else {
      score = 84;
      relationDesc = "아이(" + cdm.el + ")의 에너지가 부모(" + pdm.el + ")를 자극하고 일깨우는 상호 보완 구조입니다.";
      conflictTrigger = "아이의 예상 밖 행동이나 질문이 부모의 고정관념(" + pMeta.core + ")을 건드려 부모가 먼저 지치기 쉽습니다.";
      parentMustChange = "아이의 속도를 부모의 속도에 맞추려 하지 말고, 아이의 질문에 정답 대신 '함께 찾아보자'로 반응해 주세요.";
    }

    return {
      score: score,
      childSummary: cdm.ko + "(" + cdm.hanja + ") · " + cMeta.image,
      parentSummary: pdm.ko + "(" + pdm.hanja + ") · " + pMeta.image,
      relationDesc: relationDesc,
      conflictTrigger: conflictTrigger,
      parentMustChange: parentMustChange,
    };
  }

  function buildFifteenQuestions(chart) {
    var dm = chart.dayMaster;
    var meta = DAY_MASTER_METAPHOR[dm.ko] || DAY_MASTER_METAPHOR["갑"];
    var y = chart.yongsin;
    var elSum = getElSummary(chart);
    var d1 = chart.daeun[0] || {};
    var d2 = chart.daeun[1] || {};
    var d3 = chart.daeun[2] || {};
    var d6 = chart.daeun[5] || {};
    var s2026 = chart.seun.filter(function (s) { return s.year === 2026; })[0] || {};
    var s2027 = chart.seun.filter(function (s) { return s.year === 2027; })[0] || {};

    var hardDaeun = chart.daeun.filter(function (d) {
      return d.stem && (d.stem.el === y.gisinEl || d.stem.el === y.gusinEl);
    })[0] || d2;

    var peaceDaeun = chart.daeun.filter(function (d) {
      return d.stem && (d.stem.el === y.yongsinEl || d.stem.el === y.heesinEl);
    })[0] || d3;

    return [
      {
        id: 1,
        free: true,
        title: "Q1. 이 아이는 어떤 팔자를 타고났으며, 손주에게 해주고 싶은 한마디는?",
        body: "다섯 고전의 도사가 이 아이의 원국을 펼치면 가장 먼저 '" + meta.image + "(" + dm.ko + dm.hanja + ")'의 기상과 '" + chart.gyeokguk + "'의 그릇이 눈에 들어옵니다. " + meta.core + "으로 태어나 겉으로 보이는 것보다 내면의 자존과 리듬이 뚜렷한 아이입니다.\n\n만약 이 아이가 나의 사랑스러운 손주라면, 도사는 무릎을 치며 이렇게 말할 것입니다. '얘야, 남들보다 조금 느리거나 다르게 간다고 절대 주눅 들지 마라. 너는 남의 길을 베끼는 아이가 아니라 " + meta.praise + " 네 안의 " + y.yongsin + "의 등불만 꺼뜨리지 않으면 반드시 네 이름으로 세상을 밝힌다.'",
      },
      {
        id: 2,
        free: false,
        title: "Q2. 90세까지 산다고 할 때 가장 고단한 시절과 명리적 이유는?",
        body: "90세 대운 흐름(" + chart.daeunStartAge + "세 대운수, " + (chart.daeunForward ? "순행" : "역행") + ")을 짚어보면, 가장 주의 깊게 에너지를 관리해야 할 시기는 '" + hardDaeun.ko + "(" + hardDaeun.hanja + ") 대운(" + hardDaeun.startAge + "~" + hardDaeun.endAge + "세)' 구간입니다.\n\n이 시기에는 원국에서 이미 과다한 '" + y.gisin + "' 기운이 대운과 겹쳐 스스로에 대한 의심이나 주변과의 마찰이 커지기 쉽습니다. 하지만 이 시기를 '나쁜 운'으로 두려워할 필요가 전혀 없습니다. 어릴 때부터 부족한 '" + y.yongsin + "' 습관을 길러두면 오히려 단단한 껍질을 깨고 실력을 검증받는 성장통으로 바뀝니다.",
      },
      {
        id: 3,
        free: false,
        title: "Q3. 2020년대 현대 한국 사회에서 가장 자주 느낄 감정과 행동 습관은?",
        body: "SNS 비교와 빠른 성취가 당연시되는 2020년대 한국 환경 속에서, 이 아이(" + chart.gyeokguk + ", 최강 오행 '" + elSum.strongest + "')는 마음속으로 '내 방식대로 인정받고 싶은 욕구'와 '현실 기준에 맞춰야 한다는 압박' 사이의 간극을 가장 자주 느끼게 됩니다.\n\n그 결과 스트레스를 받으면 " + (elSum.strongest === "목" || elSum.strongest === "화" ? "말이 빨라지거나 즉흥적으로 산만해지는 습관" : "속마음을 혼자 삭이며 방문을 닫거나 완벽주의로 미루는 습관") + "이 나타날 수 있습니다. 부모가 이 신호를 '게으름'이 아니라 '기질 과부하 신호'로 읽어주는 것이 핵심입니다.",
      },
      {
        id: 4,
        free: false,
        title: "Q4. 사주팔자대로(무의식 본능대로) 살 때의 삶 시나리오",
        body: "아이가 타고난 기세('" + elSum.strongest + "' 쏠림)를 다듬지 않고 본능대로만 흘러가면, 초반에는 자기 재능으로 빠르게 주목받다가도 " + (y.strength.indexOf("신강") !== -1 ? "타인의 조언을 흘려듣고 독단적으로 밀어붙이다 중반에 관계 피로를 겪는" : "주변 눈치를 보느라 결정적인 기회에서 자기 몫을 챙기지 못하고 지치는") + " 시나리오로 가기 쉽습니다. 즉, 재능은 넘치나 '브레이크와 조율 장치'가 약한 흐름입니다.",
      },
      {
        id: 5,
        free: false,
        title: "Q5. 끊임없이 자신을 돌아보고 성장하려 노력할 때 이루는 성취",
        body: "반대로 어릴 적부터 부모의 객관적 피드백을 통해 자신의 강점(" + chart.gyeokguk + ")과 약점(" + elSum.weakest + ")을 메타인지하고 훈련한다면, 30대 이후 '" + y.yongsin + "'과 '" + y.heesin + "' 운이 닿는 시점에 단순 직장인이나 모방자가 아닌 '대체 불가능한 자기 분야의 설계자·전문가'로 올라섭니다. 타고난 기세가 무기가 되어 사람과 재물이 스스로 모이는 구조로 전환됩니다.",
      },
      {
        id: 6,
        free: false,
        title: "Q6. 삶이 가장 평안하고 숨통이 트인다고 느낄 시기와 이유",
        body: "마음이 가장 편안하고 내가 하는 일과 세상의 박자가 맞아떨어지는 시기는 '" + peaceDaeun.ko + "(" + peaceDaeun.hanja + ") 대운(" + peaceDaeun.startAge + "~" + peaceDaeun.endAge + "세)'입니다. 원국이 갈망하던 '" + y.yongsin + "'의 기운이 대운 10년 동안 든든한 뒷배로 깔리면서, 억지로 애쓰지 않아도 돕는 귀인과 적성에 맞는 환경이 자연스럽게 열립니다.",
      },
      {
        id: 7,
        free: false,
        title: "Q7. 가까운 미래(향후 5년 내, 2026~2030)에 일어날 굵직한 변화",
        body: "향후 5년(" + chart.seun.slice(1, 6).map(function (s) { return s.year + " " + s.ko; }).join(" → ") + ")은 특히 불(火)과 흙(土)의 기운이 강하게 지나가는 전환기입니다. 아이 입장에서는 학업 환경·교우 관계·관심 분야가 한 단계 넓어지며, 숨어 있던 표현력이나 승부욕이 밖으로 크게 드러나는 시기입니다. 이 시기에는 결과 점수보다 '새로운 경험·발표·프로젝트 완주 경험'을 1년에 1~2개씩 쌓아두는 것이 10년 뒤를 바꿉니다.",
      },
      {
        id: 8,
        free: false,
        title: "Q8. 현재·다음 대운과 10년 세운의 공수(攻守) 전략",
        body: "현재 초년 대운(" + (d1.ko || "") + ", " + (d1.startAge || "") + "~" + (d1.endAge || "") + "세)과 다음 대운(" + (d2.ko || "") + ", " + (d2.startAge || "") + "~" + (d2.endAge || "") + "세)은 아이의 기초 체력과 자존감의 뿌리를 내리는 시간입니다. 용신('" + y.yongsin + "')이나 희신('" + y.heesin + "')에 해당하는 해에는 과감히 새로운 도전·대회·예체능/학습 확장을 밀어주고(攻), 기신('" + y.gisin + "')이 강해지는 해에는 욕심을 줄이고 수면·기초 복습·관계 정리에 집중하며 방어(守)하는 리듬을 지켜야 합니다.",
      },
      {
        id: 9,
        free: false,
        title: "Q9. 인생이 크게 흔들릴(나락) 위험이 온다면 언제이며 무엇을 조심할까?",
        body: "명리에서 인생의 큰 실수는 운이 나쁠 때보다 '기세가 너무 강해져 브레이크가 고장 날 때' 옵니다. 특히 천간·지지 충(沖)이 겹치는 해에는 말실수, 성급한 이직/진로 변경, 무리한 고집으로 공든 탑이 흔들릴 수 있습니다. 어릴 때부터 '화가 날 때 10초 멈추고 글이나 말로 정리하는 습관'을 들이면 어떤 흉운도 절반 이하로 줄어듭니다.",
      },
      {
        id: 10,
        free: false,
        title: "Q10. 이 아이 사주에 대한 종합 평가",
        body: "5대 고전을 종합하면, 이 아이는 '남의 틀에 끼워 맞추면 평범해지지만, 고유한 용신(" + y.yongsin + ")과 격국(" + chart.gyeokguk + ")을 살려주면 크게 빛나는 원석'입니다. 부족한 '" + elSum.weakest + "' 기운은 결함이 아니라 부모와 환경이 채워줄 수 있는 성장의 여백입니다.",
      },
      {
        id: 11,
        free: true,
        title: "Q11. 2026년(병오년 丙午)과 2027년(정미년 丁未) 핵심 흐름",
        body: "2026년 병오년(" + (s2026.tenGodStem || "") + "/" + (s2026.tenGodBranch || "") + ")은 뜨거운 태양의 해로, 아이의 내면 에너지와 자기표현 욕구가 평소보다 훨씬 강하게 솟구칩니다. 숨겨둔 끼를 발산하기 좋지만 감정 기복이나 조급함이 커질 수 있어 규칙적인 수면·운동이 필수입니다.\n\n이어지는 2027년 정미년(" + (s2027.tenGodStem || "") + "/" + (s2027.tenGodBranch || "") + ")은 열기를 다듬어 현실적인 결과물로 굳히는 해입니다. 2026년에 벌려 놓은 관심사 중 진짜 남길 1~2가지를 추려 루틴으로 정착시키면 큰 보람을 얻는 해가 됩니다.",
      },
      {
        id: 12,
        free: true,
        title: "Q12. 용신(" + y.yongsin + ") · 희신(" + y.heesin + ") · 기신(" + y.gisin + ") · 구신(" + y.gusin + ") 실전 활용법",
        body: "• 용신(가장 필요한 약): " + y.yongsin + " — 아이의 기운 균형과 정서 온도를 맞춰주는 핵심 에너지입니다.\n• 희신(용신을 돕는 응원군): " + y.heesin + " — 용신이 작동하도록 길을 열어주는 보조 기운입니다.\n• 기신(조심할 과잉 기운): " + y.gisin + " — 이미 넘치거나 균형을 깨기 쉬워 절제가 필요한 부분입니다.\n• 구신(기신을 부추기는 기운): " + y.gusin + " — 스트레스 상황에서 나쁜 습관으로 번지지 않게 살피세요.\n\n실생활 적용 팁: 아이 방의 정리 환경, 취미 활동, 칭찬 방식에 용신 오행(" + y.yongsinEl + " · " + (y.yongsinEl === "목" ? "식물·독서·산책" : y.yongsinEl === "화" ? "발표·햇볕·웃음" : y.yongsinEl === "토" ? "안정된 루틴·도자기/요리" : y.yongsinEl === "금" ? "명확한 규칙·악기/정리" : "수영·깊은 대화·사색") + ")을 매일 15분씩 넣어주세요.",
      },
      {
        id: 13,
        free: false,
        title: "Q13. 힘되는 세운의 합(合)과 조심할 극·형·파·충 타파법",
        body: "원국의 합·충(" + (chart.interactions.stemRelations.concat(chart.interactions.branchRelations).join(", ") || "원국 안정형") + ")과 세운이 만날 때, 합(合)이 오는 해에는 좋은 스승·친구와의 결속이 강해지고, 충(沖)·형(刑)이 오는 해에는 이사·학교 이동·새로운 규칙 적응 같은 변화수가 생깁니다. 변화가 두려워 제자리에 버티면 부딪힘이 커지므로, '방 구조 바꾸기, 새로운 운동/캠프 참여'처럼 스스로 건강한 변화를 먼저 만들어 액땜하는 것이 최고의 타파법입니다.",
      },
      {
        id: 14,
        free: false,
        title: "Q14. 질문에 없었지만 부모가 꼭 알아야 할 숨은 이야기",
        body: "많은 부모님들이 아이의 성적이 떨어지거나 떼를 쓸 때 아이의 단점을 고치려고만 합니다. 하지만 이 사주는 '" + meta.hurt + "' 상황만 피해주어도 아이 스스로 회복 탄력성을 발휘하는 구조입니다. 부모의 불안이 아이에게 옮겨가지 않도록, 오늘 밤 아이의 결과물이 아니라 '아이가 오늘 끝까지 버틴 작은 과정 1개'를 콕 집어 말해주세요.",
      },
      {
        id: 15,
        free: false,
        title: "Q15. 가정에서 매일 실천하는 실질적 개운(開運) 리추얼 3가지",
        body: "1) 아침 1분 용신(" + y.yongsin + ") 깨우기: 등원/등교 전 아이의 눈을 맞추고 오늘 할 작은 약속 1가지만 가볍게 확인하기.\n2) 오후 방과 후 기세 해소: 과다한 '" + elSum.strongest + "' 에너지를 말이나 몸으로 20분 발산시킨 뒤 학습/정리 시작하기.\n3) 잠들기 전 3분 일기 대화: 혼낸 일이 있더라도 잠들기 전 '오늘 네가 한 것 중 제일 멋졌던 순간'을 한 줄로 기록해 주면, 아이의 일간(" + dm.ko + ")이 평안히 뿌리를 내립니다.",
      },
    ];
  }

  function coachDiaryEntry(chart, parentChart, entry) {
    var situation = entry.situation || "일반 대화";
    var text = (entry.text || "").trim();
    var dm = chart.dayMaster;
    var meta = DAY_MASTER_METAPHOR[dm.ko] || DAY_MASTER_METAPHOR["갑"];
    var y = chart.yongsin;
    var elSum = getElSummary(chart);

    var diagnosis = "";
    var actionScript = "";
    var parentCheck = "";

    if (situation.indexOf("학습") !== -1 || situation.indexOf("숙제") !== -1) {
      diagnosis = "이 아이(" + dm.ko + dm.hanja + ", " + chart.gyeokguk + ")는 '" + meta.core + "'입니다. 숙제를 미루거나 거부한 것은 머리가 나빠서가 아니라, 과다한 '" + elSum.strongest + "' 기질이 납득할 이유를 못 찾았거나('" + y.yongsin + "' 부족) 완벽주의 압박에 시동이 안 걸린 상태입니다.";
      actionScript = "“지금 다 하라고 안 할게. 딱 10분 타이머만 켜고 1문제만 같이 읽고, 나머지는 네가 정한 시간에 하자.”";
    } else if (situation.indexOf("떼쓰기") !== -1 || situation.indexOf("감정") !== -1) {
      diagnosis = "감정 폭발은 원국의 '" + y.seasonClimate + "' 조후 균형이 일시적으로 무너진 신호입니다. 지금 당장 논리로 훈육하면 '" + meta.hurt + "' 반응으로 역효과만 납니다.";
      actionScript = "“네가 지금 엄청 억울하고 화난 건 알겠어. 2분만 물 마시고 숨 고른 뒤에 네 얘기부터 들을게.”";
    } else if (situation.indexOf("스마트폰") !== -1 || situation.indexOf("무기력") !== -1) {
      diagnosis = "무기력이나 미디어 몰입은 아이의 '" + y.yongsin + "' 에너지가 현실 생활에서 쓸 곳을 잃고 가장 쉬운 자극으로 도피한 상태입니다. 뺏기만 하면 반발이 2배로 커집니다.";
      actionScript = "“폰 끄기 전에 오늘 네가 제일 재밌었던 장면 1개만 엄마/아빠한테 설명해 주고 딱 끄자.”";
    } else {
      diagnosis = "오늘 기록('" + (text.slice(0, 28) || situation) + "...')을 명리 구조로 보면, 아이의 '" + chart.gyeokguk + "' 본능이 자기 영역을 지키려 한 행동입니다. 감정적 위로나 죄책감 대신 '" + y.yongsin + "' 방향의 명확한 경계선이 필요합니다.";
      actionScript = "“네 마음은 이해했어. 다만 우리 집 약속은 여기까지니까, 내일은 이 부분만 다르게 해보자.”";
    }

    if (parentChart) {
      var match = analyzeParentChildMatch(chart, parentChart);
      parentCheck = "부모(" + parentChart.dayMaster.ko + parentChart.dayMaster.hanja + ") 체크: " + match.parentMustChange;
    } else {
      parentCheck = "부모 체크: 훈육 직후 '내가 너무 급했나?' 10초만 복기하고 내일 같은 상황에서 한 번만 톤을 낮춰보세요.";
    }

    return {
      situation: situation,
      diagnosis: diagnosis,
      actionScript: actionScript,
      parentCheck: parentCheck,
    };
  }

  return {
    DAY_MASTER_METAPHOR: DAY_MASTER_METAPHOR,
    buildFiveClassics: buildFiveClassics,
    analyzeParentChildMatch: analyzeParentChildMatch,
    buildFifteenQuestions: buildFifteenQuestions,
    coachDiaryEntry: coachDiaryEntry,
  };
});
