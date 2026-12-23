/* =========================================================================
   HydroLink Pure-JS QR Code SVG Generator (Offline, Byte Mode, Versions 1-6, ECC-L)
   Produces real scannable QR codes without any external CDN dependency.
   ========================================================================= */
(function (global) {
  'use strict';

  // GF(256) exp/log tables with primitive polynomial 0x11D
  const EXP = new Array(512);
  const LOG = new Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function polyMul(p, q) {
    const res = new Array(p.length + q.length - 1).fill(0);
    for (let i = 0; i < p.length; i++) {
      for (let j = 0; j < q.length; j++) {
        res[i + j] ^= gfMul(p[i], q[j]);
      }
    }
    return res;
  }

  function rsGenerator(deg) {
    let g = [1];
    for (let i = 0; i < deg; i++) {
      g = polyMul(g, [1, EXP[i]]);
    }
    return g;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const msg = data.slice();
    for (let i = 0; i < ecCount; i++) msg.push(0);
    for (let i = 0; i < data.length; i++) {
      const factor = msg[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j++) {
          msg[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return msg.slice(data.length);
  }

  // Version table for ECC Level L (single block up to v5, 2 blocks v6)
  // [size, dataCodewords, ecCodewordsPerBlock, numBlocks, alignCoords]
  const VERSIONS_L = {
    1: [21, 19, 7, 1, []],
    2: [25, 34, 10, 1, [6, 18]],
    3: [29, 55, 15, 1, [6, 22]],
    4: [33, 80, 20, 1, [6, 26]],
    5: [37, 108, 26, 1, [6, 30]],
    6: [41, 136, 18, 2, [6, 34]],
  };

  function encodeUTF8(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 6; v++) {
      const dataCap = VERSIONS_L[v][1];
      const maxBytes = dataCap - 2; // 4-bit mode + 8-bit len + 4-bit terminator = 16 bits
      if (byteLen <= maxBytes) return v;
    }
    return 6;
  }

  function buildCodewords(bytes, v) {
    const [, totalDataCW, ecPerBlock, numBlocks] = VERSIONS_L[v];
    const maxBytes = totalDataCW - 2;
    const payload = bytes.slice(0, maxBytes);

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(payload.length, 8);
    for (const b of payload) pushBits(b, 8);

    const maxBits = totalDataCW * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCW.push(byte);
    }
    const pads = [0xec, 0x11];
    let pi = 0;
    while (dataCW.length < totalDataCW) {
      dataCW.push(pads[pi % 2]);
      pi++;
    }

    const blockSize = Math.floor(totalDataCW / numBlocks);
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < numBlocks; b++) {
      const slice = dataCW.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, ecPerBlock));
    }

    const out = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < numBlocks; b++) out.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) out.push(ecBlocks[b][i]);
    }
    return out;
  }

  function makeMatrix(size) {
    return {
      size,
      mod: Array.from({ length: size }, () => new Array(size).fill(false)),
      reserved: Array.from({ length: size }, () => new Array(size).fill(false)),
    };
  }

  function setMod(m, r, c, dark, reserve = true) {
    if (r < 0 || c < 0 || r >= m.size || c >= m.size) return;
    m.mod[r][c] = !!dark;
    if (reserve) m.reserved[r][c] = true;
  }

  function drawFinder(m, r0, c0) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || c < 0 || r >= m.size || c >= m.size) continue;
        const inBorder = dr === -1 || dr === 7 || dc === -1 || dc === 7;
        const inOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setMod(m, r, c, !inBorder && (inOuter || inCenter), true);
      }
    }
  }

  function drawAlignment(m, r0, c0) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
        setMod(m, r0 + dr, c0 + dc, dark, true);
      }
    }
  }

  // Format bits for ECC-L (01) and Mask 0..7 (precomputed BCH + XOR 0x5412)
  const FORMAT_L = [
    0x77c4, 0x72f3, 0x7daa, 0x789d,
    0x662f, 0x6318, 0x6c41, 0x6976,
  ];

  function drawFormatInfo(m, mask) {
    const bits = FORMAT_L[mask];
    const n = m.size;
    for (let i = 0; i < 15; i++) {
      const dark = ((bits >> i) & 1) === 1;
      // Vertical top-left / bottom-left
      if (i < 6) setMod(m, i, 8, dark, true);
      else if (i < 8) setMod(m, i + 1, 8, dark, true);
      else setMod(m, n - 15 + i, 8, dark, true);
      // Horizontal top-right / top-left
      if (i < 8) setMod(m, 8, n - i - 1, dark, true);
      else if (i < 9) setMod(m, 8, 15 - i, dark, true);
      else setMod(m, 8, 15 - i - 1, dark, true);
    }
  }

  function generateMatrix(text) {
    const bytes = encodeUTF8(String(text || 'HYDROLINK'));
    const v = pickVersion(bytes.length);
    const [size, , , , align] = VERSIONS_L[v];
    const codewords = buildCodewords(bytes, v);
    const m = makeMatrix(size);

    drawFinder(m, 0, 0);
    drawFinder(m, 0, size - 7);
    drawFinder(m, size - 7, 0);

    // Alignment patterns
    for (const r of align) {
      for (const c of align) {
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        drawAlignment(m, r, c);
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(m, 6, i, i % 2 === 0, true);
      setMod(m, i, 6, i % 2 === 0, true);
    }

    // Dark module
    setMod(m, 4 * v + 9, 8, true, true);

    // Reserve format info area
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        m.reserved[8][i] = true;
        m.reserved[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      m.reserved[8][size - 1 - i] = true;
      m.reserved[size - 1 - i][8] = true;
    }

    // Data bits zigzag
    const bits = [];
    for (const cw of codewords) {
      for (let b = 7; b >= 0; b--) bits.push((cw >> b) & 1);
    }
    let bi = 0;
    let upward = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const row = upward ? size - 1 - step : step;
        for (let k = 0; k < 2; k++) {
          const c = col - k;
          if (!m.reserved[row][c]) {
            const bit = bi < bits.length ? bits[bi++] : 0;
            // Apply mask 0: (row + col) % 2 === 0
            const masked = ((row + c) % 2 === 0) ? (bit ^ 1) : bit;
            m.mod[row][c] = masked === 1;
          }
        }
      }
      upward = !upward;
    }

    drawFormatInfo(m, 0);
    return m;
  }

  function renderQRCodeSVG(text, sizePx = 128, fg = '#14271D', bg = '#FFFFFF') {
    const m = generateMatrix(text);
    const quiet = 2;
    const total = m.size + quiet * 2;
    let paths = '';
    for (let r = 0; r < m.size; r++) {
      for (let c = 0; c < m.size; c++) {
        if (m.mod[r][c]) {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code ${String(text).replace(/"/g, '')}">
      <rect width="${total}" height="${total}" fill="${bg}"/>
      <path d="${paths}" fill="${fg}"/>
    </svg>`;
  }

  global.HydroQR = {
    generateMatrix,
    renderSVG: renderQRCodeSVG,
  };
})(window);
