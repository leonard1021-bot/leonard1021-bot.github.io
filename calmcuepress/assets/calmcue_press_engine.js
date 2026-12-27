(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CalmCuePressEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var ANTECEDENTS = ["hunger", "fatigue", "transition", "sensory", "refusal"];
  var RESPONSES = ["warning", "choice", "empathy_limit", "yell", "bribe"];
  var CAREGIVERS = ["mom", "dad", "grandparent"];
  var CONSISTENT_SET = { warning: true, choice: true, empathy_limit: true };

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
    return "ccp_" + Math.floor((ts || Date.now()) / 1000) + "_" + rnd;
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
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(str);
    if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(str, "utf8"));
    var utf8 = unescape(encodeURIComponent(str));
    var bytes = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) bytes[i] = utf8.charCodeAt(i);
    return bytes;
  }

  function bytesToUtf8(bytes) {
    if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(bytes);
    if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("utf8");
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(bin));
  }

  function bytesToBase64Url(bytes) {
    var b64;
    if (typeof Buffer !== "undefined" && typeof btoa === "undefined") {
      b64 = Buffer.from(bytes).toString("base64");
    } else {
      var bin = "";
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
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
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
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
    return "v1." + bytesToBase64Url(utf8ToBytes(JSON.stringify(packed)));
  }

  function decodeSyncHash(hashStr) {
    var raw = String(hashStr || "").trim();
    if (!raw) return [];
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    if (raw.indexOf("sync=") === 0) raw = raw.slice(5);
    var idx = raw.indexOf("sync=");
    if (idx !== -1 && raw.indexOf("v1.") !== 0) raw = raw.slice(idx + 5);
    if (raw.indexOf("v1.") !== 0) throw new Error("Unsupported sync token format");
    var token = raw.slice(3);
    if (!token) return [];
    var parsed = JSON.parse(bytesToUtf8(base64UrlToBytes(token)));
    if (!Array.isArray(parsed)) throw new Error("Invalid sync payload");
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

  function buildBoundedSyncUrl(baseUrl, records, options) {
    var opts = options || {};
    var maxRecords = clampInt(opts.maxRecords, 1, 80, 30);
    var maxBytes = clampInt(opts.maxBytes, 200, 1150, 950);
    var cleanBase = String(baseUrl || "").split("#")[0];
    var list = Array.isArray(records) ? records.slice().sort(function (a, b) { return Number(b.ts) - Number(a.ts); }) : [];
    if (!list.length) return { url: cleanBase, packedCount: 0, totalCount: 0 };
    var upper = Math.min(maxRecords, list.length);
    for (var limit = upper; limit >= 1; limit -= 1) {
      var candidate = cleanBase + "#sync=" + encodeSyncHash(list.slice(0, limit), { maxRecords: limit });
      if (utf8ToBytes(candidate).length <= maxBytes) {
        return { url: candidate, packedCount: limit, totalCount: list.length };
      }
    }
    var singleUrl = cleanBase + "#sync=" + encodeSyncHash(list.slice(0, 1), { maxRecords: 1 });
    return { url: singleUrl, packedCount: 1, totalCount: list.length };
  }

  function mergeSyncedLogs(localRecords, incomingRecords) {
    var existing = Array.isArray(localRecords) ? localRecords.map(function (r) { return normalizeEventRecord(r); }) : [];
    var incoming = Array.isArray(incomingRecords) ? incomingRecords.map(function (r) { return normalizeEventRecord(r); }) : [];
    var seen = {};
    var merged = [];
    for (var i = 0; i < existing.length; i++) {
      if (!seen[existing[i].id]) {
        seen[existing[i].id] = true;
        merged.push(existing[i]);
      }
    }
    var addedCount = 0;
    var skippedCount = 0;
    for (var j = 0; j < incoming.length; j++) {
      if (seen[incoming[j].id]) {
        skippedCount += 1;
      } else {
        seen[incoming[j].id] = true;
        merged.push(incoming[j]);
        addedCount += 1;
      }
    }
    merged.sort(function (a, b) { return b.ts - a.ts; });
    return { merged: merged, addedCount: addedCount, skippedCount: skippedCount };
  }

  function filterRecordsByDays(records, days, nowMs) {
    var list = Array.isArray(records) ? records : [];
    if (!days || days <= 0) return list.slice();
    var now = Number.isFinite(nowMs) ? nowMs : Date.now();
    var cutoff = now - days * 86400000;
    return list.filter(function (r) { return Number(r.ts) >= cutoff; });
  }

  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  function computeSummary(records, options) {
    var opts = options || {};
    var filtered = opts.days ? filterRecordsByDays(records, opts.days, opts.nowMs) : (records || []).slice();
    var total = filtered.length;
    if (total === 0) {
      return {
        totalLogs: 0,
        avgRecoveryMin: 0,
        winRatePct: 0,
        topTriggers: [],
        bestResponse: null
      };
    }

    var sumRec = 0;
    var winCount = 0;
    var trigCounts = {};
    var respBuckets = {};
    ANTECEDENTS.forEach(function (a) { trigCounts[a] = 0; });
    RESPONSES.forEach(function (r) { respBuckets[r] = { count: 0, sumRec: 0, wins: 0 }; });

    for (var i = 0; i < filtered.length; i++) {
      var item = filtered[i];
      var recMin = Number(item.recoveryMin) || 7;
      sumRec += recMin;
      var isWin = recMin <= 7;
      if (isWin) winCount += 1;
      if (trigCounts[item.antecedent] !== undefined) trigCounts[item.antecedent] += 1;
      if (respBuckets[item.response]) {
        respBuckets[item.response].count += 1;
        respBuckets[item.response].sumRec += recMin;
        if (isWin) respBuckets[item.response].wins += 1;
      }
    }

    var topTriggers = Object.keys(trigCounts)
      .filter(function (k) { return trigCounts[k] > 0; })
      .map(function (k) {
        return { id: k, count: trigCounts[k], pct: Math.round((trigCounts[k] / total) * 100) };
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
    }).filter(function (r) { return r.count > 0; });

    byResponse.sort(function (a, b) {
      if (b.winRatePct !== a.winRatePct) return b.winRatePct - a.winRatePct;
      return a.avgRecoveryMin - b.avgRecoveryMin;
    });

    return {
      totalLogs: total,
      avgRecoveryMin: round1(sumRec / total),
      winRatePct: Math.round((winCount / total) * 100),
      topTriggers: topTriggers,
      bestResponse: byResponse.length ? byResponse[0] : null
    };
  }

  function matchLiveScript(scripts, opts) {
    var list = Array.isArray(scripts) ? scripts : [];
    if (!list.length) return null;
    var options = opts || {};
    var trig = options.antecedent || "transition";
    var resp = options.response || "warning";
    var intensity = clampInt(options.intensity, 1, 5, 3);
    var preferredStrategy = CONSISTENT_SET[resp] ? resp : "empathy_limit";

    var exact = list.filter(function (s) {
      return s.trigger === trig && s.strategy === preferredStrategy;
    });
    var chosen = exact[0] || list.filter(function (s) { return s.trigger === trig; })[0] || list[0];

    var baseWin = CONSISTENT_SET[resp] ? 82 : 41;
    var adjWin = Math.max(25, Math.min(96, baseWin - (intensity - 3) * 6));
    return {
      script: chosen,
      estimatedWinRatePct: adjWin,
      isConsistentResponse: Boolean(CONSISTENT_SET[resp])
    };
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

  function filterPressArticles(articles, opts) {
    var list = Array.isArray(articles) ? articles : [];
    var options = opts || {};
    var lang = options.lang === "en" ? "en" : "ko";
    var category = options.category || "all";
    var query = String(options.query || "").trim().toLowerCase();

    return list.filter(function (a) {
      if (a.lang !== lang) return false;
      if (category !== "all" && a.category !== category) return false;
      if (!query) return true;
      var hay = [a.title, a.subtitle, a.summary, a.category_label].join(" ").toLowerCase();
      return hay.indexOf(query) !== -1;
    });
  }

  function parseDeepLinkParams(searchStr) {
    var qs = new URLSearchParams(String(searchStr || ""));
    var sample = qs.get("sample") || qs.get("preset") || "";
    var utmSource = qs.get("utm_source") || "";
    var ep = qs.get("ep") || "";
    var lang = qs.get("lang") || "";
    return {
      sample: sample.trim(),
      utmSource: utmSource.trim(),
      ep: ep.trim(),
      lang: lang === "en" || lang === "ko" ? lang : ""
    };
  }

  function buildCsvExport(records) {
    var header = ["id", "timestamp_iso", "child", "antecedent", "intensity", "recovery_min", "response", "caregiver", "note"];
    var lines = [header.join(",")];
    var sorted = (records || []).slice().sort(function (a, b) { return b.ts - a.ts; });
    for (var i = 0; i < sorted.length; i++) {
      var r = normalizeEventRecord(sorted[i]);
      lines.push([
        r.id,
        new Date(r.ts).toISOString(),
        r.childId,
        r.antecedent,
        r.intensity,
        r.recoveryMin,
        r.response,
        r.caregiver,
        '"' + String(r.note || "").replace(/"/g, '""') + '"'
      ].join(","));
    }
    return "\uFEFF" + lines.join("\r\n") + "\r\n";
  }

  function isPassActive(licenseState, nowMs) {
    var st = licenseState || {};
    if (st.tier === "pro" || st.tier === "starter") return true;
    var now = Number.isFinite(nowMs) ? nowMs : Date.now();
    return Boolean(st.rewardedUntil && Number(st.rewardedUntil) > now);
  }

  return {
    ANTECEDENTS: ANTECEDENTS,
    RESPONSES: RESPONSES,
    CAREGIVERS: CAREGIVERS,
    CONSISTENT_SET: CONSISTENT_SET,
    normalizeEventRecord: normalizeEventRecord,
    encodeSyncHash: encodeSyncHash,
    decodeSyncHash: decodeSyncHash,
    buildBoundedSyncUrl: buildBoundedSyncUrl,
    mergeSyncedLogs: mergeSyncedLogs,
    computeSummary: computeSummary,
    matchLiveScript: matchLiveScript,
    buildSampleLogs: buildSampleLogs,
    filterPressArticles: filterPressArticles,
    parseDeepLinkParams: parseDeepLinkParams,
    buildCsvExport: buildCsvExport,
    isPassActive: isPassActive
  };
});
