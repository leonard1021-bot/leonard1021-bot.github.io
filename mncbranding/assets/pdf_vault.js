/* Pure-JS ISO 32000-1 Rev.3 (128-bit RC4) Dual-Password Encrypted PDF Builder & 3-Layer Forensic Watermarker */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MncPdfVault = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var PDF_PAD = new Uint8Array([
    0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41,
    0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08,
    0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80,
    0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a,
  ]);

  // /P = -3904 (0xFFFFF0C0): disallow print, modify, copy, annotations, extract, assemble
  var PERM_INT = -3904;
  var PERM_LE4 = new Uint8Array([0xc0, 0xf0, 0xff, 0xff]);

  function asciiBytes(str) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) {
      out[i] = str.charCodeAt(i) & 0xff;
    }
    return out;
  }

  function concatBytes() {
    var total = 0;
    for (var i = 0; i < arguments.length; i++) {
      total += arguments[i].length;
    }
    var out = new Uint8Array(total);
    var off = 0;
    for (var j = 0; j < arguments.length; j++) {
      out.set(arguments[j], off);
      off += arguments[j].length;
    }
    return out;
  }

  function toHex(bytes) {
    var hex = "";
    for (var i = 0; i < bytes.length; i++) {
      hex += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
    }
    return hex;
  }

  function bytesToBase64(bytes) {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(bytes).toString("base64");
    }
    var bin = "";
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(b64, "base64"));
    }
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i) & 0xff;
    }
    return out;
  }

  // Standard MD5 over Uint8Array -> 16-byte Uint8Array
  var MD5_K = new Int32Array([
    -680876936, -389564586, 606105819, -1044525330, -176418897, 1200080426, -1473231341, -45705983,
    1770035416, -1958414417, -42063, -1990404162, 1804603682, -40341101, -1502002290, 1236535329,
    -165796510, -1069501632, 643717713, -373897302, -701558691, 38016083, -660478335, -405537848,
    568446438, -1019803690, -187363961, 1163531501, -1444681467, -51403784, 1735328473, -1926607734,
    -378558, -2022574463, 1839030562, -35309556, -1530992060, 1272893353, -155497632, -1094730640,
    681279174, -358537222, -722521979, 76029189, -640364487, -421815835, 530742520, -995338651,
    -198630844, 1126891415, -1416354905, -57434055, 1700485571, -1894986606, -1051523, -2054922799,
    1873313359, -30611744, -1560198380, 1309151649, -145523070, -1120210379, 718787259, -343485551,
  ]);
  var MD5_S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
  ];

  function md5Bytes(input) {
    var len = input.length;
    var nBlocks = (((len + 8) >> 6) + 1) << 4;
    var blocks = new Int32Array(nBlocks);
    for (var i = 0; i < len; i++) {
      blocks[i >> 2] |= input[i] << ((i % 4) * 8);
    }
    blocks[len >> 2] |= 0x80 << ((len % 4) * 8);
    blocks[nBlocks - 2] = (len << 3) & 0xffffffff;
    blocks[nBlocks - 1] = len >>> 29;

    var a0 = 1732584193;
    var b0 = -271733879;
    var c0 = -1732584194;
    var d0 = 271733878;

    for (var off = 0; off < nBlocks; off += 16) {
      var a = a0, b = b0, c = c0, d = d0;
      for (var k = 0; k < 64; k++) {
        var f, g;
        if (k < 16) {
          f = (b & c) | (~b & d);
          g = k;
        } else if (k < 32) {
          f = (d & b) | (~d & c);
          g = (5 * k + 1) % 16;
        } else if (k < 48) {
          f = b ^ c ^ d;
          g = (3 * k + 5) % 16;
        } else {
          f = c ^ (b | ~d);
          g = (7 * k) % 16;
        }
        var tmp = (a + f + MD5_K[k] + blocks[off + g]) | 0;
        var s = MD5_S[k];
        var rot = (tmp << s) | (tmp >>> (32 - s));
        a = d;
        d = c;
        c = b;
        b = (b + rot) | 0;
      }
      a0 = (a0 + a) | 0;
      b0 = (b0 + b) | 0;
      c0 = (c0 + c) | 0;
      d0 = (d0 + d) | 0;
    }

    var out = new Uint8Array(16);
    var words = [a0, b0, c0, d0];
    for (var w = 0; w < 4; w++) {
      out[w * 4] = words[w] & 0xff;
      out[w * 4 + 1] = (words[w] >>> 8) & 0xff;
      out[w * 4 + 2] = (words[w] >>> 16) & 0xff;
      out[w * 4 + 3] = (words[w] >>> 24) & 0xff;
    }
    return out;
  }

  function rc4Bytes(key, data) {
    var s = new Uint8Array(256);
    for (var i = 0; i < 256; i++) s[i] = i;
    var j = 0;
    var klen = key.length;
    for (var i2 = 0; i2 < 256; i2++) {
      j = (j + s[i2] + key[i2 % klen]) & 0xff;
      var t = s[i2];
      s[i2] = s[j];
      s[j] = t;
    }
    var out = new Uint8Array(data.length);
    var x = 0, y = 0;
    for (var n = 0; n < data.length; n++) {
      x = (x + 1) & 0xff;
      y = (y + s[x]) & 0xff;
      var t2 = s[x];
      s[x] = s[y];
      s[y] = t2;
      out[n] = data[n] ^ s[(s[x] + s[y]) & 0xff];
    }
    return out;
  }

  function padPassword32(pw) {
    var raw = asciiBytes(String(pw || ""));
    var out = new Uint8Array(32);
    var take = Math.min(32, raw.length);
    for (var i = 0; i < take; i++) out[i] = raw[i];
    for (var j = take; j < 32; j++) out[j] = PDF_PAD[j - take];
    return out;
  }

  function randomBytes(n) {
    var out = new Uint8Array(n);
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      crypto.getRandomValues(out);
    } else {
      for (var i = 0; i < n; i++) out[i] = Math.floor(Math.random() * 256);
    }
    return out;
  }

  function computePdfSecurity(userPw, ownerPw, fileIdBytes) {
    var ownerPad = padPassword32(ownerPw || userPw);
    var hOwner = md5Bytes(ownerPad);
    for (var r = 0; r < 50; r++) hOwner = md5Bytes(hOwner);
    var ownerKey = hOwner.slice(0, 16);

    var oVal = rc4Bytes(ownerKey, padPassword32(userPw));
    for (var i = 1; i <= 19; i++) {
      var kXor = new Uint8Array(16);
      for (var b = 0; b < 16; b++) kXor[b] = ownerKey[b] ^ i;
      oVal = rc4Bytes(kXor, oVal);
    }

    var keyInput = concatBytes(padPassword32(userPw), oVal, PERM_LE4, fileIdBytes);
    var hKey = md5Bytes(keyInput);
    for (var r2 = 0; r2 < 50; r2++) hKey = md5Bytes(hKey);
    var encKey = hKey.slice(0, 16);

    var uDigest = md5Bytes(concatBytes(PDF_PAD, fileIdBytes));
    var uVal = rc4Bytes(encKey, uDigest);
    for (var i2 = 1; i2 <= 19; i2++) {
      var kXor2 = new Uint8Array(16);
      for (var b2 = 0; b2 < 16; b2++) kXor2[b2] = encKey[b2] ^ i2;
      uVal = rc4Bytes(kXor2, uVal);
    }
    var fullU = concatBytes(uVal, new Uint8Array(16));

    return { oVal: oVal, uVal: fullU, encKey: encKey };
  }

  function encryptObjectBytes(encKey, objNum, dataBytes) {
    var objSalt = new Uint8Array([
      objNum & 0xff,
      (objNum >> 8) & 0xff,
      (objNum >> 16) & 0xff,
      0,
      0,
    ]);
    var objKey = md5Bytes(concatBytes(encKey, objSalt));
    return rc4Bytes(objKey, dataBytes);
  }

  function parseJpegDimensions(jpegBytes) {
    var i = 2;
    while (i + 9 < jpegBytes.length) {
      if (jpegBytes[i] !== 0xff) {
        i++;
        continue;
      }
      var marker = jpegBytes[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        var h = (jpegBytes[i + 5] << 8) | jpegBytes[i + 6];
        var w = (jpegBytes[i + 7] << 8) | jpegBytes[i + 8];
        return { width: w || 1240, height: h || 1754 };
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x00) {
        i += 2;
        continue;
      }
      var segLen = (jpegBytes[i + 2] << 8) | jpegBytes[i + 3];
      if (segLen < 2) break;
      i += 2 + segLen;
    }
    return { width: 1240, height: 1754 };
  }

  // Layer 3: Zero-Width Unicode Forensic Fingerprint
  function embedZeroWidth(text, fidHex) {
    var cleanHex = String(fidHex || "").replace(/[^0-9A-Fa-f]/g, "").toUpperCase();
    if (cleanHex.length !== 12) return String(text || "");
    var bits = "";
    for (var i = 0; i < 12; i++) {
      var nibble = parseInt(cleanHex[i], 16).toString(2);
      while (nibble.length < 4) nibble = "0" + nibble;
      bits += nibble;
    }
    var zw = "\uFEFF\u200D";
    for (var b = 0; b < bits.length; b++) {
      zw += bits[b] === "1" ? "\u200C" : "\u200B";
    }
    zw += "\u200D\uFEFF";
    var str = String(text || "");
    if (str.length < 6) return str + zw;
    return str.slice(0, 4) + zw + str.slice(4);
  }

  function extractZeroWidth(text) {
    var s = String(text || "");
    var m = s.match(/\uFEFF\u200D([\u200B\u200C]{48})\u200D\uFEFF/);
    if (!m) return null;
    var bits = m[1];
    var hex = "";
    for (var i = 0; i < 48; i += 4) {
      var val = 0;
      for (var k = 0; k < 4; k++) {
        val = (val << 1) | (bits[i + k] === "\u200C" ? 1 : 0);
      }
      hex += val.toString(16).toUpperCase();
    }
    return hex;
  }

  function assembleEncryptedPdf(opts) {
    var pagesJpegBytes = opts.pagesJpegBytes || [];
    var forensicTag = String(opts.forensicTag || "MNCF1|MNCF-000000000000|0000000000000000");
    var userPassword = String(opts.userPassword || "MNC-DEFAULT");
    var ownerPassword = String(opts.ownerPassword || toHex(randomBytes(24)));
    var fileIdBytes = opts.fileIdBytes || randomBytes(16);

    var sec = computePdfSecurity(userPassword, ownerPassword, fileIdBytes);
    var totalPages = pagesJpegBytes.length;

    // Objects:
    // 1: Catalog, 2: Pages, 3: Font F1 (Helvetica), 4: Encrypt (unencrypted)
    // Per page p (0..totalPages-1): 5+p*3 (Page), 6+p*3 (Content stream), 7+p*3 (Image XObject)
    var objMap = {};
    var pageRefs = [];
    for (var p = 0; p < totalPages; p++) {
      var pageObjNum = 5 + p * 3;
      var contentObjNum = 6 + p * 3;
      var imgObjNum = 7 + p * 3;
      pageRefs.push(pageObjNum + " 0 R");

      var jpeg = pagesJpegBytes[p];
      var dims = parseJpegDimensions(jpeg);
      var encJpeg = encryptObjectBytes(sec.encKey, imgObjNum, jpeg);

      var streamTxt =
        "q\n595.28 0 0 841.89 0 0 cm\n/Im" + (p + 1) + " Do\nQ\n" +
        "BT\n/F1 1 Tf\n3 Tr\n12 12 Td\n(" + forensicTag + ") Tj\nET\n";
      var encContent = encryptObjectBytes(sec.encKey, contentObjNum, asciiBytes(streamTxt));

      objMap[pageObjNum] = asciiBytes(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] " +
        "/Resources << /Font << /F1 3 0 R >> /XObject << /Im" + (p + 1) + " " + imgObjNum + " 0 R >> >> " +
        "/Contents " + contentObjNum + " 0 R >>"
      );
      objMap[contentObjNum] = concatBytes(
        asciiBytes("<< /Length " + encContent.length + " >>\nstream\n"),
        encContent,
        asciiBytes("\nendstream")
      );
      objMap[imgObjNum] = concatBytes(
        asciiBytes(
          "<< /Type /XObject /Subtype /Image /Width " + dims.width + " /Height " + dims.height +
          " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + encJpeg.length + " >>\nstream\n"
        ),
        encJpeg,
        asciiBytes("\nendstream")
      );
    }

    objMap[1] = asciiBytes("<< /Type /Catalog /Pages 2 0 R >>");
    objMap[2] = asciiBytes("<< /Type /Pages /Kids [" + pageRefs.join(" ") + "] /Count " + totalPages + " >>");
    objMap[3] = asciiBytes("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    objMap[4] = asciiBytes(
      "<< /Filter /Standard /V 2 /R 3 /Length 128 /P " + PERM_INT +
      " /O <" + toHex(sec.oVal) + "> /U <" + toHex(sec.uVal) + "> >>"
    );

    var maxObj = 4 + totalPages * 3;
    var chunks = [];
    chunks.push(asciiBytes("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"));
    var cursor = chunks[0].length;
    var offsets = [0];

    for (var id = 1; id <= maxObj; id++) {
      offsets.push(cursor);
      var head = asciiBytes(id + " 0 obj\n");
      var body = objMap[id];
      var tail = asciiBytes("\nendobj\n");
      chunks.push(head, body, tail);
      cursor += head.length + body.length + tail.length;
    }

    var xrefStart = cursor;
    var xrefLines = ["xref\n0 " + (maxObj + 1) + "\n0000000000 65535 f \n"];
    for (var id2 = 1; id2 <= maxObj; id2++) {
      var offStr = String(offsets[id2]);
      while (offStr.length < 10) offStr = "0" + offStr;
      xrefLines.push(offStr + " 00000 n \n");
    }
    var idHex = toHex(fileIdBytes);
    xrefLines.push(
      "trailer\n<< /Size " + (maxObj + 1) + " /Root 1 0 R /Encrypt 4 0 R /ID [<" + idHex + "><" + idHex + ">] >>\n" +
      "startxref\n" + xrefStart + "\n%%EOF\n"
    );
    chunks.push(asciiBytes(xrefLines.join("")));
    return concatBytes.apply(null, chunks);
  }

  // Layer 2: +/-3 RGB micro-luminance pixel dots on bottom paper margin (Y=1736)
  function stampMicroDots(ctx, fidHex) {
    var cleanHex = String(fidHex || "").replace(/[^0-9A-Fa-f]/g, "").toUpperCase();
    if (cleanHex.length !== 12) return;
    var headerBits = "1010010101011010"; // 0xA55A
    var bits = headerBits;
    for (var i = 0; i < 12; i++) {
      var n = parseInt(cleanHex[i], 16).toString(2);
      while (n.length < 4) n = "0" + n;
      bits += n;
    }
    for (var b = 0; b < bits.length; b++) {
      ctx.fillStyle = bits[b] === "1" ? "rgb(247,245,241)" : "rgb(253,251,247)";
      ctx.fillRect(120 + b * 8, 1736, 2, 2);
    }
  }

  function wrapKoreanLines(ctx, text, maxWidth) {
    var words = String(text || "").split(/\s+/);
    var lines = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        cur = words[i];
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function renderCoverPageJpeg(book, watermark, pdfSecurity) {
    var W = 1240, H = 1754;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0A0A0A";
    ctx.fillRect(0, 0, W, H);

    // Subtle Gianduja Bronze architectural border line
    ctx.strokeStyle = "rgba(158, 107, 67, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(72, 72, W - 144, H - 144);

    // Official Final Master v11.0 Monolith Symbol (0 deg vertical)
    ctx.save();
    ctx.translate(120, 140);
    ctx.scale(1.1, 1.1);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(0, 54);
    ctx.arc(54, 54, 54, Math.PI, 0, false);
    ctx.lineTo(108, 70);
    ctx.bezierCurveTo(96, 70, 90, 51, 78, 51);
    ctx.bezierCurveTo(66, 51, 63, 73, 54, 73);
    ctx.bezierCurveTo(45, 73, 42, 51, 30, 51);
    ctx.bezierCurveTo(18, 51, 12, 70, 0, 70);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#9E6B43";
    ctx.beginPath();
    ctx.moveTo(0, 86);
    ctx.bezierCurveTo(12, 86, 18, 67, 30, 67);
    ctx.bezierCurveTo(42, 67, 45, 89, 54, 89);
    ctx.bezierCurveTo(63, 89, 66, 67, 78, 67);
    ctx.bezierCurveTo(90, 67, 96, 86, 108, 86);
    ctx.lineTo(108, 90);
    ctx.arc(54, 90, 54, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#D4A378";
    ctx.font = "700 22px Pretendard, 'Apple SD Gothic Neo', sans-serif";
    ctx.fillText(String(book.badge || "MELT & CORE LAB"), 120, 380);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 58px Pretendard, 'Apple SD Gothic Neo', sans-serif";
    var titleLines = wrapKoreanLines(ctx, book.title || "", W - 240);
    var ty = 470;
    for (var i = 0; i < titleLines.length; i++) {
      ctx.fillText(titleLines[i], 120, ty);
      ty += 80;
    }

    ctx.fillStyle = "#A1A1A6";
    ctx.font = "400 28px Pretendard, 'Apple SD Gothic Neo', sans-serif";
    var subLines = wrapKoreanLines(ctx, book.subtitle || "", W - 240);
    ty += 26;
    for (var j = 0; j < subLines.length; j++) {
      ctx.fillText(subLines[j], 120, ty);
      ty += 46;
    }

    // Ownership & Security Stamp at bottom
    ctx.fillStyle = "#161412";
    ctx.fillRect(120, 1280, W - 240, 300);
    ctx.fillStyle = "#9E6B43";
    ctx.fillRect(120, 1280, 6, 300);

    ctx.fillStyle = "#D4A378";
    ctx.font = "700 20px Pretendard, sans-serif";
    ctx.fillText("ENCRYPTED EDITION · FORENSIC PROTECTED", 160, 1340);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 26px Pretendard, sans-serif";
    ctx.fillText("정품 열람자: " + String((watermark && watermark.reader_email) || ""), 160, 1405);
    ctx.fillStyle = "#A1A1A6";
    ctx.font = "500 22px Pretendard, sans-serif";
    ctx.fillText("감식 등록번호: " + String((pdfSecurity && pdfSecurity.forensic_id) || ""), 160, 1455);
    ctx.fillText("발급 시각: " + String((watermark && watermark.issued_at_kst) || ""), 160, 1500);
    ctx.fillText("무단 복제 · 인쇄 · 2차 유포 시 등록번호로 최초 유출자가 즉시 특정됩니다.", 160, 1545);

    var dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    return base64ToBytes(dataUrl.split(",")[1]);
  }

  function renderChapterPageJpeg(book, chapter, pageNo, watermark, pdfSecurity) {
    var W = 1240, H = 1754;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    ctx.fillStyle = "#FAF8F4";
    ctx.fillRect(0, 0, W, H);

    // Subtle diagonal watermark across page
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.42);
    ctx.fillStyle = "rgba(10, 10, 10, 0.045)";
    ctx.font = "700 26px Pretendard, sans-serif";
    ctx.textAlign = "center";
    var wmLabel = String((watermark && watermark.reader_email) || "") + "  |  " + String((pdfSecurity && pdfSecurity.forensic_id) || "");
    for (var wy = -600; wy <= 600; wy += 320) {
      ctx.fillText("MELT & CORE SECURE EDITION", 0, wy);
      ctx.fillText(wmLabel, 0, wy + 38);
    }
    ctx.restore();

    // Top running header
    ctx.fillStyle = "#6E6E73";
    ctx.font = "600 18px Pretendard, sans-serif";
    ctx.fillText("MELT & CORE LAB · " + String(book.badge || ""), 110, 108);
    ctx.fillStyle = "#9E6B43";
    ctx.fillRect(110, 128, W - 220, 2);

    var y = 210;
    ctx.fillStyle = "#9E6B43";
    ctx.font = "700 22px Pretendard, sans-serif";
    ctx.fillText("CHAPTER " + String(chapter.no || pageNo), 110, y);
    y += 58;

    ctx.fillStyle = "#1D1D1F";
    ctx.font = "800 42px Pretendard, 'Apple SD Gothic Neo', sans-serif";
    var tLines = wrapKoreanLines(ctx, chapter.title || "", W - 220);
    for (var i = 0; i < tLines.length; i++) {
      ctx.fillText(tLines[i], 110, y);
      y += 58;
    }
    y += 28;

    ctx.fillStyle = "#2C2C2E";
    ctx.font = "400 27px Pretendard, 'Apple SD Gothic Neo', sans-serif";
    var paras = chapter.paragraphs || [];
    for (var p = 0; p < paras.length; p++) {
      var pLines = wrapKoreanLines(ctx, paras[p], W - 220);
      for (var l = 0; l < pLines.length; l++) {
        ctx.fillText(pLines[l], 110, y);
        y += 46;
      }
      y += 24;
    }

    var checks = chapter.checklist || [];
    if (checks.length && y < 1450) {
      y += 14;
      var boxTop = y;
      var boxLines = [];
      ctx.font = "500 24px Pretendard, 'Apple SD Gothic Neo', sans-serif";
      for (var c = 0; c < checks.length; c++) {
        var cLines = wrapKoreanLines(ctx, "- " + checks[c], W - 290);
        for (var cl = 0; cl < cLines.length; cl++) boxLines.push(cLines[cl]);
      }
      var boxH = 74 + boxLines.length * 38;
      ctx.fillStyle = "#F0EDE6";
      ctx.fillRect(110, boxTop, W - 220, boxH);
      ctx.fillStyle = "#9E6B43";
      ctx.fillRect(110, boxTop, 6, boxH);

      ctx.fillStyle = "#9E6B43";
      ctx.font = "700 22px Pretendard, sans-serif";
      ctx.fillText("실전 점검 체크리스트", 140, boxTop + 44);

      ctx.fillStyle = "#1D1D1F";
      ctx.font = "500 24px Pretendard, 'Apple SD Gothic Neo', sans-serif";
      var cy = boxTop + 88;
      for (var bl = 0; bl < boxLines.length; bl++) {
        ctx.fillText(boxLines[bl], 140, cy);
        cy += 38;
      }
    }

    // Footer page number
    ctx.fillStyle = "#6E6E73";
    ctx.font = "500 18px Pretendard, sans-serif";
    ctx.fillText("PAGE " + String(pageNo) + " · MELT & CORE LAB", 110, 1690);

    // Layer 2: Micro-luminance pixel dots
    if (pdfSecurity && pdfSecurity.fid_hex) {
      stampMicroDots(ctx, pdfSecurity.fid_hex);
    }

    var dataUrl = canvas.toDataURL("image/jpeg", 0.88);
    return base64ToBytes(dataUrl.split(",")[1]);
  }

  function buildEncryptedBookPdf(book, watermark, pdfSecurity) {
    if (!book || !pdfSecurity || !pdfSecurity.open_password) {
      throw new Error("MISSING_BOOK_OR_SECURITY");
    }
    var pages = [renderCoverPageJpeg(book, watermark, pdfSecurity)];
    var chapters = book.chapters || [];
    for (var i = 0; i < chapters.length; i++) {
      pages.push(renderChapterPageJpeg(book, chapters[i], i + 1, watermark, pdfSecurity));
    }

    var sig16 = String(pdfSecurity.hmac_sig || "").slice(0, 16);
    var forensicTag = "MNCF1|" + String(pdfSecurity.forensic_id) + "|" + sig16;
    var ephemeralOwnerPw = toHex(randomBytes(24));

    var pdfBytes = assembleEncryptedPdf({
      pagesJpegBytes: pages,
      forensicTag: forensicTag,
      userPassword: String(pdfSecurity.open_password),
      ownerPassword: ephemeralOwnerPw,
    });

    return {
      pdfBytes: pdfBytes,
      base64: bytesToBase64(pdfBytes),
      filename: "MELT_AND_CORE_" + String(book.id || "vol0").toUpperCase() + "_SECURE.pdf",
      openPassword: String(pdfSecurity.open_password),
      forensicId: String(pdfSecurity.forensic_id),
    };
  }

  return {
    PERM_INT: PERM_INT,
    embedZeroWidth: embedZeroWidth,
    extractZeroWidth: extractZeroWidth,
    assembleEncryptedPdf: assembleEncryptedPdf,
    buildEncryptedBookPdf: buildEncryptedBookPdf,
  };
});
