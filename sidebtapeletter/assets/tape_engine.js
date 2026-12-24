/* SideB TapeLetter Core Engine — Timing, #tape= Codec, Secret Circle Matcher, QR SVG & 9:16 Story Card */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.TapeEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var LEADER_OFFSET_SEC = 7;
  var TRACK_GAP_SEC = 2;

  var CASSETTE_SPECS = {
    "C-46": { id: "C-46", totalMinutes: 46, sideMinutes: 23, sideSeconds: 1380, usableSeconds: 1373 },
    "C-60": { id: "C-60", totalMinutes: 60, sideMinutes: 30, sideSeconds: 1800, usableSeconds: 1793 },
    "C-90": { id: "C-90", totalMinutes: 90, sideMinutes: 45, sideSeconds: 2700, usableSeconds: 2693 }
  };

  var SHELL_THEMES = [
    { id: "retro_cream", name_ko: "레트로 크림", name_en: "Retro Cream", free: true, shellBg: "#F5EFE4", labelBg: "#FFFFFF", stripeA: "#D97706", stripeB: "#BE123C", ink: "#1E293B", windowBg: "#292524" },
    { id: "sunset", name_ko: "선셋 앰버", name_en: "Sunset Amber", free: false, shellBg: "#FDE68A", labelBg: "#FFFBEB", stripeA: "#EA580C", stripeB: "#BE123C", ink: "#1E293B", windowBg: "#27272A" },
    { id: "translucent_smoke", name_ko: "트랜스 스모크", name_en: "Translucent Smoke", free: false, shellBg: "#475569", labelBg: "#F8FAFC", stripeA: "#D97706", stripeB: "#0F766E", ink: "#0F172A", windowBg: "#0F172A" },
    { id: "hanji_edition", name_ko: "한지 에디션", name_en: "Hanji Edition", free: false, shellBg: "#EFE9DC", labelBg: "#FAF7F2", stripeA: "#0F766E", stripeB: "#B45309", ink: "#1E293B", windowBg: "#292524" },
    { id: "neon_90s", name_ko: "90s 네온 로즈", name_en: "90s Neon Rose", free: false, shellBg: "#FCE7F3", labelBg: "#FFFFFF", stripeA: "#DB2777", stripeB: "#0284C7", ink: "#1E293B", windowBg: "#1E1B4B" },
    { id: "midnight_indigo", name_ko: "미드나잇 인디고", name_en: "Midnight Indigo", free: false, shellBg: "#312E81", labelBg: "#EEF2FF", stripeA: "#F59E0B", stripeB: "#E11D48", ink: "#1E1B4B", windowBg: "#111827" },
    { id: "mint_soda", name_ko: "민트 소다", name_en: "Mint Soda", free: false, shellBg: "#CCFBF1", labelBg: "#FFFFFF", stripeA: "#0F766E", stripeB: "#D97706", ink: "#134E4A", windowBg: "#1F2937" },
    { id: "kraft_paper", name_ko: "크라프트 빈티지", name_en: "Kraft Paper", free: false, shellBg: "#D6B892", labelBg: "#FAF7F2", stripeA: "#92400E", stripeB: "#9F1239", ink: "#292524", windowBg: "#1C1917" },
    { id: "cherry_blossom", name_ko: "체리 블라썸", name_en: "Cherry Blossom", free: false, shellBg: "#FFE4E6", labelBg: "#FFF1F2", stripeA: "#BE123C", stripeB: "#D97706", ink: "#4C0519", windowBg: "#292524" },
    { id: "vinyl_gold", name_ko: "바이닐 골드", name_en: "Vinyl Gold", free: false, shellBg: "#F5D08A", labelBg: "#FFFDF7", stripeA: "#B45309", stripeB: "#1E293B", ink: "#1E293B", windowBg: "#18181B" },
    { id: "forest_moss", name_ko: "포레스트 모스", name_en: "Forest Moss", free: false, shellBg: "#D1FAE5", labelBg: "#F8FAF7", stripeA: "#047857", stripeB: "#B45309", ink: "#064E3B", windowBg: "#1C1917" },
    { id: "ocean_tape", name_ko: "오션 테이프", name_en: "Ocean Tape", free: false, shellBg: "#BAE6FD", labelBg: "#F8FAFC", stripeA: "#0369A1", stripeB: "#D97706", ink: "#0C4A6E", windowBg: "#0F172A" }
  ];

  function getShellTheme(themeId) {
    for (var i = 0; i < SHELL_THEMES.length; i += 1) {
      if (SHELL_THEMES[i].id === themeId) return SHELL_THEMES[i];
    }
    return SHELL_THEMES[0];
  }

  function formatDuration(totalSeconds) {
    var sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
    var mins = Math.floor(sec / 60);
    var rem = sec % 60;
    return (mins < 10 ? "0" : "") + mins + ":" + (rem < 10 ? "0" : "") + rem;
  }

  function computeSideTiming(tracks, specId, includeGaps) {
    var spec = CASSETTE_SPECS[specId] || CASSETTE_SPECS["C-60"];
    var list = Array.isArray(tracks) ? tracks : [];
    var musicSeconds = 0;
    for (var i = 0; i < list.length; i += 1) {
      var dur = Math.max(1, Math.round(Number(list[i].durationSec) || 0));
      musicSeconds += dur;
    }
    var gapSeconds = includeGaps && list.length > 1 ? (list.length - 1) * TRACK_GAP_SEC : 0;
    var leaderSeconds = LEADER_OFFSET_SEC;
    var totalSeconds = leaderSeconds + musicSeconds + gapSeconds;
    var capacitySeconds = spec.sideSeconds;
    var usableSeconds = spec.usableSeconds;
    var remainingSeconds = Math.max(0, capacitySeconds - totalSeconds);
    var overflowSeconds = Math.max(0, totalSeconds - capacitySeconds);
    var usageRatio = capacitySeconds > 0 ? totalSeconds / capacitySeconds : 0;
    var status = "safe";
    if (totalSeconds > capacitySeconds) {
      status = "over";
    } else if (usageRatio > 0.85) {
      status = "tight";
    }
    return {
      specId: spec.id,
      trackCount: list.length,
      leaderSeconds: leaderSeconds,
      musicSeconds: musicSeconds,
      gapSeconds: gapSeconds,
      totalSeconds: totalSeconds,
      capacitySeconds: capacitySeconds,
      usableSeconds: usableSeconds,
      remainingSeconds: remainingSeconds,
      overflowSeconds: overflowSeconds,
      usageRatio: usageRatio,
      usagePct: Math.min(100, Math.round(usageRatio * 1000) / 10),
      status: status,
      formattedUsed: formatDuration(totalSeconds),
      formattedMusicOnly: formatDuration(musicSeconds),
      formattedCapacity: formatDuration(capacitySeconds),
      formattedRemaining: formatDuration(remainingSeconds),
      formattedOverflow: formatDuration(overflowSeconds)
    };
  }

  function normalizeItunesTrack(item) {
    if (!item || typeof item !== "object") return null;
    var title = String(item.trackName || item.title || "").trim();
    var artist = String(item.artistName || item.artist || "").trim();
    if (!title) return null;
    var durationSec = item.trackTimeMillis
      ? Math.max(30, Math.round(Number(item.trackTimeMillis) / 1000))
      : Math.max(30, Math.round(Number(item.durationSec) || 210));
    var art = String(item.artworkUrl100 || item.artworkUrl || "").trim();
    if (art && art.indexOf("http://") === 0) {
      art = "https://" + art.slice(7);
    }
    var preview = String(item.previewUrl || "").trim();
    if (preview && preview.indexOf("http://") === 0) {
      preview = "https://" + preview.slice(7);
    }
    return {
      trackId: String(item.trackId || ("tr-" + Math.random().toString(36).slice(2, 9))),
      title: title.slice(0, 90),
      artist: (artist || "Unknown Artist").slice(0, 70),
      album: String(item.collectionName || item.album || "").slice(0, 80),
      durationSec: durationSec,
      artworkUrl: art,
      previewUrl: preview,
      externalUrl: String(item.trackViewUrl || item.externalUrl || "https://music.apple.com/"),
      referenceUrl: String(item.referenceUrl || ""),
      note: String(item.note || item.note_ko || "").slice(0, 320)
    };
  }

  function normalizeTrackList(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    for (var i = 0; i < list.length && out.length < 18; i += 1) {
      var item = list[i];
      if (!item || typeof item !== "object") continue;
      out.push({
        trackId: String(item.trackId || ("t-" + (i + 1))),
        title: String(item.title || "Untitled Track").slice(0, 90),
        artist: String(item.artist || "Unknown").slice(0, 70),
        album: String(item.album || "").slice(0, 80),
        durationSec: Math.max(15, Math.min(1800, Math.round(Number(item.durationSec) || 210))),
        artworkUrl: String(item.artworkUrl || ""),
        previewUrl: String(item.previewUrl || ""),
        externalUrl: String(item.externalUrl || "https://music.apple.com/"),
        referenceUrl: String(item.referenceUrl || ""),
        note: String(item.note || "").slice(0, 320)
      });
    }
    return out;
  }

  function normalizeTape(raw) {
    var src = raw && typeof raw === "object" ? raw : {};
    var spec = CASSETTE_SPECS[src.cassetteSpec] ? src.cassetteSpec : "C-60";
    var theme = getShellTheme(src.shellTheme).id;
    return {
      id: String(src.id || ("tape-" + Date.now().toString(36))),
      title: String(src.title || "").slice(0, 80),
      sender: String(src.sender || "").slice(0, 40),
      recipient: String(src.recipient || "").slice(0, 40),
      quote: String(src.quote || "").slice(0, 180),
      cassetteSpec: spec,
      shellTheme: theme,
      ambience: src.ambience || "tape",
      includeTrackGaps: Boolean(src.includeTrackGaps),
      lang: src.lang === "en" ? "en" : "ko",
      unlockAt: src.unlockAt ? String(src.unlockAt) : "",
      quizQuestion: src.quizQuestion ? String(src.quizQuestion).slice(0, 120) : "",
      sideA: normalizeTrackList(src.sideA),
      sideB: normalizeTrackList(src.sideB),
      replySender: String(src.replySender || "").slice(0, 40),
      createdAt: String(src.createdAt || new Date().toISOString())
    };
  }

  /* UTF-8 Safe Base64URL helpers */
  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    var utf8 = unescape(encodeURIComponent(str));
    var arr = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i += 1) arr[i] = utf8.charCodeAt(i);
    return arr;
  }

  function bytesToUtf8(bytes) {
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder().decode(bytes);
    }
    var bin = "";
    for (var i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(bin));
  }

  function bytesToBase64Url(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i += 1) {
      bin += String.fromCharCode(bytes[i]);
    }
    var b64;
    if (typeof btoa === "function") {
      b64 = btoa(bin);
    } else if (typeof Buffer !== "undefined") {
      b64 = Buffer.from(bytes).toString("base64");
    } else {
      throw new Error("Encoding unavailable");
    }
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(token) {
    var b64 = String(token || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    if (typeof atob === "function") {
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(b64, "base64"));
    }
    throw new Error("Decoding unavailable");
  }

  function compactTapeObject(tape) {
    var n = normalizeTape(tape);
    function packTracks(arr) {
      return arr.map(function (t) {
        return [
          t.title,
          t.artist,
          t.durationSec,
          t.note,
          t.previewUrl || "",
          t.artworkUrl || "",
          t.externalUrl || "",
          t.referenceUrl || "",
          t.album || ""
        ];
      });
    }
    return {
      v: 1,
      i: n.id,
      t: n.title,
      s: n.sender,
      r: n.recipient,
      q: n.quote,
      c: n.cassetteSpec,
      h: n.shellTheme,
      m: n.ambience,
      g: n.includeTrackGaps ? 1 : 0,
      l: n.lang,
      u: n.unlockAt,
      qq: n.quizQuestion,
      rs: n.replySender,
      ca: n.createdAt,
      a: packTracks(n.sideA),
      b: packTracks(n.sideB)
    };
  }

  function expandTapeObject(obj) {
    if (!obj || typeof obj !== "object") return null;
    if (obj.v !== 1) return normalizeTape(obj);
    function unpackTracks(arr, prefix) {
      if (!Array.isArray(arr)) return [];
      return arr.map(function (row, idx) {
        return {
          trackId: prefix + "-" + (idx + 1),
          title: row[0] || "",
          artist: row[1] || "",
          durationSec: row[2] || 210,
          note: row[3] || "",
          previewUrl: row[4] || "",
          artworkUrl: row[5] || "",
          externalUrl: row[6] || "",
          referenceUrl: row[7] || "",
          album: row[8] || ""
        };
      });
    }
    return normalizeTape({
      id: obj.i,
      title: obj.t,
      sender: obj.s,
      recipient: obj.r,
      quote: obj.q,
      cassetteSpec: obj.c,
      shellTheme: obj.h,
      ambience: obj.m,
      includeTrackGaps: Boolean(obj.g),
      lang: obj.l,
      unlockAt: obj.u,
      quizQuestion: obj.qq,
      replySender: obj.rs,
      createdAt: obj.ca,
      sideA: unpackTracks(obj.a, "a"),
      sideB: unpackTracks(obj.b, "b")
    });
  }

  function encodeTapeToken(tape) {
    var compact = compactTapeObject(tape);
    var jsonStr = JSON.stringify(compact);
    return "u1." + bytesToBase64Url(utf8ToBytes(jsonStr));
  }

  function decodeTapeToken(token) {
    try {
      var raw = String(token || "").trim();
      if (!raw) return null;
      if (raw.indexOf("u1.") === 0) {
        var bytes = base64UrlToBytes(raw.slice(3));
        var parsed = JSON.parse(bytesToUtf8(bytes));
        return expandTapeObject(parsed);
      }
      return null;
    } catch (_err) {
      return null;
    }
  }

  function xorStreamCipher(dataBytes, keyStr) {
    var keyBytes = utf8ToBytes(String(keyStr || "").trim().toLowerCase());
    if (!keyBytes.length) return dataBytes;
    var out = new Uint8Array(dataBytes.length);
    var state = 0x811c9dc5;
    for (var k = 0; k < keyBytes.length; k += 1) {
      state ^= keyBytes[k];
      state = Math.imul(state, 0x01000193);
    }
    for (var i = 0; i < dataBytes.length; i += 1) {
      state ^= keyBytes[i % keyBytes.length] ^ (i & 255);
      state = Math.imul(state, 0x01000193);
      out[i] = dataBytes[i] ^ ((state >>> 16) & 255);
    }
    return out;
  }

  function getSubtleCrypto() {
    if (typeof crypto !== "undefined" && crypto && crypto.subtle) {
      return crypto.subtle;
    }
    return null;
  }

  function deriveWebCryptoKey(subtle, answer, saltBytes) {
    var normAnswer = String(answer || "").trim().toLowerCase();
    return subtle.importKey(
      "raw",
      utf8ToBytes(normAnswer),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    ).then(function (baseKey) {
      return subtle.deriveKey(
        { name: "PBKDF2", salt: saltBytes, iterations: 60000, hash: "SHA-256" },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
      );
    });
  }

  function sealTapeToken(tape, secretQuestion, secretAnswer) {
    var cleanQ = String(secretQuestion || "").trim();
    var cleanA = String(secretAnswer || "").trim();
    var normalized = normalizeTape(tape);
    normalized.quizQuestion = cleanQ;

    if (!cleanQ || !cleanA) {
      return Promise.resolve(encodeTapeToken(normalized));
    }

    var compactBytes = utf8ToBytes(JSON.stringify(compactTapeObject(normalized)));
    var subtle = getSubtleCrypto();
    if (subtle && typeof crypto.getRandomValues === "function") {
      var salt = new Uint8Array(12);
      var iv = new Uint8Array(12);
      crypto.getRandomValues(salt);
      crypto.getRandomValues(iv);
      return deriveWebCryptoKey(subtle, cleanA, salt).then(function (key) {
        return subtle.encrypt({ name: "AES-GCM", iv: iv }, key, compactBytes);
      }).then(function (cipherBuf) {
        var envelope = {
          m: "wc",
          q: cleanQ,
          s: bytesToBase64Url(salt),
          iv: bytesToBase64Url(iv),
          d: bytesToBase64Url(new Uint8Array(cipherBuf))
        };
        return "l1." + bytesToBase64Url(utf8ToBytes(JSON.stringify(envelope)));
      }).catch(function () {
        var ciphered = xorStreamCipher(compactBytes, cleanA);
        var envFallback = { m: "lx", q: cleanQ, d: bytesToBase64Url(ciphered) };
        return "l1." + bytesToBase64Url(utf8ToBytes(JSON.stringify(envFallback)));
      });
    }

    var ciphered = xorStreamCipher(compactBytes, cleanA);
    var envFallback = { m: "lx", q: cleanQ, d: bytesToBase64Url(ciphered) };
    return Promise.resolve("l1." + bytesToBase64Url(utf8ToBytes(JSON.stringify(envFallback))));
  }

  function inspectTapeToken(token) {
    var raw = String(token || "").trim();
    if (!raw) return { status: "empty", tape: null, question: "" };
    if (raw.indexOf("u1.") === 0) {
      var open = decodeTapeToken(raw);
      return open ? { status: "open", tape: open, question: "" } : { status: "invalid", tape: null, question: "" };
    }
    if (raw.indexOf("l1.") === 0) {
      try {
        var env = JSON.parse(bytesToUtf8(base64UrlToBytes(raw.slice(3))));
        if (!env || !env.q || !env.d) return { status: "invalid", tape: null, question: "" };
        return { status: "locked", tape: null, question: String(env.q) };
      } catch (_err) {
        return { status: "invalid", tape: null, question: "" };
      }
    }
    return { status: "invalid", tape: null, question: "" };
  }

  function unlockTapeToken(token, answerAttempt) {
    var raw = String(token || "").trim();
    var attempt = String(answerAttempt || "").trim();
    if (raw.indexOf("u1.") === 0) {
      return Promise.resolve(decodeTapeToken(raw));
    }
    if (raw.indexOf("l1.") !== 0 || !attempt) {
      return Promise.resolve(null);
    }
    try {
      var env = JSON.parse(bytesToUtf8(base64UrlToBytes(raw.slice(3))));
      if (env.m === "wc") {
        var subtle = getSubtleCrypto();
        if (!subtle) return Promise.resolve(null);
        var salt = base64UrlToBytes(env.s);
        var iv = base64UrlToBytes(env.iv);
        var cipherBytes = base64UrlToBytes(env.d);
        return deriveWebCryptoKey(subtle, attempt, salt).then(function (key) {
          return subtle.decrypt({ name: "AES-GCM", iv: iv }, key, cipherBytes);
        }).then(function (plainBuf) {
          var parsed = JSON.parse(bytesToUtf8(new Uint8Array(plainBuf)));
          return expandTapeObject(parsed);
        }).catch(function () {
          return null;
        });
      }
      if (env.m === "lx") {
        var plainBytes = xorStreamCipher(base64UrlToBytes(env.d), attempt);
        var parsedLx = JSON.parse(bytesToUtf8(plainBytes));
        return Promise.resolve(expandTapeObject(parsedLx));
      }
      return Promise.resolve(null);
    } catch (_err) {
      return Promise.resolve(null);
    }
  }

  function getTimeLockStatus(tape, nowMs) {
    if (!tape || !tape.unlockAt) {
      return { locked: false, remainingMs: 0, formatted: "00:00:00" };
    }
    var target = Date.parse(tape.unlockAt);
    if (!isFinite(target)) {
      return { locked: false, remainingMs: 0, formatted: "00:00:00" };
    }
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    var diff = target - now;
    if (diff <= 0) {
      return { locked: false, remainingMs: 0, formatted: "00:00:00" };
    }
    var totalSec = Math.ceil(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hrs = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    var hhmmss =
      (hrs < 10 ? "0" : "") + hrs + ":" +
      (mins < 10 ? "0" : "") + mins + ":" +
      (secs < 10 ? "0" : "") + secs;
    return {
      locked: true,
      remainingMs: diff,
      days: days,
      formatted: days > 0 ? days + "d " + hhmmss : hhmmss
    };
  }

  /* Deterministic 1-on-1 Secret Music Match (Derangement — never pairs with self) */
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createSecretCircleMatches(rawNames, theme, seedInput, baseUrl) {
    var cleanNames = [];
    var seen = {};
    var src = Array.isArray(rawNames) ? rawNames : [];
    for (var i = 0; i < src.length; i += 1) {
      var name = String(src[i] || "").trim();
      if (!name) continue;
      if (seen[name]) {
        name = name + " (" + (i + 1) + ")";
      }
      seen[name] = true;
      cleanNames.push(name);
    }
    if (cleanNames.length < 2) {
      return { ok: false, pairs: [] };
    }

    var seedStr = String(seedInput || (theme || "circle") + "|" + cleanNames.join(","));
    var state = hashSeed(seedStr) || 13579;
    function nextRand() {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    }

    // Build a single random Hamiltonian cycle so every giver has a unique receiver and giver !== receiver
    var shuffled = cleanNames.slice();
    for (var k = shuffled.length - 1; k > 0; k -= 1) {
      var j = Math.floor(nextRand() * (k + 1));
      var tmp = shuffled[k];
      shuffled[k] = shuffled[j];
      shuffled[j] = tmp;
    }

    var receiverByGiver = {};
    for (var idx = 0; idx < shuffled.length; idx += 1) {
      receiverByGiver[shuffled[idx]] = shuffled[(idx + 1) % shuffled.length];
    }

    var cleanBase = String(baseUrl || "https://leonard1021-bot.github.io/sidebtapeletter/").split("#")[0];
    var pairs = cleanNames.map(function (giver) {
      var receiver = receiverByGiver[giver];
      var inviteTape = normalizeTape({
        title: String(theme || "Secret Music Exchange").slice(0, 60),
        sender: giver,
        recipient: receiver,
        quote: theme ? String(theme) : "",
        cassetteSpec: "C-46",
        shellTheme: "retro_cream",
        sideA: []
      });
      var inviteToken = encodeTapeToken(inviteTape);
      return {
        giver: giver,
        receiver: receiver,
        theme: String(theme || ""),
        inviteUrl: cleanBase + "?circle=1#compose=" + inviteToken
      };
    });

    return { ok: true, pairs: pairs };
  }

  /* Pure JS QR Code Generator (Byte mode, Versions 1..9, ECC Level L) */
  var QR_VERSIONS = [
    null,
    { ver: 1, size: 21, totalCw: 26, dataCw: 19, eccPerBlock: 7, blocks: [19], rem: 0, align: [] },
    { ver: 2, size: 25, totalCw: 44, dataCw: 34, eccPerBlock: 10, blocks: [34], rem: 7, align: [6, 18] },
    { ver: 3, size: 29, totalCw: 70, dataCw: 55, eccPerBlock: 15, blocks: [55], rem: 7, align: [6, 22] },
    { ver: 4, size: 33, totalCw: 100, dataCw: 80, eccPerBlock: 20, blocks: [80], rem: 7, align: [6, 26] },
    { ver: 5, size: 37, totalCw: 134, dataCw: 108, eccPerBlock: 26, blocks: [108], rem: 7, align: [6, 30] },
    { ver: 6, size: 41, totalCw: 172, dataCw: 136, eccPerBlock: 18, blocks: [68, 68], rem: 7, align: [6, 34] },
    { ver: 7, size: 45, totalCw: 196, dataCw: 156, eccPerBlock: 20, blocks: [78, 78], rem: 0, align: [6, 22, 38] },
    { ver: 8, size: 49, totalCw: 242, dataCw: 194, eccPerBlock: 24, blocks: [97, 97], rem: 0, align: [6, 24, 42] },
    { ver: 9, size: 53, totalCw: 292, dataCw: 232, eccPerBlock: 30, blocks: [116, 116], rem: 0, align: [6, 26, 46] }
  ];

  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGf() {
    var x = 1;
    for (var i = 0; i < 255; i += 1) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j += 1) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i += 1) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEcc(data, eccLen) {
    var gen = rsGeneratorPoly(eccLen);
    var res = new Uint8Array(data.length + eccLen);
    res.set(data);
    for (var i = 0; i < data.length; i += 1) {
      var coef = res[i];
      if (coef !== 0) {
        for (var j = 0; j < gen.length; j += 1) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  function bchFormatInfo(mask) {
    var data = (1 << 3) | (mask & 7); // ECC L = 01
    var d = data << 10;
    while (d >= 1024) {
      var shift = Math.floor(Math.log2(d)) - 10;
      d ^= 0x537 << shift;
    }
    return ((data << 10) | d) ^ 0x5412;
  }

  function bchVersionInfo(ver) {
    var d = ver << 12;
    while (d >= 4096) {
      var shift = Math.floor(Math.log2(d)) - 12;
      d ^= 0x1f25 << shift;
    }
    return (ver << 12) | d;
  }

  function generateQrMatrix(rawText) {
    var text = String(rawText || "https://leonard1021-bot.github.io/sidebtapeletter/");
    var inputBytes = utf8ToBytes(text);
    if (inputBytes.length > 230) {
      inputBytes = inputBytes.slice(0, 230);
    }

    var spec = QR_VERSIONS[9];
    for (var v = 1; v <= 9; v += 1) {
      if (inputBytes.length + 2 <= QR_VERSIONS[v].dataCw) {
        spec = QR_VERSIONS[v];
        break;
      }
    }

    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i -= 1) {
        bits.push((val >>> i) & 1);
      }
    }

    pushBits(4, 4); // Byte mode 0100
    pushBits(inputBytes.length, 8);
    for (var b = 0; b < inputBytes.length; b += 1) {
      pushBits(inputBytes[b], 8);
    }
    var maxDataBits = spec.dataCw * 8;
    var termLen = Math.min(4, maxDataBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);
    var padToggle = 0;
    while (bits.length < maxDataBits) {
      pushBits(padToggle % 2 === 0 ? 0xec : 0x11, 8);
      padToggle += 1;
    }

    var dataCodewords = new Uint8Array(spec.dataCw);
    for (var cw = 0; cw < spec.dataCw; cw += 1) {
      var val = 0;
      for (var bit = 0; bit < 8; bit += 1) {
        val = (val << 1) | bits[cw * 8 + bit];
      }
      dataCodewords[cw] = val;
    }

    var dataBlocks = [];
    var eccBlocks = [];
    var offset = 0;
    for (var blk = 0; blk < spec.blocks.length; blk += 1) {
      var bLen = spec.blocks[blk];
      var slice = dataCodewords.slice(offset, offset + bLen);
      offset += bLen;
      dataBlocks.push(slice);
      eccBlocks.push(rsComputeEcc(slice, spec.eccPerBlock));
    }

    var finalBytes = [];
    var maxBlockLen = Math.max.apply(null, spec.blocks);
    for (var i = 0; i < maxBlockLen; i += 1) {
      for (var blk2 = 0; blk2 < dataBlocks.length; blk2 += 1) {
        if (i < dataBlocks[blk2].length) finalBytes.push(dataBlocks[blk2][i]);
      }
    }
    for (var e = 0; e < spec.eccPerBlock; e += 1) {
      for (var blk3 = 0; blk3 < eccBlocks.length; blk3 += 1) {
        finalBytes.push(eccBlocks[blk3][e]);
      }
    }

    var size = spec.size;
    var matrix = [];
    var isFunction = [];
    for (var r = 0; r < size; r += 1) {
      matrix.push(new Uint8Array(size));
      isFunction.push(new Uint8Array(size));
    }

    function setFunc(row, col, dark) {
      if (row < 0 || col < 0 || row >= size || col >= size) return;
      matrix[row][col] = dark ? 1 : 0;
      isFunction[row][col] = 1;
    }

    function drawFinder(top, left) {
      for (var dr = -1; dr <= 7; dr += 1) {
        for (var dc = -1; dc <= 7; dc += 1) {
          var rr = top + dr;
          var cc = left + dc;
          if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
          var onBorder = dr === -1 || dr === 7 || dc === -1 || dc === 7;
          var outerRing = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          var innerBox = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(rr, cc, !onBorder && (outerRing || innerBox));
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (var t = 8; t < size - 8; t += 1) {
      setFunc(6, t, t % 2 === 0);
      setFunc(t, 6, t % 2 === 0);
    }

    // Alignment patterns
    for (var ai = 0; ai < spec.align.length; ai += 1) {
      for (var aj = 0; aj < spec.align.length; aj += 1) {
        var ar = spec.align[ai];
        var ac = spec.align[aj];
        if (isFunction[ar][ac]) continue;
        for (var dr2 = -2; dr2 <= 2; dr2 += 1) {
          for (var dc2 = -2; dc2 <= 2; dc2 += 1) {
            var isDark = Math.max(Math.abs(dr2), Math.abs(dc2)) !== 1;
            setFunc(ar + dr2, ac + dc2, isDark);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (var f = 0; f < 9; f += 1) {
      if (f !== 6) {
        setFunc(8, f, false);
        setFunc(f, 8, false);
      }
    }
    for (var f2 = 0; f2 < 8; f2 += 1) {
      setFunc(8, size - 1 - f2, false);
      setFunc(size - 1 - f2, 8, false);
    }
    setFunc(size - 8, 8, true);

    if (spec.ver >= 7) {
      var vBits = bchVersionInfo(spec.ver);
      for (var vb = 0; vb < 18; vb += 1) {
        var darkV = ((vBits >>> vb) & 1) === 1;
        var rowV = Math.floor(vb / 3);
        var colV = (vb % 3) + size - 11;
        setFunc(rowV, colV, darkV);
        setFunc(colV, rowV, darkV);
      }
    }

    // Place data bits in zig-zag
    var allBits = [];
    for (var fb = 0; fb < finalBytes.length; fb += 1) {
      for (var bb = 7; bb >= 0; bb -= 1) {
        allBits.push((finalBytes[fb] >>> bb) & 1);
      }
    }
    for (var rm = 0; rm < spec.rem; rm += 1) allBits.push(0);

    var bitIdx = 0;
    var upward = true;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col -= 1;
      for (var step = 0; step < size; step += 1) {
        var rr2 = upward ? size - 1 - step : step;
        for (var dx = 0; dx < 2; dx += 1) {
          var cc2 = col - dx;
          if (!isFunction[rr2][cc2]) {
            var bitVal = bitIdx < allBits.length ? allBits[bitIdx] : 0;
            bitIdx += 1;
            matrix[rr2][cc2] = bitVal;
          }
        }
      }
      upward = !upward;
    }

    // Apply Mask 0: (r + c) % 2 === 0
    var maskId = 0;
    for (var mr = 0; mr < size; mr += 1) {
      for (var mc = 0; mc < size; mc += 1) {
        if (!isFunction[mr][mc] && (mr + mc) % 2 === 0) {
          matrix[mr][mc] ^= 1;
        }
      }
    }

    var fmt = bchFormatInfo(maskId);
    for (var k2 = 0; k2 < 15; k2 += 1) {
      var bitF = ((fmt >>> k2) & 1) === 1;
      if (k2 < 6) {
        matrix[8][k2] = bitF ? 1 : 0;
        matrix[size - 1 - k2][8] = bitF ? 1 : 0;
      } else if (k2 < 8) {
        matrix[8][k2 + 1] = bitF ? 1 : 0;
        matrix[size - 1 - k2][8] = bitF ? 1 : 0;
      } else if (k2 === 8) {
        matrix[8][7] = bitF ? 1 : 0;
        matrix[8][size - 7] = bitF ? 1 : 0;
      } else {
        matrix[14 - k2][8] = bitF ? 1 : 0;
        matrix[8][size - 15 + k2] = bitF ? 1 : 0;
      }
    }

    return { version: spec.ver, size: size, matrix: matrix };
  }

  function renderQrSvg(text, widthAttr) {
    var qr = generateQrMatrix(text);
    var pad = 2;
    var total = qr.size + pad * 2;
    var rects = [];
    for (var r = 0; r < qr.size; r += 1) {
      for (var c = 0; c < qr.size; c += 1) {
        if (qr.matrix[r][c]) {
          rects.push('<rect x="' + (c + pad) + '" y="' + (r + pad) + '" width="1" height="1" fill="#1E293B"/>');
        }
      }
    }
    var w = widthAttr || "18mm";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + " " + total + '" width="' + w + '" height="' + w + '" shape-rendering="crispEdges" role="img" aria-label="Tape QR Link"><rect width="' + total + '" height="' + total + '" fill="#FFFFFF"/>' + rects.join("") + "</svg>";
  }

  /* 9:16 HTML5 1080x1920 Cassette Story Card Renderer */
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var chars = Array.from(String(text || ""));
    var line = "";
    var lines = [];
    for (var i = 0; i < chars.length; i += 1) {
      var testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = chars[i];
        if (lines.length >= maxLines) break;
      } else {
        line = testLine;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    for (var j = 0; j < lines.length; j += 1) {
      ctx.fillText(lines[j], x, y + j * lineHeight);
    }
    return y + lines.length * lineHeight;
  }

  function renderStoryCardCanvas(canvas, tape, options) {
    if (!canvas || typeof canvas.getContext !== "function") return;
    var opts = options || {};
    var lang = opts.lang === "en" ? "en" : "ko";
    var normalized = normalizeTape(tape);
    var theme = getShellTheme(opts.themeId || normalized.shellTheme);
    var includeWatermark = opts.watermark !== false;

    canvas.width = 1080;
    canvas.height = 1920;
    var ctx = canvas.getContext("2d");

    // Warm paper outer background
    ctx.fillStyle = "#FAF7F2";
    ctx.fillRect(0, 0, 1080, 1920);

    // Subtle analog card frame
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#E6DFD3";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(64, 80, 952, 1760, 36);
    ctx.fill();
    ctx.stroke();

    // Header badge
    ctx.fillStyle = theme.stripeA;
    ctx.fillRect(108, 128, 864, 14);
    ctx.fillStyle = "#0F766E";
    ctx.font = "700 28px sans-serif";
    ctx.fillText(lang === "ko" ? "SIDEB TAPELETTER · 음악 편지" : "SIDEB TAPELETTER · MIXTAPE LETTER", 108, 195);

    ctx.fillStyle = "#64748B";
    ctx.font = "700 26px sans-serif";
    var timingA = computeSideTiming(normalized.sideA, normalized.cassetteSpec, normalized.includeTrackGaps);
    var timingB = computeSideTiming(normalized.sideB, normalized.cassetteSpec, normalized.includeTrackGaps);
    ctx.fillText(normalized.cassetteSpec + " · SIDE A " + timingA.formattedUsed + (normalized.sideB.length ? " · SIDE B " + timingB.formattedUsed : ""), 108, 240);

    // Tape title & From->To
    ctx.fillStyle = "#1E293B";
    ctx.font = "700 54px Georgia, serif";
    var nextY = wrapCanvasText(ctx, normalized.title || (lang === "ko" ? "제목 없는 카세트 편지" : "Untitled Mixtape Letter"), 108, 328, 864, 68, 2);

    ctx.fillStyle = "#475569";
    ctx.font = "600 32px sans-serif";
    var routeTxt = "FROM " + (normalized.sender || (lang === "ko" ? "나" : "Me")) + "  →  TO " + (normalized.recipient || (lang === "ko" ? "너" : "You"));
    ctx.fillText(routeTxt, 108, nextY + 26);

    // Cassette Illustration
    var deckY = nextY + 76;
    ctx.fillStyle = theme.shellBg;
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(128, deckY, 824, 460, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = theme.labelBg;
    ctx.beginPath();
    ctx.roundRect(168, deckY + 36, 744, 154, 18);
    ctx.fill();

    ctx.fillStyle = theme.stripeA;
    ctx.fillRect(168, deckY + 36, 372, 18);
    ctx.fillStyle = theme.stripeB;
    ctx.fillRect(540, deckY + 36, 372, 18);

    ctx.fillStyle = theme.ink;
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText((normalized.title || "SideB TapeLetter").slice(0, 28), 196, deckY + 114);
    ctx.font = "700 24px sans-serif";
    ctx.fillStyle = "#475569";
    ctx.fillText(normalized.cassetteSpec + "  ·  7s LEADER BUFFER  ·  " + (normalized.sideB.length ? "A + B ROUND-TRIP" : "SIDE A SEALED"), 196, deckY + 160);

    // Cassette Window & Dual Reels
    ctx.fillStyle = theme.windowBg;
    ctx.beginPath();
    ctx.roundRect(228, deckY + 224, 624, 168, 22);
    ctx.fill();

    function drawReel(cx, cy) {
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FAF7F2";
      ctx.lineWidth = 8;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawReel(352, deckY + 308);
    drawReel(728, deckY + 308);

    ctx.fillStyle = "#57534E";
    ctx.fillRect(426, deckY + 286, 228, 44);

    // Tracklist (kept safely above Highlighted Quote Box at y=1480)
    var listY = deckY + 534;
    var hasSideB = normalized.sideB.length > 0;
    var rowStep = hasSideB ? 40 : 50;
    var maxSafeY = 1445;

    ctx.fillStyle = theme.stripeA;
    ctx.font = "800 28px sans-serif";
    ctx.fillText(lang === "ko" ? "SIDE A 수록곡" : "SIDE A TRACKLIST", 108, listY);
    listY += hasSideB ? 42 : 48;

    var sideATracks = normalized.sideA.slice(0, hasSideB ? 4 : 5);
    for (var i = 0; i < sideATracks.length; i += 1) {
      if (listY > maxSafeY) break;
      var tr = sideATracks[i];
      ctx.fillStyle = "#1E293B";
      ctx.font = "700 28px sans-serif";
      ctx.fillText("0" + (i + 1) + ". " + (tr.title + " — " + tr.artist).slice(0, 32), 108, listY);
      ctx.fillStyle = "#64748B";
      ctx.textAlign = "right";
      ctx.fillText(formatDuration(tr.durationSec), 972, listY);
      ctx.textAlign = "left";
      listY += rowStep;
    }

    if (hasSideB && listY + 46 <= maxSafeY) {
      listY += 12;
      ctx.fillStyle = theme.stripeB;
      ctx.font = "800 28px sans-serif";
      ctx.fillText(lang === "ko" ? "SIDE B 답장 트랙" : "SIDE B REPLY TRACKS", 108, listY);
      listY += 42;
      var sideBTracks = normalized.sideB.slice(0, 3);
      for (var j = 0; j < sideBTracks.length; j += 1) {
        if (listY > maxSafeY) break;
        var tb = sideBTracks[j];
        ctx.fillStyle = "#1E293B";
        ctx.font = "700 28px sans-serif";
        ctx.fillText("B" + (j + 1) + ". " + (tb.title + " — " + tb.artist).slice(0, 32), 108, listY);
        ctx.fillStyle = "#64748B";
        ctx.textAlign = "right";
        ctx.fillText(formatDuration(tb.durationSec), 972, listY);
        ctx.textAlign = "left";
        listY += rowStep;
      }
    }

    // Highlighted Quote Box
    var quoteText = normalized.quote || (normalized.sideA[0] && normalized.sideA[0].note) || (lang === "ko" ? "노래와 함께 마음을 건네는 작은 카세트 편지" : "A quiet mixtape letter carried on warm magnetic tape.");
    ctx.fillStyle = "#FBF9F4";
    ctx.strokeStyle = "#E6DFD3";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(108, 1480, 864, 210, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1E293B";
    ctx.font = "600 32px Georgia, serif";
    wrapCanvasText(ctx, '"' + quoteText + '"', 140, 1546, 800, 48, 3);

    // Footer Stamp
    ctx.fillStyle = "#64748B";
    ctx.font = "700 24px sans-serif";
    var footerLabel = includeWatermark
      ? "sidebtapeletter · leonard1021-bot.github.io/sidebtapeletter"
      : "SideB TapeLetter Keepsake Edition";
    ctx.fillText(footerLabel, 108, 1782);
  }

  /* Pro Recording Cue Sheet Builder */
  function buildCueSheetRows(tape, includeGaps) {
    var norm = normalizeTape(tape);
    var rows = [];
    function processSide(sideName, tracks) {
      var cursor = LEADER_OFFSET_SEC;
      rows.push({
        side: sideName,
        index: "00",
        title: "[Blank Leader Buffer]",
        startFormatted: "00:00",
        endFormatted: formatDuration(LEADER_OFFSET_SEC),
        durationFormatted: formatDuration(LEADER_OFFSET_SEC)
      });
      for (var i = 0; i < tracks.length; i += 1) {
        var tr = tracks[i];
        var start = cursor;
        var end = start + tr.durationSec;
        rows.push({
          side: sideName,
          index: (i < 9 ? "0" : "") + (i + 1),
          title: tr.title + " — " + tr.artist,
          startFormatted: formatDuration(start),
          endFormatted: formatDuration(end),
          durationFormatted: formatDuration(tr.durationSec)
        });
        cursor = end + (includeGaps && i < tracks.length - 1 ? TRACK_GAP_SEC : 0);
      }
    }
    processSide("Side A", norm.sideA);
    if (norm.sideB.length > 0) {
      processSide("Side B", norm.sideB);
    }
    return rows;
  }

  function createVaultBackup(tapes) {
    var list = Array.isArray(tapes) ? tapes.map(normalizeTape) : [];
    return JSON.stringify(
      {
        app: "sidebtapeletter",
        version: 1,
        exportedAt: new Date().toISOString(),
        tapes: list
      },
      null,
      2
    );
  }

  function parseVaultBackup(text) {
    try {
      var parsed = JSON.parse(String(text || ""));
      if (!parsed || parsed.app !== "sidebtapeletter" || !Array.isArray(parsed.tapes)) {
        return null;
      }
      return parsed.tapes.map(normalizeTape);
    } catch (_err) {
      return null;
    }
  }

  return {
    LEADER_OFFSET_SEC: LEADER_OFFSET_SEC,
    TRACK_GAP_SEC: TRACK_GAP_SEC,
    CASSETTE_SPECS: CASSETTE_SPECS,
    SHELL_THEMES: SHELL_THEMES,
    getShellTheme: getShellTheme,
    formatDuration: formatDuration,
    computeSideTiming: computeSideTiming,
    normalizeItunesTrack: normalizeItunesTrack,
    normalizeTape: normalizeTape,
    encodeTapeToken: encodeTapeToken,
    decodeTapeToken: decodeTapeToken,
    sealTapeToken: sealTapeToken,
    inspectTapeToken: inspectTapeToken,
    unlockTapeToken: unlockTapeToken,
    getTimeLockStatus: getTimeLockStatus,
    createSecretCircleMatches: createSecretCircleMatches,
    generateQrMatrix: generateQrMatrix,
    renderQrSvg: renderQrSvg,
    renderStoryCardCanvas: renderStoryCardCanvas,
    buildCueSheetRows: buildCueSheetRows,
    createVaultBackup: createVaultBackup,
    parseVaultBackup: parseVaultBackup
  };
});
