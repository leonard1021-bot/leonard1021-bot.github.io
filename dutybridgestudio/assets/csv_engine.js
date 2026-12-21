(function (root) {
  "use strict";

  function effectiveFxRates(matrix, activeCurrency, fxOverride) {
    var base = matrix && matrix.fx_rates ? matrix.fx_rates : { USD: 1.0 };
    var rates = {};
    var keys = Object.keys(base);
    for (var i = 0; i < keys.length; i += 1) {
      rates[keys[i]] = Number(base[keys[i]]);
    }
    var ov = Number(fxOverride);
    if (isFinite(ov) && ov > 0 && activeCurrency && activeCurrency !== "USD") {
      rates[activeCurrency] = ov;
    }
    return rates;
  }

  function convertCurrency(amount, fromCurrency, toCurrency, rates) {
    if (fromCurrency === toCurrency) return Number(amount);
    var rFrom = Number(rates[fromCurrency] || 1.0);
    var rTo = Number(rates[toCurrency] || 1.0);
    if (rFrom <= 0) rFrom = 1.0;
    return Number(amount) * (rTo / rFrom);
  }

  function applyPsychologicalRounding(rawPrice, mode) {
    var val = Number(rawPrice);
    if (!isFinite(val) || val <= 0) return 0.0;
    var cleanMode = String(mode || ".99").trim().toLowerCase();
    if (cleanMode === ".99") {
      var base99 = Math.floor(val) + 0.99;
      if (base99 + 1e-9 < val) base99 += 1.0;
      return Math.round(base99 * 100) / 100;
    }
    if (cleanMode === ".95") {
      var base95 = Math.floor(val) + 0.95;
      if (base95 + 1e-9 < val) base95 += 1.0;
      return Math.round(base95 * 100) / 100;
    }
    if (cleanMode === "whole") {
      return Math.ceil(val - 1e-9);
    }
    return Math.round(val * 100) / 100;
  }

  function findCategory(matrix, categoryId) {
    var cats = matrix.categories || [];
    for (var i = 0; i < cats.length; i += 1) {
      if (cats[i].id === categoryId) return cats[i];
    }
    return cats[0];
  }

  function round2(v) {
    return Math.round((Number(v) + Number.EPSILON) * 100) / 100;
  }

  function round1(v) {
    return Math.round((Number(v) + Number.EPSILON) * 10) / 10;
  }

  function calculateOrderMargin(matrix, params) {
    var p = params || {};
    var channelId = String(p.channel || "etsy");
    var destId = String(p.destination || "EU");
    var originId = String(p.origin || "OTHER");
    var categoryId = String(p.category || "stickers-stationery");
    var currency = String(p.currency || "EUR");
    var fxOverride = p.fx_rate !== undefined && p.fx_rate !== "" && p.fx_rate !== null ? Number(p.fx_rate) : null;

    var itemPrice = Math.max(0, Number(p.item_price || 0));
    var shippingCharged = Math.max(0, Number(p.shipping_charged || 0));
    var productCost = Math.max(0, Number(p.product_cost || 0));
    var actualPostage = Math.max(0, Number(p.actual_postage || 0));
    var hsLines = Math.max(1, Math.min(5, parseInt(p.hs_lines || 1, 10) || 1));
    var offsiteAds = Math.max(0, Number(p.offsite_ads || 0));
    var sellerCoversDuty = p.seller_covers_duty !== undefined ? Boolean(p.seller_covers_duty) : true;
    var targetMargin = Math.max(1, Math.min(80, Number(p.target_margin || 25)));
    var priceEnding = String(p.price_ending || ".99");

    var rates = effectiveFxRates(matrix, currency, fxOverride);
    var ch = (matrix.channels && matrix.channels[channelId]) || matrix.channels.etsy;
    var cat = findCategory(matrix, categoryId);
    var symbol = (matrix.currency_symbols && matrix.currency_symbols[currency]) || "$";

    var gross = itemPrice + shippingCharged;
    var adsRate = ch.supports_offsite_ads ? offsiteAds / 100.0 : 0.0;
    var basePct = Number(ch.transaction_pct) + Number(ch.payment_pct);
    var variableFeeRate = basePct + adsRate;

    var fixedPaymentFee = convertCurrency(Number(ch.fixed_fee_usd), "USD", currency, rates);
    var listingFee = convertCurrency(Number(ch.listing_fee_usd), "USD", currency, rates);
    var fixedChannelFee = fixedPaymentFee + listingFee;

    var minFeeLocal = convertCurrency(Number(ch.min_fee_usd || 0), "USD", currency, rates);
    var pctChannelFee = gross * basePct;
    if (minFeeLocal > 0 && gross > 0 && pctChannelFee < minFeeLocal) {
      pctChannelFee = minFeeLocal;
    }
    var offsiteAdsFee = gross * adsRate;
    var totalChannelFee = pctChannelFee + offsiteAdsFee + fixedChannelFee;

    var dutyRateOnItem = 0.0;
    var flatCustoms = 0.0;
    var customsNote = "Buyer pays customs & handling at delivery";

    if (sellerCoversDuty) {
      if (destId === "EU") {
        if (originId === "EU") {
          customsNote = "Intra-EU shipment (0% customs duty)";
        } else {
          var euThresh = convertCurrency(150.0, "EUR", currency, rates);
          if (itemPrice <= euThresh + 1e-9) {
            flatCustoms = hsLines * convertCurrency(5.0, "EUR", currency, rates);
            customsNote = "EU \u20ac3 duty + \u20ac2 handling \u00d7 " + hsLines + " category line(s)";
          } else {
            dutyRateOnItem = Number(cat.eu_duty_pct_over_150) / 100.0;
            flatCustoms = hsLines * convertCurrency(2.0, "EUR", currency, rates);
            customsNote = "Orders above \u20ac150: " + Number(cat.eu_duty_pct_over_150).toFixed(1) + "% duty + \u20ac2/line handling";
          }
        }
      } else if (destId === "US") {
        if (originId === "US") {
          customsNote = "Domestic US order (0% import duty)";
        } else {
          var usPct = Number(cat.us_base_duty_pct);
          if (originId === "CN") usPct = Number(cat.us_cn_duty_pct);
          else if (originId === "CA") usPct = Number(cat.us_base_duty_pct) * 0.5;
          dutyRateOnItem = usPct / 100.0;
          flatCustoms = convertCurrency(2.5, "USD", currency, rates);
          customsNote = "US duty-free limit ended: " + usPct.toFixed(1) + "% import tariff + ~$2.50 entry fee";
        }
      } else if (destId === "UK") {
        if (originId === "UK") {
          customsNote = "Domestic UK order (0% import duty)";
        } else {
          var ukThresh = convertCurrency(135.0, "GBP", currency, rates);
          if (itemPrice <= ukThresh + 1e-9) {
            customsNote = "UK \u00a3135 & under: 0% customs duty (VAT handled at checkout)";
          } else {
            dutyRateOnItem = Number(cat.uk_duty_pct_over_135) / 100.0;
            flatCustoms = convertCurrency(8.0, "GBP", currency, rates);
            customsNote = "UK over \u00a3135: " + Number(cat.uk_duty_pct_over_135).toFixed(1) + "% duty + \u00a38.00 handling";
          }
        }
      } else if (destId === "CA") {
        if (originId === "CA") {
          customsNote = "Domestic Canada order (0% import duty)";
        } else {
          var caThresh = convertCurrency(20.0, "CAD", currency, rates);
          if (itemPrice <= caThresh + 1e-9) {
            customsNote = "Canada CA$20 & under: duty-free threshold";
          } else {
            dutyRateOnItem = Number(cat.ca_duty_pct_over_20) / 100.0;
            flatCustoms = convertCurrency(9.95, "CAD", currency, rates);
            customsNote = "Canada over CA$20: " + Number(cat.ca_duty_pct_over_20).toFixed(1) + "% duty + CA$9.95 brokerage";
          }
        }
      } else if (destId === "AU") {
        var auThresh = convertCurrency(1000.0, "AUD", currency, rates);
        if (itemPrice <= auThresh + 1e-9) {
          customsNote = "Australia A$1,000 & under: 0% customs duty (10% GST)";
        } else {
          dutyRateOnItem = Number(cat.au_duty_pct_over_1000) / 100.0;
          flatCustoms = convertCurrency(12.0, "AUD", currency, rates);
          customsNote = "Australia over A$1,000: " + Number(cat.au_duty_pct_over_1000).toFixed(1) + "% duty + A$12 clearance";
        }
      }
    }

    var adValoremDuty = itemPrice * dutyRateOnItem;
    var totalCustoms = adValoremDuty + flatCustoms;
    var totalCogsPostage = productCost + actualPostage;
    var netProfit = gross - totalChannelFee - totalCustoms - totalCogsPostage;
    var netMarginPct = gross > 0 ? (netProfit / gross) * 100.0 : 0.0;

    var baseCosts = totalCogsPostage + fixedChannelFee + flatCustoms;
    var denomBe = 1.0 - variableFeeRate - dutyRateOnItem;
    var breakevenPrice = null;
    if (denomBe > 0.02) {
      var rawBe = (baseCosts - shippingCharged * (1.0 - variableFeeRate)) / denomBe;
      breakevenPrice = round2(Math.max(0, rawBe));
    }

    var m = targetMargin / 100.0;
    var denomTarget = 1.0 - variableFeeRate - dutyRateOnItem - m;
    var safeRawPrice = null;
    var safePrice = null;
    var marginUnreachable = false;
    if (denomTarget > 0.02) {
      var rawTarget = (baseCosts - shippingCharged * (1.0 - variableFeeRate - m)) / denomTarget;
      safeRawPrice = Math.max(0, rawTarget);
      safePrice = applyPsychologicalRounding(safeRawPrice, priceEnding);
    } else {
      marginUnreachable = true;
    }

    var status = "safe";
    if (netProfit < -0.005) status = "deficit";
    else if (netMarginPct < targetMargin - 0.05) status = "thin";

    return {
      channel: channelId,
      channel_name: ch.name,
      destination: destId,
      origin: originId,
      category: cat.id,
      category_name: cat.name,
      currency: currency,
      symbol: symbol,
      fx_rate_used: Math.round(Number(rates[currency] || 1.0) * 10000) / 10000,
      gross_revenue: round2(gross),
      channel_base_fee: round2(pctChannelFee + fixedChannelFee),
      offsite_ads_fee: round2(offsiteAdsFee),
      total_channel_fee: round2(totalChannelFee),
      customs_duty_ad_valorem: round2(adValoremDuty),
      customs_flat_handling: round2(flatCustoms),
      total_customs: round2(totalCustoms),
      total_fees_and_customs: round2(totalChannelFee + totalCustoms),
      cogs_and_postage: round2(totalCogsPostage),
      net_profit: round2(netProfit),
      net_margin_pct: round1(netMarginPct),
      breakeven_price: breakevenPrice,
      safe_raw_price: safeRawPrice !== null ? round2(safeRawPrice) : null,
      safe_price: safePrice,
      margin_unreachable: marginUnreachable,
      status: status,
      hs_lines: hsLines,
      customs_note: customsNote
    };
  }

  function computeBundleMatrix(matrix, params) {
    var shippingCharged = Math.max(0, Number((params && params.shipping_charged) || 0));
    var rows = [];
    for (var lines = 1; lines <= 5; lines += 1) {
      var rowParams = {};
      var keys = Object.keys(params || {});
      for (var i = 0; i < keys.length; i += 1) {
        rowParams[keys[i]] = params[keys[i]];
      }
      rowParams.hs_lines = lines;
      var res = calculateOrderMargin(matrix, rowParams);
      var beTotal = res.breakeven_price !== null ? round2(res.breakeven_price + shippingCharged) : null;
      var tip = "Safe when item total covers extra per-category fee";
      if (lines === 1) tip = "Lowest customs cost \u2014 single-category parcel";
      else if (res.status === "deficit") tip = "Pre-pack as 1 set SKU or enforce minimum bundle spend";
      rows.push({
        hs_lines: lines,
        customs_cost: res.total_customs,
        net_profit: res.net_profit,
        net_margin_pct: res.net_margin_pct,
        breakeven_total: beTotal,
        safe_bundle_price: res.safe_price,
        status: res.status,
        tip: tip
      });
    }
    return rows;
  }

  function parseCsvRfc4180(text) {
    if (!text) return { headers: [], rows: [] };
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);

    var rows = [];
    var currentRow = [];
    var field = "";
    var inQuotes = false;
    var i = 0;
    var n = text.length;

    while (i < n) {
      var ch = text.charAt(i);
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < n && text.charAt(i + 1) === '"') {
            field += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i += 1;
          continue;
        }
        field += ch;
        i += 1;
        continue;
      }

      if (ch === '"' && field.length === 0) {
        inQuotes = true;
        i += 1;
        continue;
      }
      if (ch === ",") {
        currentRow.push(field);
        field = "";
        i += 1;
        continue;
      }
      if (ch === "\r") {
        if (i + 1 < n && text.charAt(i + 1) === "\n") i += 1;
        currentRow.push(field);
        rows.push(currentRow);
        currentRow = [];
        field = "";
        i += 1;
        continue;
      }
      if (ch === "\n") {
        currentRow.push(field);
        rows.push(currentRow);
        currentRow = [];
        field = "";
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
    }

    if (field.length > 0 || currentRow.length > 0) {
      currentRow.push(field);
      rows.push(currentRow);
    }

    while (rows.length > 0 && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === "") {
      rows.pop();
    }
    if (rows.length === 0) return { headers: [], rows: [] };

    var headers = rows[0].map(function (h) { return String(h || "").trim(); });
    var width = headers.length;
    var dataRows = [];
    for (var r = 1; r < rows.length; r += 1) {
      var row = rows[r];
      if (row.length === 1 && String(row[0] || "").trim() === "") continue;
      var padded = row.slice(0, width);
      while (padded.length < width) padded.push("");
      dataRows.push(padded);
    }
    return { headers: headers, rows: dataRows };
  }

  function escapeCsvCell(value) {
    var s = value === null || value === undefined ? "" : String(value);
    if (s.indexOf(",") !== -1 || s.indexOf('"') !== -1 || s.indexOf("\n") !== -1 || s.indexOf("\r") !== -1) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function serializeCsvRfc4180(headers, rows, includeBom) {
    var lines = [headers.map(escapeCsvCell).join(",")];
    for (var i = 0; i < rows.length; i += 1) {
      lines.push(rows[i].map(escapeCsvCell).join(","));
    }
    var out = lines.join("\r\n") + "\r\n";
    return includeBom ? "\ufeff" + out : out;
  }

  function detectCsvFormat(headers) {
    var lowered = {};
    for (var i = 0; i < headers.length; i += 1) {
      lowered[String(headers[i] || "").trim().toLowerCase()] = true;
    }
    if (lowered["handle"] && (lowered["variant price"] || lowered["variant sku"])) {
      return "shopify";
    }
    if (lowered["listing id"] || (lowered["title"] && lowered["price"])) {
      return "etsy";
    }
    return "generic";
  }

  function pickColumn(headers, candidates) {
    var byLower = {};
    for (var i = 0; i < headers.length; i += 1) {
      byLower[String(headers[i] || "").trim().toLowerCase()] = headers[i];
    }
    for (var c = 0; c < candidates.length; c += 1) {
      if (byLower[candidates[c]]) return byLower[candidates[c]];
    }
    for (var j = 0; j < headers.length; j += 1) {
      var hl = String(headers[j] || "").trim().toLowerCase();
      for (var k = 0; k < candidates.length; k += 1) {
        if (hl.indexOf(candidates[k]) !== -1) return headers[j];
      }
    }
    return "";
  }

  function autoMapColumns(headers) {
    return {
      title: pickColumn(headers, ["title", "product name", "name", "item title", "handle"]),
      sku: pickColumn(headers, ["variant sku", "sku", "seller sku", "item sku"]),
      price: pickColumn(headers, ["variant price", "price", "selling price", "retail price"]),
      cost: pickColumn(headers, ["cost per item", "cost", "cogs", "unit cost", "product cost"]),
      hs: pickColumn(headers, ["hs code", "hs tariff number", "harmonized system code", "tariff code", "hs"]),
      origin: pickColumn(headers, ["country of origin", "origin country", "country/region of manufacture", "origin"]),
      pid: pickColumn(headers, ["listing id", "variant sku", "sku", "product id", "barcode", "handle"])
    };
  }

  function parseMoney(raw) {
    var str = String(raw || "");
    var cleaned = "";
    for (var i = 0; i < str.length; i += 1) {
      var ch = str.charAt(i);
      if ((ch >= "0" && ch <= "9") || ch === "." || ch === "-") {
        cleaned += ch;
      }
    }
    if (!cleaned || cleaned === "-" || cleaned === "." || cleaned === "-.") return null;
    var num = Number(cleaned);
    return isFinite(num) ? num : null;
  }

  function normalizeOriginCode(rawOrigin, matrix) {
    var val = String(rawOrigin || "").trim().toUpperCase();
    if (!val) return "OTHER";
    if (matrix && matrix.origins && matrix.origins[val]) return val;
    var euCountries = {
      AT: 1, BE: 1, BG: 1, HR: 1, CY: 1, CZ: 1, DK: 1, EE: 1, FI: 1,
      FR: 1, DE: 1, GR: 1, HU: 1, IE: 1, IT: 1, LV: 1, LT: 1, LU: 1,
      MT: 1, NL: 1, PL: 1, PT: 1, RO: 1, SK: 1, SI: 1, ES: 1, SE: 1,
      "EUROPEAN UNION": 1
    };
    if (euCountries[val]) return "EU";
    if (val === "GB" || val === "UNITED KINGDOM") return "UK";
    if (val === "CHINA" || val === "PRC") return "CN";
    if (val === "UNITED STATES" || val === "USA" || val === "U.S.A.") return "US";
    if (val === "CANADA") return "CA";
    return "OTHER";
  }

  function auditAndPatchCsv(matrix, headers, rows, options) {
    var opts = options || {};
    var fmt = detectCsvFormat(headers);
    var mapping = opts.colMap || autoMapColumns(headers);
    var idxMap = {};
    var mapKeys = Object.keys(mapping);
    for (var m = 0; m < mapKeys.length; m += 1) {
      var key = mapKeys[m];
      idxMap[key] = mapping[key] ? headers.indexOf(mapping[key]) : -1;
    }

    var channel = opts.channel || "etsy";
    var destination = opts.destination || "EU";
    var currency = opts.currency || "EUR";
    var fallbackCostPct = opts.fallbackCostPct !== undefined ? Number(opts.fallbackCostPct) : 35;
    var defaultPostage = opts.defaultPostage !== undefined ? Number(opts.defaultPostage) : 4.5;
    var assumedHsLines = opts.assumedHsLines !== undefined ? parseInt(opts.assumedHsLines, 10) || 1 : 1;
    var targetMargin = opts.targetMargin !== undefined ? Number(opts.targetMargin) : 25;
    var adsBuffer = opts.adsBuffer !== undefined ? Number(opts.adsBuffer) : 0;
    var priceEnding = opts.priceEnding || ".99";
    var categoryId = opts.categoryId || "stickers-stationery";

    var auditedRows = [];
    var patchedMatrix = [];
    var complianceRows = [];
    var deficitCount = 0;
    var missingCustomsCount = 0;
    var safeCount = 0;

    for (var r = 0; r < rows.length; r += 1) {
      var rawRow = rows[r];
      var readCell = function (fieldKey) {
        var idx = idxMap[fieldKey];
        return idx >= 0 && idx < rawRow.length ? String(rawRow[idx] || "").trim() : "";
      };

      var title = readCell("title") || ("Row " + (r + 1));
      var sku = readCell("sku");
      var pid = readCell("pid") || sku;
      var hsCode = readCell("hs");
      var originRaw = readCell("origin").toUpperCase();
      var priceVal = parseMoney(readCell("price"));
      if (priceVal === null) priceVal = 0;
      var costVal = parseMoney(readCell("cost"));
      if (costVal === null) costVal = round2(priceVal * (fallbackCostPct / 100.0));

      var originNorm = normalizeOriginCode(originRaw, matrix);

      var calc = calculateOrderMargin(matrix, {
        channel: channel,
        destination: destination,
        origin: originNorm,
        category: categoryId,
        currency: currency,
        item_price: priceVal,
        shipping_charged: 0,
        product_cost: costVal,
        actual_postage: defaultPostage,
        hs_lines: assumedHsLines,
        offsite_ads: adsBuffer,
        seller_covers_duty: true,
        target_margin: targetMargin,
        price_ending: priceEnding
      });

      var missingFlags = [];
      if (!hsCode) missingFlags.push("HS Code");
      if (!originRaw) missingFlags.push("Origin");
      if (!pid) missingFlags.push("Product ID");

      if (missingFlags.length > 0) missingCustomsCount += 1;
      if (calc.status === "deficit") deficitCount += 1;
      else if (calc.status === "safe") safeCount += 1;

      var safePrice = calc.safe_price !== null ? calc.safe_price : priceVal;
      var newRow = rawRow.slice();
      var priceColIdx = idxMap.price;
      if (priceColIdx >= 0 && priceColIdx < newRow.length && priceVal > 0) {
        newRow[priceColIdx] = safePrice.toFixed(2);
      }
      patchedMatrix.push(newRow);

      if (missingFlags.length > 0 || calc.status === "deficit") {
        complianceRows.push([
          sku || pid || ("ROW-" + (r + 1)),
          title,
          priceVal.toFixed(2),
          safePrice.toFixed(2),
          hsCode || "MISSING - Add 6-digit HS",
          originRaw || "MISSING - Add ISO Origin",
          pid || "MISSING - Add SKU/Listing ID",
          missingFlags.length > 0 ? missingFlags.join(", ") : "Price Deficit Only"
        ]);
      }

      auditedRows.push({
        row_index: r,
        sku: sku || pid || ("ROW-" + (r + 1)),
        title: title,
        current_price: round2(priceVal),
        net_profit: calc.net_profit,
        net_margin_pct: calc.net_margin_pct,
        missing_flags: missingFlags,
        safe_price: round2(safePrice),
        status: calc.status
      });
    }

    auditedRows.sort(function (a, b) {
      var rankA = a.status === "deficit" ? 0 : (a.missing_flags.length > 0 ? 1 : 2);
      var rankB = b.status === "deficit" ? 0 : (b.missing_flags.length > 0 ? 1 : 2);
      if (rankA !== rankB) return rankA - rankB;
      return a.net_profit - b.net_profit;
    });

    var complianceHeaders = [
      "SKU / ID",
      "Product Name",
      "Current Price",
      "Recommended Safe Price",
      "HS Code",
      "Country of Origin",
      "Product Identifier (PID)",
      "Action Required"
    ];

    return {
      detected_format: fmt,
      column_map: mapping,
      total_rows: rows.length,
      deficit_count: deficitCount,
      missing_customs_count: missingCustomsCount,
      safe_count: safeCount,
      rows: auditedRows,
      patched_csv_text: serializeCsvRfc4180(headers, patchedMatrix, false),
      compliance_csv_text: serializeCsvRfc4180(complianceHeaders, complianceRows, true)
    };
  }

  var api = {
    convertCurrency: convertCurrency,
    applyPsychologicalRounding: applyPsychologicalRounding,
    calculateOrderMargin: calculateOrderMargin,
    computeBundleMatrix: computeBundleMatrix,
    parseCsvRfc4180: parseCsvRfc4180,
    serializeCsvRfc4180: serializeCsvRfc4180,
    detectCsvFormat: detectCsvFormat,
    autoMapColumns: autoMapColumns,
    auditAndPatchCsv: auditAndPatchCsv
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.DutyBridgeEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
