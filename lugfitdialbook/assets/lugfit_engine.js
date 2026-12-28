(function (global) {
  "use strict";

  function round1(num) {
    return Math.round(num * 10) / 10;
  }

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderLugSvg(machine) {
    var earCount = machine ? Number(machine.ear_count || 0) : 2;
    var angleType = machine && machine.ear_angle_type ? String(machine.ear_angle_type) : "";
    var isAngled = angleType.indexOf("angled_") === 0;
    var labelMm = machine ? String(machine.nominal_mm || 58) + "mm" : "58mm";

    if (earCount === 3) {
      return (
        '<svg class="diagram-svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="60" cy="54" r="30" stroke="#1D1D1F"/>' +
        '<circle cx="60" cy="54" r="23" stroke="#6E6E73"/>' +
        '<path d="M53 24V15H67V24" stroke="#B4532A"/>' +
        '<path d="M86 68L94 73L87 85L79 80" stroke="#B4532A"/>' +
        '<path d="M34 68L26 73L33 85L41 80" stroke="#B4532A"/>' +
        '<rect x="55" y="84" width="10" height="24" rx="4" stroke="#1D1D1F"/>' +
        '<line x1="60" y1="29" x2="60" y2="79" stroke="#8E8E93"/>' +
        '<text x="60" y="58" text-anchor="middle" fill="#1D1D1F" stroke="none" font-size="11" font-weight="700">' + escHtml(labelMm) + "</text>" +
        "</svg>"
      );
    }

    if (earCount === 0) {
      return (
        '<svg class="diagram-svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="60" cy="54" r="28" stroke="#1D1D1F"/>' +
        '<circle cx="60" cy="54" r="20" stroke="#B4532A"/>' +
        '<line x1="40" y1="92" x2="80" y2="92" stroke="#6E6E73"/>' +
        '<text x="60" y="58" text-anchor="middle" fill="#1D1D1F" stroke="none" font-size="11" font-weight="700">' + escHtml(labelMm) + "</text>" +
        "</svg>"
      );
    }

    var leftEar = isAngled ? "M30 47L17 44V58L30 61" : "M30 47H17V61H30";
    var rightEar = isAngled ? "M90 47L103 44V58L90 61" : "M90 47H103V61H90";

    return (
      '<svg class="diagram-svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="60" cy="54" r="30" stroke="#1D1D1F"/>' +
      '<circle cx="60" cy="54" r="23" stroke="#6E6E73"/>' +
      '<path d="' + leftEar + '" stroke="#B4532A"/>' +
      '<path d="' + rightEar + '" stroke="#B4532A"/>' +
      '<line x1="17" y1="36" x2="30" y2="36" stroke="#B4532A"/>' +
      '<line x1="90" y1="36" x2="103" y2="36" stroke="#B4532A"/>' +
      '<rect x="55" y="84" width="10" height="24" rx="4" stroke="#1D1D1F"/>' +
      '<text x="60" y="58" text-anchor="middle" fill="#1D1D1F" stroke="none" font-size="11" font-weight="700">' + escHtml(labelMm) + "</text>" +
      "</svg>"
    );
  }

  function renderClockSvg(clockPos) {
    var pos = String(clockPos || "6");
    var angleDeg = 0;
    var strokeColor = "#15803D";
    if (pos === "4") {
      angleDeg = -45;
      strokeColor = "#B45309";
    } else if (pos === "7plus") {
      angleDeg = 38;
      strokeColor = "#B91C1C";
    }
    var rad = (angleDeg * Math.PI) / 180;
    var hx = round1(60 - Math.sin(rad) * 34);
    var hy = round1(56 + Math.cos(rad) * 34);

    return (
      '<svg class="diagram-svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="60" cy="56" r="42" stroke="#1D1D1F"/>' +
      '<circle cx="60" cy="56" r="14" stroke="#6E6E73"/>' +
      '<line x1="87" y1="83" x2="93" y2="89" stroke="#8E8E93"/>' +
      '<line x1="60" y1="94" x2="60" y2="102" stroke="#15803D"/>' +
      '<line x1="33" y1="83" x2="27" y2="89" stroke="#8E8E93"/>' +
      '<path d="M47 93A39 39 0 0 0 73 93" stroke="#15803D"/>' +
      '<line x1="60" y1="70" x2="' + hx + '" y2="' + hy + '" stroke="' + strokeColor + '" stroke-width="2.2"/>' +
      '<circle cx="' + hx + '" cy="' + hy + '" r="4" stroke="' + strokeColor + '" fill="#FFFFFF"/>' +
      "</svg>"
    );
  }

  function evaluatePortafilterCompatibility(machine, compareTarget) {
    if (!machine) {
      return {
        status: "warn",
        badge_ko: "선택 필요",
        badge_en: "Select Machine",
        title_ko: "에스프레소 머신을 선택하세요",
        title_en: "Select an espresso machine",
        desc_ko: "64종 머신 중 하나를 선택하면 걸쇠(귀) 규격과 교차 호환 여부를 즉시 판독합니다.",
        desc_en: "Pick a machine from the 64-model catalog to check ear fit and tamper sizing.",
      };
    }

    var target = String(compareTarget || "e61_58_2ear");
    var warnings = machine.incompatible_warnings || [];
    for (var i = 0; i < warnings.length; i++) {
      if (warnings[i].target === target) {
        var lvl = warnings[i].level === "warn" ? "warn" : "danger";
        return {
          status: lvl,
          badge_ko: lvl === "danger" ? "장착 불가" : "경사각 주의",
          badge_en: lvl === "danger" ? "Incompatible" : "Angle Caution",
          title_ko: lvl === "danger" ? "선택한 비교 규격과 호환되지 않습니다" : "같은 지름이라도 귀 경사각 차이를 확인하세요",
          title_en: lvl === "danger" ? "Not compatible with selected comparison group" : "Same diameter, but ear ramp angle differs",
          desc_ko: warnings[i].reason_ko,
          desc_en: warnings[i].reason_en,
        };
      }
    }

    if ((machine.compatible_families || []).indexOf(target) !== -1) {
      return {
        status: "pass",
        badge_ko: "표준 호환",
        badge_en: "Direct Fit",
        title_ko: "동일 규격 포터필터와 호환됩니다",
        title_en: "Direct match with this portafilter standard",
        desc_ko:
          machine.brand +
          " " +
          machine.name +
          " 모델은 " +
          machine.nominal_mm +
          "mm " +
          machine.ear_count +
          "귀(두께 " +
          machine.ear_thickness_mm +
          "mm) 규격을 사용합니다.",
        desc_en:
          machine.brand +
          " " +
          machine.name +
          " matches the " +
          machine.nominal_mm +
          "mm " +
          machine.ear_count +
          "-ear (" +
          machine.ear_thickness_mm +
          "mm) specification.",
      };
    }

    var targetSpecs = {
      e61_58_2ear: { mm: 58, ears: 2, label_ko: "E61 58mm 2귀", label_en: "E61 58mm 2-Ear" },
      gaggia_58_2ear: { mm: 58, ears: 2, label_ko: "Gaggia 58mm 2귀", label_en: "Gaggia 58mm 2-Ear" },
      breville_54_3ear: { mm: 54, ears: 3, label_ko: "Breville 54mm 3귀", label_en: "Breville 54mm 3-Ear" },
      delonghi_51_3ear: { mm: 51, ears: 3, label_ko: "De'Longhi 51mm 3귀", label_en: "De'Longhi 51mm 3-Ear" },
      delonghi_51_2ear: { mm: 51, ears: 2, label_ko: "De'Longhi 51mm 2귀", label_en: "De'Longhi 51mm 2-Ear" }
    };
    var tSpec = targetSpecs[target];
    if (tSpec && (Number(machine.nominal_mm) !== tSpec.mm || Number(machine.ear_count) !== tSpec.ears)) {
      var mEarDesc =
        Number(machine.ear_count) === 0
          ? "레버 챔버"
          : machine.ear_count + "귀";
      var mEarDescEn =
        Number(machine.ear_count) === 0
          ? "lever chamber"
          : machine.ear_count + "-ear";
      return {
        status: "danger",
        badge_ko: "장착 불가",
        badge_en: "Incompatible",
        title_ko: "지름 또는 걸쇠(귀) 개수가 달라 장착되지 않습니다",
        title_en: "Incompatible diameter or locking ear count",
        desc_ko:
          machine.brand +
          " " +
          machine.name +
          " (" +
          machine.nominal_mm +
          "mm " +
          mEarDesc +
          ") 머신은 " +
          tSpec.label_ko +
          " 규격과 맞지 않습니다.",
        desc_en:
          machine.brand +
          " " +
          machine.name +
          " (" +
          machine.nominal_mm +
          "mm " +
          mEarDescEn +
          ") does not match " +
          tSpec.label_en +
          "."
      };
    }

    if (tSpec) {
      return {
        status: "warn",
        badge_ko: "경사각 · 두께 주의",
        badge_en: "Ear Ramp Caution",
        title_ko: "같은 지름·귀 개수라도 브랜드별 귀 두께와 경사각을 확인하세요",
        title_en: "Same diameter & ear count, but tab thickness or ramp differs",
        desc_ko:
          machine.brand +
          " " +
          machine.name +
          " (귀 두께 " +
          machine.ear_thickness_mm +
          "mm) 모델은 " +
          tSpec.label_ko +
          " 포터필터와 경사각·두께 편차로 조기 멈춤이나 누수가 발생할 수 있습니다.",
        desc_en:
          machine.brand +
          " " +
          machine.name +
          " (" +
          machine.ear_thickness_mm +
          "mm ears) differs in ramp angle or thickness from " +
          tSpec.label_en +
          " and may stop early or leak."
      };
    }

    if (warnings.length > 0) {
      var primary = warnings[0];
      var plvl = primary.level === "warn" ? "warn" : "danger";
      return {
        status: plvl,
        badge_ko: plvl === "danger" ? "교차 혼용 주의" : "경사각 주의",
        badge_en: plvl === "danger" ? "Cross-Fit Warning" : "Angle Caution",
        title_ko: "타사 포터필터 구매 전 귀 개수와 두께를 확인하세요",
        title_en: "Verify exact ear count and thickness before buying",
        desc_ko: primary.reason_ko,
        desc_en: primary.reason_en,
      };
    }

    return {
      status: "pass",
      badge_ko: "규격 확인됨",
      badge_en: "Verified Spec",
      title_ko: machine.nominal_mm + "mm 전용 포터필터 규격",
      title_en: machine.nominal_mm + "mm Dedicated Portafilter Fit",
      desc_ko: machine.gasket_note_ko,
      desc_en: machine.gasket_note_en,
    };
  }

  function diagnoseLockClock(machine, clockPos) {
    var pos = String(clockPos || "6");
    if (machine && Number(machine.default_gasket_mm || 0) === 0) {
      return {
        status: "pass",
        badge_ko: "레버 O-링 구조",
        badge_en: "Lever O-Ring Seal",
        title_ko: "걸쇠형 그룹 패킹 대신 피스톤 씰을 사용합니다",
        title_en: "Uses lever piston O-rings instead of a group gasket",
        desc_ko: machine.gasket_note_ko,
        desc_en: machine.gasket_note_en,
        recommended_gasket_ko: "레버 피스톤 O-링 점검",
        recommended_gasket_en: "Piston O-Ring Inspection",
      };
    }

    if (pos === "4") {
      return {
        status: "warn",
        badge_ko: "4시~5시 조기 멈춤",
        badge_en: "Stops Early (4-5 O'Clock)",
        title_ko: "패킹이 너무 두껍거나 고무가 딱딱하게 굳어 있습니다",
        title_en: "Sealing ring is too thick or hardened rubber is binding",
        desc_ko:
          "1) 신품 8.0mm 실리콘 교체 직후라면 예열 후 2~3주 길들이기하세요. 2) 8.5mm를 끼워 4시에서 막혔다면 8.0mm 표준 두께로 낮추고, 바스켓 테두리와 그룹헤드 홈의 커피 찌꺼기를 브러시로 닦아내세요.",
        desc_en:
          "1) If you just installed a fresh 8.0mm silicone ring, warm up the group and let it settle over 2-3 weeks. 2) If an 8.5mm gasket stops at 4 o'clock, step back down to 8.0mm and brush dried grounds out of the collar.",
        recommended_gasket_ko: "8.0mm 표준 실리콘 패킹 + 홈 청소",
        recommended_gasket_en: "8.0mm Standard Silicone + Groove Clean",
      };
    }

    if (pos === "7plus") {
      return {
        status: "danger",
        badge_ko: "7시 이상 과회전 · 누수",
        badge_en: "Past 7 O'Clock / Leaking",
        title_ko: "8.5mm 오버사이즈 실리콘 패킹 또는 0.5mm 심 처방이 필요합니다",
        title_en: "Replace with an 8.5mm silicone ring or add a 0.5mm shim",
        desc_ko:
          "1) 기존 8.0mm 패킹이 열에 눌려 납작해졌거나 호환 포터필터 귀가 얇아 압력이 샙니다. 즉시 8.5mm 실리콘 그룹 패킹으로 교체하세요. 2) 이미 8.5mm인데도 7시로 넘어가면 패킹 위쪽에 0.5mm 얇은 보정 링(스틸/종이 심) 1장을 넣으세요.",
        desc_en:
          "1) Your 8.0mm ring has compressed flat or your portafilter tabs are slightly thinner. Switch immediately to an 8.5mm silicone gasket. 2) If an 8.5mm ring still turns past 7 o'clock, place one 0.5mm spacer shim above the gasket.",
        recommended_gasket_ko: "8.5mm 실리콘 패킹 (필요 시 +0.5mm 심)",
        recommended_gasket_en: "8.5mm Silicone Ring (+0.5mm Shim if needed)",
      };
    }

    return {
      status: "pass",
      badge_ko: "6시 정위치",
      badge_en: "Ideal 6 O'Clock Seal",
      title_ko: "그룹헤드 패킹 밀착과 걸쇠 맞물림이 가장 이상적입니다",
      title_en: "Ideal gasket compression and ear engagement",
      desc_ko: "현재 8.0mm 표준 실리콘 패킹 상태를 유지하세요. 고무가 굳거나 미세 누수가 생기기 전 12~18개월마다 점검 교체를 권장합니다.",
      desc_en: "Keep your current 8.0mm standard silicone sealing ring. Inspect or refresh every 12-18 months before rubber hardening begins.",
      recommended_gasket_ko: "8.0mm 표준 실리콘 유지",
      recommended_gasket_en: "Keep 8.0mm Standard Silicone",
    };
  }

  function calculateHeadspace(machine, params, grindersData) {
    var basketHeightMm = Number(params.basketHeightMm || 24.0);
    var doseG = Number(params.doseG || 18.0);
    var roast = String(params.roast || "medium");
    var puckScreenMm = Number(params.puckScreenMm || 0);
    var screwMm = machine ? Number(machine.shower_screw_protrusion_mm || 0) : 0.8;
    var spoutMaxMm = machine ? Number(machine.stock_spout_max_basket_height_mm || 25.0) : 25.0;

    var densityMap = { light: 0.92, medium: 1.0, dark: 1.12 };
    var density = densityMap[roast] || 1.0;
    var baseMmPerG = (grindersData && grindersData.headspace_formula && grindersData.headspace_formula.base_mm_per_g) || 1.22;

    var puckHeightMm = round1(doseG * baseMmPerG * density);
    var remainingMm = round1(basketHeightMm - puckHeightMm - puckScreenMm - screwMm);

    var status = "pass";
    var badgeKo = "최적 2mm 간격";
    var badgeEn = "Optimal 2mm Room";
    var titleKo = "샤워스크린과 커피 가루 사이 여유 공간이 이상적입니다";
    var titleEn = "Ideal room above coffee bed for clean water flow";
    var descKo = "추출 시 물 분배가 고르게 이루어지며 나사 자국이나 과도한 질척임 없이 안정적인 퍽을 유지합니다.";
    var descEn = "Water disperses evenly across the coffee bed with clean puck release and no shower screw imprint.";

    if (remainingMm < 1.5) {
      status = "danger";
      badgeKo = "충돌 / 물길 터짐 위험";
      badgeEn = "Collision / Channeling Risk";
      titleKo = "윗공간이 부족해 샤워스크린이나 나사에 커피가 눌립니다";
      titleEn = "Too little headroom: coffee bed presses into the shower screen";
      descKo =
        "투입량을 1.0~1.5g 줄이거나 1.0mm 얇은 퍽스크린으로 바꾸고, 가능하다면 한 단계 깊은 26mm(20g) 바스켓으로 변경하세요.";
      descEn =
        "Drop dose by 1.0-1.5g, switch to a thinner 1.0mm mesh puck screen, or step up to a deeper 26mm (20g) basket.";
    } else if (remainingMm < 2.0) {
      status = "warn";
      badgeKo = "간격 타이트함";
      badgeEn = "Tight Headroom";
      titleKo = "약배전은 가능하나 추출 팽창 시 나사 자국이 남을 수 있습니다";
      titleEn = "Workable for dense roasts, but expansion may touch the screen";
      descKo = "안정적인 추출을 위해 원두 투입량을 0.5g 줄이거나 퍽스크린 두께를 한 단계 낮춰 여유를 2.0mm 이상으로 맞추세요.";
      descEn = "Reduce dose by 0.5g or use a thinner puck screen to restore at least 2.0mm of safety clearance.";
    } else if (remainingMm > 3.5) {
      status = "warn";
      badgeKo = "여유 과다 · 퍽 질척임";
      badgeEn = "Excess Room / Soupy Puck";
      titleKo = "커피 가루 위 빈 공간이 넓어 추출 후 퍽이 물러질 수 있습니다";
      titleEn = "Extra headroom above 3.5mm may leave a wet, muddy puck";
      descKo = "1.7mm 퍽스크린을 올려 빈 공간을 채우거나 원두 투입량을 1.0g 늘려 2.0~3.5mm 구간에 맞추세요.";
      descEn = "Add a 1.7mm puck screen to fill the gap or increase your dose by 1.0g into the 2.0-3.5mm sweet spot.";
    }

    var spoutConflict = basketHeightMm > spoutMaxMm;
    var spoutNoteKo = spoutConflict
      ? "주의: 선택한 바스켓 높이(" +
        basketHeightMm.toFixed(1) +
        "mm)가 순정 스파웃 손잡이 한계(" +
        spoutMaxMm.toFixed(1) +
        "mm)를 초과합니다. 바닥에 걸려 끝까지 안 들어갈 수 있으므로 바텀리스 포터필터를 권장합니다."
      : "순정 스파웃 포터필터 허용 높이(" + spoutMaxMm.toFixed(1) + "mm) 이내여서 무리 없이 장착됩니다.";
    var spoutNoteEn = spoutConflict
      ? "Note: Basket height (" +
        basketHeightMm.toFixed(1) +
        "mm) exceeds stock spouted internal clearance (" +
        spoutMaxMm.toFixed(1) +
        "mm). Switch to a bottomless portafilter."
      : "Fits within stock spouted portafilter clearance (" + spoutMaxMm.toFixed(1) + "mm max).";

    var grinders = (grindersData && grindersData.grinders) || [];
    var grinderGuides = [];
    for (var i = 0; i < grinders.length; i++) {
      var g = grinders[i];
      grinderGuides.push({
        id: g.id,
        name: g.name,
        burr_ko: g.burr_ko,
        burr_en: g.burr_en,
        starting_setting: (g.ranges && g.ranges[roast]) || "",
        note_ko: g.note_ko,
        note_en: g.note_en,
      });
    }

    return {
      status: status,
      badge_ko: badgeKo,
      badge_en: badgeEn,
      title_ko: titleKo,
      title_en: titleEn,
      desc_ko: descKo,
      desc_en: descEn,
      puck_height_mm: puckHeightMm,
      screw_protrusion_mm: screwMm,
      remaining_headspace_mm: remainingMm,
      spout_conflict: spoutConflict,
      spout_note_ko: spoutNoteKo,
      spout_note_en: spoutNoteEn,
      grinder_guides: grinderGuides,
    };
  }

  function evaluateDialShot(shot) {
    var doseG = Math.max(1, Number(shot.doseG || 18));
    var yieldG = Math.max(1, Number(shot.yieldG || 36));
    var timeS = Math.max(1, Number(shot.timeS || 28));
    var taste = String(shot.taste || "balanced");
    var ratio = round1(yieldG / doseG);
    var ratioLabel = "1:" + ratio.toFixed(1);

    var adviceKo = "안정적인 추출 흐름입니다. 같은 세팅으로 한 번 더 재현성을 확인하세요.";
    var adviceEn = "Clean extraction flow. Pull one repeat shot to verify consistency.";

    if (taste === "sour" && timeS < 23) {
      adviceKo = "물 빠짐이 빠릅니다(" + timeS + "초). 분쇄도를 1~2클릭 더 가늘게 조이거나 추출 비율을 1:2.2로 늘려보세요.";
      adviceEn = "Shot ran fast (" + timeS + "s). Grind 1-2 clicks finer or stretch yield ratio toward 1:2.2.";
    } else if (taste === "sour") {
      adviceKo = "신맛이 도드라집니다. 추출 비율을 2~3g 더 늘리거나 물 온도를 1도 올려 단맛을 끌어내세요.";
      adviceEn = "Bright/sour finish. Pull 2-3g more yield or bump brew temperature by 1C.";
    } else if (taste === "bitter" && timeS > 34) {
      adviceKo = "과추출 신호입니다(" + timeS + "초). 분쇄도를 1~2클릭 굵게 풀거나 추출량을 2~3g 줄여보세요.";
      adviceEn = "Over-extraction signs (" + timeS + "s). Coarsen grind 1-2 clicks or cut yield by 2-3g.";
    } else if (taste === "bitter") {
      adviceKo = "끝맛이 쓰고 떫습니다. 원두 투입량을 0.5g 늘려 비율을 줄이거나 추출을 3g 일찍 끊어보세요.";
      adviceEn = "Bitter tail. Cut shot 3g earlier or shorten ratio slightly to clean up the finish.";
    } else if (taste === "balanced" && timeS >= 25 && timeS <= 32) {
      adviceKo = "오늘의 최적 세팅입니다(" + ratioLabel + " · " + timeS + "초). 이 설정을 공유 링크로 저장해두세요.";
      adviceEn = "Dialed sweet spot (" + ratioLabel + " in " + timeS + "s). Save or share this recipe link.";
    } else if (timeS < 23) {
      adviceKo = "맛은 무난하지만 속도가 빠릅니다(" + timeS + "초). 내일 아침에는 분쇄도를 1클릭만 가늘게 조여보세요.";
      adviceEn = "Tasty yet fast (" + timeS + "s). Try 1 click finer tomorrow to deepen body.";
    } else if (timeS > 34) {
      adviceKo = "시간이 다소 길었습니다(" + timeS + "초). 퍽이 막히지 않도록 반 눈금만 굵게 풀어 테스트하세요.";
      adviceEn = "Slow flow (" + timeS + "s). Open grind slightly coarser by half a step to keep clarity.";
    }

    return {
      ratio: ratio,
      ratio_label: ratioLabel,
      advice_ko: adviceKo,
      advice_en: adviceEn,
    };
  }

  function toBase64Url(str) {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(str, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }
    var bytes = new TextEncoder().encode(str);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function fromBase64Url(b64) {
    var norm = String(b64 || "").replace(/-/g, "+").replace(/_/g, "/");
    while (norm.length % 4) norm += "=";
    if (typeof Buffer !== "undefined") {
      return Buffer.from(norm, "base64").toString("utf8");
    }
    var bin = atob(norm);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeRecipeHash(recipe) {
    var clean = {
      machineId: String(recipe.machineId || "breville_bes870"),
      bean: String(recipe.bean || "").slice(0, 80),
      roaster: String(recipe.roaster || "").slice(0, 60),
      roast: String(recipe.roast || "medium"),
      grinder: String(recipe.grinder || "df64").slice(0, 40),
      setting: String(recipe.setting || "").slice(0, 24),
      doseG: Number(recipe.doseG || 18),
      yieldG: Number(recipe.yieldG || 36),
      timeS: Number(recipe.timeS || 28),
      tempC: Number(recipe.tempC || 93),
      taste: String(recipe.taste || "balanced"),
      puckScreenMm: Number(recipe.puckScreenMm || 0),
      lang: String(recipe.lang || "ko"),
    };
    return "#recipe=" + toBase64Url(JSON.stringify(clean));
  }

  function decodeRecipeHash(hashStr) {
    if (!hashStr) return null;
    var raw = String(hashStr);
    var idx = raw.indexOf("recipe=");
    if (idx === -1) return null;
    var token = raw.slice(idx + 7).split("&")[0].trim();
    if (!token || token.length > 2048) return null;
    try {
      var parsed = JSON.parse(fromBase64Url(token));
      if (!parsed || typeof parsed !== "object" || !parsed.machineId) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function buildCommunityShareText(recipe, machine, lang) {
    var mName = machine ? machine.brand + " " + machine.name : recipe.machineId;
    var evalShot = evaluateDialShot(recipe);
    if (lang === "en") {
      return [
        "[LugFit & DialBook Recipe]",
        "Machine: " + mName + " (" + (machine ? machine.nominal_mm + "mm " + machine.ear_count + "-ear" : "") + ")",
        "Bean: " + (recipe.bean || "House Espresso") + (recipe.roaster ? " · " + recipe.roaster : "") + " (" + recipe.roast + ")",
        "Grinder: " + recipe.grinder + " @ " + (recipe.setting || "-"),
        "Shot: " + recipe.doseG + "g -> " + recipe.yieldG + "g (" + evalShot.ratio_label + ") in " + recipe.timeS + "s · Puck Screen " + recipe.puckScreenMm + "mm",
        "Note: " + evalShot.advice_en,
      ].join("\n");
    }
    return [
      "[LugFit & DialBook 아침 추출 레시피]",
      "머신: " + mName + (machine ? " (" + machine.nominal_mm + "mm " + machine.ear_count + "귀)" : ""),
      "원두: " + (recipe.bean || "하우스 블렌드") + (recipe.roaster ? " · " + recipe.roaster : "") + " (" + recipe.roast + ")",
      "그라인더: " + recipe.grinder + " · 눈금 " + (recipe.setting || "-"),
      "추출: " + recipe.doseG + "g -> " + recipe.yieldG + "g (" + evalShot.ratio_label + ") · " + recipe.timeS + "초 · 퍽스크린 " + recipe.puckScreenMm + "mm",
      "처방: " + evalShot.advice_ko,
    ].join("\n");
  }

  function validatePassKeyLocally(rawKey) {
    var key = String(rawKey || "").trim().toUpperCase();
    if (key.length < 12) return null;
    if (key.indexOf("LFDPRO-") === 0) {
      return { valid: true, tier: "pro", source: "local_prefix" };
    }
    if (key.indexOf("LFD5-") === 0) {
      return { valid: true, tier: "starter", source: "local_prefix" };
    }
    return null;
  }

  function matchContextualAffiliates(machine, activeTab, adapters) {
    if (!machine || !Array.isArray(adapters)) return [];
    var fam = machine.group_family;
    var tabKey = String(activeTab || "lug");
    var preferredIds = machine.affiliate_keys || [];
    var scored = [];

    for (var i = 0; i < adapters.length; i++) {
      var ad = adapters[i];
      if (!ad || ad.enabled === false) continue;
      if ((ad.families || []).indexOf(fam) === -1) continue;
      var score = 1;
      if ((ad.tabs || []).indexOf(tabKey) !== -1) score += 4;
      if (preferredIds.indexOf(ad.id) !== -1) score += 2;
      scored.push({ adapter: ad, score: score });
    }

    scored.sort(function (a, b) {
      return b.score - a.score;
    });

    var out = [];
    for (var j = 0; j < scored.length && out.length < 2; j++) {
      out.push(scored[j].adapter);
    }
    return out;
  }

  var api = {
    renderLugSvg: renderLugSvg,
    renderClockSvg: renderClockSvg,
    evaluatePortafilterCompatibility: evaluatePortafilterCompatibility,
    diagnoseLockClock: diagnoseLockClock,
    calculateHeadspace: calculateHeadspace,
    evaluateDialShot: evaluateDialShot,
    encodeRecipeHash: encodeRecipeHash,
    decodeRecipeHash: decodeRecipeHash,
    buildCommunityShareText: buildCommunityShareText,
    validatePassKeyLocally: validatePassKeyLocally,
    matchContextualAffiliates: matchContextualAffiliates,
    escHtml: escHtml,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    global.LugFitEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
