(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CalmCueQR = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ISO/IEC 18004 EC Level L table for Versions 1..24:
  // [version, ecPerBlock, g1Count, g1Data, g2Count, g2Data, alignCoords]
  var RS_TABLE_L = [
    null,
    [1, 7, 1, 19, 0, 0, []],
    [2, 10, 1, 34, 0, 0, [6, 18]],
    [3, 15, 1, 55, 0, 0, [6, 22]],
    [4, 20, 1, 80, 0, 0, [6, 26]],
    [5, 26, 1, 108, 0, 0, [6, 30]],
    [6, 18, 2, 68, 0, 0, [6, 34]],
    [7, 20, 2, 78, 0, 0, [6, 22, 38]],
    [8, 24, 2, 97, 0, 0, [6, 24, 42]],
    [9, 30, 2, 116, 0, 0, [6, 26, 46]],
    [10, 18, 2, 68, 2, 69, [6, 28, 50]],
    [11, 20, 4, 81, 0, 0, [6, 30, 54]],
    [12, 24, 2, 92, 2, 93, [6, 32, 58]],
    [13, 26, 4, 107, 0, 0, [6, 34, 62]],
    [14, 30, 3, 115, 1, 116, [6, 26, 46, 66]],
    [15, 22, 5, 87, 1, 88, [6, 26, 48, 70]],
    [16, 24, 5, 98, 1, 99, [6, 26, 50, 74]],
    [17, 28, 1, 107, 5, 108, [6, 30, 54, 78]],
    [18, 30, 5, 120, 1, 121, [6, 30, 56, 82]],
    [19, 28, 3, 113, 4, 114, [6, 30, 58, 86]],
    [20, 28, 3, 107, 5, 108, [6, 34, 62, 90]],
    [21, 28, 4, 116, 4, 117, [6, 28, 50, 72, 94]],
    [22, 28, 2, 111, 7, 112, [6, 26, 50, 74, 98]],
    [23, 30, 4, 121, 5, 122, [6, 30, 54, 78, 102]],
    [24, 30, 6, 117, 4, 118, [6, 28, 54, 80, 106]]
  ];

  // GF(256) with primitive polynomial 0x11D
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEC(data, ecCount) {
    var gen = rsGeneratorPoly(ecCount);
    var msg = new Uint8Array(data.length + ecCount);
    msg.set(data, 0);
    for (var i = 0; i < data.length; i++) {
      var coef = msg[i];
      if (coef !== 0) {
        for (var j = 0; j < gen.length; j++) {
          msg[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return msg.slice(data.length);
  }

  function toUtf8Bytes(text) {
    var str = String(text || "");
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(str, "utf8"));
    }
    var utf8 = unescape(encodeURIComponent(str));
    var out = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) out[i] = utf8.charCodeAt(i);
    return out;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v < RS_TABLE_L.length; v++) {
      var row = RS_TABLE_L[v];
      var dataCodewords = row[2] * row[3] + row[4] * row[5];
      var headerBits = v <= 9 ? (4 + 8) : (4 + 16);
      var capacityBytes = Math.floor((dataCodewords * 8 - headerBits) / 8);
      if (byteLen <= capacityBytes) return v;
    }
    return -1;
  }

  function encodeDataBits(bytes, version) {
    var row = RS_TABLE_L[version];
    var totalDataCw = row[2] * row[3] + row[4] * row[5];
    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    // Mode 0100 (Byte)
    pushBits(4, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }

    var maxBits = totalDataCw * 8;
    var termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    var padBytes = [0xec, 0x11];
    var pIdx = 0;
    while (bits.length < maxBits) {
      pushBits(padBytes[pIdx % 2], 8);
      pIdx += 1;
    }

    var cw = new Uint8Array(totalDataCw);
    for (var b = 0; b < totalDataCw; b++) {
      var val = 0;
      for (var k = 0; k < 8; k++) {
        val = (val << 1) | bits[b * 8 + k];
      }
      cw[b] = val;
    }
    return cw;
  }

  function interleaveCodewords(dataCw, version) {
    var row = RS_TABLE_L[version];
    var ecLen = row[1];
    var g1Count = row[2], g1Size = row[3];
    var g2Count = row[4], g2Size = row[5];

    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    var i;
    for (i = 0; i < g1Count; i++) {
      var blk1 = dataCw.slice(offset, offset + g1Size);
      offset += g1Size;
      dataBlocks.push(blk1);
      ecBlocks.push(rsComputeEC(blk1, ecLen));
    }
    for (i = 0; i < g2Count; i++) {
      var blk2 = dataCw.slice(offset, offset + g2Size);
      offset += g2Size;
      dataBlocks.push(blk2);
      ecBlocks.push(rsComputeEC(blk2, ecLen));
    }

    var out = [];
    var maxDataLen = Math.max(g1Size, g2Size);
    for (var c = 0; c < maxDataLen; c++) {
      for (i = 0; i < dataBlocks.length; i++) {
        if (c < dataBlocks[i].length) out.push(dataBlocks[i][c]);
      }
    }
    for (var e = 0; e < ecLen; e++) {
      for (i = 0; i < ecBlocks.length; i++) {
        out.push(ecBlocks[i][e]);
      }
    }
    return out;
  }

  function createMatrix(version) {
    var size = version * 4 + 17;
    var modules = [];
    var isFunc = [];
    for (var r = 0; r < size; r++) {
      modules.push(new Int8Array(size));
      isFunc.push(new Uint8Array(size));
    }

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function placeFinder(top, left) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var r = top + dr;
          var c = left + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          var inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFunc(r, c, dark);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Alignment patterns
    var coords = RS_TABLE_L[version][6];
    for (var i = 0; i < coords.length; i++) {
      for (var j = 0; j < coords.length; j++) {
        var ar = coords[i];
        var ac = coords[j];
        if (isFunc[ar][ac]) continue;
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(ar + dr, ac + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (var p = 8; p < size - 8; p++) {
      if (!isFunc[6][p]) setFunc(6, p, p % 2 === 0);
      if (!isFunc[p][6]) setFunc(p, 6, p % 2 === 0);
    }

    // Dark module
    setFunc(size - 8, 8, true);

    // Reserve format info cells
    for (var k = 0; k < 9; k++) {
      if (!isFunc[8][k]) setFunc(8, k, false);
      if (!isFunc[k][8]) setFunc(k, 8, false);
    }
    for (var m = 0; m < 8; m++) {
      if (!isFunc[8][size - 1 - m]) setFunc(8, size - 1 - m, false);
      if (m < 7 && !isFunc[size - 1 - m][8]) setFunc(size - 1 - m, 8, false);
    }

    // Reserve version info cells (version >= 7)
    if (version >= 7) {
      for (var a = 0; a < 6; a++) {
        for (var b = 0; b < 3; b++) {
          setFunc(a, size - 11 + b, false);
          setFunc(size - 11 + b, a, false);
        }
      }
    }

    return { size: size, modules: modules, isFunc: isFunc };
  }

  function placeDataBits(mat, codewords) {
    var size = mat.size;
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    var up = true;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var step = 0; step < size; step++) {
        var r = up ? (size - 1 - step) : step;
        for (var dx = 0; dx < 2; dx++) {
          var c = right - dx;
          if (!mat.isFunc[r][c]) {
            var bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx += 1;
            }
            mat.modules[r][c] = bit;
          }
        }
      }
      up = !up;
    }
  }

  function computeFormatBits(mask) {
    // EC Level L = 01 -> 5-bit data = (1 << 3) | mask
    var data = (1 << 3) | mask;
    var rem = data << 10;
    var poly = 0x537;
    for (var i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= poly << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(version) {
    var rem = version << 12;
    var poly = 0x1f25;
    for (var i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= poly << (i - 12);
    }
    return (version << 12) | rem;
  }

  function applyMaskAndMetadata(mat, version, mask) {
    var size = mat.size;
    var r, c;
    for (r = 0; r < size; r++) {
      for (c = 0; c < size; c++) {
        if (mat.isFunc[r][c]) continue;
        var invert = false;
        if (mask === 0) invert = (r + c) % 2 === 0;
        else if (mask === 1) invert = r % 2 === 0;
        else if (mask === 2) invert = c % 3 === 0;
        else if (mask === 3) invert = (r + c) % 3 === 0;
        else if (mask === 4) invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        else if (mask === 5) invert = ((r * c) % 2) + ((r * c) % 3) === 0;
        else if (mask === 6) invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        else if (mask === 7) invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        if (invert) mat.modules[r][c] ^= 1;
      }
    }

    var fmt = computeFormatBits(mask);
    for (var i = 0; i < 15; i++) {
      var bit = (fmt >>> i) & 1;
      if (i < 6) mat.modules[8][i] = bit;
      else if (i < 8) mat.modules[8][i + 1] = bit;
      else mat.modules[8][size - 15 + i] = bit;

      if (i < 8) mat.modules[size - 1 - i][8] = bit;
      else if (i < 9) mat.modules[15 - i][8] = bit;
      else mat.modules[14 - i][8] = bit;
    }

    if (version >= 7) {
      var vbits = computeVersionBits(version);
      for (var k = 0; k < 18; k++) {
        var vbit = (vbits >>> k) & 1;
        var vr = Math.floor(k / 3);
        var vc = size - 11 + (k % 3);
        mat.modules[vr][vc] = vbit;
        mat.modules[vc][vr] = vbit;
      }
    }
  }

  function cloneMatrix(mat) {
    return {
      size: mat.size,
      isFunc: mat.isFunc,
      modules: mat.modules.map(function (row) { return new Int8Array(row); })
    };
  }

  function scorePenalty(modules, size) {
    var penalty = 0;
    var r, c;
    // Rule 1: runs of 5+ same color
    for (r = 0; r < size; r++) {
      var runColor = modules[r][0];
      var runLen = 1;
      for (c = 1; c < size; c++) {
        if (modules[r][c] === runColor) {
          runLen += 1;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = modules[r][c];
          runLen = 1;
        }
      }
    }
    for (c = 0; c < size; c++) {
      var runColorC = modules[0][c];
      var runLenC = 1;
      for (r = 1; r < size; r++) {
        if (modules[r][c] === runColorC) {
          runLenC += 1;
          if (runLenC === 5) penalty += 3;
          else if (runLenC > 5) penalty += 1;
        } else {
          runColorC = modules[r][c];
          runLenC = 1;
        }
      }
    }
    // Rule 2: 2x2 blocks
    for (r = 0; r < size - 1; r++) {
      for (c = 0; c < size - 1; c++) {
        var v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }
    return penalty;
  }

  function encodeMatrix(text) {
    var bytes = toUtf8Bytes(text);
    var version = pickVersion(bytes.length);
    if (version < 1) {
      throw new Error("QR payload exceeds maximum capacity (" + bytes.length + " bytes)");
    }
    var dataCw = encodeDataBits(bytes, version);
    var codewords = interleaveCodewords(dataCw, version);
    var base = createMatrix(version);
    placeDataBits(base, codewords);

    var bestMat = null;
    var bestPenalty = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var cand = cloneMatrix(base);
      applyMaskAndMetadata(cand, version, mask);
      var pen = scorePenalty(cand.modules, cand.size);
      if (pen < bestPenalty) {
        bestPenalty = pen;
        bestMat = cand;
      }
    }
    return { version: version, size: bestMat.size, modules: bestMat.modules };
  }

  function renderSvg(text, options) {
    var opts = options || {};
    var quiet = Number.isFinite(opts.quietZone) ? opts.quietZone : 4;
    var pxSize = Number.isFinite(opts.size) ? opts.size : 216;
    var fg = opts.fg || "#1D1D1F";
    var bg = opts.bg || "#FFFFFF";
    var qr = encodeMatrix(text);
    var total = qr.size + quiet * 2;
    var pathParts = [];
    for (var r = 0; r < qr.size; r++) {
      var row = qr.modules[r];
      var runStart = -1;
      for (var c = 0; c <= qr.size; c++) {
        var dark = c < qr.size && row[c] === 1;
        if (dark && runStart === -1) {
          runStart = c;
        } else if (!dark && runStart !== -1) {
          var len = c - runStart;
          pathParts.push("M" + (runStart + quiet) + "," + (r + quiet) + "h" + len + "v1h-" + len + "z");
          runStart = -1;
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + " " + total +
      '" width="' + pxSize + '" height="' + pxSize + '" shape-rendering="crispEdges" role="img" aria-label="QR Code">' +
      '<rect width="' + total + '" height="' + total + '" fill="' + bg + '"/>' +
      '<path d="' + pathParts.join("") + '" fill="' + fg + '"/>' +
      "</svg>"
    );
  }

  return {
    encodeMatrix: encodeMatrix,
    renderSvg: renderSvg
  };
});
