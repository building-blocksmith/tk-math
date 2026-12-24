/* Shared parts for Chapters 2 to 7: scene helpers, scattering, reading order, the brief glow a touch
   leaves, and pieces drawn as SVG. The frames, cover card, coin, hands, cards and dice that later
   chapters share are added here as they are first needed. */
const TKParts = (() => {
  const GAP = 16;

  function makeScene(stage, className) {
    const el = document.createElement('div');
    el.className = 'scene ' + className;
    stage.append(el);
    return el;
  }

  function watchSize(el, layout) {
    const observer = new ResizeObserver(() => { if (el.clientWidth) layout(); });
    observer.observe(el);
    return observer;
  }

  // The child's button, centered at the bottom of the scene.
  function bottomButton(el, button) {
    button.classList.add('bottom-button');
    el.append(button);
    return button;
  }

  // A child's button with a word on it, such as Peek or Flip.
  function childButton(label, className = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `child-button ${className}`.trim();
    button.innerHTML = `<span class="child-label">${label}</span>`;
    return button;
  }

  // A small random that comes out the same for the same seed.
  function seeded(seed) {
    let s = Math.abs(Math.floor(seed) * 9301 + 49297) % 233280 || 1;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  // n spots in a w by h box, as fractions, with centers at least `apart` pixels from each other and
  // `size` / 2 from the edges. Asks for less room if they won't fit.
  function scatter(n, w, h, size, rand = Math.random, apart = size * 1.3) {
    for (let room = apart; room > size * 0.6; room *= 0.92) {
      for (let attempt = 0; attempt < 30; attempt += 1) {
        const spots = [];
        let tries = 0;
        while (spots.length < n && tries < 600) {
          tries += 1;
          const x = size / 2 + rand() * Math.max(1, w - size);
          const y = size / 2 + rand() * Math.max(1, h - size);
          if (spots.every(s => Math.hypot(s.x - x, s.y - y) >= room)) spots.push({ x, y });
        }
        if (spots.length === n) return spots.map(s => ({ fx: s.x / w, fy: s.y / h }));
      }
    }
    return Array.from({ length: n }, (_, i) => ({ fx: (i + 0.5) / n, fy: 0.5 }));
  }

  // Reading order: top row first, left to right, the way the script suggests she count ("start in a
  // corner and go across"). Things within `band` of each other's height share a row.
  function readingOrder(items, point, band) {
    const placed = items.map(item => ({ item, ...point(item) })).sort((a, b) => a.y - b.y);
    const rows = [];
    placed.forEach(p => {
      const row = rows.find(r => Math.abs(r.y - p.y) < band);
      if (row) row.members.push(p); else rows.push({ y: p.y, members: [p] });
    });
    return rows.flatMap(row => row.members.sort((a, b) => a.x - b.x).map(p => p.item));
  }

  // A touch leaves a brief glow that fades, so nothing stays marked (2.5, 2.6).
  function touchGlow(el, kit, scene, label) {
    el.addEventListener('pointerdown', event => {
      if (scene.classList.contains('counting')) return;
      event.preventDefault();
      kit.sound.unlock();
      el.classList.remove('touched');
      void el.getBoundingClientRect();
      el.classList.add('touched');
      kit.sound.tap();
      kit.log({ event: 'touch', label });
      clearTimeout(el.tkFade);
      el.tkFade = setTimeout(() => el.classList.remove('touched'), 650);
    });
  }

  // A piece drawn as SVG: a penny, a crayon, a card.
  function svgPiece(html, label, className = '') {
    const el = document.createElement('div');
    el.className = `piece ${className}`.trim();
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label);
    el.innerHTML = html;
    return el;
  }

  // Place a drawn surface (an SVG string) into a box of the scene.
  function backdrop(scene, html, className) {
    const el = document.createElement('div');
    el.className = `backdrop ${className}`;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
    scene.prepend(el);
    return el;
  }

  return { GAP, makeScene, watchSize, bottomButton, childButton, seeded, scatter, readingOrder, touchGlow, svgPiece, backdrop };
})();
