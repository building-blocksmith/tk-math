/* Small things to count and the surfaces they sit on, drawn in code as SVG, for Chapter 2 on:
   pennies and a toy shop (2.7), dot pictures (2.6), and the treasure hunt's crayons, raisins,
   cotton balls and buttons with the kitchen counter (2.8). Nothing here carries a numeral or any lettering.
   Each piece is its own small SVG, so an activity can drag it. Scenes are drawn wide, to be stretched to fit. */
const TKSmall = (() => {
  const defs = `
  <svg class="tk-small-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <radialGradient id="sm-copper" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#f0b88c"/><stop offset="0.5" stop-color="#c97f50"/><stop offset="1" stop-color="#8f4f2b"/>
      </radialGradient>
      <linearGradient id="sm-copper-rim" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="#e2a173"/><stop offset="1" stop-color="#76401f"/>
      </linearGradient>
      <radialGradient id="sm-raisin" cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stop-color="#7d4636"/><stop offset="1" stop-color="#341912"/>
      </radialGradient>
      <radialGradient id="sm-cotton" cx="0.4" cy="0.32" r="0.7">
        <stop offset="0" stop-color="#ffffff"/><stop offset="0.7" stop-color="#f6f2ea"/><stop offset="1" stop-color="#ddd5c7"/>
      </radialGradient>
      <radialGradient id="sm-shadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#5a4330" stop-opacity="0.32"/><stop offset="1" stop-color="#5a4330" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sm-paper" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f1ebdf"/>
      </linearGradient>
      <linearGradient id="sm-maple-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e9cfa6"/><stop offset="1" stop-color="#d7b385"/>
      </linearGradient>
      <linearGradient id="sm-maple-front" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c99a6a"/><stop offset="1" stop-color="#a8774c"/>
      </linearGradient>
      <linearGradient id="sm-walnut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8a5e40"/><stop offset="1" stop-color="#55362a"/>
      </linearGradient>
      <linearGradient id="sm-sage" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a9b99a"/><stop offset="1" stop-color="#7f9470"/>
      </linearGradient>
      <linearGradient id="sm-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="0.25" stop-color="#ffffff" stop-opacity="0.12"/>
        <stop offset="0.8" stop-color="#ffffff" stop-opacity="0.05"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.35"/>
      </linearGradient>
      <filter id="sm-fluff" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="sm-woodgrain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="2" seed="7" result="noise"/>
        <feColorMatrix in="noise" type="matrix"
          values="0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.15  0.5 0 0 0 -0.24" result="lines"/>
        <feComposite in="lines" in2="SourceGraphic" operator="in" result="grain"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
      </filter>
    </defs>
  </svg>`;

  function install() {
    if (!document.querySelector('.tk-small-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  const wrap = (box, inner, extra = '') =>
    `<svg viewBox="${box}" aria-hidden="true" focusable="false" ${extra}>${inner}</svg>`;

  // A small seeded random, so each drawing comes out the same every time.
  function seeded(seed) {
    let s = Math.abs(seed * 9301 + 49297) % 233280 || 1;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  // --- Pieces she can drag ---

  // A copper penny with a soft raised profile and no lettering.
  function penny() {
    return wrap('0 0 100 100', `
      <ellipse cx="50" cy="91" rx="40" ry="6" fill="url(#sm-shadow)"/>
      <circle cx="50" cy="50" r="44" fill="url(#sm-copper-rim)"/>
      <circle cx="50" cy="50" r="38.5" fill="url(#sm-copper)"/>
      <circle cx="50" cy="50" r="38.5" fill="none" stroke="#6e3a1c" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="50" cy="50" r="42" fill="none" stroke="#f6c9a2" stroke-opacity="0.35" stroke-width="0.8"/>
      <path d="M37 80 Q35 70 39 64 Q35 58 36 48 Q37 34 49 31 Q60 29 63 38 Q65 42 64 45 L68 50 L64 52 Q65 55 63 57
        Q64 60 61 61 Q59 66 54 66 L54 70 Q63 73 67 80 Z" fill="#7a3f1e" fill-opacity="0.28"/>
      <path d="M37 80 Q35 70 39 64 Q35 58 36 48 Q37 34 49 31" fill="none" stroke="#f9d2b0" stroke-opacity="0.45" stroke-width="1.3"/>
      <ellipse cx="38" cy="30" rx="16" ry="9" fill="#fff2e2" fill-opacity="0.28" transform="rotate(-30 38 30)"/>`);
  }

  const crayonColors = {
    red: ['#d1604a', '#a8402f'], blue: ['#5b86b5', '#3d6390'], yellow: ['#e8bd4a', '#c3952a'],
    green: ['#74a058', '#527d3c'], orange: ['#e88a4c', '#c0662d'], purple: ['#93729a', '#6f5277'],
  };
  const crayonNames = Object.keys(crayonColors);

  // A wax crayon in a paper wrapper, lying on its side.
  function crayon(index = 0) {
    const [light, dark] = crayonColors[crayonNames[index % crayonNames.length]];
    const id = `sm-crayon-${index % crayonNames.length}`;
    return wrap('0 0 150 44', `
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
      <ellipse cx="75" cy="38" rx="66" ry="4" fill="url(#sm-shadow)"/>
      <path d="M116 11 L136 18 Q142 21 136 24 L116 31 Z" fill="url(#${id})"/>
      <path d="M134 17.4 Q142 21 134 24.6 Z" fill="${dark}"/>
      <rect x="10" y="10" width="108" height="22" rx="3" fill="url(#${id})"/>
      <rect x="22" y="10" width="86" height="22" fill="#fffaf0" fill-opacity="0.2"/>
      <path d="M26 10 V32 M31 10 V32 M99 10 V32 M104 10 V32" stroke="${dark}" stroke-opacity="0.7" stroke-width="2"/>
      <path d="M14 14 H114" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round"/>`);
  }

  // A raisin, dark and wrinkled.
  function raisin(seed = 1) {
    const r = seeded(seed + 3);
    const tilt = Math.round(r() * 60 - 30);
    return wrap('0 0 64 54', `
      <ellipse cx="32" cy="47" rx="22" ry="4" fill="url(#sm-shadow)"/>
      <g transform="rotate(${tilt} 32 28)">
        <path d="M12 28 Q11 15 24 12 Q33 9 42 13 Q54 18 52 30 Q51 41 38 43 Q27 45 18 40 Q12 36 12 28 Z" fill="url(#sm-raisin)"/>
        <path d="M18 24 Q27 20 34 25 M22 33 Q31 29 43 33 M36 16 Q41 21 46 22" fill="none" stroke="#a0644f"
          stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="25" cy="18" rx="5" ry="2.5" fill="#d9a48c" fill-opacity="0.35" transform="rotate(-20 25 18)"/>
      </g>`);
  }

  // A cotton ball, soft at the edges.
  function cottonBall() {
    return wrap('0 0 80 72', `
      <ellipse cx="40" cy="64" rx="28" ry="5" fill="url(#sm-shadow)"/>
      <g filter="url(#sm-fluff)">
        <circle cx="28" cy="40" r="17" fill="url(#sm-cotton)"/>
        <circle cx="50" cy="38" r="18" fill="url(#sm-cotton)"/>
        <circle cx="39" cy="26" r="17" fill="url(#sm-cotton)"/>
        <circle cx="40" cy="44" r="16" fill="url(#sm-cotton)"/>
      </g>`);
  }

  const buttonColors = [['#d6a96d', '#a77840'], ['#8fa57f', '#5f7651'], ['#c47258', '#94503a'], ['#e9dcc4', '#bfae8f'], ['#6f8ea3', '#4d6a7e']];

  // A sewing button with four holes.
  function button(index = 0) {
    const [light, dark] = buttonColors[index % buttonColors.length];
    const id = `sm-button-${index % buttonColors.length}`;
    return wrap('0 0 64 64', `
      <defs><radialGradient id="${id}" cx="0.38" cy="0.32" r="0.8">
        <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
      <ellipse cx="32" cy="57" rx="24" ry="4" fill="url(#sm-shadow)"/>
      <circle cx="32" cy="31" r="25" fill="url(#${id})"/>
      <circle cx="32" cy="31" r="19" fill="none" stroke="${dark}" stroke-opacity="0.6" stroke-width="2"/>
      <circle cx="32" cy="31" r="25" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
      <g fill="#3f2c20" fill-opacity="0.7"><circle cx="26.5" cy="25.5" r="2.8"/><circle cx="37.5" cy="25.5" r="2.8"/>
        <circle cx="26.5" cy="36.5" r="2.8"/><circle cx="37.5" cy="36.5" r="2.8"/></g>
      <ellipse cx="24" cy="17" rx="8" ry="4" fill="#ffffff" fill-opacity="0.3" transform="rotate(-25 24 17)"/>`);
  }

  // --- Dot pictures (2.6): a sheet of paper with marker dots or round stickers ---

  const pictureStyles = [
    { count: 10, kind: 'marker', colors: ['#c8553d'] },
    { count: 7, kind: 'sticker', colors: ['#5b86b5'] },
    { count: 9, kind: 'marker', colors: ['#5f8a4a'] },
    { count: 6, kind: 'sticker', colors: ['#e3b23c'] },
    { count: 8, kind: 'sticker', colors: ['#c8553d', '#5b86b5', '#e3b23c', '#74a058'] },
  ];

  // Scattered dot centers on a 300 by 380 sheet, never touching.
  function dotSpots(count, seed) {
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const r = seeded(seed * 31 + attempt);
      const spots = [];
      let tries = 0;
      while (spots.length < count && tries < 3000) {
        tries += 1;
        const p = { x: 52 + r() * 196, y: 56 + r() * 268 };
        if (spots.every(q => Math.hypot(p.x - q.x, p.y - q.y) > 68)) spots.push(p);
      }
      if (spots.length === count) return spots;
    }
    throw new Error('dot picture: no room');
  }

  function dotPicture(index) {
    const style = pictureStyles[index % pictureStyles.length];
    const spots = dotSpots(style.count, index + 2);
    const r = seeded(index + 40);
    const dots = spots.map((p, i) => {
      const color = style.colors[i % style.colors.length];
      const rad = style.kind === 'marker' ? 21 + r() * 3 : 22;
      const inner = style.kind === 'marker'
        ? `<path d="M${p.x - rad} ${p.y} Q${p.x - rad} ${p.y - rad * 1.02} ${p.x + 1} ${p.y - rad}
             Q${p.x + rad * 1.04} ${p.y - rad * 0.96} ${p.x + rad} ${p.y + 1} Q${p.x + rad * 0.96} ${p.y + rad * 1.03} ${p.x - 1} ${p.y + rad}
             Q${p.x - rad * 1.02} ${p.y + rad * 0.98} ${p.x - rad} ${p.y} Z" fill="${color}" fill-opacity="0.88"/>
           <circle cx="${p.x}" cy="${p.y}" r="${rad - 2}" fill="none" stroke="${color}" stroke-opacity="0.5" stroke-width="3"/>`
        : `<circle cx="${p.x + 1.5}" cy="${p.y + 2}" r="${rad}" fill="#6b5a48" fill-opacity="0.18"/>
           <circle cx="${p.x}" cy="${p.y}" r="${rad}" fill="${color}"/>
           <circle cx="${p.x}" cy="${p.y}" r="${rad - 0.5}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1"/>
           <ellipse cx="${p.x - rad * 0.35}" cy="${p.y - rad * 0.4}" rx="${rad * 0.4}" ry="${rad * 0.2}" fill="#ffffff" fill-opacity="0.35"
             transform="rotate(-30 ${p.x - rad * 0.35} ${p.y - rad * 0.4})"/>`;
      return `<g class="item" aria-label="dot" data-x="${p.x.toFixed(1)}" data-y="${p.y.toFixed(1)}">${inner}</g>`;
    }).join('');
    return wrap('0 0 300 380', `
      <rect x="6" y="10" width="290" height="368" rx="4" fill="#5a4330" fill-opacity="0.12"/>
      <rect x="2" y="2" width="290" height="368" rx="3" fill="url(#sm-paper)" stroke="#d9cdb8" stroke-width="1"/>
      ${dots}`);
  }

  // --- Surfaces and scenes ---

  // The toy shop's shelf: a striped awning over two maple shelves on a cream back panel. 1000 by 440.
  function shopShelf() {
    const stripes = Array.from({ length: 10 }, (_, i) =>
      `<path d="M${i * 100} 0 H${i * 100 + 100} V52 Q${i * 100 + 50} 74 ${i * 100} 52 Z" fill="${i % 2 ? '#f2e6cf' : '#c2674a'}"/>`).join('');
    const shelf = y => `
      <rect x="40" y="${y}" width="920" height="14" fill="url(#sm-maple-top)"/>
      <rect x="40" y="${y + 14}" width="920" height="16" fill="url(#sm-maple-front)"/>
      <rect x="40" y="${y + 30}" width="920" height="10" fill="#5a4330" fill-opacity="0.12"/>`;
    return wrap('0 0 1000 440', `
      <rect x="40" y="40" width="920" height="400" fill="#efe3cc"/>
      <rect x="40" y="40" width="920" height="400" fill="#000" fill-opacity="0.03"/>
      <rect x="18" y="40" width="26" height="400" fill="url(#sm-walnut)"/>
      <rect x="956" y="40" width="26" height="400" fill="url(#sm-walnut)"/>
      <g filter="url(#sm-woodgrain)">${shelf(210)}${shelf(400)}</g>
      <g>${stripes}</g>
      <path d="M0 52 Q50 74 100 52 Q150 74 200 52 Q250 74 300 52 Q350 74 400 52 Q450 74 500 52 Q550 74 600 52
        Q650 74 700 52 Q750 74 800 52 Q850 74 900 52 Q950 74 1000 52" fill="none" stroke="#7a3d28" stroke-opacity="0.3" stroke-width="2"/>
      <rect x="0" y="0" width="1000" height="8" fill="#7a3d28" fill-opacity="0.35"/>`,
      'preserveAspectRatio="none"');
  }

  // The shop counter, where she pays: a maple top over a slatted front. 1000 by 200.
  function shopCounter() {
    const slats = Array.from({ length: 20 }, (_, i) =>
      `<rect x="${i * 50 + 2}" y="128" width="46" height="72" fill="${i % 2 ? '#b88a5d' : '#c09264'}"/>`).join('');
    return wrap('0 0 1000 200', `
      <g filter="url(#sm-woodgrain)">
        <path d="M40 0 H960 L1000 110 H0 Z" fill="url(#sm-maple-top)"/>
        <rect x="0" y="110" width="1000" height="18" fill="url(#sm-maple-front)"/>
        ${slats}
      </g>
      <rect x="0" y="128" width="1000" height="8" fill="#5a4330" fill-opacity="0.18"/>`,
      'preserveAspectRatio="none"');
  }

  // Her coin dish, a shallow walnut bowl. 300 by 110.
  function coinDish() {
    return wrap('0 0 300 110', `
      <ellipse cx="150" cy="96" rx="140" ry="12" fill="url(#sm-shadow)"/>
      <path d="M12 40 Q20 100 150 100 Q280 100 288 40 Z" fill="url(#sm-walnut)"/>
      <ellipse cx="150" cy="40" rx="138" ry="30" fill="#6e4a33"/>
      <ellipse cx="150" cy="44" rx="124" ry="23" fill="#523424"/>
      <path d="M22 40 Q150 6 278 40" fill="none" stroke="#c69b78" stroke-opacity="0.35" stroke-width="2"/>`,
      'preserveAspectRatio="none"');
  }

  // The kitchen counter for 2.8, seen from above the front edge: a tiled backsplash, a deep butcher-block
  // top, its front edge and the tops of sage cupboards. 1000 by 700, stretched to fit.
  function kitchenCounter() {
    const tiles = Array.from({ length: 24 }, (_, i) => {
      const row = Math.floor(i / 12);
      const x = (i % 12) * 86 + (row ? 43 : 0) - 20;
      return `<rect x="${x}" y="${row * 58 + 4}" width="82" height="54" rx="3" fill="#f6f1e6" stroke="#ddd3c1" stroke-width="2"/>`;
    }).join('');
    const boards = Array.from({ length: 10 }, (_, i) =>
      `<rect x="0" y="${120 + i * 46}" width="1000" height="46" fill="${['#d9b98c', '#cfab7c', '#dcbe92', '#d2b083'][i % 4]}"/>`).join('');
    const doors = Array.from({ length: 4 }, (_, i) => `
      <rect x="${i * 250 + 14}" y="618" width="222" height="90" rx="4" fill="url(#sm-sage)"/>
      <rect x="${i * 250 + (i % 2 ? 36 : 200)}" y="640" width="6" height="40" rx="3" fill="#d9d2c4"/>`).join('');
    return wrap('0 0 1000 700', `
      <rect x="0" y="0" width="1000" height="120" fill="#e9e0cf"/>
      ${tiles}
      <rect x="0" y="112" width="1000" height="10" fill="#8a6a4a" fill-opacity="0.25"/>
      <g filter="url(#sm-woodgrain)">${boards}</g>
      <rect x="0" y="120" width="1000" height="40" fill="#5a4330" fill-opacity="0.08"/>
      <rect x="0" y="580" width="1000" height="30" fill="url(#sm-maple-front)"/>
      <rect x="0" y="610" width="1000" height="90" fill="#71865f"/>
      ${doors}
      <rect x="0" y="610" width="1000" height="10" fill="#3f4a35" fill-opacity="0.3"/>`,
      'preserveAspectRatio="none"');
  }

  // Where each treasure is found: a crayon cup, a raisin box, a cotton-ball jar and a button tin. 160 by 180.
  function container(kind) {
    const shadow = '<ellipse cx="80" cy="172" rx="62" ry="7" fill="url(#sm-shadow)"/>';
    if (kind === 'crayons') {
      const tips = [0, 1, 2, 3, 4, 5].map(i => {
        const [light, dark] = crayonColors[crayonNames[i]];
        const x = 44 + i * 12, top = 30 + (i % 3) * 10;
        return `<rect x="${x}" y="${top + 14}" width="13" height="70" fill="${light}"/><rect x="${x}" y="${top + 22}" width="13" height="3" fill="${dark}"/>
          <path d="M${x} ${top + 14} L${x + 6.5} ${top} L${x + 13} ${top + 14} Z" fill="${dark}"/>`;
      }).join('');
      return wrap('0 0 160 180', `${shadow}${tips}
        <path d="M34 72 H126 L120 164 Q80 172 40 164 Z" fill="url(#sm-sage)"/>
        <ellipse cx="80" cy="72" rx="46" ry="9" fill="#93a785"/>
        <path d="M40 80 Q42 130 46 160" stroke="#ffffff" stroke-opacity="0.25" stroke-width="5" stroke-linecap="round"/>`);
    }
    if (kind === 'raisins') {
      return wrap('0 0 160 180', `${shadow}
        <path d="M44 34 L56 18 L112 18 L116 34 Z" fill="#9c3528"/>
        <rect x="40" y="34" width="80" height="134" rx="3" fill="#b9442f"/>
        <rect x="112" y="34" width="8" height="134" fill="#8e3022"/>
        <ellipse cx="78" cy="100" rx="28" ry="36" fill="#f3e6cc"/>
        <g fill="#5b3a5c"><circle cx="70" cy="86" r="7"/><circle cx="84" cy="86" r="7"/><circle cx="77" cy="98" r="7"/>
          <circle cx="91" cy="98" r="6"/><circle cx="64" cy="98" r="6"/><circle cx="71" cy="110" r="6.5"/><circle cx="84" cy="110" r="6.5"/><circle cx="78" cy="121" r="6"/></g>
        <path d="M78 79 Q80 70 88 68" stroke="#6a8a4e" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    }
    if (kind === 'cotton balls') {
      const balls = [[58, 136], [92, 138], [74, 116], [104, 112], [54, 104], [84, 92]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="17" fill="url(#sm-cotton)"/>`).join('');
      return wrap('0 0 160 180', `${shadow}
        <rect x="32" y="40" width="96" height="128" rx="16" fill="#e8eef0" fill-opacity="0.55"/>
        <g filter="url(#sm-fluff)">${balls}</g>
        <rect x="32" y="40" width="96" height="128" rx="16" fill="url(#sm-glass)" stroke="#b9c6ca" stroke-width="2"/>
        <rect x="38" y="20" width="84" height="24" rx="5" fill="url(#sm-walnut)"/>`);
    }
    // buttons
    const tops = buttonColors.map(([light], i) => `<circle cx="${54 + i * 13}" cy="${108 - (i % 2) * 6}" r="11" fill="${light}"/>`).join('');
    return wrap('0 0 160 180', `${shadow}
      <ellipse cx="112" cy="104" rx="44" ry="40" fill="#a9b6bd"/>
      <ellipse cx="112" cy="104" rx="38" ry="34" fill="none" stroke="#c3ced3" stroke-width="3"/>
      <path d="M22 104 Q22 168 80 168 Q138 168 138 104 Z" fill="#8a9aa3"/>
      <ellipse cx="80" cy="104" rx="58" ry="20" fill="#5f6d75"/>
      ${tops}
      <ellipse cx="80" cy="104" rx="58" ry="20" fill="none" stroke="#c3ced3" stroke-width="3"/>
      `);
  }

  const treasures = [
    { id: 'crayons', name: 'crayon', draw: i => crayon(i), w: 150, h: 44 },
    { id: 'raisins', name: 'raisin', draw: i => raisin(i), w: 64, h: 54 },
    { id: 'cotton balls', name: 'cotton ball', draw: () => cottonBall(), w: 80, h: 72 },
    { id: 'buttons', name: 'button', draw: i => button(i), w: 64, h: 64 },
  ];

  return {
    install, penny, crayon, raisin, cottonBall, button, dotPicture, pictureStyles,
    shopShelf, shopCounter, coinDish, kitchenCounter, container, treasures, seeded,
  };
})();
