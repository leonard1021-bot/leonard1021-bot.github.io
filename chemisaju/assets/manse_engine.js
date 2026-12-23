(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ManseEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var STEMS = [
    { ko: "갑", hanja: "甲", el: "목", elHanja: "木", pol: "양" },
    { ko: "을", hanja: "乙", el: "목", elHanja: "木", pol: "음" },
    { ko: "병", hanja: "丙", el: "화", elHanja: "火", pol: "양" },
    { ko: "정", hanja: "丁", el: "화", elHanja: "火", pol: "음" },
    { ko: "무", hanja: "戊", el: "토", elHanja: "土", pol: "양" },
    { ko: "기", hanja: "己", el: "토", elHanja: "土", pol: "음" },
    { ko: "경", hanja: "庚", el: "금", elHanja: "金", pol: "양" },
    { ko: "신", hanja: "辛", el: "금", elHanja: "金", pol: "음" },
    { ko: "임", hanja: "壬", el: "수", elHanja: "水", pol: "양" },
    { ko: "계", hanja: "癸", el: "수", elHanja: "水", pol: "음" },
  ];

  var BRANCHES = [
    { ko: "자", hanja: "子", el: "수", elHanja: "水", pol: "양", animal: "쥐", jijanggan: ["임", "계"] },
    { ko: "축", hanja: "丑", el: "토", elHanja: "土", pol: "음", animal: "소", jijanggan: ["계", "신", "기"] },
    { ko: "인", hanja: "寅", el: "목", elHanja: "木", pol: "양", animal: "호랑이", jijanggan: ["무", "병", "갑"] },
    { ko: "묘", hanja: "卯", el: "목", elHanja: "木", pol: "음", animal: "토끼", jijanggan: ["갑", "을"] },
    { ko: "진", hanja: "辰", el: "토", elHanja: "土", pol: "양", animal: "용", jijanggan: ["을", "계", "무"] },
    { ko: "사", hanja: "巳", el: "화", elHanja: "火", pol: "음", animal: "뱀", jijanggan: ["무", "경", "병"] },
    { ko: "오", hanja: "午", el: "화", elHanja: "火", pol: "양", animal: "말", jijanggan: ["병", "기", "정"] },
    { ko: "미", hanja: "未", el: "토", elHanja: "土", pol: "음", animal: "양", jijanggan: ["정", "을", "기"] },
    { ko: "신", hanja: "申", el: "금", elHanja: "金", pol: "양", animal: "원숭이", jijanggan: ["무", "임", "경"] },
    { ko: "유", hanja: "酉", el: "금", elHanja: "金", pol: "음", animal: "닭", jijanggan: ["경", "신"] },
    { ko: "술", hanja: "戌", el: "토", elHanja: "土", pol: "양", animal: "개", jijanggan: ["신", "정", "무"] },
    { ko: "해", hanja: "亥", el: "수", elHanja: "水", pol: "음", animal: "돼지", jijanggan: ["무", "갑", "임"] },
  ];

  var ELEMENTS = ["목", "화", "토", "금", "수"];
  var EL_HANJA = { 목: "木", 화: "火", 토: "土", 금: "金", 수: "水" };
  var EL_COLOR = { 목: "청색/나무", 화: "적색/태양", 토: "황색/대지", 금: "백색/보석", 수: "흑색/바다" };
  var GEN_MAP = { 목: "화", 화: "토", 토: "금", 금: "수", 수: "목" };
  var CTRL_MAP = { 목: "토", 토: "수", 수: "화", 화: "금", 금: "목" };

  var JEOLGI_TERMS = [
    { name: "소한(小寒)", lon: 285, branchIdx: 1 },
    { name: "입춘(立春)", lon: 315, branchIdx: 2 },
    { name: "경칩(驚蟄)", lon: 345, branchIdx: 3 },
    { name: "청명(淸明)", lon: 15, branchIdx: 4 },
    { name: "입하(立夏)", lon: 45, branchIdx: 5 },
    { name: "망종(芒種)", lon: 75, branchIdx: 6 },
    { name: "소서(小暑)", lon: 105, branchIdx: 7 },
    { name: "입추(立秋)", lon: 135, branchIdx: 8 },
    { name: "백로(白露)", lon: 165, branchIdx: 9 },
    { name: "한로(寒露)", lon: 195, branchIdx: 10 },
    { name: "입동(立冬)", lon: 225, branchIdx: 11 },
    { name: "대설(大雪)", lon: 255, branchIdx: 0 },
  ];

  var UNSEONG_NAMES = ["장생(長生)", "목욕(沐浴)", "관대(冠帶)", "건록(建祿)", "제왕(帝旺)", "쇠(衰)", "병(病)", "사(死)", "묘(墓)", "절(絕)", "태(胎)", "양(養)"];
  var JANGSAENG_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // 해, 오, 인, 유, 인, 유, 사, 자, 신, 묘

  var STEM_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  var STEM_HAP = [
    [0, 5, "토(土)"],
    [1, 6, "금(金)"],
    [2, 7, "수(水)"],
    [3, 8, "목(木)"],
    [4, 9, "화(火)"],
  ];
  var BRANCH_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];
  var BRANCH_YUKHAP = [
    [0, 1, "토(土)"],
    [2, 11, "목(木)"],
    [3, 10, "화(火)"],
    [4, 9, "금(金)"],
    [5, 8, "수(水)"],
    [6, 7, "화/토(火土)"],
  ];
  var BRANCH_HYUNG = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]];

  function normDeg(d) {
    var x = d % 360;
    return x < 0 ? x + 360 : x;
  }

  function toUtcMsFromKst(year, month, day, hour, minute) {
    return Date.UTC(year, month - 1, day, hour - 9, minute, 0, 0);
  }

  function julianDayFromUtcMs(utcMs) {
    return utcMs / 86400000 + 2440587.5;
  }

  function solarLongitudeDeg(utcMs) {
    var jd = julianDayFromUtcMs(utcMs);
    var t = (jd - 2451545.0) / 36525.0;
    var l0 = normDeg(280.46646 + 36000.76983 * t + 0.0003032 * t * t);
    var m = normDeg(357.52911 + 35999.05029 * t - 0.0001537 * t * t);
    var mRad = (m * Math.PI) / 180;
    var c =
      (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(mRad) +
      (0.019993 - 0.000101 * t) * Math.sin(2 * mRad) +
      0.000289 * Math.sin(3 * mRad);
    var trueLon = l0 + c;
    var omega = ((125.04 - 1934.136 * t) * Math.PI) / 180;
    var appLon = trueLon - 0.00569 - 0.00478 * Math.sin(omega);
    return normDeg(appLon);
  }

  function findTermCrossingUtcMs(approxUtcMs, targetLon) {
    var t = approxUtcMs;
    for (var i = 0; i < 8; i++) {
      var lon = solarLongitudeDeg(t);
      var diff = targetLon - lon;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      t += (diff / 0.985647) * 86400000;
    }
    return t;
  }

  function getIpchunUtcMs(year) {
    var approx = Date.UTC(year, 1, 4, 0, 0, 0);
    return findTermCrossingUtcMs(approx, 315);
  }

  function getSolarMonthInfo(utcMs, year) {
    var terms = [];
    var anchors = [
      { y: year - 1, m: 12, d: 7, lon: 255, b: 0, name: "대설(大雪)" },
      { y: year, m: 1, d: 6, lon: 285, b: 1, name: "소한(小寒)" },
      { y: year, m: 2, d: 4, lon: 315, b: 2, name: "입춘(立春)" },
      { y: year, m: 3, d: 6, lon: 345, b: 3, name: "경칩(驚蟄)" },
      { y: year, m: 4, d: 5, lon: 15, b: 4, name: "청명(淸明)" },
      { y: year, m: 5, d: 6, lon: 45, b: 5, name: "입하(立夏)" },
      { y: year, m: 6, d: 6, lon: 75, b: 6, name: "망종(芒種)" },
      { y: year, m: 7, d: 7, lon: 105, b: 7, name: "소서(小暑)" },
      { y: year, m: 8, d: 8, lon: 135, b: 8, name: "입추(立秋)" },
      { y: year, m: 9, d: 8, lon: 165, b: 9, name: "백로(白露)" },
      { y: year, m: 10, d: 8, lon: 195, b: 10, name: "한로(寒露)" },
      { y: year, m: 11, d: 7, lon: 225, b: 11, name: "입동(立冬)" },
      { y: year, m: 12, d: 7, lon: 255, b: 0, name: "대설(大雪)" },
      { y: year + 1, m: 1, d: 6, lon: 285, b: 1, name: "소한(小寒)" },
    ];
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      terms.push({
        utcMs: findTermCrossingUtcMs(Date.UTC(a.y, a.m - 1, a.d, 0, 0, 0), a.lon),
        branchIdx: a.b,
        name: a.name,
      });
    }
    var curIdx = 0;
    for (var j = 0; j < terms.length; j++) {
      if (utcMs >= terms[j].utcMs) {
        curIdx = j;
      }
    }
    var currentTerm = terms[curIdx];
    var nextTerm = terms[Math.min(curIdx + 1, terms.length - 1)];
    return {
      branchIdx: currentTerm.branchIdx,
      currentTerm: currentTerm,
      nextTerm: nextTerm,
    };
  }

  function makePillar(stemIdx, branchIdx) {
    var s = ((stemIdx % 10) + 10) % 10;
    var b = ((branchIdx % 12) + 12) % 12;
    return {
      stemIdx: s,
      branchIdx: b,
      stem: STEMS[s],
      branch: BRANCHES[b],
      ko: STEMS[s].ko + BRANCHES[b].ko,
      hanja: STEMS[s].hanja + BRANCHES[b].hanja,
    };
  }

  function getStemIndexByKo(ko) {
    for (var i = 0; i < STEMS.length; i++) {
      if (STEMS[i].ko === ko) return i;
    }
    return 0;
  }

  function getTenGod(dayStemIdx, targetStemIdx) {
    var dm = STEMS[dayStemIdx];
    var tg = STEMS[targetStemIdx];
    var samePol = dm.pol === tg.pol;
    if (dm.el === tg.el) return samePol ? "비견(比肩)" : "겁재(劫財)";
    if (GEN_MAP[dm.el] === tg.el) return samePol ? "식신(食神)" : "상관(傷官)";
    if (CTRL_MAP[dm.el] === tg.el) return samePol ? "편재(偏財)" : "정재(正財)";
    if (CTRL_MAP[tg.el] === dm.el) return samePol ? "편관(偏官)" : "정관(正官)";
    if (GEN_MAP[tg.el] === dm.el) return samePol ? "편인(偏印)" : "정인(正印)";
    return "비견(比肩)";
  }

  function getTenGodShort(full) {
    return full.split("(")[0];
  }

  function getUnseong(dayStemIdx, branchIdx) {
    var dm = STEMS[dayStemIdx];
    var start = JANGSAENG_START[dayStemIdx];
    var step = dm.pol === "양" ? (branchIdx - start + 12) % 12 : (start - branchIdx + 12) % 12;
    return UNSEONG_NAMES[step];
  }

  function getHourBranchIndex(hour, minute) {
    var totalMin = hour * 60 + minute;
    if (totalMin >= 23 * 60 || totalMin < 60) return 0; // 자시
    return Math.floor((totalMin + 60) / 120);
  }

  function computeInteractions(pillars) {
    var stems = pillars.map(function (p) { return p ? p.stemIdx : null; }).filter(function (x) { return x !== null; });
    var branches = pillars.map(function (p) { return p ? p.branchIdx : null; }).filter(function (x) { return x !== null; });
    var labels = ["년", "월", "일", "시"];
    var stemRelations = [];
    var branchRelations = [];

    for (var i = 0; i < stems.length; i++) {
      for (var j = i + 1; j < stems.length; j++) {
        var a = stems[i];
        var b = stems[j];
        for (var k = 0; k < STEM_HAP.length; k++) {
          if ((a === STEM_HAP[k][0] && b === STEM_HAP[k][1]) || (b === STEM_HAP[k][0] && a === STEM_HAP[k][1])) {
            stemRelations.push(labels[i] + "·" + labels[j] + " " + STEMS[a].ko + STEMS[b].ko + "합(" + STEM_HAP[k][2] + ")");
          }
        }
        for (var c = 0; c < STEM_CHUNG.length; c++) {
          if ((a === STEM_CHUNG[c][0] && b === STEM_CHUNG[c][1]) || (b === STEM_CHUNG[c][0] && a === STEM_CHUNG[c][1])) {
            stemRelations.push(labels[i] + "·" + labels[j] + " " + STEMS[a].ko + STEMS[b].ko + "충(沖)");
          }
        }
      }
    }

    for (var m = 0; m < branches.length; m++) {
      for (var n = m + 1; n < branches.length; n++) {
        var ba = branches[m];
        var bb = branches[n];
        for (var h = 0; h < BRANCH_YUKHAP.length; h++) {
          if ((ba === BRANCH_YUKHAP[h][0] && bb === BRANCH_YUKHAP[h][1]) || (bb === BRANCH_YUKHAP[h][0] && ba === BRANCH_YUKHAP[h][1])) {
            branchRelations.push(labels[m] + "·" + labels[n] + " " + BRANCHES[ba].ko + BRANCHES[bb].ko + "육합(" + BRANCH_YUKHAP[h][2] + ")");
          }
        }
        for (var bc = 0; bc < BRANCH_CHUNG.length; bc++) {
          if ((ba === BRANCH_CHUNG[bc][0] && bb === BRANCH_CHUNG[bc][1]) || (bb === BRANCH_CHUNG[bc][0] && ba === BRANCH_CHUNG[bc][1])) {
            branchRelations.push(labels[m] + "·" + labels[n] + " " + BRANCHES[ba].ko + BRANCHES[bb].ko + "충(沖)");
          }
        }
        for (var hy = 0; hy < BRANCH_HYUNG.length; hy++) {
          if ((ba === BRANCH_HYUNG[hy][0] && bb === BRANCH_HYUNG[hy][1]) || (bb === BRANCH_HYUNG[hy][0] && ba === BRANCH_HYUNG[hy][1])) {
            branchRelations.push(labels[m] + "·" + labels[n] + " " + BRANCHES[ba].ko + BRANCHES[bb].ko + "형(刑)");
          }
        }
      }
    }
    return { stemRelations: stemRelations, branchRelations: branchRelations };
  }

  function determineYongsin(dayStemIdx, monthBranchIdx, elementCounts) {
    var dmEl = STEMS[dayStemIdx].el;
    var supportEl = null;
    for (var i = 0; i < ELEMENTS.length; i++) {
      if (GEN_MAP[ELEMENTS[i]] === dmEl) supportEl = ELEMENTS[i];
    }
    var outputEl = GEN_MAP[dmEl];
    var wealthEl = CTRL_MAP[dmEl];
    var powerEl = null;
    for (var j = 0; j < ELEMENTS.length; j++) {
      if (CTRL_MAP[ELEMENTS[j]] === dmEl) powerEl = ELEMENTS[j];
    }

    var monthEl = BRANCHES[monthBranchIdx].el;
    var deukryeong = monthEl === dmEl || monthEl === supportEl;
    var selfScore = (elementCounts[dmEl] || 0) + (elementCounts[supportEl] || 0) + (deukryeong ? 2.5 : 0);
    var otherScore = (elementCounts[outputEl] || 0) + (elementCounts[wealthEl] || 0) + (elementCounts[powerEl] || 0);
    var isStrong = selfScore >= otherScore;

    var seasonGroup = "온화";
    var johuNeed = null;
    if (monthBranchIdx === 11 || monthBranchIdx === 0 || monthBranchIdx === 1) {
      seasonGroup = "한랭(겨울)";
      johuNeed = "화";
    } else if (monthBranchIdx === 5 || monthBranchIdx === 6 || monthBranchIdx === 7) {
      seasonGroup = "조열(여름)";
      johuNeed = "수";
    }

    var yongsinEl = isStrong ? outputEl : supportEl;
    if (johuNeed && (elementCounts[johuNeed] || 0) <= 1) {
      yongsinEl = johuNeed;
    }
    var heesinEl = null;
    for (var k = 0; k < ELEMENTS.length; k++) {
      if (GEN_MAP[ELEMENTS[k]] === yongsinEl) heesinEl = ELEMENTS[k];
    }
    if (heesinEl === yongsinEl) heesinEl = GEN_MAP[yongsinEl];

    var gisinEl = isStrong ? supportEl : (elementCounts[powerEl] >= elementCounts[outputEl] ? powerEl : outputEl);
    var gusinEl = isStrong ? dmEl : wealthEl;

    return {
      strength: isStrong ? "신강(身强)" : "신약(身弱)",
      seasonClimate: seasonGroup,
      yongsin: yongsinEl + "(" + EL_HANJA[yongsinEl] + ")",
      yongsinEl: yongsinEl,
      heesin: heesinEl + "(" + EL_HANJA[heesinEl] + ")",
      heesinEl: heesinEl,
      gisin: gisinEl + "(" + EL_HANJA[gisinEl] + ")",
      gisinEl: gisinEl,
      gusin: gusinEl + "(" + EL_HANJA[gusinEl] + ")",
      gusinEl: gusinEl,
      supportEl: supportEl,
      outputEl: outputEl,
      wealthEl: wealthEl,
      powerEl: powerEl,
    };
  }

  function calculateChart(input) {
    var year = Number(input.year);
    var month = Number(input.month);
    var day = Number(input.day);
    var hourUnknown = Boolean(input.hourUnknown);
    var rawHour = hourUnknown ? 12 : Number(input.hour || 0);
    var rawMinute = hourUnknown ? 0 : Number(input.minute || 0);
    var gender = input.gender === "F" ? "F" : "M";
    var useTrueSolar = input.useTrueSolar !== false;

    var baseUtcMs = toUtcMsFromKst(year, month, day, rawHour, rawMinute);
    var adjustedUtcMs = useTrueSolar && !hourUnknown ? baseUtcMs - 30 * 60000 : baseUtcMs;
    var kstAdj = new Date(adjustedUtcMs + 9 * 3600000);
    var adjHour = kstAdj.getUTCHours();
    var adjMinute = kstAdj.getUTCMinutes();

    var ipchunUtc = getIpchunUtcMs(year);
    var sajuYear = adjustedUtcMs >= ipchunUtc ? year : year - 1;
    var yearStemIdx = (((sajuYear - 4) % 10) + 10) % 10;
    var yearBranchIdx = (((sajuYear - 4) % 12) + 12) % 12;
    var yearPillar = makePillar(yearStemIdx, yearBranchIdx);

    var monthInfo = getSolarMonthInfo(adjustedUtcMs, year);
    var monthBranchIdx = monthInfo.branchIdx;
    var monthOffsetFromIn = (monthBranchIdx - 2 + 12) % 12;
    var firstMonthStem = ((yearStemIdx % 5) * 2 + 2) % 10;
    var monthStemIdx = (firstMonthStem + monthOffsetFromIn) % 10;
    var monthPillar = makePillar(monthStemIdx, monthBranchIdx);

    // Day Pillar using midnight UTC of adjusted KST calendar date + Ya-Jasi (23:30+ next day option standard)
    var calYear = kstAdj.getUTCFullYear();
    var calMonth = kstAdj.getUTCMonth() + 1;
    var calDay = kstAdj.getUTCDate();
    if (!hourUnknown && adjHour === 23) {
      var nextD = new Date(Date.UTC(calYear, calMonth - 1, calDay + 1));
      calYear = nextD.getUTCFullYear();
      calMonth = nextD.getUTCMonth() + 1;
      calDay = nextD.getUTCDate();
    }
    var jdn = Math.floor(Date.UTC(calYear, calMonth - 1, calDay) / 86400000) + 2440588;
    var dayStemIdx = (((jdn - 1) % 10) + 10) % 10;
    var dayBranchIdx = (((jdn + 1) % 12) + 12) % 12;
    var dayPillar = makePillar(dayStemIdx, dayBranchIdx);

    var hourPillar = null;
    if (!hourUnknown) {
      var hourBranchIdx = getHourBranchIndex(adjHour, adjMinute);
      var firstHourStem = (dayStemIdx % 5) * 2;
      var hourStemIdx = (firstHourStem + hourBranchIdx) % 10;
      hourPillar = makePillar(hourStemIdx, hourBranchIdx);
    }

    var pillars = [yearPillar, monthPillar, dayPillar, hourPillar];
    var elementCounts = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    for (var i = 0; i < pillars.length; i++) {
      var p = pillars[i];
      if (!p) continue;
      elementCounts[p.stem.el] += 1;
      elementCounts[p.branch.el] += i === 1 ? 1.5 : 1;
      p.tenGodStem = i === 2 ? "일간(나)" : getTenGod(dayStemIdx, p.stemIdx);
      p.tenGodBranch = getTenGod(dayStemIdx, getStemIndexByKo(p.branch.jijanggan[p.branch.jijanggan.length - 1]));
      p.unseong = getUnseong(dayStemIdx, p.branchIdx);
    }

    var totalWeight = 0;
    ELEMENTS.forEach(function (e) { totalWeight += elementCounts[e]; });
    var elementPct = {};
    ELEMENTS.forEach(function (e) {
      elementPct[e] = Math.round((elementCounts[e] / (totalWeight || 1)) * 100);
    });

    // Daeun (10-year luck cycles)
    var isYangYear = yearPillar.stem.pol === "양";
    var forward = (gender === "M" && isYangYear) || (gender === "F" && !isYangYear);
    var distMs = forward
      ? Math.max(0, monthInfo.nextTerm.utcMs - adjustedUtcMs)
      : Math.max(0, adjustedUtcMs - monthInfo.currentTerm.utcMs);
    var daeunAge = Math.max(1, Math.min(10, Math.round(distMs / (3 * 86400000))));
    var daeunList = [];
    for (var dIdx = 1; dIdx <= 9; dIdx++) {
      var dir = forward ? dIdx : -dIdx;
      var dp = makePillar(monthStemIdx + dir, monthBranchIdx + dir);
      var startAge = daeunAge + (dIdx - 1) * 10;
      dp.startAge = startAge;
      dp.endAge = startAge + 9;
      dp.tenGodStem = getTenGodShort(getTenGod(dayStemIdx, dp.stemIdx));
      dp.tenGodBranch = getTenGodShort(getTenGod(dayStemIdx, getStemIndexByKo(dp.branch.jijanggan[dp.branch.jijanggan.length - 1])));
      daeunList.push(dp);
    }

    // Seun (annual luck 2025~2031, highlighting 2026 병오 & 2027 정미)
    var seunList = [];
    for (var sy = 2025; sy <= 2031; sy++) {
      var sp = makePillar(sy - 4, sy - 4);
      sp.year = sy;
      sp.tenGodStem = getTenGodShort(getTenGod(dayStemIdx, sp.stemIdx));
      sp.tenGodBranch = getTenGodShort(getTenGod(dayStemIdx, getStemIndexByKo(sp.branch.jijanggan[sp.branch.jijanggan.length - 1])));
      seunList.push(sp);
    }

    var interactions = computeInteractions(pillars);
    var yongsin = determineYongsin(dayStemIdx, monthBranchIdx, elementCounts);

    return {
      input: {
        year: year,
        month: month,
        day: day,
        hour: rawHour,
        minute: rawMinute,
        hourUnknown: hourUnknown,
        gender: gender,
        useTrueSolar: useTrueSolar,
        adjustedTimeStr: hourUnknown ? "시간 미상" : String(adjHour).padStart(2, "0") + ":" + String(adjMinute).padStart(2, "0"),
      },
      sajuYear: sajuYear,
      currentTerm: monthInfo.currentTerm.name,
      pillars: {
        year: yearPillar,
        month: monthPillar,
        day: dayPillar,
        hour: hourPillar,
      },
      dayMaster: dayPillar.stem,
      elementCounts: elementCounts,
      elementPct: elementPct,
      interactions: interactions,
      yongsin: yongsin,
      daeunForward: forward,
      daeunStartAge: daeunAge,
      daeun: daeunList,
      seun: seunList,
      gyeokguk: monthPillar.tenGodBranch.split("(")[0] + "격",
    };
  }

  return {
    STEMS: STEMS,
    BRANCHES: BRANCHES,
    ELEMENTS: ELEMENTS,
    EL_HANJA: EL_HANJA,
    EL_COLOR: EL_COLOR,
    calculateChart: calculateChart,
    getTenGod: getTenGod,
  };
});
