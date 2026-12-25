(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CabinPawsEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function round1(val) {
    return Math.round(Number(val || 0) * 10) / 10;
  }

  function parseIsoDate(str) {
    if (!str || typeof str !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
    if (!m) return null;
    var y = parseInt(m[1], 10);
    var mo = parseInt(m[2], 10) - 1;
    var d = parseInt(m[3], 10);
    var dt = new Date(Date.UTC(y, mo, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) {
      return null;
    }
    return dt;
  }

  function formatIsoDate(dt) {
    if (!dt || isNaN(dt.getTime())) return "";
    var y = dt.getUTCFullYear();
    var m = String(dt.getUTCMonth() + 1).padStart(2, "0");
    var d = String(dt.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function addDays(isoStr, days) {
    var dt = parseIsoDate(isoStr);
    if (!dt) return "";
    var next = new Date(dt.getTime() + days * 86400000);
    return formatIsoDate(next);
  }

  function diffDays(startIso, endIso) {
    var s = parseIsoDate(startIso);
    var e = parseIsoDate(endIso);
    if (!s || !e) return null;
    return Math.round((e.getTime() - s.getTime()) / 86400000);
  }

  function isDateInSeasonalBan(ban, travelMonth, travelDateIso) {
    if (!ban) return false;
    var m = Number(travelMonth || 0);
    var d = 15;
    var parsed = parseIsoDate(travelDateIso);
    if (parsed) {
      m = parsed.getUTCMonth() + 1;
      d = parsed.getUTCDate();
    }
    if (!m) return false;
    var mmdd = m * 100 + d;
    var start = ban.start_month * 100 + ban.start_day;
    var end = ban.end_month * 100 + ban.end_day;
    if (start <= end) {
      return mmdd >= start && mmdd <= end;
    }
    return mmdd >= start || mmdd <= end;
  }

  function auditFlightJourney(input, airlinesByCode) {
    var legCodes = (input && Array.isArray(input.legs) ? input.legs : [])
      .filter(function (c) { return Boolean(c && airlinesByCode[c]); })
      .slice(0, 3);
    if (legCodes.length === 0) {
      legCodes = ["KE"];
    }
    var legs = legCodes.map(function (c) { return airlinesByCode[c]; });

    var carrierType = input.carrierType === "hard" ? "hard" : "soft";
    var petWeightKg = Math.max(0, Number(input.petWeightKg || 0));
    var carrierWeightKg = Math.max(0, Number(input.carrierWeightKg || 0));
    var totalWeightKg = round1(petWeightKg + carrierWeightKg);
    var petHeightCm = Math.max(0, Number(input.petHeightCm || 0));
    var petLengthCm = Math.max(0, Number(input.petLengthCm || 0));
    var carrierL = Math.max(0, Number(input.carrierLengthCm || 0));
    var carrierW = Math.max(0, Number(input.carrierWidthCm || 0));
    var carrierH = Math.max(0, Number(input.carrierHeightCm || 0));
    var carrierSquishH = carrierType === "soft"
      ? Math.max(0, Number(input.carrierSquishCm || carrierH))
      : carrierH;
    var carrierLinearSum = round1(carrierL + carrierW + carrierH);
    var isBrachy = Boolean(input.isBrachycephalic);
    var travelMonth = Number(input.travelMonth || 0);
    var travelDate = input.travelDate || "";

    var effectiveInCabin = true;
    var effectiveMaxWeightKg = Infinity;
    var effectiveMaxHeightCm = Infinity;
    var effectiveMaxLengthCm = Infinity;
    var effectiveMaxWidthCm = Infinity;
    var effectiveMaxSumCm = Infinity;
    var effectiveSoftOnly = false;
    var weightLimitingLeg = null;
    var heightLimitingLeg = null;
    var softLimitingLeg = null;
    var blockedCabinLegs = [];
    var seasonalBanLegs = [];
    var brachyWarnings = [];
    var aircraftNotesKo = [];
    var aircraftNotesEn = [];
    var confirmRequired = false;

    legs.forEach(function (leg) {
      if (!leg.in_cabin_allowed) {
        effectiveInCabin = false;
        blockedCabinLegs.push(leg.code);
      }
      if (leg.soft_sided_only) {
        effectiveSoftOnly = true;
        if (!softLimitingLeg) softLimitingLeg = leg.code;
      }
      if (leg.max_total_weight_kg !== null && leg.max_total_weight_kg !== undefined && leg.in_cabin_allowed) {
        if (leg.max_total_weight_kg < effectiveMaxWeightKg) {
          effectiveMaxWeightKg = leg.max_total_weight_kg;
          weightLimitingLeg = leg.code;
        }
      }
      var dims = leg.max_dims_cm || {};
      var legH = carrierType === "soft" ? Number(dims.height_soft_squish || 0) : Number(dims.height_hard || 0);
      if (leg.in_cabin_allowed) {
        if (legH < effectiveMaxHeightCm) {
          effectiveMaxHeightCm = legH;
          heightLimitingLeg = leg.code;
        }
        if (dims.length && dims.length < effectiveMaxLengthCm) effectiveMaxLengthCm = dims.length;
        if (dims.width && dims.width < effectiveMaxWidthCm) effectiveMaxWidthCm = dims.width;
        if (leg.max_sum_cm && leg.max_sum_cm < effectiveMaxSumCm) effectiveMaxSumCm = leg.max_sum_cm;
      }
      if (isBrachy) {
        if (!leg.brachycephalic_hold_allowed) {
          brachyWarnings.push({
            code: leg.code,
            type: "hold_banned",
            ko: leg.name_ko + ": 코 짧은 견·묘종 화물칸 위탁 금지 (기내 규격 충족 시만 가능)",
            en: leg.name_en + ": Snub-nosed breeds prohibited in cargo hold (cabin only if limits met)"
          });
        }
        if (leg.brachycephalic_seasonal_ban && isDateInSeasonalBan(leg.brachycephalic_seasonal_ban, travelMonth, travelDate)) {
          seasonalBanLegs.push(leg.code);
          brachyWarnings.push({
            code: leg.code,
            type: "seasonal_ban",
            ko: leg.name_ko + ": " + leg.brachycephalic_seasonal_ban.label_ko,
            en: leg.name_en + ": " + leg.brachycephalic_seasonal_ban.label_en
          });
        }
      }
      if (leg.requires_airline_confirmation_flag) confirmRequired = true;
      (leg.aircraft_exceptions_ko || []).forEach(function (n) { aircraftNotesKo.push(leg.code + ": " + n); });
      (leg.aircraft_exceptions_en || []).forEach(function (n) { aircraftNotesEn.push(leg.code + ": " + n); });
    });

    if (!effectiveInCabin) {
      effectiveMaxWeightKg = 0;
      effectiveMaxHeightCm = 0;
      effectiveMaxLengthCm = 0;
      effectiveMaxWidthCm = 0;
      effectiveMaxSumCm = 0;
    }

    var hasNumericWeightCap = effectiveMaxWeightKg !== Infinity && effectiveMaxWeightKg > 0;
    var weightPass = effectiveInCabin && (!hasNumericWeightCap || totalWeightKg <= effectiveMaxWeightKg);
    var weightDeltaKg = hasNumericWeightCap ? round1(effectiveMaxWeightKg - totalWeightKg) : null;

    var hardCarrierBanned = carrierType === "hard" && effectiveSoftOnly;
    var squishFitOk = effectiveInCabin && !hardCarrierBanned && effectiveMaxHeightCm > 0 && (
      carrierType === "soft" ? carrierSquishH <= effectiveMaxHeightCm : carrierH <= effectiveMaxHeightCm
    );
    var squishCompressionCm = effectiveInCabin && carrierH > effectiveMaxHeightCm
      ? round1(carrierH - effectiveMaxHeightCm)
      : 0;

    var linearSumOk = effectiveMaxSumCm === Infinity || effectiveMaxSumCm === 0 || carrierLinearSum <= effectiveMaxSumCm;
    var petHeightDeltaCm = effectiveInCabin ? round1(effectiveMaxHeightCm - petHeightCm) : -petHeightCm;
    var standTurnRisk = effectiveInCabin && petHeightCm > 0 && petHeightDeltaCm < 0;
    var lengthComfortRisk = effectiveInCabin && petLengthCm > 0 && carrierL > 0 && petLengthCm > carrierL * 0.9;

    var status = "pass";
    var reasonsKo = [];
    var reasonsEn = [];

    if (!effectiveInCabin) {
      status = "danger";
      reasonsKo.push("선택한 항공사(" + blockedCabinLegs.join(", ") + ")는 일반 반려동물 기내 탑승을 허용하지 않습니다.");
      reasonsEn.push("Selected airline (" + blockedCabinLegs.join(", ") + ") does not permit general pets in the passenger cabin.");
    }
    if (seasonalBanLegs.length > 0) {
      status = "danger";
      reasonsKo.push("단두종(코 짧은 품종) 계절 운송 중단 기간에 해당하여 해당 노선 탑승이 전면 거절될 수 있습니다 (" + seasonalBanLegs.join(", ") + ").");
      reasonsEn.push("Snub-nosed breed seasonal transport ban applies on " + seasonalBanLegs.join(", ") + " for your travel window.");
    }
    if (hardCarrierBanned) {
      status = "danger";
      reasonsKo.push(softLimitingLeg + " 구간은 하드케이지 기내 반입이 전면 금지되어 유연한 소프트 가방만 허용됩니다.");
      reasonsEn.push(softLimitingLeg + " strictly prohibits hard-sided carriers in the cabin; a soft-sided carrier is mandatory.");
    }
    if (effectiveInCabin && !weightPass) {
      status = "danger";
      reasonsKo.push("총중량(" + totalWeightKg + "kg)이 환승 최약체 허용 한계(" + effectiveMaxWeightKg + "kg, " + weightLimitingLeg + ")를 " + Math.abs(weightDeltaKg) + "kg 초과합니다.");
      reasonsEn.push("Combined weight (" + totalWeightKg + "kg) exceeds the strictest leg limit (" + effectiveMaxWeightKg + "kg on " + weightLimitingLeg + ") by " + Math.abs(weightDeltaKg) + "kg.");
    }
    if (effectiveInCabin && !squishFitOk && !hardCarrierBanned) {
      status = "danger";
      reasonsKo.push("가방 최소 눌림 높이(" + carrierSquishH + "cm)가 좌석 하단 한계(" + effectiveMaxHeightCm + "cm)보다 높아 들어가지 않습니다.");
      reasonsEn.push("Carrier minimum squished height (" + carrierSquishH + "cm) exceeds the under-seat limit (" + effectiveMaxHeightCm + "cm).");
    }

    if (status === "pass") {
      if (standTurnRisk) {
        status = "warn";
        reasonsKo.push("가방은 좌석 밑에 들어가지만, 압착 후 높이(" + effectiveMaxHeightCm + "cm)보다 아이 체고(" + petHeightCm + "cm)가 " + Math.abs(petHeightDeltaCm) + "cm 높아 '서서 돌기' 검사 시 탑승구 거절 위험이 있습니다.");
        reasonsEn.push("Bag fits under the seat, but your pet's height (" + petHeightCm + "cm) exceeds the squished clearance (" + effectiveMaxHeightCm + "cm) by " + Math.abs(petHeightDeltaCm) + "cm (Stand & Turn gate risk).");
      } else if (squishCompressionCm > 0) {
        status = "warn";
        reasonsKo.push("원래 높이 " + carrierH + "cm 가방을 좌석 밑 " + effectiveMaxHeightCm + "cm로 " + squishCompressionCm + "cm 눌러 넣어야 합니다. 상단이 부드러운 소프트백인지 확인하세요.");
        reasonsEn.push("Your " + carrierH + "cm carrier must compress by " + squishCompressionCm + "cm to fit under the " + effectiveMaxHeightCm + "cm seat height.");
      }
      if (!linearSumOk) {
        status = "warn";
        reasonsKo.push("가로+세로+높이 합(" + carrierLinearSum + "cm)이 항공사 삼변 한계(" + effectiveMaxSumCm + "cm)를 넘으니 유연하게 접히는 가방을 사용하세요.");
        reasonsEn.push("Linear sum (" + carrierLinearSum + "cm) exceeds " + effectiveMaxSumCm + "cm; verify flexible compression at check-in.");
      }
      if (lengthComfortRisk) {
        if (status === "pass") status = "warn";
        reasonsKo.push("반려동물 등길이(" + petLengthCm + "cm)가 가방 길이(" + carrierL + "cm)에 거의 꽉 차므로 눕기 답답할 수 있습니다.");
        reasonsEn.push("Pet body length (" + petLengthCm + "cm) is tight inside a " + carrierL + "cm carrier length.");
      }
    }

    if (reasonsKo.length === 0) {
      reasonsKo.push("무게, 좌석 하단 압착 높이, 아이 체고 여유, 품종 규정까지 선택한 모든 구간을 안정적으로 통과합니다.");
      reasonsEn.push("Passes combined weight, under-seat squish height, pet clearance, and breed rules across all selected flight legs.");
    }

    return {
      legCodes: legCodes,
      legs: legs,
      status: status,
      effectiveInCabin: effectiveInCabin,
      effectiveMaxWeightKg: hasNumericWeightCap ? effectiveMaxWeightKg : null,
      weightLimitingLeg: weightLimitingLeg,
      effectiveMaxHeightCm: effectiveMaxHeightCm === Infinity ? 0 : effectiveMaxHeightCm,
      heightLimitingLeg: heightLimitingLeg,
      effectiveMaxLengthCm: effectiveMaxLengthCm === Infinity ? null : effectiveMaxLengthCm,
      effectiveMaxWidthCm: effectiveMaxWidthCm === Infinity ? null : effectiveMaxWidthCm,
      effectiveMaxSumCm: effectiveMaxSumCm === Infinity ? null : effectiveMaxSumCm,
      effectiveSoftOnly: effectiveSoftOnly,
      softLimitingLeg: softLimitingLeg,
      totalWeightKg: totalWeightKg,
      weightPass: weightPass,
      weightDeltaKg: weightDeltaKg,
      carrierType: carrierType,
      carrierHeightCm: carrierH,
      carrierSquishCm: carrierSquishH,
      squishCompressionCm: squishCompressionCm,
      squishFitOk: squishFitOk,
      hardCarrierBanned: hardCarrierBanned,
      petHeightCm: petHeightCm,
      petHeightDeltaCm: petHeightDeltaCm,
      standTurnRisk: standTurnRisk,
      linearSumOk: linearSumOk,
      carrierLinearSum: carrierLinearSum,
      blockedCabinLegs: blockedCabinLegs,
      seasonalBanLegs: seasonalBanLegs,
      brachyWarnings: brachyWarnings,
      aircraftNotesKo: aircraftNotesKo,
      aircraftNotesEn: aircraftNotesEn,
      confirmRequired: confirmRequired,
      reasonsKo: reasonsKo,
      reasonsEn: reasonsEn
    };
  }

  function auditQuarantineTimeline(input, regionsById) {
    var regionId = input.regionId && regionsById[input.regionId] ? input.regionId : "JP_MAFF";
    var region = regionsById[regionId];
    var birthDate = input.birthDate || "";
    var chipDate = input.chipDate || "";
    var rabies1Date = input.rabies1Date || "";
    var rabies2Date = input.rabies2Date || "";
    var titerDate = input.titerDate || "";
    var titerIuMl = Number(input.titerIuMl !== undefined && input.titerIuMl !== "" ? input.titerIuMl : 0.5);
    var targetDate = input.targetDate || "";
    var usRiskLevel = input.usRiskLevel === "high" ? "high" : "low";

    var orderError = false;
    var orderErrorDays = null;
    if (!chipDate && rabies1Date) {
      orderError = true;
    } else if (chipDate && rabies1Date && rabies1Date < chipDate) {
      orderError = true;
      orderErrorDays = diffDays(rabies1Date, chipDate);
    }

    var milestones = [];
    var status = "pass";
    var alertsKo = [];
    var alertsEn = [];
    var summaryDday = "";
    var suggestedFix = null;

    if (orderError) {
      status = "danger";
      var fixV1 = chipDate ? addDays(chipDate, 1) : formatIsoDate(new Date());
      var fixV2 = addDays(fixV1, 30);
      var fixTiter = regionId === "EU_NON_LISTED" ? addDays(fixV1, 30) : fixV2;
      var fixReady = regionId === "JP_MAFF"
        ? addDays(fixTiter, 180)
        : regionId === "EU_NON_LISTED"
          ? addDays(fixTiter, 90)
          : fixTiter;
      suggestedFix = {
        chipDate: chipDate,
        rabies1Date: fixV1,
        rabies2Date: regionId === "JP_MAFF" ? fixV2 : "",
        titerDate: fixTiter,
        earliestArrivalDate: fixReady
      };
      alertsKo.push("마이크로칩 등록(" + (chipDate || "미입력") + ")보다 광견병 예방접종(" + (rabies1Date || "미입력") + ")이 먼저 이루어져 해당 접종과 이후 항체검사가 공항 검역에서 무효 처리될 위험이 큽니다!");
      alertsEn.push("Rabies vaccination (" + (rabies1Date || "missing") + ") happened before microchipping (" + (chipDate || "missing") + "). That shot and subsequent blood test risk complete rejection at quarantine!");
    }

    if (chipDate) {
      milestones.push({
        id: "chip",
        date: chipDate,
        ok: true,
        titleKo: "15자리 동물등록 마이크로칩 이식",
        titleEn: "15-Digit Pet Microchip Implant",
        descKo: "모든 광견병 접종보다 반드시 먼저(또는 당일 선행) 완료되어야 합니다.",
        descEn: "Must precede all qualifying rabies vaccinations."
      });
    }

    if (rabies1Date) {
      var ageAtShot1 = birthDate ? diffDays(birthDate, rabies1Date) : null;
      var ageOk = ageAtShot1 === null || ageAtShot1 >= region.min_age_days_rabies;
      if (!ageOk && status !== "danger") status = "warn";
      if (!ageOk) {
        alertsKo.push("1차 광견병 접종 시 생후 일령(" + ageAtShot1 + "일)이 최소 기준(" + region.min_age_days_rabies + "일)보다 빠릅니다.");
        alertsEn.push("First rabies shot age (" + ageAtShot1 + " days) is earlier than minimum (" + region.min_age_days_rabies + " days).");
      }
      milestones.push({
        id: "rabies1",
        date: rabies1Date,
        ok: !orderError && ageOk,
        titleKo: orderError ? "광견병 1차 접종 (순서 오류 · 무효 위험)" : "광견병 1차 예방접종",
        titleEn: orderError ? "1st Rabies Shot (Order Error · Invalid Risk)" : "1st Rabies Vaccination",
        descKo: orderError ? "칩 등록 이후 날짜로 재접종이 필요합니다." : "칩 등록 이후 유효 접종으로 인정됩니다.",
        descEn: orderError ? "Re-vaccination after microchip date is required." : "Recorded after microchip implantation."
      });
    }

    if (regionId === "JP_MAFF") {
      var minShot2 = rabies1Date ? addDays(rabies1Date, 30) : "";
      var actualShot2 = rabies2Date || minShot2;
      var gap12 = (rabies1Date && actualShot2) ? diffDays(rabies1Date, actualShot2) : null;
      var gap12Ok = gap12 === null || gap12 >= 30;
      if (!gap12Ok) {
        if (status !== "danger") status = "danger";
        alertsKo.push("일본 입국은 1차와 2차 광견병 접종 간격이 최소 30일 이상이어야 합니다 (현재 " + gap12 + "일).");
        alertsEn.push("Japan requires at least 30 days between 1st and 2nd rabies shots (currently " + gap12 + " days).");
      }
      if (actualShot2) {
        milestones.push({
          id: "rabies2",
          date: actualShot2,
          ok: !orderError && gap12Ok,
          titleKo: rabies2Date ? "광견병 2차 접종" : "광견병 2차 접종 권장일 (1차+30일)",
          titleEn: rabies2Date ? "2nd Rabies Shot" : "Recommended 2nd Rabies Shot (+30d)",
          descKo: "1차 접종 후 30일 이상 간격을 지켜야 합니다.",
          descEn: "Must be at least 30 days after the 1st shot."
        });
      }
      var bloodDate = titerDate || actualShot2;
      if (bloodDate) {
        var titerOk = titerIuMl >= 0.5;
        if (!titerOk) {
          status = "danger";
          alertsKo.push("광견병 항체 수치(" + titerIuMl + " IU/ml)가 합격 기준(0.5 IU/ml 이상) 미달입니다.");
          alertsEn.push("Rabies antibody titer (" + titerIuMl + " IU/ml) is below the 0.5 IU/ml pass threshold.");
        }
        milestones.push({
          id: "titer",
          date: bloodDate,
          ok: !orderError && titerOk,
          titleKo: "광견병 항체 혈액검사 채혈 (" + titerIuMl + " IU/ml)",
          titleEn: "Rabies Antibody Blood Draw (" + titerIuMl + " IU/ml)",
          descKo: "채혈일 다음 날부터 180일 대기 시계가 시작됩니다.",
          descEn: "180-day countdown starts after blood draw date."
        });
        var waitDone = addDays(bloodDate, 180);
        var waitRemaining = targetDate ? diffDays(waitDone, targetDate) : null;
        var waitPass = waitRemaining === null || waitRemaining >= 0;
        if (!waitPass) {
          status = "danger";
          alertsKo.push("180일 대기 만료일(" + waitDone + ")이 입국 예정일(" + targetDate + ")보다 " + Math.abs(waitRemaining) + "일 늦어 공항 계류 위험이 있습니다.");
          alertsEn.push("180-day wait finishes on " + waitDone + ", which is " + Math.abs(waitRemaining) + " days after your arrival date (" + targetDate + ").");
        }
        milestones.push({
          id: "wait180",
          date: waitDone,
          ok: !orderError && waitPass,
          titleKo: "일본 180일 대기 만료일",
          titleEn: "Japan 180-Day Wait Completion",
          descKo: waitPass ? "입국 예정일 전 180일 대기 완료!" : "입국 예정일보다 늦으므로 입국일 조정이 필요합니다.",
          descEn: waitPass ? "180-day wait finishes before target arrival." : "Arrival date falls before the 180-day completion."
        });
        summaryDday = waitDone;
      }
      if (targetDate) {
        var aqsDeadline = addDays(targetDate, -40);
        milestones.push({
          id: "aqs40",
          date: aqsDeadline,
          ok: !orderError,
          titleKo: "입국 40일 전 일본 동물검역소(AQS) 사전신고 마감",
          titleEn: "40-Day Japan AQS Advance Notice Deadline",
          descKo: "도착 공항 검역소에 온라인(NACCS) 또는 서면 신고를 완료하세요.",
          descEn: "Submit Advance Notification to arrival airport AQS."
        });
        milestones.push({
          id: "cert",
          date: addDays(targetDate, -7),
          ok: !orderError,
          titleKo: "출발국 공식 검역증명서 발급 권장일 (출국 7~10일 전)",
          titleEn: "Official Export Health Certificate (7-10d prior)",
          descKo: "동물병원 건강검진 후 정부 검역기관 배서를 받으세요.",
          descEn: "Vet inspection and government endorsement before flight."
        });
      }
    } else if (regionId === "EU_NON_LISTED") {
      var minEuDraw = rabies1Date ? addDays(rabies1Date, 30) : "";
      var actualEuDraw = titerDate || minEuDraw;
      if (rabies1Date && actualEuDraw) {
        var gapEu = diffDays(rabies1Date, actualEuDraw);
        var gapEuOk = gapEu >= 30;
        if (!gapEuOk) {
          status = "danger";
          alertsKo.push("유럽(EU) 입국은 광견병 접종 후 최소 30일이 지난 뒤 혈액 채혈을 해야 합니다 (현재 " + gapEu + "일).");
          alertsEn.push("EU requires at least 30 days after rabies vaccination before blood draw (currently " + gapEu + " days).");
        }
        milestones.push({
          id: "titer_eu",
          date: actualEuDraw,
          ok: !orderError && gapEuOk && titerIuMl >= 0.5,
          titleKo: "광견병 항체 혈액검사 채혈 (접종+30일 이후)",
          titleEn: "Rabies Antibody Blood Draw (30+ days post-shot)",
          descKo: "0.5 IU/ml 이상 결과를 받아야 90일 대기가 시작됩니다.",
          descEn: ">= 0.5 IU/ml required to start the 90-day wait."
        });
        var euWaitDone = addDays(actualEuDraw, 90);
        var euRem = targetDate ? diffDays(euWaitDone, targetDate) : null;
        var euPass = euRem === null || euRem >= 0;
        if (!euPass) {
          status = "danger";
          alertsKo.push("EU 90일 대기 만료일(" + euWaitDone + ")이 입국일(" + targetDate + ")보다 " + Math.abs(euRem) + "일 늦습니다.");
          alertsEn.push("EU 90-day wait completes on " + euWaitDone + ", " + Math.abs(euRem) + " days after your arrival date.");
        }
        milestones.push({
          id: "wait90",
          date: euWaitDone,
          ok: !orderError && euPass,
          titleKo: "유럽(EU) 90일 대기 만료일",
          titleEn: "EU 90-Day Wait Completion",
          descKo: "채혈일로부터 90일(3개월) 경과 완료 기준일입니다.",
          descEn: "90 days (3 months) elapsed after blood draw."
        });
        summaryDday = euWaitDone;
      }
      if (targetDate) {
        milestones.push({
          id: "eu_cert",
          date: addDays(targetDate, -10),
          ok: !orderError,
          titleKo: "EU 공식 동물건강증명서 발급 시작 (입국 10일 이내)",
          titleEn: "EU Animal Health Certificate Window Opens (<=10 days)",
          descKo: "입국일 기준 10일 이내 발행된 증명서만 유효합니다.",
          descEn: "Must be issued within 10 days before entering the EU."
        });
      }
    } else if (regionId === "KR_APQA") {
      if (titerDate) {
        var titerAge = targetDate ? diffDays(titerDate, targetDate) : 0;
        var valid24m = titerAge !== null && titerAge >= 0 && titerAge <= 730;
        var titerPassKr = titerIuMl >= 0.5 && valid24m;
        if (!titerPassKr) {
          status = "danger";
          alertsKo.push("한국 입국(APQA)은 입국일 기준 24개월 이내 0.5 IU/ml 이상 항체검사 결과가 필요합니다.");
          alertsEn.push("Korea APQA requires a >= 0.5 IU/ml rabies antibody test taken within 24 months of arrival.");
        }
        milestones.push({
          id: "kr_titer",
          date: titerDate,
          ok: !orderError && titerPassKr,
          titleKo: "항체 혈액검사 유효 확인 (대기 0일 · 24개월 유효)",
          titleEn: "Valid Antibody Test (0-Day Wait · 24-Month Validity)",
          descKo: "기준 충족 시 일본·유럽 같은 장기 대기 없이 즉시 입국 가능합니다.",
          descEn: "No mandatory 180-day wait when >= 0.5 IU/ml within 24 months."
        });
        summaryDday = titerDate;
      }
      if (targetDate) {
        milestones.push({
          id: "kr_cert",
          date: addDays(targetDate, -7),
          ok: !orderError,
          titleKo: "출발국 정부 검역증명서 발급 (입국 10일 이내)",
          titleEn: "Government Export Health Certificate (<=10d prior)",
          descKo: "인천·김포 등 입국 공항 검역본부 제출용 증명서를 준비하세요.",
          descEn: "Prepare endorsed export certificate for APQA inspection."
        });
      }
    } else if (regionId === "US_CDC") {
      var ageAtEntry = (birthDate && targetDate) ? diffDays(birthDate, targetDate) : null;
      var age6mOk = ageAtEntry === null || ageAtEntry >= 183;
      if (!age6mOk) {
        status = "danger";
        alertsKo.push("미국 CDC 규정상 입국 당일 강아지가 생후 만 6개월(약 183일) 이상이어야 합니다 (현재 " + ageAtEntry + "일).");
        alertsEn.push("US CDC requires dogs to be at least 6 months old (~183 days) on arrival (currently " + ageAtEntry + " days).");
      }
      if (birthDate) {
        milestones.push({
          id: "us_age",
          date: addDays(birthDate, 183),
          ok: age6mOk,
          titleKo: "생후 만 6개월령 충족일 (미국 입국 가능 시작일)",
          titleEn: "6-Month Minimum Age Reached (US Entry Eligible)",
          descKo: "6개월 미만 강아지는 미국 입국이 거절됩니다.",
          descEn: "Dogs under 6 months are denied US entry."
        });
      }
      if (targetDate) {
        milestones.push({
          id: "us_form",
          date: addDays(targetDate, -5),
          ok: !orderError && age6mOk,
          titleKo: "온라인 CDC 강아지 입국 신고서 제출 (발급 후 6개월 유효)",
          titleEn: "Submit Online CDC Dog Import Form (Valid 6 Months)",
          descKo: usRiskLevel === "high"
            ? "고위험국 체류 이력이 있으므로 추가 예방접종·항체검사 및 CDC 지정 시설 예약이 필요합니다."
            : "한국 등 저위험국 출발 시 온라인 신고서 영수증을 출력/모바일 저장해 탑승 시 제시하세요.",
          descEn: usRiskLevel === "high"
            ? "High-risk country travel in past 6 months requires extra rabies docs & CDC care reservation."
            : "Low-risk country arrival: carry digital/printed CDC receipt at boarding."
        });
        summaryDday = targetDate;
      }
    }

    if (targetDate) {
      milestones.push({
        id: "arrival",
        date: targetDate,
        ok: status === "pass",
        titleKo: "목적지 공항 입국 예정일",
        titleEn: "Target Airport Arrival Date",
        descKo: "모든 서류 원본과 칩 스캔 일치 여부를 최종 확인하세요.",
        descEn: "Carry all original signed certificates and verify microchip scan."
      });
    }

    milestones.sort(function (a, b) {
      return String(a.date || "").localeCompare(String(b.date || ""));
    });

    if (alertsKo.length === 0) {
      alertsKo.push("마이크로칩 선행 순서와 검역 대기 일정이 선택한 권역 기준을 안정적으로 충족합니다.");
      alertsEn.push("Microchip order and waiting period milestones satisfy the selected quarantine region.");
    }

    return {
      regionId: regionId,
      region: region,
      status: status,
      orderError: orderError,
      orderErrorDays: orderErrorDays,
      alertsKo: alertsKo,
      alertsEn: alertsEn,
      milestones: milestones,
      summaryDday: summaryDday,
      suggestedFix: suggestedFix
    };
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function buildIcsCalendar(milestones, petName, regionLabel, lang) {
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CabinPaws Atlas//Pet Quarantine Planner//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    var nowStamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    var safePet = petName || "Pet";
    (milestones || []).forEach(function (ms, idx) {
      if (!ms || !ms.date) return;
      var ymd = ms.date.replace(/-/g, "");
      if (!/^\d{8}$/.test(ymd)) return;
      var nextYmd = addDays(ms.date, 1).replace(/-/g, "");
      var summary = "[" + safePet + "] " + (lang === "ko" ? ms.titleKo : ms.titleEn);
      var desc = (regionLabel ? regionLabel + " — " : "") + (lang === "ko" ? ms.descKo : ms.descEn);
      lines.push("BEGIN:VEVENT");
      lines.push("UID:cabinpaws-" + ymd + "-" + idx + "@cabinpawsatlas");
      lines.push("DTSTAMP:" + nowStamp);
      lines.push("DTSTART;VALUE=DATE:" + ymd);
      lines.push("DTEND;VALUE=DATE:" + nextYmd);
      lines.push("SUMMARY:" + escapeIcsText(summary));
      lines.push("DESCRIPTION:" + escapeIcsText(desc));
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push("DESCRIPTION:" + escapeIcsText(summary));
      lines.push("TRIGGER:-P3D");
      lines.push("END:VALARM");
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
  }

  function validateMicrochip15(raw) {
    var digits = String(raw || "").replace(/\s+/g, "");
    if (!digits) return { state: "empty", digits: "" };
    if (/^\d{15}$/.test(digits)) return { state: "valid", digits: digits };
    return { state: "warn", digits: digits, length: digits.length };
  }

  function csvCell(val) {
    var s = String(val === undefined || val === null ? "" : val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function buildPassportCsv(pets) {
    var header = [
      "name",
      "species",
      "breed",
      "snub_nosed",
      "birth_date",
      "weight_kg",
      "height_cm",
      "length_cm",
      "microchip_15",
      "microchip_date",
      "rabies_v1_date",
      "rabies_v2_date",
      "titer_draw_date",
      "titer_iu_ml",
      "carrier_type",
      "carrier_l_cm",
      "carrier_w_cm",
      "carrier_h_cm",
      "carrier_squish_cm",
      "carrier_kg",
      "pet_seat_reserved",
      "cage_tag_attached",
      "quarantine_docs_printed"
    ];
    var rows = [header.join(",")];
    (pets || []).forEach(function (p) {
      var c = p.preferred_carrier || {};
      var ck = p.checklist || {};
      rows.push([
        p.name,
        p.species,
        p.breed,
        p.is_brachycephalic ? "YES" : "NO",
        p.birth_date,
        p.weight_kg,
        p.height_cm,
        p.length_cm,
        p.microchip_number,
        p.microchip_date,
        p.rabies_v1_date,
        p.rabies_v2_date,
        p.titer_draw_date,
        p.titer_iu_ml,
        c.type || "soft",
        c.l || "",
        c.w || "",
        c.h || "",
        c.squish_h || "",
        c.kg || "",
        ck.airline_pet_seat_reserved ? "DONE" : "TODO",
        ck.carrier_tag_attached ? "DONE" : "TODO",
        ck.quarantine_docs_printed ? "DONE" : "TODO"
      ].map(csvCell).join(","));
    });
    return "\uFEFF" + rows.join("\r\n") + "\r\n";
  }

  function parsePassportVaultText(rawText) {
    var parsed = JSON.parse(String(rawText || "{}"));
    var list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.pets) ? parsed.pets : []);
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error("empty_vault");
    }
    return list.filter(function (item) {
      return item && typeof item === "object" && (item.name || item.id);
    });
  }

  return {
    round1: round1,
    parseIsoDate: parseIsoDate,
    formatIsoDate: formatIsoDate,
    addDays: addDays,
    diffDays: diffDays,
    isDateInSeasonalBan: isDateInSeasonalBan,
    auditFlightJourney: auditFlightJourney,
    auditQuarantineTimeline: auditQuarantineTimeline,
    buildIcsCalendar: buildIcsCalendar,
    validateMicrochip15: validateMicrochip15,
    buildPassportCsv: buildPassportCsv,
    parsePassportVaultText: parsePassportVaultText
  };
});
