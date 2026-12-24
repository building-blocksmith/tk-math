/* The book's frames and the things that hide counters, for Chapters 3, 4, 6 and 7:
   the five-frame (page 89) and ten-frame (page 99), a paper cover card, a wool blanket that shows a lump
   for each toy under it (3.2), and two hands that hold blocks open or closed (3.8, 7.3).
   Frames are drawn as plain boxes on card, the way the book prints them; blocks fill them left to right. */
const TKFrames = (() => {
  // A frame is a card of boxes: one row of five, or two rows of five with a thick line between the rows.
  function frame(size = 5) {
    const el = document.createElement('div');
    el.className = `frame frame-${size}`;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = Array.from({ length: size }, (_, i) => `<i class="cell${i >= 5 ? ' second' : ''}"></i>`).join('');
    return el;
  }

  // The frame's outer size for a given box size, and the center of box i as a fraction of the frame.
  const rowsOf = size => (size > 5 ? 2 : 1);
  const frameBox = (size, cell) => ({ w: cell * 5 + cell * 0.2, h: cell * rowsOf(size) + cell * 0.2 + (size > 5 ? cell * 0.06 : 0) });
  function cellAt(size, i) {
    const rows = rowsOf(size);
    const pad = 0.1 / (5.2);
    const col = i % 5;
    const row = Math.floor(i / 5);
    const h = rows === 2 ? 2.26 : 1.2;
    return { fx: pad + (col + 0.5) / 5 * (1 - 2 * pad), fy: (0.1 + row * 1.06 + 0.5) / h };
  }

  // A plain cream card that covers part or all of a frame. It lifts up and away for a peek.
  function cover(className = '') {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `cover-card ${className}`.trim();
    el.setAttribute('aria-label', 'cover card');
    return el;
  }

  // A soft wool blanket lying on the floor, with a lump for each toy under it. Drawn to fit w by h.
  function blanket(lumps, w = 400, h = 180) {
    const n = lumps;
    const baseY = h * 0.46;
    const r = Math.min(h * 0.2, w * 0.05);
    const lumpTop = h * 0.08;
    let top = `M0 ${h - r} L0 ${baseY + r} Q0 ${baseY} ${r * 1.4} ${baseY - 2}`;
    const span = w * 0.84;
    const shades = [];
    for (let i = 0; i < n; i += 1) {
      const cx = w * 0.08 + span * (i + 0.5) / n;
      const half = Math.min(span / n / 2, h * 0.36);
      top += ` L${cx - half} ${baseY} C${cx - half * 0.55} ${baseY} ${cx - half * 0.6} ${lumpTop} ${cx} ${lumpTop}`
        + ` C${cx + half * 0.6} ${lumpTop} ${cx + half * 0.55} ${baseY} ${cx + half} ${baseY}`;
      // A soft shadow where each lump meets the floor, and light on its top.
      shades.push(`<ellipse cx="${cx}" cy="${baseY + h * 0.05}" rx="${half * 1.05}" ry="${h * 0.07}" fill="#a8977a" fill-opacity="0.25"/>`
        + `<ellipse cx="${cx - half * 0.2}" cy="${lumpTop + h * 0.12}" rx="${half * 0.35}" ry="${h * 0.06}" fill="#ffffff" fill-opacity="0.3"/>`);
    }
    top += ` L${w - r * 1.4} ${baseY - 2} Q${w} ${baseY} ${w} ${baseY + r} L${w} ${h - r}`
      + ` Q${w} ${h - 4} ${w - r} ${h - 4} L${r} ${h - 4} Q0 ${h - 4} 0 ${h - r} Z`;
    const stripes = Array.from({ length: 7 }, (_, i) =>
      `<rect x="${w * (0.06 + i * 0.145)}" y="0" width="${w * 0.03}" height="${h}" fill="#8a9c7a" fill-opacity="0.32"/>`).join('')
      + Array.from({ length: 3 }, (_, i) =>
        `<rect x="0" y="${h * (0.56 + i * 0.13)}" width="${w}" height="${h * 0.025}" fill="#8a9c7a" fill-opacity="0.28"/>`).join('');
    const fringe = Array.from({ length: Math.floor(w / 9) }, (_, i) => {
      const x = 4 + i * 9;
      const y = h - 2;
      return `<path d="M${x} ${y - 4} l${(i % 2) - 0.5} 8" stroke="#cbbb98" stroke-width="2" stroke-linecap="round"/>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">
      <defs><clipPath id="bl-${n}"><path d="${top}"/></clipPath>
        <linearGradient id="bl-wool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e9d7"/><stop offset="1" stop-color="#d8caac"/></linearGradient></defs>
      <ellipse cx="${w / 2}" cy="${h - 3}" rx="${w * 0.5}" ry="9" fill="#5a4330" fill-opacity="0.18"/>
      <path d="${top}" fill="url(#bl-wool)"/>
      <g clip-path="url(#bl-${n})"><g filter="url(#sm-fluff)">${stripes}</g>${shades.join('')}</g>
      <path d="${top}" fill="none" stroke="#b9a988" stroke-width="2"/>${fringe}
    </svg>`;
  }

  // A grown-up's hand seen from above, palm down and cupped, as it rests over the blocks it hides.
  // Drawn as a left hand; the right is its mirror. 200 by 220, fingers toward the top.
  function hand(side = 'left') {
    const flip = side === 'right' ? ' transform="translate(200 0) scale(-1 1)"' : '';
    const edge = 'stroke="#a9765a" stroke-opacity="0.55" stroke-width="1.6"';
    const finger = (x, top, w, tilt) => `<g transform="rotate(${tilt} ${x} 112)">
        <rect x="${x - w / 2}" y="${top}" width="${w}" height="${118 - top}" rx="${w / 2}" fill="url(#hand-skin)" ${edge}/>
        <rect x="${x - w * 0.3}" y="${top + 5}" width="${w * 0.6}" height="${w * 0.62}" rx="${w * 0.26}" fill="#f2d3bd" fill-opacity="0.8" stroke="#c99a7c" stroke-opacity="0.5" stroke-width="1"/>
        <path d="M${x - w * 0.32} ${top + 40} Q${x} ${top + 44} ${x + w * 0.32} ${top + 40}" stroke="#a9765a" stroke-opacity="0.4" stroke-width="1.4" fill="none"/>
      </g>`;
    return `<svg viewBox="0 0 200 220" aria-hidden="true" focusable="false">
      <defs><linearGradient id="hand-skin" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#ecc7a8"/><stop offset="1" stop-color="#d29f7e"/></linearGradient></defs>
      <ellipse cx="102" cy="206" rx="80" ry="10" fill="#5a4330" fill-opacity="0.2"/>
      <g${flip}>
        <path d="M78 214 Q76 196 74 184 L136 184 Q134 198 134 214 Z" fill="url(#hand-skin)" ${edge}/>
        ${finger(64, 44, 27, -9)}${finger(92, 26, 29, -3)}${finger(120, 32, 28, 3)}${finger(146, 56, 25, 9)}
        <path d="M46 112 Q44 92 60 88 L152 90 Q170 94 168 118 Q166 160 150 186 Q130 200 100 198 Q66 196 54 172 Q44 148 46 112 Z" fill="url(#hand-skin)" ${edge}/>
        <path d="M58 100 Q66 94 74 100 M84 94 Q92 88 100 94 M112 96 Q120 90 128 96 M138 102 Q145 97 152 104" stroke="#a9765a" stroke-opacity="0.45" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M150 150 Q178 140 190 116 Q196 102 186 98 Q176 96 170 110 Q162 128 146 134" fill="url(#hand-skin)" ${edge}/>
        <ellipse cx="185" cy="106" rx="6.5" ry="8.5" transform="rotate(30 185 106)" fill="#f2d3bd" fill-opacity="0.8" stroke="#c99a7c" stroke-opacity="0.5" stroke-width="1"/>
        <path d="M76 132 Q104 124 134 134" stroke="#ffffff" stroke-opacity="0.18" stroke-width="10" fill="none" stroke-linecap="round"/>
      </g></svg>`;
  }

  return { frame, frameBox, cellAt, rowsOf, cover, blanket, hand };
})();
