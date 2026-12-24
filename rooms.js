/* TK Math: the places for 1.5 (and later 2.8, 3.1 and 5.10): a kitchen, living room, bedroom, park and
   store, drawn in code. They stand in for painted images, which can replace them later.
   A simple camera puts furniture in true one-point perspective; light, shadow and wood grain do the rest.
   Each countable thing is a <g class="item" data-group="..."> so the activity can light it. Each place has
   one group of each size from one to five. */
const TKRooms = (() => {
  // Camera: eye 1.2 m up, looking at a back wall 3 m away. Scene is 1000 by 750.
  const F = 420, H = 1.2, VX = 500, VY = 300, BACK = 3, HALF = 3, CEIL = 2.6;
  const P = (x, y, z) => [VX + F * x / z, VY + F * (H - y) / z];
  const k = z => F / z; // pixels per metre at depth z
  const n = v => +v.toFixed(1);
  const path = (pts, fill, extra = '') => `<path d="M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join(' L')}Z" fill="${fill}" ${extra}/>`;

  function shade(hex, f) {
    const v = parseInt(hex.slice(1), 16);
    const c = [v >> 16, (v >> 8) & 255, v & 255].map(x => Math.max(0, Math.min(255, Math.round(x * f))));
    return '#' + c.map(x => x.toString(16).padStart(2, '0')).join('');
  }

  // A box from x0..x1 (left-right), y0..y1 (up), z0..z1 (near-far), with lit top, shaded sides.
  function box(x0, x1, y0, y1, z0, z1, color, { top = 1.1, side = 0.8, under = 0.62, front = 1 } = {}) {
    let s = '';
    if (y1 < H) s += path([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], shade(color, top));
    if (y0 > H) s += path([P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], shade(color, under));
    if (x0 > 0) s += path([P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1)], shade(color, side));
    if (x1 < 0) s += path([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], shade(color, side * 1.06));
    s += path([P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], shade(color, front));
    return s;
  }

  // A soft contact shadow on the floor under a footprint.
  function floorShadow(x0, x1, z0, z1, opacity = 0.32) {
    return `<g filter="url(#rm-blur8)" opacity="${opacity}">${path([P(x0, 0, z0), P(x1, 0, z0), P(x1, 0, z1), P(x0, 0, z1)], '#3b2a1c')}</g>`;
  }

  // Pseudo-random, but the same every time.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const defs = `<defs>
    <linearGradient id="rm-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe5d3"/><stop offset="1" stop-color="#f4ecdf"/></linearGradient>
    <linearGradient id="rm-wall-left" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cbb3"/><stop offset="1" stop-color="#e6dac6"/></linearGradient>
    <linearGradient id="rm-wall-right" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#e2d5bf"/><stop offset="1" stop-color="#ece2d0"/></linearGradient>
    <linearGradient id="rm-floor-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.28"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="rm-wall-sage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3d2"/><stop offset="1" stop-color="#e8eadc"/></linearGradient>
    <linearGradient id="rm-wall-sage-left" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c6ccb7"/><stop offset="1" stop-color="#d4d9c5"/></linearGradient>
    <linearGradient id="rm-wall-sage-right" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#cdd2bd"/><stop offset="1" stop-color="#d9ddcb"/></linearGradient>
    <linearGradient id="rm-wall-blush" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efdcd0"/><stop offset="1" stop-color="#f4e7dd"/></linearGradient>
    <linearGradient id="rm-wall-blush-left" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dcc6b8"/><stop offset="1" stop-color="#e8d5c9"/></linearGradient>
    <linearGradient id="rm-wall-blush-right" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#e2cdbf"/><stop offset="1" stop-color="#ecdcd1"/></linearGradient>
    <radialGradient id="rm-puff" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.32"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="0.85" stop-color="#2d1f14" stop-opacity="0.12"/><stop offset="1" stop-color="#2d1f14" stop-opacity="0.3"/></radialGradient>
    <radialGradient id="rm-ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.45"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2d1f14" stop-opacity="0.38"/></radialGradient>
    <linearGradient id="rm-glass-jar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0.1"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.4" stop-color="#fff" stop-opacity="0.05"/><stop offset="1" stop-color="#fff" stop-opacity="0.2"/></linearGradient>
    <linearGradient id="rm-outdoor-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ec3d6"/><stop offset="0.75" stop-color="#d9e6e6"/><stop offset="1" stop-color="#f1eedd"/></linearGradient>
    <linearGradient id="rm-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b98a"/><stop offset="0.25" stop-color="#93aa6e"/><stop offset="1" stop-color="#7b9658"/></linearGradient>
    <linearGradient id="rm-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fbfc8"/><stop offset="1" stop-color="#6f97a3"/></linearGradient>
    <radialGradient id="rm-leaves" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#a9bf7e"/><stop offset="0.55" stop-color="#7d9a59"/><stop offset="1" stop-color="#55703d"/></radialGradient>
    <radialGradient id="rm-leaves-dark" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#93ab6c"/><stop offset="0.6" stop-color="#6a864b"/><stop offset="1" stop-color="#465f33"/></radialGradient>
    <filter id="rm-grass-tex" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.5 0.9" numOctaves="2" seed="8" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.35  0 0 0 0 0.15  0.35 0 0 0 -0.12" result="blades"/>
      <feComposite in="blades" in2="SourceGraphic" operator="in" result="tex"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="tex"/></feMerge>
    </filter>
    <linearGradient id="rm-ceiling" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6dccb"/><stop offset="1" stop-color="#efe7d9"/></linearGradient>
    <linearGradient id="rm-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98d62"/><stop offset="1" stop-color="#cfa679"/></linearGradient>
    <linearGradient id="rm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d3dc"/><stop offset="0.7" stop-color="#e4ece4"/><stop offset="1" stop-color="#f2eedf"/></linearGradient>
    <linearGradient id="rm-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="0.6" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="rm-vignette" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#2d1f14" stop-opacity="0"/><stop offset="1" stop-color="#2d1f14" stop-opacity="0.32"/></radialGradient>
    <radialGradient id="rm-lamp-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe2a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="rm-apple-red" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#e0735a"/><stop offset="0.55" stop-color="#b8402f"/><stop offset="1" stop-color="#7c2a20"/></radialGradient>
    <radialGradient id="rm-apple-green" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#d8dc8a"/><stop offset="0.55" stop-color="#a5ae4c"/><stop offset="1" stop-color="#6c7330"/></radialGradient>
    <linearGradient id="rm-ceramic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cfbf"/><stop offset="0.3" stop-color="#fbf7ef"/><stop offset="0.75" stop-color="#ece4d6"/><stop offset="1" stop-color="#c9bda9"/></linearGradient>
    <linearGradient id="rm-terracotta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9d5638"/><stop offset="0.35" stop-color="#cf825c"/><stop offset="1" stop-color="#8c4a30"/></linearGradient>
    <linearGradient id="rm-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969a"/><stop offset="0.3" stop-color="#e9eef0"/><stop offset="0.55" stop-color="#b3bcc0"/><stop offset="1" stop-color="#6f787c"/></linearGradient>
    <linearGradient id="rm-enamel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#58705f"/><stop offset="0.35" stop-color="#93ad97"/><stop offset="1" stop-color="#4b6151"/></linearGradient>
    <linearGradient id="rm-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98a45"/><stop offset="0.4" stop-color="#e6bd74"/><stop offset="1" stop-color="#a77a38"/></linearGradient>
    <filter id="rm-blur3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="rm-blur8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="rm-blur20" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="20"/></filter>
    <filter id="rm-floor-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.16 0.008" numOctaves="2" seed="4" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.38  0 0 0 0 0.24  0 0 0 0 0.13  0.5 0 0 0 -0.22" result="lines"/>
      <feComposite in="lines" in2="SourceGraphic" operator="in" result="grain"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
    </filter>
    <filter id="rm-plaster" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.26  0.16 0 0 0 -0.05" result="dots"/>
      <feComposite in="dots" in2="SourceGraphic" operator="in" result="speck"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="speck"/></feMerge>
    </filter>
  </defs>`;

  // The shell of a room: ceiling, walls, wood floor, skirting, and soft shadow in the corners.
  function shell({ wall = 'url(#rm-wall)', left = 'url(#rm-wall-left)', right = 'url(#rm-wall-right)', floor = 'url(#rm-floor)', tile = false } = {}) {
    const zEdge = F * HALF / VX; // depth where the side walls leave the frame
    let s = '';
    s += `<rect width="1000" height="750" fill="url(#rm-ceiling)"/>`;
    s += `<g filter="url(#rm-plaster)">`;
    s += path([P(-HALF, 0, BACK), P(HALF, 0, BACK), P(HALF, CEIL, BACK), P(-HALF, CEIL, BACK)], wall);
    s += path([P(-HALF, 0, BACK), P(-HALF, CEIL, BACK), P(-HALF, CEIL, zEdge), P(-HALF, 0, zEdge)], left);
    s += path([P(HALF, 0, BACK), P(HALF, CEIL, BACK), P(HALF, CEIL, zEdge), P(HALF, 0, zEdge)], right);
    s += `</g>`;
    // Floor and boards running toward us.
    const near = 0.9;
    const floorShape = [P(-HALF, 0, BACK), P(HALF, 0, BACK), P(HALF, 0, zEdge), [1000, 750], [0, 750], P(-HALF, 0, zEdge)];
    if (tile) {
      // Stone tiles in two soft tones, with a little sheen toward the back.
      s += path(floorShape, '#e4d8c2');
      s += `<clipPath id="rm-tile-clip">${path(floorShape, '#000')}</clipPath><g clip-path="url(#rm-tile-clip)">`;
      const t = 0.45;
      for (let x = -HALF, i = 0; x < HALF; x += t, i++) {
        for (let z = BACK, j = 0; z > 0.9; z -= t, j++) {
          if ((i + j) % 2) s += path([P(x, 0, z), P(x + t, 0, z), P(x + t, 0, z - t), P(x, 0, z - t)], '#b9ab92');
        }
      }
      for (let x = -HALF; x <= HALF + 0.01; x += t) s += `<path d="M${P(x, 0, BACK).map(n).join(' ')} L${P(x, 0, 0.9).map(n).join(' ')}" stroke="#7d6c55" stroke-opacity="0.35" stroke-width="1.2"/>`;
      for (let z = BACK; z > 0.9; z -= t) s += `<path d="M${P(-HALF * 2, 0, z).map(n).join(' ')} L${P(HALF * 2, 0, z).map(n).join(' ')}" stroke="#7d6c55" stroke-opacity="0.35" stroke-width="1.2"/>`;
      s += `<rect y="${VY}" width="1000" height="450" fill="url(#rm-floor-sheen)"/></g>`;
    } else
    s += `<g filter="url(#rm-floor-grain)">${path(floorShape, floor)}</g>`;
    if (!tile) {
    s += `<clipPath id="rm-floor-clip">${path([P(-HALF, 0, BACK), P(HALF, 0, BACK), P(HALF, 0, zEdge), [1000, 750], [0, 750], P(-HALF, 0, zEdge)], '#000')}</clipPath>`;
    s += `<g clip-path="url(#rm-floor-clip)" stroke="#6e4a2e" stroke-linecap="round">`;
    seed = 11;
    for (let x = -HALF; x <= HALF + 0.01; x += 0.2) {
      const [ax, ay] = P(x, 0, BACK), [bx, by] = P(x, 0, near);
      s += `<path d="M${n(ax)} ${n(ay)} L${n(bx)} ${n(by)}" stroke-opacity="0.28" stroke-width="1.3"/>`;
      // Board ends, staggered.
      for (let z = BACK - rand() * 0.9; z > near; z -= 0.9 + rand() * 0.6) {
        const [cx, cy] = P(x, 0, z), [dx, dy] = P(x + 0.2, 0, z);
        s += `<path d="M${n(cx)} ${n(cy)} L${n(dx)} ${n(dy)}" stroke-opacity="0.22" stroke-width="1"/>`;
      }
      // A few boards a shade lighter or darker.
      if (rand() < 0.4) s += path([P(x, 0, BACK), P(x + 0.2, 0, BACK), P(x + 0.2, 0, near), P(x, 0, near)], rand() < 0.5 ? '#fff' : '#5b3b22', 'stroke="none" opacity="0.05"');
    }
    s += `</g>`;
    }
    // Skirting boards.
    s += box(-HALF, HALF, 0, 0.1, BACK - 0.02, BACK, '#f3ece0', { top: 1.02 });
    s += path([P(-HALF, 0, BACK), P(-HALF, 0.1, BACK), P(-HALF, 0.1, zEdge), P(-HALF, 0, zEdge)], '#e1d6c3');
    s += path([P(HALF, 0, BACK), P(HALF, 0.1, BACK), P(HALF, 0.1, zEdge), P(HALF, 0, zEdge)], '#e8dfce');
    // Shadow where walls meet: corners and floor line.
    const corner = (a, b, w, o) => `<path d="M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}" stroke="#4a3524" stroke-width="${w}" stroke-opacity="${o}" filter="url(#rm-blur8)"/>`;
    s += corner(P(-HALF, 0, BACK), P(-HALF, CEIL, BACK), 14, 0.18) + corner(P(HALF, 0, BACK), P(HALF, CEIL, BACK), 14, 0.14);
    s += corner(P(-HALF, 0.02, BACK), P(HALF, 0.02, BACK), 10, 0.22);
    s += corner(P(-HALF, CEIL, BACK), P(HALF, CEIL, BACK), 12, 0.12);
    return s;
  }

  // The finishing light: a warm wash, a vignette, and a whisper of film grain.
  const finish = `<rect width="1000" height="750" fill="#ffd9a0" opacity="0.05"/>
    <rect width="1000" height="750" fill="url(#rm-vignette)"/>`;

  // ---- Kitchen things ----

  // A ladder-back chair. facing: 'us' (behind the table, seen from the front), 'right' or 'left' (at the ends).
  function chair(cx, cz, facing, wood = '#a8714c') {
    const w = 0.46, d = 0.44, seat = 0.47, top = 1.02, t = 0.045;
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    let s = floorShadow(x0 - 0.02, x1 + 0.02, z0 - 0.02, z1 + 0.02, 0.3);
    const leg = (x, z, h = seat) => box(x, x + t, 0, h, z, z + t, wood, { side: 0.75 });
    if (facing === 'us') {
      // Back posts rise at the far edge.
      s += leg(x0, z1 - t, top) + leg(x1 - t, z1 - t, top);
      for (const y of [0.66, 0.79, 0.92]) s += box(x0 + t, x1 - t, y, y + 0.055, z1 - t * 0.8, z1 - t * 0.2, wood, { front: 0.95 });
      s += box(x0 - 0.01, x1 + 0.01, top - 0.01, top + 0.03, z1 - t - 0.005, z1 + 0.005, wood);
      s += box(x0, x1, seat - 0.04, seat, z0, z1, shade(wood, 1.05));
      s += leg(x0, z0) + leg(x1 - t, z0);
    } else {
      const back = facing === 'right' ? x0 : x1 - t; // the back is on the side away from the table
      s += leg(x0, z1 - t, back === x0 ? top : seat) + leg(x1 - t, z1 - t, back === x1 - t ? top : seat);
      // Slats run front to back between the two back posts.
      s += box(x0, x1, seat - 0.04, seat, z0, z1, shade(wood, 1.05));
      for (const y of [0.66, 0.79, 0.92]) s += box(back, back + t, y, y + 0.055, z0 + t, z1 - t, wood);
      s += box(back - 0.005, back + t + 0.005, top - 0.01, top + 0.03, z0 - 0.005, z1 + 0.005, wood);
      s += leg(x0, z0, back === x0 ? top : seat) + leg(x1 - t, z0, back === x1 - t ? top : seat);
    }
    return `<g class="item" data-group="chairs"><g filter="url(#tk-grain)">${s}</g></g>`;
  }

  // Round things drawn at their place in the room: r in metres.
  function apple(x, y, z, fill) {
    const [px, py] = P(x, y, z), r = 0.075 * k(z);
    return `<g class="item" data-group="apples">
      <ellipse cx="${n(px)}" cy="${n(py + r * 0.85)}" rx="${n(r * 0.9)}" ry="${n(r * 0.25)}" fill="#3b2a1c" opacity="0.3" filter="url(#rm-blur3)"/>
      <path d="M${n(px)} ${n(py - r * 0.72)} C${n(px - r * 0.5)} ${n(py - r * 1.05)} ${n(px - r * 1.1)} ${n(py - r * 0.6)} ${n(px - r)} ${n(py + r * 0.05)}
        C${n(px - r * 0.95)} ${n(py + r * 0.75)} ${n(px - r * 0.4)} ${n(py + r * 1.02)} ${n(px)} ${n(py + r * 0.88)}
        C${n(px + r * 0.4)} ${n(py + r * 1.02)} ${n(px + r * 0.95)} ${n(py + r * 0.75)} ${n(px + r)} ${n(py + r * 0.05)}
        C${n(px + r * 1.1)} ${n(py - r * 0.6)} ${n(px + r * 0.5)} ${n(py - r * 1.05)} ${n(px)} ${n(py - r * 0.72)}Z" fill="${fill}"/>
      <ellipse cx="${n(px - r * 0.38)} " cy="${n(py - r * 0.3)}" rx="${n(r * 0.2)}" ry="${n(r * 0.13)}" fill="#fff" opacity="0.45" transform="rotate(-30 ${n(px - r * 0.38)} ${n(py - r * 0.3)})"/>
      <path d="M${n(px)} ${n(py - r * 0.7)} q${n(r * 0.05)} ${n(-r * 0.35)} ${n(r * 0.22)} ${n(-r * 0.5)}" stroke="#5a3a22" stroke-width="${n(r * 0.1)}" fill="none" stroke-linecap="round"/>
      <path d="M${n(px + r * 0.12)} ${n(py - r * 1.05)} q${n(r * 0.45)} ${n(-r * 0.35)} ${n(r * 0.75)} ${n(-r * 0.05)} q${n(-r * 0.4)} ${n(r * 0.3)} ${n(-r * 0.75)} ${n(r * 0.05)}z" fill="#6f8a4e"/>
    </g>`;
  }

  function bowl(x, y, z) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.2 * s, h = 0.09 * s;
    return { back: `<ellipse cx="${n(px)}" cy="${n(py - h)}" rx="${n(w)}" ry="${n(w * 0.22)}" fill="#cdbfa8"/>`,
      front: `<ellipse cx="${n(px)}" cy="${n(py + 2)}" rx="${n(w * 1.05)}" ry="${n(w * 0.2)}" fill="#3b2a1c" opacity="0.28" filter="url(#rm-blur3)"/>
        <path d="M${n(px - w)} ${n(py - h)} C${n(px - w)} ${n(py + h * 0.2)} ${n(px - w * 0.55)} ${n(py + h * 0.1)} ${n(px - w * 0.45)} ${n(py)} L${n(px + w * 0.45)} ${n(py)}
          C${n(px + w * 0.55)} ${n(py + h * 0.1)} ${n(px + w)} ${n(py + h * 0.2)} ${n(px + w)} ${n(py - h)} A${n(w)} ${n(w * 0.22)} 0 0 1 ${n(px - w)} ${n(py - h)}Z" fill="url(#rm-ceramic)"/>
        <path d="M${n(px - w * 0.96)} ${n(py - h * 0.62)} Q${n(px)} ${n(py - h * 0.15)} ${n(px + w * 0.96)} ${n(py - h * 0.62)}" stroke="#8f9d7c" stroke-width="${n(s * 0.012)}" fill="none"/>` };
  }

  function mug(x, y, z, glaze) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.1 * s, h = 0.21 * s;
    return `<g class="item" data-group="mugs">
      <ellipse cx="${n(px + w * 0.15)}" cy="${n(py)}" rx="${n(w * 1.15)}" ry="${n(w * 0.25)}" fill="#3b2a1c" opacity="0.28" filter="url(#rm-blur3)"/>
      <path d="M${n(px + w * 0.9)} ${n(py - h * 0.75)} c${n(w * 0.62)} 0 ${n(w * 0.62)} ${n(h * 0.5)} 0 ${n(h * 0.5)}" stroke="${glaze}" stroke-width="${n(w * 0.22)}" fill="none"/>
      <path d="M${n(px - w)} ${n(py - h)} L${n(px - w)} ${n(py - w * 0.2)} A${n(w)} ${n(w * 0.25)} 0 0 0 ${n(px + w)} ${n(py - w * 0.2)} L${n(px + w)} ${n(py - h)}Z" fill="url(#rm-ceramic)"/>
      <path d="M${n(px - w)} ${n(py - h * 0.55)} L${n(px - w)} ${n(py - w * 0.2)} A${n(w)} ${n(w * 0.25)} 0 0 0 ${n(px + w)} ${n(py - w * 0.2)} L${n(px + w)} ${n(py - h * 0.55)} A${n(w)} ${n(w * 0.25)} 0 0 1 ${n(px - w)} ${n(py - h * 0.55)}Z" fill="${glaze}" opacity="0.9"/>
      <ellipse cx="${n(px)}" cy="${n(py - h)}" rx="${n(w)}" ry="${n(w * 0.25)}" fill="#5e4532"/>
      <path d="M${n(px - w * 0.55)} ${n(py - h * 0.92)} L${n(px - w * 0.55)} ${n(py - h * 0.2)}" stroke="#fff" stroke-opacity="0.5" stroke-width="${n(w * 0.16)}" stroke-linecap="round"/>
    </g>`;
  }

  function herbPot(x, y, z, kind) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.1 * s, h = 0.15 * s;
    let leaves = '';
    seed = kind === 'basil' ? 31 : 57;
    const green = kind === 'basil' ? ['#5f8a45', '#7aa356', '#4c7338'] : ['#7d9a6a', '#93ae7c', '#637f52'];
    for (let i = 0; i < 22; i++) {
      const a = -Math.PI * (0.08 + 0.84 * rand()), r = (0.35 + 0.75 * rand()) * w * 1.5;
      const lx = px + Math.cos(a) * r * 1.1, ly = py - h - w * 0.2 + Math.sin(a) * r * 1.25;
      const size = w * (kind === 'basil' ? 0.34 : 0.2) * (0.8 + 0.5 * rand());
      leaves += `<path d="M${n(px + (lx - px) * 0.2)} ${n(py - h)} Q${n((px + lx) / 2)} ${n(ly + size)} ${n(lx)} ${n(ly)}" stroke="#4f6b3a" stroke-width="${n(w * 0.05)}" fill="none"/>`;
      leaves += `<ellipse cx="${n(lx)}" cy="${n(ly)}" rx="${n(size)}" ry="${n(size * 0.6)}" fill="${green[i % 3]}" transform="rotate(${n(a * 57 + 90)} ${n(lx)} ${n(ly)})"/>`;
    }
    return `<g class="item" data-group="plants">
      <ellipse cx="${n(px + w * 0.2)}" cy="${n(py)}" rx="${n(w * 1.2)}" ry="${n(w * 0.25)}" fill="#3b2a1c" opacity="0.3" filter="url(#rm-blur3)"/>
      ${leaves}
      <path d="M${n(px - w)} ${n(py - h)} L${n(px - w * 0.78)} ${n(py)} L${n(px + w * 0.78)} ${n(py)} L${n(px + w)} ${n(py - h)}Z" fill="url(#rm-terracotta)"/>
      <path d="M${n(px - w * 1.06)} ${n(py - h - w * 0.2)} h${n(w * 2.12)} v${n(w * 0.32)} h${n(-w * 2.12)}Z" fill="url(#rm-terracotta)"/>
      <path d="M${n(px - w * 1.06)} ${n(py - h + w * 0.12)} h${n(w * 2.12)}" stroke="#6e3a24" stroke-opacity="0.4" stroke-width="1"/>
    </g>`;
  }

  function kettle(x, y, z) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.13 * s, h = 0.2 * s;
    return `<g class="item" data-group="kettles">
      <ellipse cx="${n(px + w * 0.2)}" cy="${n(py)}" rx="${n(w * 1.3)}" ry="${n(w * 0.25)}" fill="#3b2a1c" opacity="0.32" filter="url(#rm-blur3)"/>
      <path d="M${n(px + w * 0.75)} ${n(py - h * 0.35)} q${n(w * 0.55)} ${n(-h * 0.1)} ${n(w * 0.75)} ${n(-h * 0.55)} l${n(w * 0.12)} ${n(h * 0.06)} q${n(-w * 0.2)} ${n(h * 0.5)} ${n(-w * 0.8)} ${n(h * 0.75)}Z" fill="url(#rm-enamel)"/>
      <path d="M${n(px - w)} ${n(py - w * 0.15)} C${n(px - w * 1.05)} ${n(py - h * 0.7)} ${n(px - w * 0.7)} ${n(py - h)} ${n(px)} ${n(py - h)} C${n(px + w * 0.7)} ${n(py - h)} ${n(px + w * 1.05)} ${n(py - h * 0.7)} ${n(px + w)} ${n(py - w * 0.15)} A${n(w)} ${n(w * 0.22)} 0 0 1 ${n(px - w)} ${n(py - w * 0.15)}Z" fill="url(#rm-enamel)"/>
      <ellipse cx="${n(px)}" cy="${n(py - h)}" rx="${n(w * 0.45)}" ry="${n(w * 0.12)}" fill="#3f5446"/>
      <circle cx="${n(px)}" cy="${n(py - h - w * 0.12)}" r="${n(w * 0.12)}" fill="#2f2a25"/>
      <path d="M${n(px - w * 0.7)} ${n(py - h * 0.85)} C${n(px - w * 0.6)} ${n(py - h * 1.55)} ${n(px + w * 0.6)} ${n(py - h * 1.55)} ${n(px + w * 0.7)} ${n(py - h * 0.85)}" stroke="#3a2a1d" stroke-width="${n(w * 0.12)}" fill="none" stroke-linecap="round"/>
      <path d="M${n(px - w * 0.55)} ${n(py - h * 0.75)} Q${n(px - w * 0.75)} ${n(py - h * 0.4)} ${n(px - w * 0.6)} ${n(py - h * 0.15)}" stroke="#fff" stroke-opacity="0.45" stroke-width="${n(w * 0.12)}" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function pendant(x, z, y = 1.75) {
    const [px, py] = P(x, y, z), [, ty] = P(x, CEIL, z), s = k(z), w = 0.2 * s, h = 0.17 * s;
    return `<ellipse cx="${n(px)}" cy="${n(py + h * 2.2)}" rx="${n(w * 5)}" ry="${n(w * 3)}" fill="url(#rm-lamp-glow)"/>
      <path d="M${n(px)} ${n(ty)} V${n(py - h)}" stroke="#3a2a1d" stroke-width="1.5"/>
      <path d="M${n(px - w * 0.3)} ${n(py - h)} L${n(px + w * 0.3)} ${n(py - h)} L${n(px + w)} ${n(py)} L${n(px - w)} ${n(py)}Z" fill="url(#rm-shade)"/>
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(w)}" ry="${n(w * 0.16)}" fill="#fff4d6"/>
      <ellipse cx="${n(px)}" cy="${n(py + 2)}" rx="${n(w * 0.45)}" ry="${n(w * 0.1)}" fill="#fffbe9"/>`;
  }

  // A window in the back wall, with a garden beyond and sunlight falling into the room.
  function backWindow(x0, x1, y0, y1) {
    const z = BACK, f = 0.07, [ax, ay] = P(x0, y1, z), [bx, by] = P(x1, y0, z);
    const w = bx - ax, h = by - ay, s = k(z);
    seed = 3;
    let garden = `<rect x="${n(ax)}" y="${n(ay)}" width="${n(w)}" height="${n(h)}" fill="url(#rm-sky)"/>`;
    garden += `<path d="M${n(ax)} ${n(ay + h * 0.62)} Q${n(ax + w * 0.3)} ${n(ay + h * 0.5)} ${n(ax + w * 0.55)} ${n(ay + h * 0.6)} T${n(bx)} ${n(ay + h * 0.55)} V${n(by)} H${n(ax)}Z" fill="#a9b894"/>`;
    for (let i = 0; i < 7; i++) {
      const tx = ax + w * (0.05 + 0.15 * i + 0.05 * rand()), ty = ay + h * (0.5 + 0.12 * rand()), r = h * (0.13 + 0.08 * rand());
      garden += `<circle cx="${n(tx)}" cy="${n(ty)}" r="${n(r)}" fill="${['#7f9668', '#90a77a', '#6f8659'][i % 3]}" opacity="0.9"/>`;
    }
    garden += `<path d="M${n(ax)} ${n(ay + h * 0.8)} Q${n(ax + w * 0.5)} ${n(ay + h * 0.72)} ${n(bx)} ${n(ay + h * 0.8)} V${n(by)} H${n(ax)}Z" fill="#8fa275"/>`;
    const sunlit = [P(x0 + 0.4, 0, BACK - 0.9), P(x1 + 0.4, 0, BACK - 0.9), P(x1 + 0.9, 0, BACK - 2.0), P(x0 + 0.9, 0, BACK - 2.0)];
    return { wall: `
      <g>${garden}
        <rect x="${n(ax)}" y="${n(ay)}" width="${n(w)}" height="${n(h)}" fill="url(#rm-glass)"/>
        <g fill="#f6f0e4">
          <rect x="${n(ax - f * s)}" y="${n(ay - f * s)}" width="${n(w + 2 * f * s)}" height="${n(f * s)}"/>
          <rect x="${n(ax - f * s)}" y="${n(ay)}" width="${n(f * s)}" height="${n(h)}"/>
          <rect x="${n(bx)}" y="${n(ay)}" width="${n(f * s)}" height="${n(h)}"/>
          <rect x="${n(ax + w / 2 - f * s * 0.3)}" y="${n(ay)}" width="${n(f * s * 0.6)}" height="${n(h)}"/>
          <rect x="${n(ax)}" y="${n(ay + h * 0.48)}" width="${n(w)}" height="${n(f * s * 0.5)}"/>
        </g>
        <rect x="${n(ax)}" y="${n(ay)}" width="${n(w)}" height="${n(h)}" fill="none" stroke="#4a3524" stroke-opacity="0.22" stroke-width="3"/>
        <rect x="${n(ax - f * s)}" y="${n(ay - f * s)}" width="${n(w + 2 * f * s)}" height="${n(h + 2 * f * s)}" fill="none" stroke="#4a3524" stroke-opacity="0.15" stroke-width="1.5"/>
      </g>`,
      sill: box(x0 - 0.12, x1 + 0.12, y0 - 0.06, y0, BACK - 0.14, BACK, '#f6f0e4', { top: 1.03, front: 0.9 }),
      light: '' ,
      glow: `<ellipse cx="${n(ax + w / 2)}" cy="${n(ay + h / 2)}" rx="${n(w * 0.95)}" ry="${n(h * 0.95)}" fill="#fff6dc" opacity="0.5" filter="url(#rm-blur20)"/>` };
  }

  function kitchen() {
    let s = shell();
    // Window over the counter, with herbs on the worktop below it.
    const win = backWindow(-2.35, -0.85, 1.2, 2.2);
    s += win.glow + win.wall + win.sill + herbPot(-2.05, 1.2, BACK - 0.07, 'basil') + herbPot(-1.15, 1.2, BACK - 0.07, 'rosemary');
    // Open shelf on the right, with five mugs.
    s += box(0.75, 2.75, 1.6, 1.64, BACK - 0.28, BACK, '#7a5236', { top: 1.18, under: 0.55 }).replace(/<path/g, '<path filter="url(#tk-grain)"');
    for (const bx of [0.95, 2.55]) s += box(bx, bx + 0.035, 1.46, 1.6, BACK - 0.2, BACK, '#5e3e28');
    s += `<path d="M${P(0.75, 1.6, BACK - 0.02).map(n).join(' ')} L${P(2.75, 1.6, BACK - 0.02).map(n).join(' ')}" stroke="#3b2a1c" stroke-opacity="0.25" stroke-width="6" filter="url(#rm-blur3)"/>`;
    ['#8f9d7c', '#c27a55', '#d9b27a', '#7d93a3', '#b98a9a'].forEach((glaze, i) => { s += mug(0.97 + i * 0.4, 1.64, BACK - 0.13, glaze); });
    // Counter along the back wall: sage cupboards and a maple worktop.
    const cz0 = BACK - 0.62, cy = 0.9;
    s += floorShadow(-HALF, 0.55, cz0 - 0.04, cz0 + 0.2, 0.3);
    s += box(-HALF, 0.5, 0, 0.08, cz0 + 0.09, BACK, '#5a4636', { top: 1 });
    s += box(-HALF, 0.5, 0.08, cy - 0.04, cz0 + 0.04, BACK, '#9aa88a', { side: 0.82 });
    for (let x = -HALF + 0.05; x < 0.25; x += 0.56) { // whole doors only
      const [a, b] = [P(x + 0.04, cy - 0.1, cz0 + 0.04), P(Math.min(x + 0.5, 0.46), 0.14, cz0 + 0.04)];
      s += `<rect x="${n(a[0])}" y="${n(a[1])}" width="${n(b[0] - a[0])}" height="${n(b[1] - a[1])}" fill="none" stroke="#6f7d62" stroke-width="2" rx="2"/>`;
      s += `<rect x="${n(a[0] + 8)}" y="${n(a[1] + 8)}" width="${n(b[0] - a[0] - 16)}" height="${n(b[1] - a[1] - 16)}" fill="#a8b597" opacity="0.5" rx="2"/>`;
      const [hx, hy] = P(x + 0.44, cy - 0.2, cz0 + 0.04);
      s += `<rect x="${n(hx - 3)}" y="${n(hy)}" width="5" height="22" rx="2.5" fill="url(#rm-steel)"/>`;
    }
    s += `<g filter="url(#tk-grain)">${box(-HALF, 0.56, cy - 0.04, cy, cz0, BACK, '#d6ae7f', { top: 1.12, front: 0.88 })}</g>`;
    // A deep sink and a tap under the window.
    const [s0, s1] = [P(-2.0, cy, cz0 + 0.12), P(-1.2, cy, cz0 + 0.5)];
    s += `<path d="M${n(s0[0])} ${n(s0[1])} L${n(P(-1.2, cy, cz0 + 0.12)[0])} ${n(s0[1])} L${n(s1[0])} ${n(s1[1])} L${n(P(-2.0, cy, cz0 + 0.5)[0])} ${n(s1[1])}Z" fill="#b8bfc2" stroke="#7d8689" stroke-width="2"/>`;
    const [tx, ty] = P(-1.6, cy, BACK - 0.1), ts = k(BACK - 0.1);
    s += `<path d="M${n(tx)} ${n(ty)} V${n(ty - 0.28 * ts)} q0 ${n(-0.08 * ts)} ${n(0.08 * ts)} ${n(-0.08 * ts)} h${n(0.04 * ts)} q${n(0.08 * ts)} 0 ${n(0.08 * ts)} ${n(0.08 * ts)} v${n(0.05 * ts)}" stroke="url(#rm-steel)" stroke-width="${n(0.03 * ts)}" fill="none" stroke-linecap="round"/>`;
    s += kettle(-0.98, cy, cz0 + 0.3);
    // Sunlight from the window across the floor.
    s += win.light;
    // Table with four chairs: two behind, one at each end.
    const tx0 = -0.85, tx1 = 0.85, tz0 = 1.72, tz1 = 2.12, ty0 = 0.74;
    s += `<g filter="url(#rm-blur20)" opacity="0.35">${path([P(-1.5, 0, 1.55), P(1.5, 0, 1.55), P(1.5, 0, 2.3), P(-1.5, 0, 2.3)], '#8f9d7c')}</g>`;
    s += `<g opacity="0.85">${path([P(-1.35, 0, 1.45), P(1.35, 0, 1.45), P(1.35, 0, 2.38), P(-1.35, 0, 2.38)], '#a7b08e')}</g>`;
    s += `<g opacity="0.5" stroke="#f4ecdf" stroke-width="3" fill="none">${path([P(-1.28, 0, 1.5), P(1.28, 0, 1.5), P(1.28, 0, 2.33), P(-1.28, 0, 2.33)], 'none')}</g>`;
    s += chair(-0.38, 2.42, 'us') + chair(0.38, 2.42, 'us');
    s += pendant(0, 1.95);
    s += floorShadow(tx0 + 0.05, tx1 - 0.05, tz0 + 0.03, tz1 - 0.03, 0.4);
    const legs = (x, z) => box(x, x + 0.06, 0, ty0 - 0.05, z, z + 0.06, '#8e5d3c');
    s += `<g filter="url(#tk-grain)">${legs(tx0 + 0.06, tz1 - 0.12) + legs(tx1 - 0.12, tz1 - 0.12)}
      ${box(tx0 + 0.04, tx1 - 0.04, ty0 - 0.12, ty0 - 0.04, tz0 + 0.06, tz1 - 0.06, '#8e5d3c')}
      ${box(tx0, tx1, ty0 - 0.05, ty0, tz0, tz1, '#b8835a', { top: 1.15, front: 0.86 })}
      ${legs(tx0 + 0.06, tz0 + 0.06) + legs(tx1 - 0.12, tz0 + 0.06)}</g>`;
    // A bowl of three apples on the table.
    const b = bowl(0.05, ty0, 1.92);
    s += b.back + apple(-0.05, ty0 + 0.11, 1.97, 'url(#rm-apple-red)') + apple(0.15, ty0 + 0.11, 1.98, 'url(#rm-apple-green)') + b.front;
    s += apple(0.05, ty0 + 0.16, 1.9, 'url(#rm-apple-red)');
    s += chair(-1.18, 1.92, 'right') + chair(1.18, 1.92, 'left');
    return svg('kitchen', 'A kitchen', s);
  }

  // ---- Living room and bedroom things ----

  // A plump cushion or pillow, seen from the front: w and h in metres, centred on its bottom middle.
  function plump(x, y, z, w, h, color, group, tilt = 0) {
    const [px, py] = P(x, y, z), s = k(z), a = w * s / 2, b = h * s;
    const d = `M${n(px - a)} ${n(py - b * 0.08)} C${n(px - a * 1.08)} ${n(py - b * 0.5)} ${n(px - a * 1.05)} ${n(py - b * 0.95)} ${n(px - a * 0.92)} ${n(py - b)}
      C${n(px - a * 0.4)} ${n(py - b * 0.9)} ${n(px + a * 0.4)} ${n(py - b * 0.9)} ${n(px + a * 0.92)} ${n(py - b)}
      C${n(px + a * 1.05)} ${n(py - b * 0.95)} ${n(px + a * 1.08)} ${n(py - b * 0.5)} ${n(px + a)} ${n(py - b * 0.08)}
      C${n(px + a * 0.4)} ${n(py + b * 0.02)} ${n(px - a * 0.4)} ${n(py + b * 0.02)} ${n(px - a)} ${n(py - b * 0.08)}Z`;
    return `<g class="item" data-group="${group}" transform="rotate(${tilt} ${n(px)} ${n(py)})">
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(a * 1.05)}" ry="${n(b * 0.1)}" fill="#3b2a1c" opacity="0.25" filter="url(#rm-blur3)"/>
      <path d="${d}" fill="${color}" filter="url(#rm-plaster)"/><path d="${d}" fill="url(#rm-puff)"/>
    </g>`;
  }

  // A framed picture hanging on the back wall.
  function picture(x0, x1, y0, y1, art) {
    const [ax, ay] = P(x0, y1, BACK), [bx, by] = P(x1, y0, BACK), w = bx - ax, h = by - ay, f = 0.055 * k(BACK), m = 0.05 * k(BACK);
    const ix = ax + f + m, iy = ay + f + m, iw = w - 2 * (f + m), ih = h - 2 * (f + m);
    const scenes = {
      hills: `<rect x="${n(ix)}" y="${n(iy)}" width="${n(iw)}" height="${n(ih)}" fill="#e9dcc0"/>
        <circle cx="${n(ix + iw * 0.72)}" cy="${n(iy + ih * 0.3)}" r="${n(ih * 0.13)}" fill="#e3a868"/>
        <path d="M${n(ix)} ${n(iy + ih * 0.65)} Q${n(ix + iw * 0.3)} ${n(iy + ih * 0.4)} ${n(ix + iw * 0.6)} ${n(iy + ih * 0.62)} T${n(ix + iw)} ${n(iy + ih * 0.55)} V${n(iy + ih)} H${n(ix)}Z" fill="#9aab82"/>
        <path d="M${n(ix)} ${n(iy + ih * 0.82)} Q${n(ix + iw * 0.5)} ${n(iy + ih * 0.66)} ${n(ix + iw)} ${n(iy + ih * 0.8)} V${n(iy + ih)} H${n(ix)}Z" fill="#7a8f63"/>`,
      sea: `<rect x="${n(ix)}" y="${n(iy)}" width="${n(iw)}" height="${n(ih)}" fill="#dde6e2"/>
        <rect x="${n(ix)}" y="${n(iy + ih * 0.62)}" width="${n(iw)}" height="${n(ih * 0.38)}" fill="#86a6b0"/>
        <path d="M${n(ix + iw * 0.5)} ${n(iy + ih * 0.18)} V${n(iy + ih * 0.58)} H${n(ix + iw * 0.26)}Z" fill="#f6efe1"/>
        <path d="M${n(ix + iw * 0.54)} ${n(iy + ih * 0.26)} V${n(iy + ih * 0.58)} H${n(ix + iw * 0.7)}Z" fill="#e6c9a3"/>
        <path d="M${n(ix + iw * 0.24)} ${n(iy + ih * 0.6)} H${n(ix + iw * 0.76)} L${n(ix + iw * 0.68)} ${n(iy + ih * 0.7)} H${n(ix + iw * 0.32)}Z" fill="#a0624a"/>`,
    };
    return `<g class="item" data-group="pictures">
      <rect x="${n(ax + 6)}" y="${n(ay + 8)}" width="${n(w)}" height="${n(h)}" fill="#3b2a1c" opacity="0.28" filter="url(#rm-blur8)"/>
      <rect x="${n(ax)}" y="${n(ay)}" width="${n(w)}" height="${n(h)}" fill="#7a5236" filter="url(#tk-grain)"/>
      <rect x="${n(ax + f)}" y="${n(ay + f)}" width="${n(w - 2 * f)}" height="${n(h - 2 * f)}" fill="#f7f1e6"/>
      ${scenes[art]}
      <rect x="${n(ax + f)}" y="${n(ay + f)}" width="${n(w - 2 * f)}" height="${n(h - 2 * f)}" fill="none" stroke="#2d1f14" stroke-opacity="0.25" stroke-width="2"/>
      <rect x="${n(ax)}" y="${n(ay)}" width="${n(w)}" height="${n(h)}" fill="url(#rm-glass)" opacity="0.6"/>
    </g>`;
  }

  // A lamp: a floor lamp, or a little one on a table. y is where it stands.
  function lamp(x, y, z, height, shade = 0.36) {
    const [bx, by] = P(x, y, z), s = k(z), [, ty] = P(x, y + height, z);
    const w = shade * s / 2, h = shade * 0.75 * s;
    return `<g class="item" data-group="lamps">
      <ellipse cx="${n(bx)}" cy="${n(ty + h * 0.2)}" rx="${n(w * 4)}" ry="${n(w * 3)}" fill="url(#rm-lamp-glow)"/>
      <ellipse cx="${n(bx)}" cy="${n(by)}" rx="${n(w * 0.7)}" ry="${n(w * 0.16)}" fill="#3b2a1c" opacity="0.3" filter="url(#rm-blur3)"/>
      <path d="M${n(bx)} ${n(by - 2)} V${n(ty)}" stroke="#4a3524" stroke-width="${n(Math.max(2, 0.025 * s))}"/>
      <ellipse cx="${n(bx)}" cy="${n(by - 2)}" rx="${n(w * 0.45)}" ry="${n(w * 0.12)}" fill="#4a3524"/>
      <path d="M${n(bx - w * 0.72)} ${n(ty - h)} L${n(bx + w * 0.72)} ${n(ty - h)} L${n(bx + w)} ${n(ty)} L${n(bx - w)} ${n(ty)}Z" fill="#efe2c6"/>
      <path d="M${n(bx - w * 0.72)} ${n(ty - h)} L${n(bx - w * 0.2)} ${n(ty - h)} L${n(bx - w * 0.35)} ${n(ty)} L${n(bx - w)} ${n(ty)}Z" fill="#fff8e8" opacity="0.6"/>
      <path d="M${n(bx + w * 0.4)} ${n(ty - h)} L${n(bx + w * 0.72)} ${n(ty - h)} L${n(bx + w)} ${n(ty)} L${n(bx + w * 0.55)} ${n(ty)}Z" fill="#b89a6c" opacity="0.35"/>
      <ellipse cx="${n(bx)}" cy="${n(ty)}" rx="${n(w)}" ry="${n(w * 0.14)}" fill="#fff6d8"/>
    </g>`;
  }

  // A book standing on its end: w is the spine's width.
  function book(x, y, z, w, h, color) {
    const d = 0.2;
    return `<g class="item" data-group="books">${box(x, x + w, y, y + h, z, z + d, color, { top: 1.35, side: 0.7 })}
      ${['0.12', '0.82'].map(t => { const [a, b] = [P(x, y + h * t, z), P(x + w, y + h * t, z)]; return `<path d="M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}" stroke="#e8d6a8" stroke-opacity="0.7" stroke-width="2"/>`; }).join('')}
    </g>`;
  }

  // A maple block on the floor.
  function block(x, z, size = 0.22) {
    return `<g class="item" data-group="blocks">${floorShadow(x - 0.02, x + size + 0.04, z - 0.03, z + size + 0.02, 0.38)}
      <g filter="url(#tk-grain)">${box(x, x + size, 0, size, z, z + size * 0.72, '#d7ae7a', { top: 1.14, side: 0.8 })}</g></g>`;
  }

  // Five-pointed stars painted on the wall.
  function star(x, y, r, turn = 0) {
    const [cx, cy] = P(x, y, BACK), R = r * k(BACK);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5 + turn, rr = i % 2 ? R * 0.45 : R;
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return `<g class="item" data-group="stars">${path(pts.map(([a, b]) => [a + 3, b + 4]), '#3b2a1c', 'opacity="0.15" filter="url(#rm-blur3)"')}${path(pts, '#dcae5c', 'stroke="#b8893e" stroke-width="1.5" stroke-linejoin="round"')}
      ${path(pts.slice(0, 4).concat([[cx, cy]]), '#f0cd85', 'opacity="0.55"')}</g>`;
  }

  // A child's canvas shoe seen from the side, toe pointing one way.
  function shoe(x, z, color, toe = -1) {
    const [px, py] = P(x, 0, z), s = k(z), L = 0.3 * s, H = 0.11 * s, d = toe;
    const X = f => n(px + d * f * L);
    return `<g class="item" data-group="shoes">
      <ellipse cx="${n(px)}" cy="${n(py + 2)}" rx="${n(L * 0.62)}" ry="${n(H * 0.3)}" fill="#3b2a1c" opacity="0.32" filter="url(#rm-blur3)"/>
      <path d="M${X(0.5)} ${n(py)} L${X(-0.5)} ${n(py)} L${X(-0.5)} ${n(py - H * 0.25)} L${X(0.5)} ${n(py - H * 0.25)}Z" fill="#f1ece1"/>
      <path d="M${X(-0.48)} ${n(py - H * 0.25)} C${X(-0.5)} ${n(py - H * 1.05)} ${X(-0.3)} ${n(py - H * 1.1)} ${X(-0.12)} ${n(py - H * 1.0)}
        C${X(0.05)} ${n(py - H * 0.85)} ${X(0.25)} ${n(py - H * 0.7)} ${X(0.42)} ${n(py - H * 0.6)} C${X(0.52)} ${n(py - H * 0.52)} ${X(0.52)} ${n(py - H * 0.3)} ${X(0.48)} ${n(py - H * 0.25)}Z" fill="${color}"/>
      <path d="M${X(0.3)} ${n(py - H * 0.62)} C${X(0.44)} ${n(py - H * 0.55)} ${X(0.5)} ${n(py - H * 0.4)} ${X(0.48)} ${n(py - H * 0.26)} L${X(0.3)} ${n(py - H * 0.26)}Z" fill="#f1ece1"/>
      <path d="M${X(-0.4)} ${n(py - H * 0.95)} Q${X(-0.25)} ${n(py - H * 1.2)} ${X(-0.12)} ${n(py - H * 0.98)}" stroke="#2d1f14" stroke-opacity="0.45" stroke-width="${n(H * 0.12)}" fill="none"/>
      ${[0, 1, 2].map(i => `<path d="M${X(-0.06 + i * 0.1)} ${n(py - H * (0.92 - i * 0.1))} l${n(d * L * 0.06)} ${n(H * 0.12)}" stroke="#f6f0e4" stroke-width="${n(H * 0.08)}" stroke-linecap="round"/>`).join('')}
      <path d="M${X(0.48)} ${n(py - H * 0.25)} L${X(-0.5)} ${n(py - H * 0.25)}" stroke="#2d1f14" stroke-opacity="0.2" stroke-width="1.5"/>
      <path d="${'M'}${X(-0.42)} ${n(py - H * 0.55)} Q${X(-0.2)} ${n(py - H * 0.8)} ${X(0.05)} ${n(py - H * 0.7)}" stroke="#fff" stroke-opacity="0.25" stroke-width="${n(H * 0.1)}" fill="none"/>
    </g>`;
  }

  // A rug on the floor, with a border.
  function rug(x0, x1, z0, z1, color, border = '#f4ecdf') {
    return `${path([P(x0, 0, z0), P(x1, 0, z0), P(x1, 0, z1), P(x0, 0, z1)], color, 'filter="url(#rm-plaster)"')}
      ${path([P(x0 + 0.07, 0, z0 + 0.07), P(x1 - 0.07, 0, z0 + 0.07), P(x1 - 0.07, 0, z1 - 0.07), P(x0 + 0.07, 0, z1 - 0.07)], 'none', `stroke="${border}" stroke-width="3" opacity="0.6"`)}`;
  }

  // A window with curtains drawn to each side.
  function curtained(x0, x1, y0, y1, cloth) {
    const win = backWindow(x0, x1, y0, y1);
    const [ax, ay] = P(x0 - 0.3, y1 + 0.18, BACK - 0.05), [bx, by] = P(x1 + 0.3, y0 - 0.25, BACK - 0.05), cw = (x1 - x0) * 0.24 * k(BACK);
    const drape = (l, dir) => `<path d="M${n(l)} ${n(ay)} h${n(dir * cw)} C${n(l + dir * cw * 0.7)} ${n(ay + (by - ay) * 0.45)} ${n(l + dir * cw * 0.45)} ${n(ay + (by - ay) * 0.7)} ${n(l + dir * cw * 0.9)} ${n(by)} H${n(l)}Z" fill="${cloth}" filter="url(#rm-plaster)"/>
      ${[0.25, 0.5, 0.72].map(t => `<path d="M${n(l + dir * cw * t)} ${n(ay)} Q${n(l + dir * cw * (t - 0.05))} ${n((ay + by) / 2)} ${n(l + dir * cw * (t + 0.08))} ${n(by)}" stroke="#2d1f14" stroke-opacity="0.12" stroke-width="${n(cw * 0.08)}" fill="none"/>`).join('')}`;
    return { glow: win.glow, wall: win.wall + win.sill, drapes: `<g>${drape(ax, 1)}${drape(bx, -1)}<rect x="${n(ax - 6)}" y="${n(ay - 6)}" width="${n(bx - ax + 12)}" height="5" rx="2.5" fill="#6b4a31"/></g>` };
  }

  function livingRoom() {
    let s = shell();
    // Two pictures above the sofa, a window with curtains on the right.
    s += picture(-2.05, -1.4, 1.3, 1.85, 'hills') + picture(-1.05, -0.4, 1.3, 1.85, 'sea');
    const win = curtained(1.05, 2.35, 1.05, 2.15, '#c9a98a');
    s += win.glow + win.wall + win.drapes;
    // A low bookcase under the window, with five books standing on it.
    const bz = BACK - 0.36;
    s += floorShadow(0.95, 2.45, bz - 0.06, bz + 0.2, 0.35);
    s += `<g filter="url(#tk-grain)">${box(0.95, 2.45, 0, 0.62, bz, BACK - 0.02, '#c69a6b', { top: 1.12 })}</g>`;
    const [i0, i1] = [P(1.03, 0.55, bz), P(2.37, 0.08, bz)];
    s += `<rect x="${n(i0[0])}" y="${n(i0[1])}" width="${n(i1[0] - i0[0])}" height="${n(i1[1] - i0[1])}" fill="#6b4a31" opacity="0.55"/>`;
    s += `<path d="M${n(i0[0])} ${n((i0[1] + i1[1]) / 2)} H${n(i1[0])}" stroke="#c69a6b" stroke-width="${n(0.03 * k(bz))}"/>`;
    [['#a0624a', 0.3], ['#6f8a6b', 0.34], ['#d2a85e', 0.27], ['#5f7d93', 0.33], ['#b98a9a', 0.29]].forEach(([c, h], i) => { s += book(1.1 + i * 0.27, 0.62, bz + 0.08, 0.1, h, c); });
    // The sofa against the back wall, with three cushions.
    const sx0 = -2.5, sx1 = 0.05, sz0 = BACK - 0.82;
    s += floorShadow(sx0 - 0.05, sx1 + 0.05, sz0 - 0.05, BACK - 0.05, 0.45);
    const linen = '#c8b393';
    s += `<g filter="url(#rm-plaster)">`;
    s += box(sx0, sx1, 0.12, 0.88, BACK - 0.26, BACK - 0.06, linen, { top: 1.08, front: 0.9 });
    s += box(sx0 + 0.18, sx1 - 0.18, 0.12, 0.44, sz0 + 0.06, BACK - 0.26, linen, { top: 1.1, front: 0.86 });
    s += box(sx0 + 0.2, (sx0 + sx1) / 2 - 0.01, 0.44, 0.52, sz0 + 0.04, BACK - 0.27, linen, { top: 1.16, front: 0.95 });
    s += box((sx0 + sx1) / 2 + 0.01, sx1 - 0.2, 0.44, 0.52, sz0 + 0.04, BACK - 0.27, linen, { top: 1.16, front: 0.95 });
    s += box(sx0, sx0 + 0.2, 0.12, 0.64, sz0, BACK - 0.06, linen, { top: 1.12, front: 0.93 });
    s += box(sx1 - 0.2, sx1, 0.12, 0.64, sz0, BACK - 0.06, linen, { top: 1.12, front: 0.93, side: 0.78 });
    s += `</g>`;
    for (const x of [sx0 + 0.06, sx1 - 0.1]) s += box(x, x + 0.05, 0, 0.12, sz0 + 0.02, sz0 + 0.07, '#5e3e28');
    s += plump(-2.0, 0.5, BACK - 0.32, 0.46, 0.4, '#b86e4e', 'cushions', -6);
    s += plump(-1.22, 0.5, BACK - 0.32, 0.46, 0.4, '#8f9d7c', 'cushions', 2);
    s += plump(-0.45, 0.5, BACK - 0.32, 0.46, 0.4, '#d6a85a', 'cushions', 7);
    // A floor lamp in the corner.
    s += lamp(2.72, 0, 2.55, 1.45, 0.4);
    // A rug with four wooden blocks on it.
    s += rug(-1.7, 1.5, 1.45, 2.05, '#b7a78a');
    s += block(-1.25, 1.62) + block(-0.42, 1.78) + block(0.35, 1.6) + block(1.0, 1.74);
    return svg('living-room', 'A living room', s);
  }

  function bedroom() {
    let s = shell({ wall: 'url(#rm-wall-blush)', left: 'url(#rm-wall-blush-left)', right: 'url(#rm-wall-blush-right)' });
    // A window with curtains, and five stars painted above the dresser.
    const win = curtained(-0.55, 0.45, 1.05, 2.1, '#9fb29a');
    s += win.glow + win.wall + win.drapes;
    [[0.95, 1.72, 0.1, 0.1], [1.4, 2.08, 0.12, 0.3], [1.72, 1.55, 0.09, -0.2], [2.12, 1.98, 0.11, 0.5], [2.5, 1.5, 0.1, 0.15]].forEach(([x, y, r, t]) => { s += star(x, y, r, t); });
    // The dresser: three drawers.
    const dz = BACK - 0.48;
    s += floorShadow(0.75, 2.25, dz - 0.06, dz + 0.25, 0.38);
    s += `<g filter="url(#tk-grain)">${box(0.75, 2.25, 0.1, 1.02, dz, BACK - 0.02, '#ead8bd', { top: 1.06 })}${box(0.7, 2.3, 1.02, 1.06, dz - 0.03, BACK - 0.02, '#d9bc93', { top: 1.12 })}</g>`;
    for (const x of [0.8, 2.15]) s += box(x, x + 0.06, 0, 0.1, dz + 0.02, dz + 0.08, '#8e5d3c');
    for (let i = 0; i < 3; i++) {
      const y1 = 0.96 - i * 0.29, y0 = y1 - 0.25;
      const [a, b] = [P(0.82, y1, dz), P(2.18, y0, dz)];
      s += `<g class="item" data-group="drawers"><rect x="${n(a[0])}" y="${n(a[1])}" width="${n(b[0] - a[0])}" height="${n(b[1] - a[1])}" rx="3" fill="#f2e4cc" stroke="#a8875f" stroke-opacity="0.6" stroke-width="2"/>
        <rect x="${n(a[0] + 3)}" y="${n(b[1] - 6)}" width="${n(b[0] - a[0] - 6)}" height="4" fill="#3b2a1c" opacity="0.12"/>
        <rect x="${n((a[0] + b[0]) / 2 - 22)}" y="${n((a[1] + b[1]) / 2 - 4)}" width="44" height="8" rx="4" fill="url(#rm-steel)"/></g>`;
    }
    // The bed, head against the wall, with two pillows.
    const bx0 = -2.95, bx1 = -1.45, bz0 = 1.55;
    s += floorShadow(bx0, bx1 + 0.06, bz0 - 0.06, BACK, 0.42);
    s += `<g filter="url(#tk-grain)">${box(bx0 - 0.03, bx1 + 0.03, 0, 1.08, BACK - 0.07, BACK, '#c99a6c', { top: 1.14 })}`;
    s += box(bx0 - 0.02, bx1 + 0.02, 0.12, 0.34, bz0, BACK - 0.07, '#c99a6c', { side: 0.82 });
    for (const x of [bx0 - 0.02, bx1 - 0.04]) s += box(x, x + 0.06, 0, 0.14, bz0, bz0 + 0.06, '#8e5d3c');
    s += `</g>`;
    s += box(bx0, bx1, 0.34, 0.52, bz0 + 0.02, BACK - 0.08, '#f1ede4', { top: 1.04, side: 0.86, front: 0.95 });
    s += plump(-2.6, 0.52, BACK - 0.28, 0.55, 0.3, '#fbf7ee', 'pillows', -3) + plump(-1.82, 0.52, BACK - 0.28, 0.55, 0.3, '#fbf7ee', 'pillows', 3);
    s += box(bx0 - 0.03, bx1 + 0.03, 0.32, 0.56, bz0, BACK - 0.62, '#9fb29a', { top: 1.06, side: 0.84, front: 0.92 });
    const [q0, q1] = [P(bx0 - 0.03, 0.44, bz0), P(bx1 + 0.03, 0.44, bz0)];
    s += `<path d="M${n(q0[0])} ${n(q0[1])} H${n(q1[0])}" stroke="#f4ecdf" stroke-width="3" opacity="0.6"/>`;
    // A nightstand with a lamp.
    const nz = BACK - 0.4;
    s += floorShadow(-1.25, -0.75, nz - 0.04, nz + 0.3, 0.38);
    s += `<g filter="url(#tk-grain)">${box(-1.25, -0.75, 0, 0.58, nz, BACK - 0.03, '#c99a6c', { top: 1.14 })}</g>`;
    const [d0, d1] = [P(-1.2, 0.5, nz), P(-0.8, 0.34, nz)];
    s += `<rect x="${n(d0[0])}" y="${n(d0[1])}" width="${n(d1[0] - d0[0])}" height="${n(d1[1] - d0[1])}" fill="none" stroke="#7a5236" stroke-opacity="0.5" stroke-width="2"/><circle cx="${n((d0[0] + d1[0]) / 2)}" cy="${n((d0[1] + d1[1]) / 2)}" r="3.5" fill="url(#rm-steel)"/>`;
    s += lamp(-1.0, 0.58, nz + 0.18, 0.42, 0.3);
    // A rug, and two pairs of shoes on the floor.
    s += rug(-0.6, 2.2, 1.4, 2.15, '#d7c3a6', '#a0624a');
    s += shoe(0.25, 1.75, '#b8503a') + shoe(0.62, 1.72, '#b8503a') + shoe(1.35, 1.8, '#4f6d86', 1) + shoe(1.72, 1.77, '#4f6d86', 1);
    return svg('bedroom', 'A bedroom', s);
  }

  // ---- Store things ----

  function jar(x, y, z, jam) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.1 * s, h = 0.26 * s;
    return `<g class="item" data-group="jars">
      <ellipse cx="${n(px + 2)}" cy="${n(py)}" rx="${n(w * 1.15)}" ry="${n(w * 0.22)}" fill="#3b2a1c" opacity="0.28" filter="url(#rm-blur3)"/>
      <path d="M${n(px - w)} ${n(py - h * 0.78)} Q${n(px - w)} ${n(py - h * 0.86)} ${n(px - w * 0.8)} ${n(py - h * 0.86)} H${n(px + w * 0.8)} Q${n(px + w)} ${n(py - h * 0.86)} ${n(px + w)} ${n(py - h * 0.78)} V${n(py - w * 0.2)} A${n(w)} ${n(w * 0.22)} 0 0 1 ${n(px - w)} ${n(py - w * 0.2)}Z" fill="${jam}"/>
      <path d="M${n(px - w)} ${n(py - h * 0.78)} Q${n(px - w)} ${n(py - h * 0.86)} ${n(px - w * 0.8)} ${n(py - h * 0.86)} H${n(px + w * 0.8)} Q${n(px + w)} ${n(py - h * 0.86)} ${n(px + w)} ${n(py - h * 0.78)} V${n(py - w * 0.2)} A${n(w)} ${n(w * 0.22)} 0 0 1 ${n(px - w)} ${n(py - w * 0.2)}Z" fill="url(#rm-glass-jar)"/>
      <rect x="${n(px - w * 0.55)}" y="${n(py - h * 0.6)}" width="${n(w * 1.1)}" height="${n(h * 0.3)}" rx="2" fill="#f4ecdc"/>
      <path d="M${n(px - w * 1.12)} ${n(py - h)} Q${n(px)} ${n(py - h * 1.12)} ${n(px + w * 1.12)} ${n(py - h)} L${n(px + w * 1.02)} ${n(py - h * 0.84)} Q${n(px)} ${n(py - h * 0.8)} ${n(px - w * 1.02)} ${n(py - h * 0.84)}Z" fill="#c75b48"/>
      <path d="M${n(px - w * 0.9)} ${n(py - h * 0.99)} L${n(px - w * 0.6)} ${n(py - h * 0.84)} M${n(px - w * 0.3)} ${n(py - h * 1.05)} L${n(px)} ${n(py - h * 0.82)} M${n(px + w * 0.3)} ${n(py - h * 1.05)} L${n(px + w * 0.6)} ${n(py - h * 0.83)}" stroke="#f6efe4" stroke-width="${n(w * 0.12)}" opacity="0.7"/>
      <path d="M${n(px - w * 1.02)} ${n(py - h * 0.86)} Q${n(px)} ${n(py - h * 0.82)} ${n(px + w * 1.02)} ${n(py - h * 0.86)}" stroke="#7a5236" stroke-width="2" fill="none"/>
    </g>`;
  }

  function loaf(x, y, z) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.22 * s, h = 0.2 * s;
    return `<g class="item" data-group="loaves">
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(w * 1.02)}" ry="${n(h * 0.14)}" fill="#3b2a1c" opacity="0.3" filter="url(#rm-blur3)"/>
      <path d="M${n(px - w)} ${n(py - h * 0.08)} C${n(px - w * 1.08)} ${n(py - h * 0.8)} ${n(px - w * 0.55)} ${n(py - h * 1.05)} ${n(px)} ${n(py - h)} C${n(px + w * 0.55)} ${n(py - h * 1.05)} ${n(px + w * 1.08)} ${n(py - h * 0.8)} ${n(px + w)} ${n(py - h * 0.08)} Q${n(px)} ${n(py + h * 0.06)} ${n(px - w)} ${n(py - h * 0.08)}Z" fill="#c98c4e"/>
      <path d="M${n(px - w)} ${n(py - h * 0.08)} C${n(px - w * 1.08)} ${n(py - h * 0.8)} ${n(px - w * 0.55)} ${n(py - h * 1.05)} ${n(px)} ${n(py - h)} C${n(px + w * 0.55)} ${n(py - h * 1.05)} ${n(px + w * 1.08)} ${n(py - h * 0.8)} ${n(px + w)} ${n(py - h * 0.08)} Q${n(px)} ${n(py + h * 0.06)} ${n(px - w)} ${n(py - h * 0.08)}Z" fill="url(#rm-ball)" opacity="0.8"/>
      ${[-0.5, -0.1, 0.3].map(t => `<path d="M${n(px + w * t)} ${n(py - h * 0.88)} q${n(w * 0.16)} ${n(h * 0.06)} ${n(w * 0.26)} ${n(h * 0.3)}" stroke="#f0d9a8" stroke-width="${n(h * 0.1)}" fill="none" stroke-linecap="round"/>`).join('')}
    </g>`;
  }

  function lemon(x, y, z, group = 'lemons') {
    const [px, py] = P(x, y, z), r = 0.085 * k(z);
    return `<g class="item" data-group="${group}">
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(r * 0.95)}" ry="${n(r * 0.25)}" fill="#3b2a1c" opacity="0.3" filter="url(#rm-blur3)"/>
      <path d="M${n(px - r * 1.25)} ${n(py - r * 0.75)} Q${n(px - r * 1.05)} ${n(py - r * 1.55)} ${n(px)} ${n(py - r * 1.55)} Q${n(px + r * 1.05)} ${n(py - r * 1.55)} ${n(px + r * 1.25)} ${n(py - r * 0.75)} Q${n(px + r * 1.05)} ${n(py + r * 0.05)} ${n(px)} ${n(py)} Q${n(px - r * 1.05)} ${n(py + r * 0.05)} ${n(px - r * 1.25)} ${n(py - r * 0.75)}Z" fill="#e8c34c"/>
      <path d="M${n(px - r * 1.25)} ${n(py - r * 0.75)} Q${n(px - r * 1.05)} ${n(py - r * 1.55)} ${n(px)} ${n(py - r * 1.55)} Q${n(px + r * 1.05)} ${n(py - r * 1.55)} ${n(px + r * 1.25)} ${n(py - r * 0.75)} Q${n(px + r * 1.05)} ${n(py + r * 0.05)} ${n(px)} ${n(py)} Q${n(px - r * 1.05)} ${n(py + r * 0.05)} ${n(px - r * 1.25)} ${n(py - r * 0.75)}Z" fill="url(#rm-ball)"/>
      <circle cx="${n(px - r * 1.27)}" cy="${n(py - r * 0.75)}" r="${n(r * 0.1)}" fill="#c9a43a"/><circle cx="${n(px + r * 1.27)}" cy="${n(py - r * 0.75)}" r="${n(r * 0.1)}" fill="#c9a43a"/>
    </g>`;
  }

  function pumpkin(x, y, z) {
    const [px, py] = P(x, y, z), s = k(z), w = 0.26 * s, h = 0.3 * s;
    const lobes = [-0.62, -0.22, 0.22, 0.62].map((t, i) => `<ellipse cx="${n(px + w * t)}" cy="${n(py - h * 0.5)}" rx="${n(w * 0.46)}" ry="${n(h * 0.5)}" fill="${i % 3 ? '#d98a45' : '#c4743a'}"/>`).join('');
    return `<g class="item" data-group="pumpkins">
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(w * 1.05)}" ry="${n(h * 0.12)}" fill="#3b2a1c" opacity="0.32" filter="url(#rm-blur3)"/>
      ${lobes}<ellipse cx="${n(px)}" cy="${n(py - h * 0.5)}" rx="${n(w * 0.42)}" ry="${n(h * 0.52)}" fill="#e59a52"/>
      <ellipse cx="${n(px)}" cy="${n(py - h * 0.5)}" rx="${n(w * 1.05)}" ry="${n(h * 0.52)}" fill="url(#rm-ball)" opacity="0.75"/>
      <path d="M${n(px)} ${n(py - h * 0.96)} q${n(-w * 0.04)} ${n(-h * 0.18)} ${n(w * 0.1)} ${n(-h * 0.26)}" stroke="#5e5a32" stroke-width="${n(w * 0.12)}" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function basket(x, z) {
    const [px, py] = P(x, 0, z), s = k(z), w = 0.23 * s, h = 0.26 * s;
    const body = `M${n(px - w)} ${n(py - h)} L${n(px + w)} ${n(py - h)} L${n(px + w * 0.82)} ${n(py)} L${n(px - w * 0.82)} ${n(py)}Z`;
    return `<g class="item" data-group="baskets">
      <ellipse cx="${n(px)}" cy="${n(py + 2)}" rx="${n(w * 1.05)}" ry="${n(h * 0.16)}" fill="#3b2a1c" opacity="0.35" filter="url(#rm-blur3)"/>
      <path d="M${n(px - w * 0.8)} ${n(py - h)} C${n(px - w * 0.8)} ${n(py - h * 2.1)} ${n(px + w * 0.8)} ${n(py - h * 2.1)} ${n(px + w * 0.8)} ${n(py - h)}" stroke="#8e6136" stroke-width="${n(w * 0.1)}" fill="none"/>
      <ellipse cx="${n(px)}" cy="${n(py - h)}" rx="${n(w)}" ry="${n(h * 0.2)}" fill="#6b4728"/>
      <path d="${body}" fill="#c8995c"/>
      ${[0.2, 0.4, 0.6, 0.8].map(t => `<path d="M${n(px - w + w * 0.18 * t)} ${n(py - h + h * t)} H${n(px + w - w * 0.18 * t)}" stroke="#8e6136" stroke-width="${n(h * 0.06)}" opacity="0.7"/>`).join('')}
      ${[-0.6, -0.2, 0.2, 0.6].map(t => `<path d="M${n(px + w * t)} ${n(py - h)} L${n(px + w * t * 0.82)} ${n(py)}" stroke="#a47a45" stroke-width="${n(w * 0.05)}" opacity="0.6"/>`).join('')}
      <path d="${body}" fill="url(#rm-ball)" opacity="0.5"/>
      <path d="M${n(px - w)} ${n(py - h)} Q${n(px)} ${n(py - h * 0.72)} ${n(px + w)} ${n(py - h)}" stroke="#a47a45" stroke-width="${n(h * 0.1)}" fill="none"/>
    </g>`;
  }

  // An open wooden crate with slatted sides.
  function crate(x0, x1, z0, z1, h) {
    let s = floorShadow(x0 - 0.03, x1 + 0.03, z0 - 0.05, z1, 0.4);
    s += `<g filter="url(#tk-grain)">${box(x0, x1, 0, h, z0, z1, '#c79c68', { top: 0.6, side: 0.78 })}`;
    for (let i = 0; i < 3; i++) {
      const y = 0.04 + i * (h - 0.06) / 3;
      const [a, b] = [P(x0, y + (h - 0.06) / 3 - 0.02, z0), P(x1, y, z0)];
      s += `<rect x="${n(a[0])}" y="${n(a[1])}" width="${n(b[0] - a[0])}" height="${n(b[1] - a[1])}" fill="#d7ae7a"/>`;
    }
    s += `</g>`;
    const [t0, t1] = [P(x0 + 0.03, h, z0 + 0.03), P(x1 - 0.03, h, z1 - 0.03)];
    s += path([P(x0 + 0.04, h, z0 + 0.04), P(x1 - 0.04, h, z0 + 0.04), P(x1 - 0.04, h, z1 - 0.04), P(x0 + 0.04, h, z1 - 0.04)], '#5a3d26');
    return s;
  }

  function store() {
    let s = shell({ wall: 'url(#rm-wall-sage)', left: 'url(#rm-wall-sage-left)', right: 'url(#rm-wall-sage-right)', tile: true });
    // A big shop window on the right.
    const win = backWindow(0.75, 2.6, 1.15, 2.25);
    s += win.glow + win.wall + win.sill;
    // Shelves on the back wall: jam jars above, bread below.
    const sz = BACK - 0.4, ux = [-2.8, 0.35];
    s += floorShadow(ux[0], ux[1] + 0.05, sz - 0.04, sz + 0.25, 0.35);
    let shelf = '';
    for (const x of ux) shelf += box(x, x + 0.06, 0, 2.0, sz, BACK - 0.01, '#9a6a45');
    for (const y of [0.35, 0.95, 1.55]) shelf += box(ux[0] + 0.06, ux[1], y - 0.045, y, sz, BACK - 0.01, '#b4825a', { top: 1.15, under: 0.6 });
    s += `<g filter="url(#tk-grain)">${shelf}</g>`;
    ['#9c2f3a', '#d0782f', '#6e2a4a', '#c34a3a'].forEach((jam, i) => { s += jar(-2.35 + i * 0.78, 1.55, sz + 0.2, jam); });
    s += loaf(-2.05, 0.95, sz + 0.2) + loaf(-1.22, 0.95, sz + 0.2) + loaf(-0.39, 0.95, sz + 0.2);
    // Produce crates: five lemons in one, a pumpkin in the other.
    s += crate(2.1, 2.9, 2.25, 2.7, 0.5);
    s += pumpkin(2.5, 0.5, 2.47);
    s += crate(0.55, 1.95, 2.15, 2.6, 0.5);
    for (let i = 0; i < 5; i++) s += lemon(0.72 + i * 0.265, 0.5, 2.37);
    // Two shopping baskets on the floor.
    s += basket(-1.75, 1.75) + basket(-0.75, 1.7);
    return svg('store', 'A store', s);
  }

  // ---- The park ----

  function groundEllipse(cx, cz, rx, rz, steps = 48) {
    const pts = [];
    for (let i = 0; i < steps; i++) { const a = i / steps * Math.PI * 2; pts.push(P(cx + Math.cos(a) * rx, 0, cz + Math.sin(a) * rz)); }
    return pts;
  }

  function tree(x, z, height = 4.8, spread = 1.5) {
    const s = k(z), [bx, by] = P(x, 0, z), tw = 0.32 * s, cy = by - height * 0.62 * s, r = spread * s;
    seed = Math.abs(Math.round(x * 100 + z * 10)) + 500;
    let crown = '';
    for (let i = 0; i < 9; i++) {
      const a = rand() * Math.PI * 2, d = r * 0.5 * Math.sqrt(rand()), rr = r * (0.45 + 0.25 * rand());
      crown += `<circle cx="${n(bx + Math.cos(a) * d)}" cy="${n(cy + Math.sin(a) * d * 0.8)}" r="${n(rr)}" fill="url(#${i < 4 ? 'rm-leaves-dark' : 'rm-leaves'})"/>`;
    }
    return `<g class="item" data-group="trees">
      ${path(groundEllipse(x + 0.6, z - 0.2, spread * 0.95, spread * 0.45), '#3b4a26', 'opacity="0.3" filter="url(#rm-blur8)"')}
      <path d="M${n(bx - tw / 2)} ${n(by)} L${n(bx - tw * 0.3)} ${n(cy)} L${n(bx + tw * 0.3)} ${n(cy)} L${n(bx + tw / 2)} ${n(by)}Z" fill="#6b4a31" filter="url(#tk-grain)"/>
      <path d="M${n(bx)} ${n(cy + r * 0.5)} L${n(bx + r * 0.4)} ${n(cy - r * 0.05)} M${n(bx)} ${n(cy + r * 0.7)} L${n(bx - r * 0.35)} ${n(cy + r * 0.15)}" stroke="#6b4a31" stroke-width="${n(tw * 0.35)}" stroke-linecap="round"/>
      <g filter="url(#rm-plaster)">${crown}</g>
    </g>`;
  }

  function bench(x0, x1, z) {
    const d = 0.42, wood = '#a8714c', iron = '#3f3a33';
    let s = floorShadow(x0 - 0.05, x1 + 0.05, z - 0.05, z + d + 0.05, 0.35);
    for (const x of [x0 + 0.08, x1 - 0.12]) { s += box(x, x + 0.05, 0, 0.42, z + 0.02, z + 0.07, iron) + box(x, x + 0.05, 0, 0.82, z + d - 0.06, z + d - 0.01, iron); }
    let w = '';
    for (const y of [0.58, 0.72]) w += box(x0, x1, y, y + 0.09, z + d - 0.05, z + d - 0.01, wood, { front: 0.95 });
    for (let i = 2; i >= 0; i--) w += box(x0, x1, 0.4, 0.45, z + i * 0.14, z + i * 0.14 + 0.12, wood, { top: 1.12 });
    return `<g class="item" data-group="benches">${s}<g filter="url(#tk-grain)">${w}</g></g>`;
  }

  function slide(x, z) {
    const w = 0.5, top = 1.6, chute = '#c0674b', rail = '#8e5d3c';
    let s = floorShadow(x - 0.1, x + w + 0.1, z - 1.6, z + 0.4, 0.3);
    s += box(x, x + 0.06, 0, top + 0.5, z + 0.3, z + 0.36, rail) + box(x + w - 0.06, x + w, 0, top + 0.5, z + 0.3, z + 0.36, rail);
    for (let y = 0.3; y < top; y += 0.32) s += box(x + 0.06, x + w - 0.06, y, y + 0.05, z + 0.31, z + 0.35, rail);
    s += box(x, x + w, top - 0.06, top, z, z + 0.36, rail, { top: 1.15 });
    s += path([P(x, top, z), P(x + w, top, z), P(x + w, 0.32, z - 1.45), P(x, 0.32, z - 1.45)], chute);
    s += path([P(x + 0.07, top, z), P(x + w - 0.07, top, z), P(x + w - 0.07, 0.32, z - 1.45), P(x + 0.07, 0.32, z - 1.45)], '#d98c6c');
    s += path([P(x, 0.32, z - 1.45), P(x + w, 0.32, z - 1.45), P(x + w, 0.28, z - 1.75), P(x, 0.28, z - 1.75)], '#d98c6c');
    for (const xx of [x, x + w - 0.05]) s += path([P(xx, top + 0.12, z), P(xx + 0.05, top + 0.12, z), P(xx + 0.05, 0.44, z - 1.45), P(xx + 0.05, 0.38, z - 1.75), P(xx, 0.38, z - 1.75), P(xx, 0.44, z - 1.45)], chute);
    s += box(x + 0.02, x + 0.08, 0, 0.32, z - 1.7, z - 1.64, rail) + box(x + w - 0.08, x + w - 0.02, 0, 0.32, z - 1.7, z - 1.64, rail);
    return `<g class="item" data-group="slides">${s}</g>`;
  }

  function duck(x, z, dir = 1, white = false) {
    const [px, py] = P(x, 0, z), s = k(z), L = 0.24 * s, d = dir;
    const X = f => n(px + d * f * L);
    const body = white ? '#f3eee2' : '#8d7155', head = white ? '#f7f3ea' : '#3f6b4f';
    return `<g class="item" data-group="ducks">
      <ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(L * 1.35)}" ry="${n(L * 0.16)}" fill="none" stroke="#e8f0ee" stroke-opacity="0.6" stroke-width="2"/>
      <ellipse cx="${n(px)}" cy="${n(py + L * 0.1)}" rx="${n(L * 0.9)}" ry="${n(L * 0.12)}" fill="#2f4a52" opacity="0.25"/>
      <path d="M${X(-0.95)} ${n(py - L * 0.45)} Q${X(-0.9)} ${n(py)} ${X(-0.3)} ${n(py)} L${X(0.45)} ${n(py)} Q${X(0.8)} ${n(py - L * 0.05)} ${X(0.75)} ${n(py - L * 0.38)} Q${X(0.2)} ${n(py - L * 0.62)} ${X(-0.95)} ${n(py - L * 0.45)}Z" fill="${body}"/>
      <path d="M${X(-0.55)} ${n(py - L * 0.42)} Q${X(0)} ${n(py - L * 0.5)} ${X(0.4)} ${n(py - L * 0.22)} Q${X(-0.1)} ${n(py - L * 0.1)} ${X(-0.55)} ${n(py - L * 0.42)}Z" fill="${shade(body.length === 7 ? body : '#8d7155', 0.82)}"/>
      <path d="M${X(0.55)} ${n(py - L * 0.4)} Q${X(0.5)} ${n(py - L * 0.65)} ${X(0.62)} ${n(py - L * 0.8)}" stroke="${head}" stroke-width="${n(L * 0.2)}" fill="none" stroke-linecap="round"/>
      <circle cx="${X(0.66)}" cy="${n(py - L * 0.86)}" r="${n(L * 0.2)}" fill="${head}"/>
      ${white ? '' : `<path d="M${X(0.52)} ${n(py - L * 0.58)} q${n(d * L * 0.12)} ${n(L * 0.03)} ${n(d * L * 0.22)} 0" stroke="#f3eee2" stroke-width="${n(L * 0.05)}"/>`}
      <path d="M${X(0.82)} ${n(py - L * 0.9)} L${X(1.12)} ${n(py - L * 0.82)} L${X(0.82)} ${n(py - L * 0.76)}Z" fill="#e0a43c"/>
      <circle cx="${X(0.72)}" cy="${n(py - L * 0.92)}" r="${n(L * 0.04)}" fill="#1f1a15"/>
      <path d="M${X(-0.95)} ${n(py - L * 0.45)} l${n(-d * L * 0.12)} ${n(-L * 0.12)}" stroke="${body}" stroke-width="${n(L * 0.08)}" stroke-linecap="round"/>
    </g>`;
  }

  function tulip(x, z, height, color, lean = 0) {
    const [bx, by] = P(x, 0.14, z), s = k(z), [tx, ty] = [bx + lean * s, by - height * s], w = 0.065 * s;
    return `<g class="item" data-group="flowers">
      <path d="M${n(bx)} ${n(by)} Q${n(bx + lean * s * 0.2)} ${n((by + ty) / 2)} ${n(tx)} ${n(ty)}" stroke="#5f7d46" stroke-width="${n(w * 0.22)}" fill="none"/>
      <path d="M${n(bx)} ${n(by - 2)} Q${n(bx - w * 1.6)} ${n(by - height * s * 0.35)} ${n(bx - w * 0.6)} ${n(by - height * s * 0.55)} Q${n(bx - w * 0.2)} ${n(by - height * s * 0.3)} ${n(bx)} ${n(by - 2)}Z" fill="#6f8f50"/>
      <path d="M${n(tx - w)} ${n(ty - w * 1.5)} L${n(tx - w * 0.5)} ${n(ty - w * 0.7)} L${n(tx)} ${n(ty - w * 1.6)} L${n(tx + w * 0.5)} ${n(ty - w * 0.7)} L${n(tx + w)} ${n(ty - w * 1.5)} Q${n(tx + w * 1.1)} ${n(ty)} ${n(tx)} ${n(ty + w * 0.2)} Q${n(tx - w * 1.1)} ${n(ty)} ${n(tx - w)} ${n(ty - w * 1.5)}Z" fill="${color}"/>
      <path d="M${n(tx - w)} ${n(ty - w * 1.5)} L${n(tx - w * 0.5)} ${n(ty - w * 0.7)} L${n(tx)} ${n(ty - w * 1.6)} L${n(tx + w * 0.5)} ${n(ty - w * 0.7)} L${n(tx + w)} ${n(ty - w * 1.5)} Q${n(tx + w * 1.1)} ${n(ty)} ${n(tx)} ${n(ty + w * 0.2)} Q${n(tx - w * 1.1)} ${n(ty)} ${n(tx - w)} ${n(ty - w * 1.5)}Z" fill="url(#rm-ball)" opacity="0.7"/>
    </g>`;
  }

  function park() {
    let s = `<rect width="1000" height="${VY + 12}" fill="url(#rm-outdoor-sky)"/>`;
    for (const [cx, cy, rx] of [[170, 90, 90], [240, 105, 70], [700, 70, 110], [790, 88, 80], [460, 140, 60]]) s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.32}" fill="#fff" opacity="0.75" filter="url(#rm-blur8)"/>`;
    // Distant hills and woods.
    s += `<path d="M0 262 Q160 220 330 252 T680 240 T1000 250 V320 H0Z" fill="#aebda7" opacity="0.9"/>`;
    seed = 21;
    let woods = '';
    for (let x = -20; x < 1020; x += 26 + rand() * 20) woods += `<circle cx="${n(x)}" cy="${n(292 - rand() * 14)}" r="${n(16 + rand() * 14)}" fill="${['#8ea27a', '#7f9670', '#98ab84'][Math.floor(rand() * 3)]}"/>`;
    s += `<g filter="url(#rm-blur3)" opacity="0.95">${woods}</g>`;
    // The lawn, with mowing stripes running away from us.
    s += `<g filter="url(#rm-grass-tex)"><rect y="${VY}" width="1000" height="${750 - VY}" fill="url(#rm-grass)"/></g>`;
    for (let x = -14; x < 14; x += 3) s += path([P(x, 0, 60), P(x + 1.5, 0, 60), P(x + 1.5, 0, 0.9), P(x, 0, 0.9)], '#fff', 'opacity="0.045"');
    // A gravel path winding off into the distance.
    const line = [[0.9, 0.35], [1.6, 0.2], [2.4, -0.1], [3.4, -0.25], [4.6, 0], [6, 0.45], [8, 0.6], [11, 0.3], [16, -0.3], [30, -1]];
    const half = 0.6, edgeL = line.map(([z, x]) => P(x - half, 0, z)), edgeR = line.map(([z, x]) => P(x + half, 0, z)).reverse();
    s += path(edgeL.concat(edgeR), '#d8c7a3', 'filter="url(#rm-plaster)"');
    s += `<path d="M${edgeL.map(([a, b]) => `${n(a)} ${n(b)}`).join(' L')}" stroke="#8a7650" stroke-opacity="0.35" stroke-width="2" fill="none"/>`;
    s += `<path d="M${edgeR.map(([a, b]) => `${n(a)} ${n(b)}`).join(' L')}" stroke="#8a7650" stroke-opacity="0.35" stroke-width="2" fill="none"/>`;
    // Three trees, far to near.
    s += tree(-5.6, 9.5, 5) + tree(2.6, 10, 5.2, 1.6) + tree(5.4, 7.2, 4.8, 1.5);
    // A slide and a bench beyond the pond, the other bench by the path.
    s += slide(-3.3, 7.4);
    s += bench(-1.75, -0.65, 5.2);
    s += bench(1.55, 2.75, 4.1);
    // The pond with four ducks.
    s += path(groundEllipse(-2.05, 2.95, 1.3, 0.62), '#6f8a5a', 'filter="url(#rm-blur3)"');
    s += path(groundEllipse(-2.05, 2.95, 1.2, 0.55), 'url(#rm-water)');
    s += `<g opacity="0.35" stroke="#eef4f2" stroke-width="2" stroke-linecap="round">${[[-2.7, 3.2, 0.3], [-1.6, 2.65, 0.25], [-2.2, 2.55, 0.2]].map(([x, z, w]) => `<path d="M${P(x, 0, z).map(n).join(' ')} L${P(x + w, 0, z).map(n).join(' ')}"/>`).join('')}</g>`;
    s += duck(-2.55, 3.25, 1) + duck(-1.45, 3.15, -1, true) + duck(-2.35, 2.75, 1, true) + duck(-1.7, 2.62, -1);
    // A bed of five tulips in front.
    s += floorShadow(0.85, 2.3, 1.95, 2.35, 0.35);
    s += `<g filter="url(#tk-grain)">${box(0.88, 2.25, 0, 0.14, 1.98, 2.35, '#a8714c', { top: 1.1 })}</g>`;
    s += path([P(0.94, 0.14, 2.02), P(2.19, 0.14, 2.02), P(2.19, 0.14, 2.31), P(0.94, 0.14, 2.31)], '#5a3d26', 'filter="url(#rm-plaster)"');
    [['#c0503d', 0.36, -0.02], ['#e0b04a', 0.42, 0.01], ['#d98aa0', 0.34, 0.03], ['#c0503d', 0.4, -0.01], ['#f2ead8', 0.35, 0.02]].forEach(([c, h, l], i) => { s += tulip(1.06 + i * 0.26, 2.17, h, c, l); });
    return svg('park', 'A park', s);
  }

  function svg(name, label, body) {
    // Clip to the frame so soft blurs never spill past the picture's edge.
    return `<svg class="room room-${name}" viewBox="0 0 1000 750" overflow="hidden" role="img" aria-label="${label}">${defs}
      <clipPath id="rm-frame-${name}"><rect width="1000" height="750"/></clipPath><g clip-path="url(#rm-frame-${name})">${body}${finish}</g></svg>`;
  }

  // One of each group, for labels.
  const one = {
    chairs: 'chair', mugs: 'mug', apples: 'apple', plants: 'herb pot', kettles: 'kettle',
    blocks: 'block', books: 'book', cushions: 'cushion', pictures: 'picture', lamps: 'lamp',
    shoes: 'shoe', stars: 'star', drawers: 'drawer', pillows: 'pillow',
    ducks: 'duck', flowers: 'tulip', trees: 'tree', benches: 'bench', slides: 'slide',
    jars: 'jar of jam', lemons: 'lemon', loaves: 'loaf', baskets: 'basket', pumpkins: 'pumpkin',
  };

  const places = [
    { id: 'kitchen', name: 'Kitchen', draw: kitchen },
    { id: 'livingRoom', name: 'Living room', draw: livingRoom },
    { id: 'bedroom', name: 'Bedroom', draw: bedroom },
    { id: 'park', name: 'Park', draw: park },
    { id: 'store', name: 'Store', draw: store },
  ];

  return { kitchen, livingRoom, bedroom, park, store, places, one, names: places.map(place => place.id) };
})();
