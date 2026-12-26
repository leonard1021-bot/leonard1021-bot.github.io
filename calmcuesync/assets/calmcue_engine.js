(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CalmCueEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var ANTECEDENTS = ["hunger", "fatigue", "transition", "sensory", "refusal"];
  var RESPONSES = ["warning", "choice", "empathy_limit", "yell", "bribe"];
  var CAREGIVERS = ["mom", "dad", "grandparent"];
  var CONSISTENT_SET = { warning: true, choice: true, empathy_limit: true };

  var PSEO_TRIGGER_MAP = {
    "hunger-crash": "hunger",
    "sleep-debt": "fatigue",
    "screen-transition": "transition",
    "sensory-overload": "sensory",
    "store-refusal": "refusal",
    "after-school-restraint": "transition",
    "bedtime-resistance": "fatigue",
    "sibling-conflict": "refusal",
    "morning-rush": "transition"
  };

  function clampInt(val, min, max, fallback) {
    var n = parseInt(val, 10);
    if (!Number.isFinite(n)) return fallback;
    if (n < min) return min;
    if (n > max) return max;
    return n;
  }

  function makeId(ts) {
    var rnd = Math.floor(Math.random() * 65536).toString(16);
    while (rnd.length < 4) rnd = "0" + rnd;
    return "cc_" + Math.floor((ts || Date.now()) / 1000) + "_" + rnd;
  }

  function normalizeEventRecord(raw, nowMs) {
    var r = raw && typeof raw === "object" ? raw : {};
    var now = Number.isFinite(nowMs) ? nowMs : Date.now();
    var ts = Number(r.ts);
    if (!Number.isFinite(ts) || ts <= 0) ts = now;

    var ant = ANTECEDENTS.indexOf(r.antecedent) !== -1 ? r.antecedent : "refusal";
    var resp = RESPONSES.indexOf(r.response) !== -1 ? r.response : "empathy_limit";
    var cg = CAREGIVERS.indexOf(r.caregiver) !== -1 ? r.caregiver : "mom";
    var childId = typeof r.childId === "string" && r.childId.trim() ? r.childId.trim().slice(0, 16) : "c1";
    var intensity = clampInt(r.intensity, 1, 5, 3);
    var recMin = clampInt(r.recoveryMin, 1, 180, 7);
    var note = typeof r.note === "string" ? r.note.trim().slice(0, 120) : "";
    var id = typeof r.id === "string" && r.id.trim() ? r.id.trim().slice(0, 48) : makeId(ts);

    return {
      id: id,
      ts: Math.round(ts),
      childId: childId,
      antecedent: ant,
      intensity: intensity,
      recoveryMin: recMin,
      response: resp,
      caregiver: cg,
      note: note
    };
  }

  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(str, "utf8"));
    }
    var utf8 = unescape(encodeURIComponent(str));
    var bytes = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) {
      bytes[i] = utf8.charCodeAt(i);
    }
    return bytes;
  }

  function bytesToUtf8(bytes) {
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder("utf-8").decode(bytes);
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(bytes).toString("utf8");
    }
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return decodeURIComponent(escape(bin));
  }

  function bytesToBase64Url(bytes) {
    var b64;
    if (typeof Buffer !== "undefined" && typeof btoa === "undefined") {
      b64 = Buffer.from(bytes).toString("base64");
    } else {
      var bin = "";
      for (var i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
      }
      b64 = btoa(bin);
    }
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(str) {
    var norm = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
    while (norm.length % 4 !== 0) norm += "=";
    if (typeof Buffer !== "undefined" && typeof atob === "undefined") {
      return new Uint8Array(Buffer.from(norm, "base64"));
    }
    var bin = atob(norm);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function encodeSyncHash(records, options) {
    var opts = options || {};
    var maxCount = clampInt(opts.maxRecords, 1, 80, 30);
    var list = Array.isArray(records) ? records.map(function (r) { return normalizeEventRecord(r); }) : [];
    list.sort(function (a, b) { return b.ts - a.ts; });
    var packed = list.slice(0, maxCount).map(function (r) {
      var tuple = [
        r.id,
        Math.floor(r.ts / 60000),
        r.childId,
        ANTECEDENTS.indexOf(r.antecedent),
        r.intensity,
        r.recoveryMin,
        RESPONSES.indexOf(r.response),
        CAREGIVERS.indexOf(r.caregiver)
      ];
      if (r.note) tuple.push(r.note);
      return tuple;
    });
    var jsonStr = JSON.stringify(packed);
    var token = bytesToBase64Url(utf8ToBytes(jsonStr));
    return "v1." + token;
  }

  function decodeSyncHash(hashStr) {
    var raw = String(hashStr || "").trim();
    if (!raw) return [];
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    if (raw.indexOf("sync=") === 0) raw = raw.slice(5);
    var idx = raw.indexOf("sync=");
    if (idx !== -1 && raw.indexOf("v1.") !== 0) {
      raw = raw.slice(idx + 5);
    }
    if (raw.indexOf("v1.") !== 0) {
      throw new Error("Unsupported sync token format");
    }
    var token = raw.slice(3);
    if (!token) return [];
    var bytes = base64UrlToBytes(token);
    var parsed = JSON.parse(bytesToUtf8(bytes));
    if (!Array.isArray(parsed)) {
      throw new Error("Invalid sync payload");
    }
    var out = [];
    for (var i = 0; i < parsed.length; i++) {
      var row = parsed[i];
      if (!Array.isArray(row) || row.length < 8) continue;
      out.push(
        normalizeEventRecord({
          id: String(row[0] || ""),
          ts: Number(row[1]) * 60000,
          childId: String(row[2] || "c1"),
          antecedent: ANTECEDENTS[row[3]] || "refusal",
          intensity: row[4],
          recoveryMin: row[5],
          response: RESPONSES[row[6]] || "empathy_limit",
          caregiver: CAREGIVERS[row[7]] || "mom",
          note: row.length > 8 ? String(row[8] || "") : ""
        })
      );
    }
    return out;
  }

  function buildSyncUrl(baseUrl, records, options) {
    var cleanBase = String(baseUrl || "").split("#")[0];
    var token = encodeSyncHash(records, options);
    return cleanBase + "#sync=" + token;
  }

  function buildBoundedSyncUrl(baseUrl, records, options) {
    var opts = options || {};
    var maxRecords = clampInt(opts.maxRecords, 1, 80, 30);
    var maxBytes = clampInt(opts.maxBytes, 200, 1150, 950);
    var cleanBase = String(baseUrl || "").split("#")[0];
    var list = Array.isArray(records) ? records.slice().sort(function (a, b) { return Number(b.ts) - Number(a.ts); }) : [];
    if (!list.length) {
      return { url: cleanBase, packedCount: 0, totalCount: 0 };
    }
    var upper = Math.min(maxRecords, list.length);
    for (var limit = upper; limit >= 1; limit -= 1) {
      var candidate = buildSyncUrl(cleanBase, list.slice(0, limit), { maxRecords: limit });
      if (utf8ToBytes(candidate).length <= maxBytes) {
        return { url: candidate, packedCount: limit, totalCount: list.length };
      }
    }
    var singleUrl = buildSyncUrl(cleanBase, list.slice(0, 1), { maxRecords: 1 });
    return { url: singleUrl, packedCount: 1, totalCount: list.length };
  }

  function mergeSyncedLogs(localRecords, incomingRecords) {
    var existing = Array.isArray(localRecords) ? localRecords.map(function (r) { return normalizeEventRecord(r); }) : [];
    var incoming = Array.isArray(incomingRecords) ? incomingRecords.map(function (r) { return normalizeEventRecord(r); }) : [];
    var seen = {};
    var merged = [];
    for (var i = 0; i < existing.length; i++) {
      var rec = existing[i];
      if (!seen[rec.id]) {
        seen[rec.id] = true;
        merged.push(rec);
      }
    }
    var addedCount = 0;
    var skippedCount = 0;
    for (var j = 0; j < incoming.length; j++) {
      var inc = incoming[j];
      if (seen[inc.id]) {
        skippedCount += 1;
      } else {
        seen[inc.id] = true;
        merged.push(inc);
        addedCount += 1;
      }
    }
    merged.sort(function (a, b) { return b.ts - a.ts; });
    return {
      merged: merged,
      addedCount: addedCount,
      skippedCount: skippedCount
    };
  }

  function filterRecordsByDays(records, days, nowMs) {
    var list = Array.isArray(records) ? records : [];
    if (!days || days <= 0) return list.slice();
    var now = Number.isFinite(nowMs) ? nowMs : Date.now();
    var cutoff = now - days * 86400000;
    return list.filter(function (r) {
      return Number(r.ts) >= cutoff;
    });
  }

  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  function computeMedian(nums) {
    if (!nums.length) return 0;
    var s = nums.slice().sort(function (a, b) { return a - b; });
    var mid = Math.floor(s.length / 2);
    if (s.length % 2 === 1) return s[mid];
    return round1((s[mid - 1] + s[mid]) / 2);
  }

  function computeSummary(records, options) {
    var opts = options || {};
    var filtered = opts.days ? filterRecordsByDays(records, opts.days, opts.nowMs) : (records || []).slice();
    var total = filtered.length;
    if (total === 0) {
      return {
        totalLogs: 0,
        avgRecoveryMin: 0,
        medianRecoveryMin: 0,
        winRatePct: 0,
        topTriggers: [],
        byResponse: RESPONSES.map(function (id) {
          return { id: id, count: 0, avgRecoveryMin: 0, winRatePct: 0, isConsistent: Boolean(CONSISTENT_SET[id]) };
        }),
        bestResponse: null,
        byCaregiver: CAREGIVERS.map(function (id) {
          return { id: id, count: 0, avgRecoveryMin: 0, winRatePct: 0, consistentPct: 0 };
        })
      };
    }

    var sumRec = 0;
    var recList = [];
    var winCount = 0;
    var trigCounts = {};
    var respBuckets = {};
    var cgBuckets = {};

    ANTECEDENTS.forEach(function (a) { trigCounts[a] = 0; });
    RESPONSES.forEach(function (r) { respBuckets[r] = { count: 0, sumRec: 0, wins: 0 }; });
    CAREGIVERS.forEach(function (c) { cgBuckets[c] = { count: 0, sumRec: 0, wins: 0, consistent: 0 }; });

    for (var i = 0; i < filtered.length; i++) {
      var item = filtered[i];
      var recMin = Number(item.recoveryMin) || 7;
      sumRec += recMin;
      recList.push(recMin);
      var isWin = recMin <= 7;
      if (isWin) winCount += 1;

      if (trigCounts[item.antecedent] !== undefined) {
        trigCounts[item.antecedent] += 1;
      }
      if (respBuckets[item.response]) {
        respBuckets[item.response].count += 1;
        respBuckets[item.response].sumRec += recMin;
        if (isWin) respBuckets[item.response].wins += 1;
      }
      if (cgBuckets[item.caregiver]) {
        cgBuckets[item.caregiver].count += 1;
        cgBuckets[item.caregiver].sumRec += recMin;
        if (isWin) cgBuckets[item.caregiver].wins += 1;
        if (CONSISTENT_SET[item.response]) cgBuckets[item.caregiver].consistent += 1;
      }
    }

    var topTriggers = Object.keys(trigCounts)
      .filter(function (k) { return trigCounts[k] > 0; })
      .map(function (k) {
        return {
          id: k,
          count: trigCounts[k],
          pct: Math.round((trigCounts[k] / total) * 100)
        };
      })
      .sort(function (a, b) { return b.count - a.count; });

    var byResponse = RESPONSES.map(function (id) {
      var b = respBuckets[id];
      return {
        id: id,
        count: b.count,
        avgRecoveryMin: b.count ? round1(b.sumRec / b.count) : 0,
        winRatePct: b.count ? Math.round((b.wins / b.count) * 100) : 0,
        isConsistent: Boolean(CONSISTENT_SET[id])
      };
    });

    var activeResponses = byResponse.filter(function (r) { return r.count > 0; });
    activeResponses.sort(function (a, b) {
      if (b.winRatePct !== a.winRatePct) return b.winRatePct - a.winRatePct;
      return a.avgRecoveryMin - b.avgRecoveryMin;
    });

    var byCaregiver = CAREGIVERS.map(function (id) {
      var b = cgBuckets[id];
      return {
        id: id,
        count: b.count,
        avgRecoveryMin: b.count ? round1(b.sumRec / b.count) : 0,
        winRatePct: b.count ? Math.round((b.wins / b.count) * 100) : 0,
        consistentPct: b.count ? Math.round((b.consistent / b.count) * 100) : 0
      };
    });

    return {
      totalLogs: total,
      avgRecoveryMin: round1(sumRec / total),
      medianRecoveryMin: computeMedian(recList),
      winRatePct: Math.round((winCount / total) * 100),
      topTriggers: topTriggers,
      byResponse: byResponse,
      bestResponse: activeResponses.length ? activeResponses[0] : null,
      byCaregiver: byCaregiver
    };
  }

  function computeConsistencyScore(records, options) {
    var opts = options || {};
    var windowDays = opts.days !== undefined ? opts.days : 14;
    var filtered = windowDays > 0 ? filterRecordsByDays(records, windowDays, opts.nowMs) : (records || []).slice();
    if (!filtered.length) {
      return {
        active: false,
        score: null,
        status: "pending",
        consistentPct: 0,
        caregiverCount: 0,
        maxGapPct: 0
      };
    }

    var cgStats = {};
    var totalConsistent = 0;
    for (var i = 0; i < filtered.length; i++) {
      var r = filtered[i];
      if (!cgStats[r.caregiver]) cgStats[r.caregiver] = { total: 0, consistent: 0 };
      cgStats[r.caregiver].total += 1;
      if (CONSISTENT_SET[r.response]) {
        cgStats[r.caregiver].consistent += 1;
        totalConsistent += 1;
      }
    }

    var activeCaregivers = Object.keys(cgStats);
    var consistentPct = (totalConsistent / filtered.length) * 100;
    if (activeCaregivers.length < 2) {
      return {
        active: false,
        score: null,
        status: "pending",
        consistentPct: Math.round(consistentPct),
        caregiverCount: activeCaregivers.length,
        maxGapPct: 0
      };
    }

    var rates = activeCaregivers.map(function (k) {
      return (cgStats[k].consistent / cgStats[k].total) * 100;
    });
    var minRate = Math.min.apply(null, rates);
    var maxRate = Math.max.apply(null, rates);
    var maxGapPct = maxRate - minRate;

    var basePoints = (consistentPct / 100) * 70;
    var gapPoints = 30 - Math.min(30, maxGapPct * 0.4);
    var score = Math.round(Math.max(0, Math.min(100, basePoints + gapPoints)));
    var status = score >= 75 ? "aligned" : (score >= 50 ? "needs_sync" : "divergent");

    return {
      active: true,
      score: score,
      status: status,
      consistentPct: Math.round(consistentPct),
      caregiverCount: activeCaregivers.length,
      maxGapPct: Math.round(maxGapPct)
    };
  }

  function hourToSlotId(hour) {
    if (hour >= 6 && hour <= 11) return "morning";
    if (hour >= 12 && hour <= 17) return "afternoon";
    if (hour >= 18 && hour <= 21) return "evening";
    return "night";
  }

  function computeTimeOfDayHeatmap(records, options) {
    var opts = options || {};
    var filtered = opts.days ? filterRecordsByDays(records, opts.days, opts.nowMs) : (records || []).slice();
    var slotOrder = ["morning", "afternoon", "evening", "night"];
    var buckets = {
      morning: { count: 0, sumIntensity: 0, sumRecovery: 0 },
      afternoon: { count: 0, sumIntensity: 0, sumRecovery: 0 },
      evening: { count: 0, sumIntensity: 0, sumRecovery: 0 },
      night: { count: 0, sumIntensity: 0, sumRecovery: 0 }
    };
    var hourlyCounts = [];
    for (var h = 0; h < 24; h++) hourlyCounts.push(0);

    var matrix = {};
    for (var d = 0; d < 7; d++) {
      matrix[d] = { morning: 0, afternoon: 0, evening: 0, night: 0 };
    }

    for (var i = 0; i < filtered.length; i++) {
      var r = filtered[i];
      var dt = new Date(Number(r.ts));
      var hr = dt.getHours();
      var dow = dt.getDay();
      var slotId = hourToSlotId(hr);
      buckets[slotId].count += 1;
      buckets[slotId].sumIntensity += Number(r.intensity) || 3;
      buckets[slotId].sumRecovery += Number(r.recoveryMin) || 7;
      hourlyCounts[hr] += 1;
      matrix[dow][slotId] += 1;
    }

    var total = filtered.length;
    var slots = slotOrder.map(function (id) {
      var b = buckets[id];
      return {
        id: id,
        count: b.count,
        avgIntensity: b.count ? round1(b.sumIntensity / b.count) : 0,
        avgRecoveryMin: b.count ? round1(b.sumRecovery / b.count) : 0,
        sharePct: total ? Math.round((b.count / total) * 100) : 0
      };
    });

    var peakSlot = slots[0];
    for (var s = 1; s < slots.length; s++) {
      if (slots[s].count > peakSlot.count) peakSlot = slots[s];
    }

    var peakHour = 0;
    for (var hrIdx = 1; hrIdx < 24; hrIdx++) {
      if (hourlyCounts[hrIdx] > hourlyCounts[peakHour]) peakHour = hrIdx;
    }
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var peakHourRange = total > 0 ? (pad(peakHour) + ":00-" + pad((peakHour + 1) % 24) + ":00") : "--";

    return {
      totalLogs: total,
      slots: slots,
      peakSlotId: total > 0 ? peakSlot.id : null,
      peakHourRange: peakHourRange,
      matrix: matrix
    };
  }

  function matchDailyScript(scripts, records, opts) {
    var list = Array.isArray(scripts) ? scripts : [];
    if (!list.length) return null;
    var options = opts || {};
    var targetTrigger = options.trigger || "";
    var targetAge = options.ageBand || "";

    if (!targetTrigger && Array.isArray(records) && records.length > 0) {
      var summary = computeSummary(records, { days: 7, nowMs: options.nowMs });
      if (summary.topTriggers.length) {
        targetTrigger = summary.topTriggers[0].id;
      } else {
        targetTrigger = records[0].antecedent;
      }
    }

    var exact = list.filter(function (s) {
      return (!targetTrigger || s.trigger === targetTrigger) && (!targetAge || s.age_band === targetAge);
    });
    if (exact.length) return exact[0];

    var byTrig = list.filter(function (s) { return !targetTrigger || s.trigger === targetTrigger; });
    if (byTrig.length) return byTrig[0];

    return list[0];
  }

  function resolvePresetTrigger(presetSlug) {
    var key = String(presetSlug || "").trim().toLowerCase();
    if (ANTECEDENTS.indexOf(key) !== -1) return key;
    return PSEO_TRIGGER_MAP[key] || null;
  }

  function buildSampleLogs(sampleObj, nowMs) {
    if (!sampleObj || !Array.isArray(sampleObj.logs)) return [];
    var now = Number.isFinite(nowMs) ? nowMs : Date.now();
    var base = new Date(now);
    base.setSeconds(0, 0);
    return sampleObj.logs.map(function (item) {
      var dt = new Date(base.getTime());
      dt.setDate(dt.getDate() + (Number(item.day_offset) || 0));
      dt.setHours(Number(item.hour) || 17, Number(item.minute) || 0, 0, 0);
      var note = item.note || item.note_ko || item.note_en || "";
      return normalizeEventRecord({
        id: item.id,
        ts: dt.getTime(),
        childId: item.childId || "c1",
        antecedent: item.antecedent,
        intensity: item.intensity,
        recoveryMin: item.recoveryMin,
        response: item.response,
        caregiver: item.caregiver,
        note: note
      }, now);
    });
  }

  function csvEscape(val) {
    var s = String(val === undefined || val === null ? "" : val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function buildCsvExport(records, childrenList) {
    var childMap = {};
    if (Array.isArray(childrenList)) {
      childrenList.forEach(function (c) {
        if (c && c.id) childMap[c.id] = c.name || c.id;
      });
    }
    var header = ["id", "timestamp_iso", "child", "antecedent", "intensity", "recovery_min", "response", "caregiver", "note"];
    var lines = [header.join(",")];
    var sorted = (records || []).slice().sort(function (a, b) { return b.ts - a.ts; });
    for (var i = 0; i < sorted.length; i++) {
      var r = normalizeEventRecord(sorted[i]);
      lines.push([
        csvEscape(r.id),
        csvEscape(new Date(r.ts).toISOString()),
        csvEscape(childMap[r.childId] || r.childId),
        csvEscape(r.antecedent),
        csvEscape(r.intensity),
        csvEscape(r.recoveryMin),
        csvEscape(r.response),
        csvEscape(r.caregiver),
        csvEscape(r.note)
      ].join(","));
    }
    return "\uFEFF" + lines.join("\r\n") + "\r\n";
  }

  function serializePortableJson(payload) {
    var obj = payload && typeof payload === "object" ? payload : {};
    return JSON.stringify({
      format: "calmcuesync.backup.v1",
      exported_at: new Date().toISOString(),
      records: Array.isArray(obj.records) ? obj.records.map(function (r) { return normalizeEventRecord(r); }) : [],
      ground_rules: Array.isArray(obj.groundRules) ? obj.groundRules : [],
      children: Array.isArray(obj.children) ? obj.children.slice(0, 4) : []
    }, null, 2);
  }

  function parsePortableJson(text) {
    var parsed = JSON.parse(String(text || ""));
    if (!parsed || !Array.isArray(parsed.records)) {
      throw new Error("Invalid CalmCue backup file");
    }
    return {
      records: parsed.records.map(function (r) { return normalizeEventRecord(r); }),
      groundRules: Array.isArray(parsed.ground_rules) ? parsed.ground_rules.slice(0, 3) : null,
      children: Array.isArray(parsed.children) ? parsed.children.slice(0, 4) : null
    };
  }

  return {
    ANTECEDENTS: ANTECEDENTS,
    RESPONSES: RESPONSES,
    CAREGIVERS: CAREGIVERS,
    CONSISTENT_SET: CONSISTENT_SET,
    normalizeEventRecord: normalizeEventRecord,
    encodeSyncHash: encodeSyncHash,
    decodeSyncHash: decodeSyncHash,
    buildSyncUrl: buildSyncUrl,
    buildBoundedSyncUrl: buildBoundedSyncUrl,
    mergeSyncedLogs: mergeSyncedLogs,
    filterRecordsByDays: filterRecordsByDays,
    computeSummary: computeSummary,
    computeConsistencyScore: computeConsistencyScore,
    computeTimeOfDayHeatmap: computeTimeOfDayHeatmap,
    matchDailyScript: matchDailyScript,
    resolvePresetTrigger: resolvePresetTrigger,
    buildSampleLogs: buildSampleLogs,
    buildCsvExport: buildCsvExport,
    serializePortableJson: serializePortableJson,
    parsePortableJson: parsePortableJson
  };
});
