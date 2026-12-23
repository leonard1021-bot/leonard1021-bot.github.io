(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    var Manse = null;
    try {
      Manse = require("./manse_engine.js");
    } catch (_e) {
      Manse = root.ManseEngine || null;
    }
    module.exports = factory(Manse);
  } else {
    root.ChemistryEngine = factory(root.ManseEngine);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (ManseEngine) {
  "use strict";

  var ELEMENTS = ["목", "화", "토", "금", "수"];

  var ELEMENT_META = {
    목: {
      key: "wood",
      ko: "나무",
      en: "Wood",
      auraKo: "성장·추진 에너지",
      auraEn: "Growth & Drive",
      color: "#10B981",
      bg: "#ECFDF5",
      emoji: "🌿"
    },
    화: {
      key: "fire",
      ko: "불꽃",
      en: "Fire",
      auraKo: "열정·표현 에너지",
      auraEn: "Spark & Expression",
      color: "#F43F5E",
      bg: "#FFF1F2",
      emoji: "🔥"
    },
    토: {
      key: "earth",
      ko: "대지",
      en: "Earth",
      auraKo: "안정·포용 에너지",
      auraEn: "Anchor & Warmth",
      color: "#F59E0B",
      bg: "#FFFBEB",
      emoji: "🏔️"
    },
    금: {
      key: "metal",
      ko: "메탈",
      en: "Metal",
      auraKo: "결단·팩트 에너지",
      auraEn: "Clarity & Focus",
      color: "#64748B",
      bg: "#F1F5F9",
      emoji: "💎"
    },
    수: {
      key: "water",
      ko: "물결",
      en: "Water",
      auraKo: "유연·직관 에너지",
      auraEn: "Flow & Intuition",
      color: "#0EA5E9",
      bg: "#F0F9FF",
      emoji: "🌊"
    }
  };

  var ARCHETYPES = [
    { ko: "직진하는 큰 숲 타입", en: "Bold Forest Trailblazer", shortKo: "큰 숲", shortEn: "Big Forest", el: "목" },
    { ko: "유연한 봄꽃 덩굴 타입", en: "Adaptive Spring Blossom", shortKo: "봄꽃 덩굴", shortEn: "Spring Vine", el: "목" },
    { ko: "한낮의 태양 스파크 타입", en: "Midday Sun Spark", shortKo: "태양 스파크", shortEn: "Solar Spark", el: "화" },
    { ko: "섬세한 캠프파이어 타입", en: "Warm Campfire Glow", shortKo: "감성 불꽃", shortEn: "Warm Flame", el: "화" },
    { ko: "든든한 베이스캠프 산 타입", en: "Steady Mountain Anchor", shortKo: "큰 산", shortEn: "Basecamp", el: "토" },
    { ko: "다정한 정원 테라코타 타입", en: "Nurturing Garden Clay", shortKo: "포근한 정원", shortEn: "Garden Clay", el: "토" },
    { ko: "깔끔한 팩트 체크 스틸 타입", en: "Sharp Steel Decider", shortKo: "단단한 스틸", shortEn: "Sharp Steel", el: "금" },
    { ko: "센스 만점 크리스탈 타입", en: "Polished Crystal Vibe", shortKo: "빛나는 원석", shortEn: "Crystal Vibe", el: "금" },
    { ko: "스케일 큰 오션 웨이브 타입", en: "Deep Ocean Strategist", shortKo: "넓은 바다", shortEn: "Ocean Wave", el: "수" },
    { ko: "센스 빠른 빗물 레인 타입", en: "Quick Raindrop Intuitive", shortKo: "맑은 빗물", shortEn: "Crisp Rain", el: "수" }
  ];

  var GEN_MAP = { 목: "화", 화: "토", 토: "금", 금: "수", 수: "목" };
  var CTRL_MAP = { 목: "토", 토: "수", 수: "화", 화: "금", 금: "목" };

  // Magnetic stem matches (index pairs 0..9)
  var MAGNETIC_STEMS = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];
  var SPARK_STEMS = [[0, 6], [1, 7], [2, 8], [3, 9]];
  // Branch harmony & friction pairs (index pairs 0..11)
  var COZY_BRANCHES = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  var FRICTION_BRANCHES = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];
  var TRIO_GROUPS = [[2, 6, 10], [8, 0, 4], [5, 9, 1], [11, 3, 7]];

  var CARD_THEMES = [
    {
      id: "classic_receipt",
      free: true,
      nameKo: "영수증 클래식 (무료)",
      nameEn: "Classic Receipt (Free)",
      bg: "#FAF8F5",
      cardBg: "#FFFFFF",
      border: "#1E293B",
      ink: "#1E293B",
      muted: "#64748B",
      accent: "#E11D48",
      chipBg: "#F3EFE8"
    },
    {
      id: "photobooth_4cut",
      free: false,
      nameKo: "포토부스 네컷",
      nameEn: "4-Cut Photobooth",
      bg: "#FFF1F2",
      cardBg: "#FFFFFF",
      border: "#F43F5E",
      ink: "#1E293B",
      muted: "#64748B",
      accent: "#E11D48",
      chipBg: "#FFE4E6"
    },
    {
      id: "retro_tarot",
      free: false,
      nameKo: "레트로 타로",
      nameEn: "Retro Tarot",
      bg: "#FBF7EE",
      cardBg: "#FFFDF9",
      border: "#B45309",
      ink: "#292524",
      muted: "#78716C",
      accent: "#D97706",
      chipBg: "#FEF3C7"
    },
    {
      id: "neon_y2k",
      free: false,
      nameKo: "네온 Y2K 팝",
      nameEn: "Pastel Y2K Pop",
      bg: "#F0F9FF",
      cardBg: "#FFFFFF",
      border: "#0EA5E9",
      ink: "#0F172A",
      muted: "#475569",
      accent: "#EC4899",
      chipBg: "#E0F2FE"
    },
    {
      id: "warm_hanji",
      free: false,
      nameKo: "한지 수묵",
      nameEn: "Warm Hanji",
      bg: "#F5F0E6",
      cardBg: "#FCF9F2",
      border: "#57534E",
      ink: "#1C1917",
      muted: "#57534E",
      accent: "#B91C1C",
      chipBg: "#EBE3D5"
    },
    {
      id: "polaroid_film",
      free: false,
      nameKo: "폴라로이드 필름",
      nameEn: "Instant Film",
      bg: "#EDE9E2",
      cardBg: "#FFFFFF",
      border: "#334155",
      ink: "#1E293B",
      muted: "#64748B",
      accent: "#0F766E",
      chipBg: "#F1F5F9"
    }
  ];

  function hasPair(pairs, a, b) {
    for (var i = 0; i < pairs.length; i++) {
      if ((pairs[i][0] === a && pairs[i][1] === b) || (pairs[i][0] === b && pairs[i][1] === a)) {
        return true;
      }
    }
    return false;
  }

  function hasSameTrio(a, b) {
    if (a === b) return false;
    for (var i = 0; i < TRIO_GROUPS.length; i++) {
      var g = TRIO_GROUPS[i];
      if (g.indexOf(a) !== -1 && g.indexOf(b) !== -1) return true;
    }
    return false;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function sanitizeLabel(label, fallback) {
    var s = String(label || "").replace(/[<>]/g, "").trim();
    if (!s) return fallback || "Friend";
    return s.slice(0, 18);
  }

  function parseBirthInput(dateStr, timeStr, timeUnknown) {
    var parts = String(dateStr || "").split("-");
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (!y || !m || !d || y < 1920 || y > 2030 || m < 1 || m > 12 || d < 1 || d > 31) {
      throw new Error("invalid_birthdate");
    }
    var hour = 12;
    var minute = 0;
    var unknown = Boolean(timeUnknown) || !timeStr;
    if (!unknown) {
      var tp = String(timeStr).split(":");
      hour = parseInt(tp[0], 10);
      minute = parseInt(tp[1] || "0", 10);
      if (isNaN(hour) || hour < 0 || hour > 23) hour = 12;
      if (isNaN(minute) || minute < 0 || minute > 59) minute = 0;
    }
    return { year: y, month: m, day: d, hour: hour, minute: minute, hourUnknown: unknown };
  }

  function buildPersonProfile(input, label) {
    if (!ManseEngine || typeof ManseEngine.calculateChart !== "function") {
      throw new Error("engine_not_loaded");
    }
    var parsed = input && input.year
      ? {
          year: Number(input.year),
          month: Number(input.month),
          day: Number(input.day),
          hour: Number(input.hour || 12),
          minute: Number(input.minute || 0),
          hourUnknown: Boolean(input.hourUnknown)
        }
      : parseBirthInput(input.date, input.time, input.timeUnknown);

    var chart = ManseEngine.calculateChart({
      year: parsed.year,
      month: parsed.month,
      day: parsed.day,
      hour: parsed.hour,
      minute: parsed.minute,
      hourUnknown: parsed.hourUnknown,
      gender: "M",
      useTrueSolar: true
    });

    var dayStemIdx = chart.pillars.day.stemIdx;
    var dayBranchIdx = chart.pillars.day.branchIdx;
    var monthBranchIdx = chart.pillars.month.branchIdx;
    var yearBranchIdx = chart.pillars.year.branchIdx;
    var dayEl = chart.dayMaster.el;
    var luckyEl = (chart.yongsin && chart.yongsin.yongsinEl) || GEN_MAP[dayEl];
    var cautionEl = (chart.yongsin && chart.yongsin.gisinEl) || CTRL_MAP[dayEl];

    return {
      label: sanitizeLabel(label, "Me"),
      dayStemIdx: dayStemIdx,
      dayBranchIdx: dayBranchIdx,
      monthBranchIdx: monthBranchIdx,
      yearBranchIdx: yearBranchIdx,
      dayEl: dayEl,
      dayPol: chart.dayMaster.pol,
      elementPct: {
        목: Number(chart.elementPct["목"] || 0),
        화: Number(chart.elementPct["화"] || 0),
        토: Number(chart.elementPct["토"] || 0),
        금: Number(chart.elementPct["금"] || 0),
        수: Number(chart.elementPct["수"] || 0)
      },
      luckyEl: luckyEl,
      cautionEl: cautionEl,
      archetype: ARCHETYPES[dayStemIdx] || ARCHETYPES[0],
      hourUnknown: parsed.hourUnknown
    };
  }

  // UTF-8 safe Base64URL encoding/decoding (Node + Browser without external libs)
  function utf8ToBase64Url(str) {
    var utf8Bytes;
    if (typeof Buffer !== "undefined") {
      utf8Bytes = Buffer.from(str, "utf8");
      return utf8Bytes.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }
    var encoded = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (_m, p1) {
      return String.fromCharCode(parseInt(p1, 16));
    });
    return btoa(encoded).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToUtf8(token) {
    var b64 = String(token || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    if (typeof Buffer !== "undefined") {
      return Buffer.from(b64, "base64").toString("utf8");
    }
    var bin = atob(b64);
    var pct = "";
    for (var i = 0; i < bin.length; i++) {
      pct += "%" + ("00" + bin.charCodeAt(i).toString(16)).slice(-2);
    }
    return decodeURIComponent(pct);
  }

  // Compact non-PII summary serialization for #p1= invite links
  function encodePersonPayload(profile, meta) {
    var m = meta || {};
    var compact = [
      1,
      sanitizeLabel(profile.label, "Friend"),
      profile.dayStemIdx,
      profile.dayBranchIdx,
      profile.monthBranchIdx,
      profile.yearBranchIdx,
      ELEMENTS.indexOf(profile.luckyEl),
      ELEMENTS.indexOf(profile.cautionEl),
      profile.elementPct["목"],
      profile.elementPct["화"],
      profile.elementPct["토"],
      profile.elementPct["금"],
      profile.elementPct["수"],
      m.relationMode === "bestie" ? "b" : (m.relationMode === "work" ? "w" : "c"),
      m.lang === "en" ? "e" : "k"
    ];
    return utf8ToBase64Url(JSON.stringify(compact));
  }

  function decodePersonPayload(token) {
    try {
      var raw = base64UrlToUtf8(token);
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr) || arr[0] !== 1 || arr.length < 15) return null;
      var ds = clamp(parseInt(arr[2], 10) || 0, 0, 9);
      var db = clamp(parseInt(arr[3], 10) || 0, 0, 11);
      var mb = clamp(parseInt(arr[4], 10) || 0, 0, 11);
      var yb = clamp(parseInt(arr[5], 10) || 0, 0, 11);
      var lk = ELEMENTS[clamp(parseInt(arr[6], 10) || 0, 0, 4)];
      var ct = ELEMENTS[clamp(parseInt(arr[7], 10) || 0, 0, 4)];
      var arch = ARCHETYPES[ds] || ARCHETYPES[0];
      var modeCode = arr[13];
      var mode = modeCode === "b" ? "bestie" : (modeCode === "w" ? "work" : "couple");
      var lang = arr[14] === "e" ? "en" : "ko";
      return {
        profile: {
          label: sanitizeLabel(arr[1], "Friend"),
          dayStemIdx: ds,
          dayBranchIdx: db,
          monthBranchIdx: mb,
          yearBranchIdx: yb,
          dayEl: arch.el,
          dayPol: ds % 2 === 0 ? "양" : "음",
          elementPct: {
            목: clamp(parseInt(arr[8], 10) || 20, 0, 100),
            화: clamp(parseInt(arr[9], 10) || 20, 0, 100),
            토: clamp(parseInt(arr[10], 10) || 20, 0, 100),
            금: clamp(parseInt(arr[11], 10) || 20, 0, 100),
            수: clamp(parseInt(arr[12], 10) || 20, 0, 100)
          },
          luckyEl: lk,
          cautionEl: ct,
          archetype: arch,
          hourUnknown: true
        },
        relationMode: mode,
        lang: lang
      };
    } catch (_e) {
      return null;
    }
  }

  function buildTikiTakaBadges(pA, pB, mode, flags) {
    var badges = [];
    if (flags.magneticStem || flags.cozyBranch) {
      badges.push({
        ko: "자석 끌림 듀오",
        en: "Magnetic Vibe Duo",
        tone: "rose"
      });
    } else if (flags.sparkStem || flags.frictionBranch) {
      badges.push({
        ko: "밀당 스파크 시한폭탄",
        en: "High-Voltage Banter",
        tone: "amber"
      });
    } else {
      badges.push({
        ko: "안정적 롱런 케미",
        en: "Steady Long-Run Match",
        tone: "emerald"
      });
    }

    var pairKey = [pA.dayEl, pB.dayEl].sort().join("-");
    if (pairKey === "수-화") {
      badges.push({ ko: "불꽃 추진러 × 물방패 팩폭러", en: "Fire Driver × Cool Fact-Checker", tone: "sky" });
    } else if (pairKey === "금-목") {
      badges.push({ ko: "아이디어 뱅크 × 실행 마스터", en: "Idea Sprout × Crisp Finisher", tone: "emerald" });
    } else if (pairKey === "목-화") {
      badges.push({ ko: "텐션 폭발 무드메이커 콤비", en: "Nonstop Hype & Passion Combo", tone: "rose" });
    } else if (pairKey === "수-토" || pairKey === "금-토") {
      badges.push({ ko: "든든한 멘탈 지킴이 페어", en: "Calm Anchor & Smart Strategist", tone: "amber" });
    } else if (pA.dayEl === pB.dayEl) {
      badges.push({ ko: "말 안 해도 통하는 거울 쌍둥이", en: "Telepathic Mirror Twins", tone: "sky" });
    } else {
      badges.push({ ko: "서로 빈칸 채우는 퍼즐 콤비", en: "Missing-Piece Balance Duo", tone: "emerald" });
    }

    if (mode === "couple") {
      badges.push({
        ko: flags.mutualLucky ? "옆에 있으면 행운 충전 연인" : "설렘과 현실 밸런스 커플",
        en: flags.mutualLucky ? "Lucky-Energy Romance" : "Sweet & Real-Talk Couple",
        tone: "rose"
      });
    } else if (mode === "bestie") {
      badges.push({
        ko: flags.frictionBranch ? "티격태격 10년 지기 찐친" : "웃음벨 터지는 소울메이트",
        en: flags.frictionBranch ? "Roast-First Loyal Besties" : "Zero-Filter Laugh Soulmates",
        tone: "amber"
      });
    } else {
      badges.push({
        ko: "전생의 동업자 역할분담",
        en: "Co-Founder Role Synergy",
        tone: "slate"
      });
    }
    return badges;
  }

  function buildConflictAndCheats(pA, pB, mode, flags) {
    var elA = ELEMENT_META[pA.dayEl];
    var elB = ELEMENT_META[pB.dayEl];
    var modeWordKo = mode === "couple" ? "연애할 때" : (mode === "work" ? "함께 일할 때" : "놀고 수다 떨 때");
    var modeWordEn = mode === "couple" ? "dating" : (mode === "work" ? "working together" : "hanging out");

    var list = [
      {
        titleKo: "1. 속도 차이에서 오는 오해",
        titleEn: "1. Pacing Mismatch Trigger",
        triggerKo: pA.label + "(" + elA.ko + ")와 " + pB.label + "(" + elB.ko + ")는 " + modeWordKo + " 결정 템포가 달라 한쪽은 답답하고 한쪽은 급하게 느낄 수 있어요.",
        triggerEn: pA.label + " (" + elA.en + ") and " + pB.label + " (" + elB.en + ") naturally move at different speeds while " + modeWordEn + ".",
        cheatKo: "화해 치트키: 결론부터 재촉하지 말고 '오늘 밤 9시까지만 생각해 보자'처럼 타임아웃 시간을 먼저 정하세요.",
        cheatEn: "Cheat Key: Set a calm decision window (e.g., 'Let's revisit at 9 PM') instead of rushing an instant yes."
      },
      {
        titleKo: "2. 팩폭 vs 감성 온도차 포인트",
        titleEn: "2. Direct Fact vs. Mood Gap",
        triggerKo: flags.sparkStem || flags.frictionBranch
          ? "서로 솔직함이 강점이라 농담이나 피드백이 가끔 직구로 꽂혀 티키타카 긴장 포인트가 생기기 쉬워요."
          : "서로 배려하려다 본심을 미루는 순간 작은 서운함이 조용히 쌓일 수 있어요.",
        triggerEn: flags.sparkStem || flags.frictionBranch
          ? "Both bring strong honesty, so playful jokes or blunt feedback can occasionally sting in the moment."
          : "Trying too hard to keep the peace can leave small unspoken wishes unaddressed.",
        cheatKo: "화해 치트키: 서운할 땐 '너 때문이야' 대신 '나는 지금 이런 기분이야' 한 문장으로 30초 안에 쿨하게 풀기!",
        cheatEn: "Cheat Key: Swap 'You always...' for 'Right now I feel...' and clear the air within 30 seconds."
      },
      {
        titleKo: "3. 피곤해지는 과열 에너지 관리",
        titleEn: "3. Avoiding Overheat Burnout",
        triggerKo: "두 사람 모두 " + ELEMENT_META[pA.cautionEl].ko + "·" + ELEMENT_META[pB.cautionEl].ko + " 과열 신호가 겹치는 날엔 사소한 메뉴 선정이나 일정 변경에도 예민해집니다.",
        triggerEn: "When busy weeks trigger too much " + ELEMENT_META[pA.cautionEl].en + "/" + ELEMENT_META[pB.cautionEl].en + " stress, small plans can feel heavy.",
        cheatKo: "화해 치트키: 두 사람의 행운 에너지인 '" + ELEMENT_META[pA.luckyEl].ko + "·" + ELEMENT_META[pB.luckyEl].ko + "' 무드(산책·카페·맛집)로 분위기부터 환기하세요.",
        cheatEn: "Cheat Key: Reset the mood with your shared lucky vibe (" + ELEMENT_META[pA.luckyEl].en + " & " + ELEMENT_META[pB.luckyEl].en + ")—a quick walk or cozy café."
      }
    ];
    return list;
  }

  function buildMonthlyFlow(pA, pB) {
    // Solar month branch sequence: Feb(2=인) .. Dec(0=자) .. Jan(1=축)
    // Present cleanly as 2026-01 .. 2027-12 (24 months)
    var years = [
      { year: 2026, stemIdx: 2, branchIdx: 6, tagKo: "2026 에너지(활력·추진)", tagEn: "2026 High-Spark Year" },
      { year: 2027, stemIdx: 3, branchIdx: 7, tagKo: "2027 에너지(감성·결실)", tagEn: "2027 Warm-Bond Year" }
    ];
    var monthBranches = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0];
    var monthEls = ["토", "목", "목", "토", "화", "화", "토", "금", "금", "토", "수", "수"];
    var rows = [];

    for (var yi = 0; yi < years.length; yi++) {
      var yr = years[yi];
      for (var m = 1; m <= 12; m++) {
        var mb = monthBranches[m - 1];
        var mel = monthEls[m - 1];
        var mScore = 70;
        if (mel === pA.luckyEl || mel === pB.luckyEl) mScore += 14;
        if (hasPair(COZY_BRANCHES, mb, pA.dayBranchIdx) || hasPair(COZY_BRANCHES, mb, pB.dayBranchIdx)) mScore += 9;
        if (hasPair(FRICTION_BRANCHES, mb, pA.dayBranchIdx) || hasPair(FRICTION_BRANCHES, mb, pB.dayBranchIdx)) mScore -= 8;
        if (mel === pA.cautionEl && mel === pB.cautionEl) mScore -= 7;
        mScore = clamp(mScore + ((yr.year === 2026 ? 2 : 3) + (m % 3)), 56, 98);

        var kwKo = "무난한 호흡";
        var kwEn = "Steady Flow";
        var tipKo = "일상 루틴을 가볍게 공유하기 좋은 달";
        var tipEn = "Great month for relaxed everyday routines.";
        if (mScore >= 86) {
          kwKo = "초고속 케미 부스터";
          kwEn = "Peak Chemistry Peak";
          tipKo = "여행·공동 프로젝트·고백 등 함께 움직이면 시너지 폭발!";
          tipEn = "Ideal timing for trips, big plans, or heartfelt milestones.";
        } else if (mScore >= 76) {
          kwKo = "다정한 티키타카";
          kwEn = "Warm Sync";
          tipKo = "대화가 술술 풀리고 웃을 일이 늘어나는 시기";
          tipEn = "Conversations flow naturally with extra shared laughs.";
        } else if (mScore <= 65) {
          kwKo = "여유 템포 조절";
          kwEn = "Gentle Pace";
          tipKo = "서로 개인 시간을 조금 더 존중하면 오해 0%";
          tipEn = "Give each other breathing room on busy weeks for zero friction.";
        }
        rows.push({
          ym: yr.year + "-" + String(m).padStart(2, "0"),
          year: yr.year,
          month: m,
          score: mScore,
          element: mel,
          kwKo: kwKo,
          kwEn: kwEn,
          tipKo: tipKo,
          tipEn: tipEn
        });
      }
    }
    return rows;
  }

  function calculateChemistry(personA, personB, options) {
    var opts = options || {};
    var mode = opts.relationMode || "couple";
    var magneticStem = hasPair(MAGNETIC_STEMS, personA.dayStemIdx, personB.dayStemIdx);
    var sparkStem = hasPair(SPARK_STEMS, personA.dayStemIdx, personB.dayStemIdx);
    var cozyBranch = hasPair(COZY_BRANCHES, personA.dayBranchIdx, personB.dayBranchIdx);
    var frictionBranch = hasPair(FRICTION_BRANCHES, personA.dayBranchIdx, personB.dayBranchIdx);
    var trioBranch = hasSameTrio(personA.dayBranchIdx, personB.dayBranchIdx);

    var mutualGen = GEN_MAP[personA.dayEl] === personB.dayEl || GEN_MAP[personB.dayEl] === personA.dayEl;
    var sameEl = personA.dayEl === personB.dayEl;
    var aNeedsB = personA.luckyEl === personB.dayEl || (personB.elementPct[personA.luckyEl] || 0) >= 25;
    var bNeedsA = personB.luckyEl === personA.dayEl || (personA.elementPct[personB.luckyEl] || 0) >= 25;
    var mutualLucky = aNeedsB && bNeedsA;

    var score = 64;
    if (magneticStem) score += mode === "couple" ? 17 : 14;
    if (sparkStem) score -= 5;
    if (cozyBranch) score += 12;
    if (trioBranch) score += 8;
    if (frictionBranch) score -= 7;
    if (mutualGen) score += 9;
    if (sameEl) score += mode === "bestie" ? 9 : 5;
    if (aNeedsB) score += 6;
    if (bNeedsA) score += 6;
    if (mode === "work" && ((personA.dayEl === "목" && personB.dayEl === "금") || (personA.dayEl === "금" && personB.dayEl === "목") || mutualGen)) {
      score += 5;
    }
    score = clamp(Math.round(score), 48, 99);

    var flags = {
      magneticStem: magneticStem,
      sparkStem: sparkStem,
      cozyBranch: cozyBranch,
      frictionBranch: frictionBranch,
      trioBranch: trioBranch,
      mutualGen: mutualGen,
      mutualLucky: mutualLucky
    };

    var verdictKo = score >= 88 ? "환상의 자석 케미" : (score >= 76 ? "오래 가는 찰떡 호흡" : (score >= 64 ? "밀당이 매력인 스파크 케미" : "다름이 무기인 반전 조합"));
    var verdictEn = score >= 88 ? "Magnetic Soul Match" : (score >= 76 ? "Natural Long-Run Sync" : (score >= 64 ? "Playful Spark & Banter" : "Opposites-Attract Duo"));

    var elA = ELEMENT_META[personA.dayEl];
    var elB = ELEMENT_META[personB.dayEl];
    var storyKo = [
      personA.label + "님의 기본 에너지는 '" + elA.ko + "(" + personA.archetype.shortKo + ")', " + personB.label + "님은 '" + elB.ko + "(" + personB.archetype.shortKo + ")' 성향이에요.",
      magneticStem || cozyBranch
        ? "타고난 기질 사이에 자석처럼 끌어당기는 포인트가 강해 첫 만남부터 대화가 편하게 이어집니다."
        : (mutualGen ? "한 사람이 아이디어를 내면 다른 한 사람이 현실로 키워주는 상생 시너지가 뛰어납니다." : "서로 다른 시선 덕분에 혼자일 때 못 보던 해답을 같이 찾아내는 콤비예요."),
      "두 분 모두에게 기분 좋은 행운 에너지는 '" + ELEMENT_META[personA.luckyEl].ko + "' & '" + ELEMENT_META[personB.luckyEl].ko + "' 무드입니다."
    ];
    var storyEn = [
      personA.label + " carries " + elA.en + " (" + personA.archetype.shortEn + ") energy while " + personB.label + " brings " + elB.en + " (" + personB.archetype.shortEn + ").",
      magneticStem || cozyBranch
        ? "Your core temperaments share a natural magnetic pull, making conversations click fast."
        : (mutualGen ? "One naturally sparks ideas while the other grounds and amplifies them into results." : "Your contrasting perspectives help you spot blind spots neither could catch alone."),
      "Your shared balancing mood leans toward " + ELEMENT_META[personA.luckyEl].en + " & " + ELEMENT_META[personB.luckyEl].en + " vibes."
    ];

    var vibeTags = [];
    if (personA.dayEl === "화" || personB.dayEl === "화" || personA.dayEl === "목" || personB.dayEl === "목") {
      vibeTags.push("active_spark");
    }
    if (mode === "couple" || mode === "bestie") vibeTags.push("story_warmth");
    if (personA.dayEl === "수" || personB.dayEl === "수" || personA.dayEl === "금" || personB.dayEl === "금" || mode === "work") {
      vibeTags.push("deep_talk");
    }
    vibeTags.push("k_culture");

    return {
      score: score,
      relationMode: mode,
      personA: personA,
      personB: personB,
      flags: flags,
      verdict: { ko: verdictKo, en: verdictEn },
      tikiTakaBadges: buildTikiTakaBadges(personA, personB, mode, flags),
      storyLines: { ko: storyKo, en: storyEn },
      conflictTriggers: buildConflictAndCheats(personA, personB, mode, flags),
      monthlyFlow: buildMonthlyFlow(personA, personB),
      vibeTags: vibeTags
    };
  }

  function calculateGroupMatrix(members, options) {
    var list = (members || []).slice(0, 12);
    var n = list.length;
    var matrix = [];
    var bestPair = null;
    var spicyPair = null;

    for (var i = 0; i < n; i++) {
      matrix[i] = [];
      for (var j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = null;
        } else if (j < i) {
          matrix[i][j] = matrix[j][i];
        } else {
          var res = calculateChemistry(list[i], list[j], options);
          matrix[i][j] = res.score;
          if (!bestPair || res.score > bestPair.score) {
            bestPair = { i: i, j: j, a: list[i].label, b: list[j].label, score: res.score, badge: res.tikiTakaBadges[0] };
          }
          if (!spicyPair || res.score < spicyPair.score) {
            spicyPair = { i: i, j: j, a: list[i].label, b: list[j].label, score: res.score, badge: res.tikiTakaBadges[0] };
          }
        }
      }
    }

    // Exact maximum-weight 2-person pairing via bitmask DP for n <= 12
    var optimalPairs = [];
    if (n >= 2) {
      var fullMask = (1 << n) - 1;
      var memo = {};
      var choice = {};
      function solve(mask) {
        if (mask === 0) return 0;
        if (memo[mask] !== undefined) return memo[mask];
        var first = 0;
        while ((mask & (1 << first)) === 0) first++;
        var rem = mask ^ (1 << first);
        // If odd number of remaining nodes, allow leaving first unpaired as fallback
        var bestVal = -1;
        var bestPick = -1;
        var pop = 0;
        for (var k = 0; k < n; k++) if (mask & (1 << k)) pop++;
        if (pop % 2 === 1) {
          bestVal = solve(rem);
          bestPick = -2;
        }
        for (var second = first + 1; second < n; second++) {
          if ((rem & (1 << second)) !== 0) {
            var val = (matrix[first][second] || 0) + solve(rem ^ (1 << second));
            if (val > bestVal) {
              bestVal = val;
              bestPick = second;
            }
          }
        }
        memo[mask] = bestVal;
        choice[mask] = [first, bestPick];
        return bestVal;
      }
      solve(fullMask);
      var cur = fullMask;
      while (cur > 0) {
        var ch = choice[cur];
        if (!ch) break;
        var u = ch[0];
        var v = ch[1];
        if (v === -2) {
          optimalPairs.push({ a: list[u].label, b: null, score: null });
          cur = cur ^ (1 << u);
        } else if (v >= 0) {
          optimalPairs.push({ a: list[u].label, b: list[v].label, score: matrix[u][v] });
          cur = cur ^ (1 << u) ^ (1 << v);
        } else {
          break;
        }
      }
    }

    return {
      members: list,
      matrix: matrix,
      bestPair: bestPair,
      spicyPair: spicyPair,
      optimalPairs: optimalPairs
    };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || "").split(" ");
    var lines = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      var test = cur ? cur + " " + word : word;
      if (ctx.measureText(test).width <= maxWidth) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        if (ctx.measureText(word).width <= maxWidth) {
          cur = word;
        } else {
          // Character-level fallback for unbroken long tokens
          var chunk = "";
          for (var c = 0; c < word.length; c++) {
            var nextChunk = chunk + word[c];
            if (ctx.measureText(nextChunk).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = word[c];
            } else {
              chunk = nextChunk;
            }
          }
          cur = chunk;
        }
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function getThemeById(themeId) {
    for (var i = 0; i < CARD_THEMES.length; i++) {
      if (CARD_THEMES[i].id === themeId) return CARD_THEMES[i];
    }
    return CARD_THEMES[0];
  }

  function renderChemistryCardCanvas(canvas, result, themeId, lang, customNote) {
    if (!canvas || !result) return null;
    var W = 1080;
    var H = 1920;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var isKo = lang !== "en";
    var theme = getThemeById(themeId);
    var pA = result.personA;
    var pB = result.personB;
    var elA = ELEMENT_META[pA.dayEl];
    var elB = ELEMENT_META[pB.dayEl];

    // Background fill
    if (theme.id === "neon_y2k") {
      var grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#E0F2FE");
      grad.addColorStop(0.5, "#FDF2F8");
      grad.addColorStop(1, "#FEF9C3");
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = theme.bg;
    }
    ctx.fillRect(0, 0, W, H);

    // Subtle hanji texture strokes
    if (theme.id === "warm_hanji") {
      ctx.strokeStyle = "rgba(120, 113, 108, 0.08)";
      ctx.lineWidth = 2;
      for (var t = 0; t < 40; t++) {
        ctx.beginPath();
        ctx.moveTo((t * 97) % W, (t * 173) % H);
        ctx.lineTo(((t * 97) % W) + 90, ((t * 173) % H) + 12);
        ctx.stroke();
      }
    }

    // Outer receipt / 4-cut frame
    var padX = 64;
    var frameX = padX;
    var frameY = 72;
    var frameW = W - padX * 2;
    var frameH = H - 144;

    ctx.fillStyle = theme.cardBg;
    roundRectPath(ctx, frameX, frameY, frameW, frameH, 32);
    ctx.fill();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = theme.id === "retro_tarot" ? 6 : 3;
    ctx.stroke();

    if (theme.id === "retro_tarot") {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      roundRectPath(ctx, frameX + 16, frameY + 16, frameW - 32, frameH - 32, 24);
      ctx.stroke();
    }

    var innerX = frameX + 52;
    var innerW = frameW - 104;
    var y = frameY + 68;

    // CUT 1: Header Receipt Strip
    ctx.fillStyle = theme.chipBg;
    roundRectPath(ctx, innerX, y, innerW, 88, 16);
    ctx.fill();

    ctx.fillStyle = theme.ink;
    ctx.font = "800 28px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("CHEMISAJU · 4-CUT RECEIPT", innerX + 26, y + 54);

    var modeLabel = result.relationMode === "bestie"
      ? (isKo ? "🍻 찐친 케미" : "🍻 BESTIE")
      : (result.relationMode === "work" ? (isKo ? "💼 파트너 케미" : "💼 PARTNER") : (isKo ? "💘 커플 케미" : "💘 COUPLE"));
    ctx.fillStyle = theme.accent;
    ctx.font = "800 26px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(modeLabel, innerX + innerW - 26, y + 54);
    ctx.textAlign = "left";

    y += 132;

    // Couple/Pair Names & Score Hero
    ctx.fillStyle = theme.muted;
    ctx.font = "700 28px sans-serif";
    ctx.fillText(pA.label + " (" + (isKo ? elA.ko : elA.en) + ")  ×  " + pB.label + " (" + (isKo ? elB.ko : elB.en) + ")", innerX, y, innerW);

    y += 116;
    ctx.fillStyle = theme.ink;
    ctx.font = "900 132px sans-serif";
    ctx.fillText(String(result.score), innerX, y);
    var scoreNumW = ctx.measureText(String(result.score)).width;
    ctx.fillStyle = theme.muted;
    ctx.font = "700 44px sans-serif";
    ctx.fillText("/ 100", innerX + scoreNumW + 18, y - 14);

    y += 54;
    ctx.fillStyle = theme.accent;
    ctx.font = "800 38px sans-serif";
    ctx.fillText(isKo ? result.verdict.ko : result.verdict.en, innerX, y, innerW);

    y += 42;
    // Dashed receipt divider
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(innerX, y);
    ctx.lineTo(innerX + innerW, y);
    ctx.stroke();
    ctx.setLineDash([]);

    // CUT 2: Two-Person Five-Elements Aura Bars
    y += 58;
    ctx.fillStyle = theme.ink;
    ctx.font = "800 30px sans-serif";
    ctx.fillText(isKo ? "두 사람의 오행 에너지 밸런스" : "FIVE-ELEMENTS ENERGY BALANCE", innerX, y);
    y += 46;

    for (var ei = 0; ei < ELEMENTS.length; ei++) {
      var el = ELEMENTS[ei];
      var meta = ELEMENT_META[el];
      var pctA = pA.elementPct[el] || 0;
      var pctB = pB.elementPct[el] || 0;

      ctx.fillStyle = theme.ink;
      ctx.font = "700 25px sans-serif";
      ctx.fillText(meta.emoji + " " + (isKo ? meta.ko : meta.en), innerX, y + 24);

      var barX = innerX + 170;
      var barW = innerW - 310;
      var avgPct = clamp(Math.round((pctA + pctB) / 2), 6, 100);

      ctx.fillStyle = "#F1F5F9";
      roundRectPath(ctx, barX, y, barW, 30, 15);
      ctx.fill();

      ctx.fillStyle = meta.color;
      roundRectPath(ctx, barX, y, Math.max(24, Math.round((barW * avgPct) / 100)), 30, 15);
      ctx.fill();

      ctx.fillStyle = theme.muted;
      ctx.font = "700 22px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(pctA + "% / " + pctB + "%", innerX + innerW, y + 23);
      ctx.textAlign = "left";

      y += 54;
    }

    y += 22;
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(innerX, y);
    ctx.lineTo(innerX + innerW, y);
    ctx.stroke();
    ctx.setLineDash([]);

    // CUT 3: Tiki-Taka Role Stamp & 2-Line Highlight
    y += 62;
    ctx.fillStyle = theme.ink;
    ctx.font = "800 30px sans-serif";
    ctx.fillText(isKo ? "티키타카 역할 배지" : "TIKI-TAKA ROLE STAMP", innerX, y);
    y += 38;

    for (var bi = 0; bi < result.tikiTakaBadges.length; bi++) {
      var bdg = result.tikiTakaBadges[bi];
      var bText = isKo ? bdg.ko : bdg.en;
      ctx.fillStyle = theme.chipBg;
      roundRectPath(ctx, innerX, y, innerW, 66, 16);
      ctx.fill();
      ctx.fillStyle = theme.ink;
      ctx.font = "800 28px sans-serif";
      ctx.fillText("✦ " + bText, innerX + 24, y + 43, innerW - 48);
      y += 82;
    }

    y += 18;
    var quoteBoxH = 220;
    ctx.fillStyle = theme.chipBg;
    roundRectPath(ctx, innerX, y, innerW, quoteBoxH, 20);
    ctx.fill();

    ctx.fillStyle = theme.ink;
    ctx.font = "600 26px sans-serif";
    var storyTxt = (isKo ? result.storyLines.ko[1] : result.storyLines.en[1]) || "";
    var lines = wrapLines(ctx, storyTxt, innerW - 48).slice(0, 4);
    var ly = y + 54;
    for (var li = 0; li < lines.length; li++) {
      ctx.fillText(lines[li], innerX + 24, ly, innerW - 48);
      ly += 42;
    }

    y += quoteBoxH + 30;
    if (customNote && String(customNote).trim()) {
      ctx.fillStyle = theme.accent;
      ctx.font = "700 26px sans-serif";
      ctx.fillText("♥ " + String(customNote).trim().slice(0, 42), innerX, y + 18, innerW);
    }

    // CUT 4: Receipt Barcode & Organic K-Factor URL Watermark
    var footY = frameY + frameH - 180;
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(innerX, footY);
    ctx.lineTo(innerX + innerW, footY);
    ctx.stroke();
    ctx.setLineDash([]);

    var barTop = footY + 30;
    ctx.fillStyle = theme.ink;
    var bx = innerX;
    for (var k = 0; k < 56; k++) {
      var w = ((result.score + k * 7) % 4 === 0) ? 9 : (((k + result.personA.dayStemIdx) % 3 === 0) ? 6 : 3);
      if (bx + w < innerX + innerW) {
        ctx.fillRect(bx, barTop, w, 54);
      }
      bx += w + ((k % 2 === 0) ? 7 : 5);
    }

    ctx.fillStyle = theme.muted;
    ctx.font = "700 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("leonard1021-bot.github.io/chemisaju", W / 2, barTop + 98);
    ctx.textAlign = "left";

    return canvas;
  }

  return {
    ELEMENTS: ELEMENTS,
    ELEMENT_META: ELEMENT_META,
    ARCHETYPES: ARCHETYPES,
    CARD_THEMES: CARD_THEMES,
    parseBirthInput: parseBirthInput,
    buildPersonProfile: buildPersonProfile,
    encodePersonPayload: encodePersonPayload,
    decodePersonPayload: decodePersonPayload,
    calculateChemistry: calculateChemistry,
    calculateGroupMatrix: calculateGroupMatrix,
    renderChemistryCardCanvas: renderChemistryCardCanvas
  };
});
