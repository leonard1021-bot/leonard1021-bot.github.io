(function (global) {
  "use strict";

  function round0(num) {
    return Math.round(Number(num || 0));
  }

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatUsd(val) {
    var n = round0(val);
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(n).toLocaleString("en-US");
  }

  function scrubEstimateText(rawText, lang) {
    var text = String(rawText || "");
    var isEn = lang === "en";
    var counts = {
      email: 0,
      vin: 0,
      license: 0,
      phone: 0,
      address: 0,
      total: 0
    };

    var tokens = {
      email: isEn ? "[REDACTED-EMAIL]" : "[이메일 가려짐]",
      vin: isEn ? "[REDACTED-VIN]" : "[차대번호 가려짐]",
      license: isEn ? "[REDACTED-LICENSE]" : "[면허·등록번호 가려짐]",
      phone: isEn ? "[REDACTED-PHONE]" : "[전화번호 가려짐]",
      address: isEn ? "[REDACTED-ADDRESS]" : "[집 주소 가려짐]"
    };

    // 1. Emails
    text = text.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, function () {
      counts.email += 1;
      return tokens.email;
    });

    // 2. 17-char Vehicle Identification Numbers (must contain at least 1 digit and 1 letter, excluding I/O/Q)
    text = text.replace(/\b(?=[A-HJ-NPR-Z0-9]*\d)(?=[A-HJ-NPR-Z0-9]*[A-HJ-NPR-Z])[A-HJ-NPR-Z0-9]{17}\b/g, function () {
      counts.vin += 1;
      return tokens.vin;
    });

    // 3. Contractor / Business Licenses & Korean Business IDs
    text = text.replace(/\b\d{3}-\d{2}-\d{5}\b/g, function () {
      counts.license += 1;
      return tokens.license;
    });
    text = text.replace(/\b(?:Lic(?:ense)?|CCB|ROC|CSLB|BAR|Reg)#?\s*[:#]?\s*[A-Z0-9-]{4,16}\b/gi, function () {
      counts.license += 1;
      return tokens.license;
    });
    text = text.replace(/사업자등록번호\s*[:：]?\s*[0-9-]{10,14}/g, function () {
      counts.license += 1;
      return tokens.license;
    });

    // 4. Phone Numbers (KR & North America)
    text = text.replace(/(?:\+?1[-\s.]?)?\(?\d{3}\)?[-\s.]\d{3}[-\s.]\d{4}\b/g, function () {
      counts.phone += 1;
      return tokens.phone;
    });
    text = text.replace(/\b01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}\b/g, function () {
      counts.phone += 1;
      return tokens.phone;
    });
    text = text.replace(/\b0(?:2|[3-6]\d)[-\s.]?\d{3,4}[-\s.]?\d{4}\b/g, function () {
      counts.phone += 1;
      return tokens.phone;
    });

    // 5. Street Addresses (EN & KR)
    text = text.replace(
      /\b\d{1,6}\s+[A-Za-z0-9.'-]+(?:\s+[A-Za-z0-9.'-]+){0,3}\s+(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Ln|Lane|Dr|Drive|Way|Ct|Court|Cir|Circle|Pl|Place|Terrace|Ter|Pkwy|Parkway|Hwy|Highway|Loop|Trl|Trail|Sq|Square)\b(?:\s*,?\s*(?:Apt|Unit|Suite|#)\s*[A-Za-z0-9-]+)?(?:\s*,?\s*[A-Za-z\s]{2,25},\s*[A-Z]{2}\s*\d{5}(?:-\d{4})?)?/gi,
      function () {
        counts.address += 1;
        return tokens.address;
      }
    );
    text = text.replace(
      /(?:(?:서울특별시|서울시|서울|부산광역시|부산시|부산|대구광역시|대구시|대구|인천광역시|인천시|인천|광주광역시|광주시|광주|대전광역시|대전시|대전|울산광역시|울산시|울산|세종특별자치시|세종시|경기도|강원특별자치도|강원도|충청북도|충청남도|전북특별자치도|전라북도|전라남도|경상북도|경상남도|제주특별자치도|제주도)\s+)?[가-힣]{1,8}(?:시|군|구)\s+(?:[가-힣]{1,8}구\s+)?[가-힣0-9]+(?:로|길)\s*\d+(?:-\d+)?(?:\s*[가-힣0-9]*길\s*\d+(?:-\d+)?)?(?:\s*,?\s*\d{1,4}동)?(?:\s*,?\s*\d{1,4}호)?/g,
      function () {
        counts.address += 1;
        return tokens.address;
      }
    );

    counts.total = counts.email + counts.vin + counts.license + counts.phone + counts.address;
    return {
      redactedText: text,
      counts: counts
    };
  }

  function auditAutoRepairFees(text, explicitSuppliesPct, explicitDiagFee) {
    var src = String(text || "");
    var suppliesPct = explicitSuppliesPct != null ? Number(explicitSuppliesPct) : 0;
    var diagFee = explicitDiagFee != null ? Number(explicitDiagFee) : 0;

    if (!suppliesPct) {
      var mPct = src.match(/(?:shop\s*supplies|소모품[^0-9%]{0,20})[^0-9]{0,12}(\d+(?:\.\d+)?)\s*%/i);
      if (mPct) suppliesPct = Number(mPct[1]);
    }
    if (!diagFee) {
      var mDiag = src.match(/(?:diagnostic\s*fee|진단비)[^0-9$]{0,35}\$\s*(\d+(?:\.\d+)?)/i);
      if (mDiag) diagFee = Number(mDiag[1]);
    }

    var issues = [];
    if (suppliesPct > 7) {
      issues.push({
        status: "warn",
        code: "shop_supplies_high",
        ko: "소모품비 " + suppliesPct.toFixed(1) + "% 청구 — 적정 상한(7%)을 초과했습니다.",
        en: "Shop supplies at " + suppliesPct.toFixed(1) + "% exceeds typical 7% cap."
      });
    }
    if (diagFee > 0 && /미차감|not\s*credited|duplicate/i.test(src)) {
      issues.push({
        status: "warn",
        code: "duplicate_diagnostic",
        ko: "진단비 " + formatUsd(diagFee) + " 수리 시 미차감 — 수리 진행 시 공제 요청이 필요합니다.",
        en: "Diagnostic fee (" + formatUsd(diagFee) + ") not credited toward repair."
      });
    }
    return {
      suppliesPct: suppliesPct,
      diagFee: diagFee,
      issues: issues
    };
  }

  function getTradeSpec(tradeId, benchmarksData) {
    var trades = (benchmarksData && benchmarksData.trades) || [];
    for (var i = 0; i < trades.length; i++) {
      if (trades[i].id === tradeId) return trades[i];
    }
    return trades[0] || { id: "roofing", name_ko: "지붕 교체", name_en: "Roofing", items: [] };
  }

  function calculateBidComparison(tradeId, bids, benchmarksData) {
    var trade = getTradeSpec(tradeId, benchmarksData);
    var items = trade.items || [];
    var rows = [];

    for (var i = 0; i < bids.length; i++) {
      var b = bids[i] || {};
      var baseAmount = Math.max(0, round0(b.amount));
      var inc = b.included || {};
      var missingItems = [];
      var adjustmentUsd = 0;

      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        var isIncluded = Boolean(inc[it.key]);
        if (!isIncluded) {
          var addUsd =
            it.type === "percent"
              ? Math.max(round0(it.estimate_usd || 0), round0((baseAmount * Number(it.estimate_pct || 15)) / 100))
              : round0(it.estimate_usd || 0);
          adjustmentUsd += addUsd;
          missingItems.push({
            key: it.key,
            label_ko: it.label_ko,
            label_en: it.label_en,
            addUsd: addUsd
          });
        }
      }

      rows.push({
        index: i,
        name: String(b.name || "Bid " + String.fromCharCode(65 + i)),
        name_en: String(b.name_en || b.name || "Bid " + String.fromCharCode(65 + i)),
        baseAmount: baseAmount,
        adjustmentUsd: adjustmentUsd,
        effectiveTotal: baseAmount + adjustmentUsd,
        depositPct: Number(b.depositPct || 0),
        openTMClause: Boolean(b.openTMClause),
        lienWaiverIncluded: Boolean(b.lienWaiverIncluded),
        missingItems: missingItems
      });
    }

    var lowestSurfaceIdx = 0;
    var lowestEffectiveIdx = 0;
    var maxTotal = 1;
    for (var r = 0; r < rows.length; r++) {
      if (rows[r].baseAmount < rows[lowestSurfaceIdx].baseAmount) lowestSurfaceIdx = r;
      if (rows[r].effectiveTotal < rows[lowestEffectiveIdx].effectiveTotal) lowestEffectiveIdx = r;
      if (rows[r].effectiveTotal > maxTotal) maxTotal = rows[r].effectiveTotal;
    }

    var lowballTrap = lowestSurfaceIdx !== lowestEffectiveIdx;
    var surfaceLowRow = rows[lowestSurfaceIdx];
    var bestRow = rows[lowestEffectiveIdx];
    var trapDiffUsd = surfaceLowRow && bestRow ? surfaceLowRow.effectiveTotal - bestRow.effectiveTotal : 0;

    return {
      trade: trade,
      rows: rows,
      lowestSurfaceIdx: lowestSurfaceIdx,
      lowestEffectiveIdx: lowestEffectiveIdx,
      maxTotal: maxTotal,
      lowballTrap: lowballTrap,
      trapDiffUsd: trapDiffUsd
    };
  }

  function renderBidBarChartSvg(compResult, lang, unlockedCount) {
    var rows = (compResult && compResult.rows) || [];
    var visibleCount = unlockedCount ? Math.min(rows.length, unlockedCount) : rows.length;
    var isEn = lang === "en";
    var rowHeight = 46;
    var topPad = 14;
    var svgH = Math.max(104, topPad + visibleCount * rowHeight + 12);
    var labelX = 12;
    var barX = 136;
    var barMaxW = 260;
    var maxVal = Math.max(1, compResult ? compResult.maxTotal : 1);

    var parts = [
      '<svg class="chart-svg" viewBox="0 0 560 ' + svgH + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    ];

    for (var i = 0; i < visibleCount; i++) {
      var row = rows[i];
      var y = topPad + i * rowHeight;
      var rawTitle = isEn ? row.name_en : row.name;
      var shortTitle = rawTitle.length > 16 ? rawTitle.slice(0, 15) + "..." : rawTitle;
      var baseW = Math.max(8, round0((row.baseAmount / maxVal) * barMaxW));
      var addW = row.adjustmentUsd > 0 ? Math.max(6, round0((row.adjustmentUsd / maxVal) * barMaxW)) : 0;
      if (baseW + addW > barMaxW) {
        addW = Math.max(4, barMaxW - baseW);
      }

      parts.push(
        '<text x="' + labelX + '" y="' + (y + 18) + '" fill="#1D1D1F" stroke="none" font-size="12" font-weight="600">' +
          escHtml(shortTitle) +
        "</text>"
      );
      parts.push(
        '<rect x="' + barX + '" y="' + (y + 4) + '" width="' + baseW + '" height="18" rx="4" fill="#1F4E79" stroke="none"/>'
      );
      if (addW > 0) {
        parts.push(
          '<rect x="' + (barX + baseW + 2) + '" y="' + (y + 4) + '" width="' + addW + '" height="18" rx="4" fill="#B84A27" stroke="none"/>'
        );
      }
      var totalLabel = formatUsd(row.effectiveTotal) + (row.adjustmentUsd > 0 ? " (+" + formatUsd(row.adjustmentUsd) + ")" : "");
      parts.push(
        '<text x="' + (barX + barMaxW + 10) + '" y="' + (y + 18) + '" fill="#1D1D1F" stroke="none" font-size="12" font-weight="700">' +
          escHtml(totalLabel) +
        "</text>"
      );
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function auditContractTerms(bid, benchmarksData, lang) {
    var b = bid || {};
    var rules = (benchmarksData && benchmarksData.deposit_rules) || {};
    var passMax = Number(rules.pass_max_pct || 15);
    var warnMax = Number(rules.warn_max_pct || 30);
    var depPct = Math.max(0, Number(b.depositPct || 0));
    var baseAmount = Math.max(0, round0(b.amount || 0));
    var openTM = Boolean(b.openTMClause);
    var lienOk = Boolean(b.lienWaiverIncluded);
    var isEn = lang === "en";

    var depositStatus = "pass";
    var depositTitleKo = "적정 착수금 범위 (" + depPct + "%)";
    var depositTitleEn = "Safe Upfront Deposit (" + depPct + "%)";
    var depositDescKo = "자재 반입 전 과도한 현금 선지급 위험이 낮습니다.";
    var depositDescEn = "Low upfront exposure before materials arrive on site.";

    if (depPct > warnMax) {
      depositStatus = "danger";
      depositTitleKo = "과다 선금 경고 (" + depPct + "%)";
      depositTitleEn = "Excessive Deposit Warning (" + depPct + "%)";
      depositDescKo =
        "자재 반입 전 30% 초과 선금은 시공 중단·잠적 시 회수가 매우 어렵습니다. 10~15% 착수금 후 단계별 지급으로 수정을 요청하세요.";
      depositDescEn =
        "Paying over 30% before materials arrive puts cash at high risk. Negotiate down to 10-15% at signing followed by milestone checks.";
    } else if (depPct > passMax) {
      depositStatus = "warn";
      depositTitleKo = "선금 비율 주의 (" + depPct + "%)";
      depositTitleEn = "Deposit Caution (" + depPct + "%)";
      depositDescKo = "자재가 현장에 실제로 반입된 뒤 중도금을 내는 조건으로 조율하세요.";
      depositDescEn = "Ask to move part of this payment until materials are physically delivered.";
    }

    var tmVerdict = openTM
      ? {
          status: "danger",
          title_ko: "현장 추가비 무제한 청구 조항 포함",
          title_en: "Open-Ended Extra Labor & Markup Clause Found",
          desc_ko: "'사전 서면 승인 없는 추가 공사비는 청구할 수 없다'는 상한 특약을 꼭 넣으세요.",
          desc_en: "Add a clause barring extra charges without advance written homeowner sign-off."
        }
      : {
          status: "pass",
          title_ko: "추가 공사비 사전 승인 구조",
          title_en: "No Uncapped Extra-Charge Clause",
          desc_ko: "임의 증액 조항이 없더라도 변경 시 서면 단가 합의를 유지하세요.",
          desc_en: "Keep requiring written price sign-off for any scope change."
        };

    var lienVerdict = lienOk
      ? {
          status: "pass",
          title_ko: "대금 완납 확인서 (압류 방지) 포함",
          title_en: "Subcontractor Payment Release Included",
          desc_ko: "잔금 지급 시 하도급·자재상 대금 완납 확인서를 실제로 수령하세요.",
          desc_en: "Collect signed conditional and unconditional waivers before final payment."
        }
      : {
          status: "warn",
          title_ko: "하도급 미지급 압류 방지 확인서 누락",
          title_en: "Missing Lien Waiver Protection",
          desc_ko:
            "원청에 돈을 다 내고도 하청·자재상 미지급으로 내 집·차에 압류가 걸릴 수 있습니다. 잔금 전 확인서 수취 조항을 추가하세요.",
          desc_en:
            "If the contractor fails to pay suppliers, a claim could attach to your home. Require lien release forms before final payment."
        };

    var overallStatus = "pass";
    if (depositStatus === "danger" || tmVerdict.status === "danger") {
      overallStatus = "danger";
    } else if (depositStatus === "warn" || lienVerdict.status === "warn") {
      overallStatus = "warn";
    }

    var rawMilestones = rules.milestones || [
      { step: 1, pct: 10, label_ko: "1단계 계약 체결 시 (착수금)", label_en: "Milestone 1: Signing", gate_ko: "서면 계약 확정 후", gate_en: "Signed scope" },
      { step: 2, pct: 30, label_ko: "2단계 자재 현장 반입 후", label_en: "Milestone 2: Delivery", gate_ko: "자재 현장 반입 확인 후", gate_en: "Materials on site" },
      { step: 3, pct: 40, label_ko: "3단계 중간 검사 통과 후", label_en: "Milestone 3: Rough-In", gate_ko: "중간 공정 확인 후", gate_en: "Mid-build inspection" },
      { step: 4, pct: 20, label_ko: "4단계 최종 검수·확인서 수취 후", label_en: "Milestone 4: Final", gate_ko: "압류 방지 확인서 수취 후", gate_en: "Lien release signed" }
    ];

    var milestones = [];
    for (var i = 0; i < rawMilestones.length; i++) {
      var ms = rawMilestones[i];
      milestones.push({
        step: ms.step,
        pct: ms.pct,
        amountUsd: round0((baseAmount * Number(ms.pct)) / 100),
        label_ko: ms.label_ko,
        label_en: ms.label_en,
        gate_ko: ms.gate_ko,
        gate_en: ms.gate_en
      });
    }

    return {
      overallStatus: overallStatus,
      deposit: {
        status: depositStatus,
        pct: depPct,
        title: isEn ? depositTitleEn : depositTitleKo,
        desc: isEn ? depositDescEn : depositDescKo,
        title_ko: depositTitleKo,
        title_en: depositTitleEn,
        desc_ko: depositDescKo,
        desc_en: depositDescEn
      },
      tmClause: tmVerdict,
      lienWaiver: lienVerdict,
      milestones: milestones
    };
  }

  function buildContractorQuestions(tradeId, compResult, auditResult, lang) {
    var isEn = lang === "en";
    var rows = (compResult && compResult.rows) || [];
    var missingMap = {};
    for (var i = 0; i < rows.length; i++) {
      var miss = rows[i].missingItems || [];
      for (var j = 0; j < miss.length; j++) {
        missingMap[miss[j].key] = isEn ? miss[j].label_en : miss[j].label_ko;
      }
    }
    var missingList = Object.values(missingMap);
    var lines = [];

    if (isEn) {
      lines.push("[BidShield Contractor Verification Checklist]");
      if (missingList.length > 0) {
        lines.push("1. Please confirm in writing whether these scope items are included: " + missingList.join("; ") + ".");
      } else {
        lines.push("1. Please confirm all line-item material specs, permits, and cleanup remain fixed at the quoted total.");
      }
      lines.push("2. Can we structure payments on a 10% signing / 30% material delivery / 40% mid-build / 20% final completion schedule?");
      lines.push("3. Please add a clause stating no extra labor or material markup will be billed without prior written approval.");
      lines.push("4. Will you provide signed conditional and unconditional lien waivers from subcontractors and suppliers before final payment?");
      lines.push("5. Please state the exact workmanship warranty duration and whether disposal/cleanup is included.");
    } else {
      lines.push("[시공사 확인 질문 및 계약 특약 요청서]");
      if (missingList.length > 0) {
        lines.push("1. 견적서에 명확히 적히지 않은 다음 항목의 포함 여부와 단가를 서면으로 확인 부탁드립니다: " + missingList.join(", ") + ".");
      } else {
        lines.push("1. 기재된 모든 자재 등급, 인허가비, 폐기물 반출 및 마감 청소가 추가 비용 없이 총액에 포함되는지 확인 부탁드립니다.");
      }
      lines.push("2. 대금 지급을 계약금 10% / 자재 현장 반입 후 30% / 중간 검사 후 40% / 최종 검수 후 잔금 20%로 조정할 수 있을까요?");
      lines.push("3. '사전 서면 합의 없는 현장 추가 공사비는 청구하지 않는다'는 특약을 계약서에 명시해 주시기 바랍니다.");
      lines.push("4. 잔금 지급 전 주요 자재상·하도급 대금 완납 확인서(압류 방지 확인서)를 전달받을 수 있는지 확인 부탁드립니다.");
      lines.push("5. 완공 후 시공 하자 보증 기간(년수)과 폐기물·현장 정리 포함 여부를 최종 확인해 주세요.");
    }
    return lines;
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

  function encodeBidHash(payload) {
    var p = payload || {};
    var compactBids = [];
    var srcBids = Array.isArray(p.bids) ? p.bids.slice(0, 3) : [];
    for (var i = 0; i < srcBids.length; i++) {
      var b = srcBids[i] || {};
      compactBids.push([
        String(b.name || "").slice(0, 48),
        round0(b.amount || 0),
        Number(b.depositPct || 0),
        b.openTMClause ? 1 : 0,
        b.lienWaiverIncluded ? 1 : 0,
        b.included || {}
      ]);
    }
    var compact = {
      v: 1,
      l: p.lang === "en" ? "en" : "ko",
      t: String(p.tradeId || "roofing"),
      a: round0(p.activeBidIndex || 0),
      b: compactBids
    };
    return "#bid=" + toBase64Url(JSON.stringify(compact));
  }

  function decodeBidHash(hashStr) {
    if (!hashStr) return null;
    var raw = String(hashStr);
    var idx = raw.indexOf("bid=");
    if (idx === -1) return null;
    var token = raw.slice(idx + 4).split("&")[0].trim();
    if (!token || token.length > 4096) return null;
    try {
      var parsed = JSON.parse(fromBase64Url(token));
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.b)) return null;
      var bids = [];
      for (var i = 0; i < parsed.b.length && i < 3; i++) {
        var arr = parsed.b[i];
        if (!Array.isArray(arr)) continue;
        bids.push({
          name: String(arr[0] || "Bid " + (i + 1)),
          name_en: String(arr[0] || "Bid " + (i + 1)),
          amount: Number(arr[1] || 0),
          depositPct: Number(arr[2] || 0),
          openTMClause: Boolean(arr[3]),
          lienWaiverIncluded: Boolean(arr[4]),
          included: arr[5] && typeof arr[5] === "object" ? arr[5] : {}
        });
      }
      if (bids.length === 0) return null;
      return {
        lang: parsed.l === "en" ? "en" : "ko",
        tradeId: String(parsed.t || "roofing"),
        activeBidIndex: Number(parsed.a || 0),
        bids: bids
      };
    } catch (_) {
      return null;
    }
  }

  function parsePolarLicenseResponse(data, config) {
    if (!data || typeof data !== "object") {
      return { valid: false, reason: "empty_response" };
    }
    var st = String(data.status || "").toLowerCase();
    if (st === "revoked" || st === "disabled" || st === "expired") {
      return { valid: false, reason: st };
    }
    var explicitlyValidated = data.validated === true || st === "granted" || Boolean(data.activation && data.activation.id);
    if (!explicitlyValidated) {
      return { valid: false, reason: "not_granted" };
    }
    var cfg = config || {};
    var pid = String(data.benefit_id || data.product_id || (data.license_key && data.license_key.benefit_id) || "");
    var metaTier = data.meta && data.meta.tier ? String(data.meta.tier).toLowerCase() : "";
    var tier = metaTier === "pro" || (cfg.polar_pro_product_id && pid === cfg.polar_pro_product_id) ? "pro" : "starter";
    return {
      valid: true,
      tier: tier,
      source: "polar_api",
      activationId: data.activation && data.activation.id ? String(data.activation.id) : ""
    };
  }

  function validateOfflineTestKey(rawKey, config) {
    if (!config || config.offline_test_mode !== true || config.polar_organization_id) {
      return null;
    }
    var key = String(rawKey || "").trim().toUpperCase();
    if (key.length < 12) return null;
    if (key.indexOf("BDSPRO-") === 0) {
      return { valid: true, tier: "pro", source: "offline_test" };
    }
    if (key.indexOf("BDS5-") === 0) {
      return { valid: true, tier: "starter", source: "offline_test" };
    }
    return null;
  }

  function matchContextualAffiliates(tradeId, activeTab, adapters) {
    if (!Array.isArray(adapters)) return [];
    var tId = String(tradeId || "roofing");
    var tabKey = String(activeTab || "compare");
    var scored = [];

    for (var i = 0; i < adapters.length; i++) {
      var ad = adapters[i];
      if (!ad || ad.enabled === false) continue;
      if ((ad.trades || []).indexOf(tId) === -1) continue;
      var score = 1;
      if ((ad.tabs || []).indexOf(tabKey) !== -1) score += 4;
      if (ad.category === "lead_gen" && tabKey === "compare") score += 2;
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
    escHtml: escHtml,
    formatUsd: formatUsd,
    scrubEstimateText: scrubEstimateText,
    auditAutoRepairFees: auditAutoRepairFees,
    getTradeSpec: getTradeSpec,
    calculateBidComparison: calculateBidComparison,
    renderBidBarChartSvg: renderBidBarChartSvg,
    auditContractTerms: auditContractTerms,
    buildContractorQuestions: buildContractorQuestions,
    encodeBidHash: encodeBidHash,
    decodeBidHash: decodeBidHash,
    parsePolarLicenseResponse: parsePolarLicenseResponse,
    validateOfflineTestKey: validateOfflineTestKey,
    matchContextualAffiliates: matchContextualAffiliates
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    global.BidShieldEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
