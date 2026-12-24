/* Chapter 1 after 1.1: 1.2, 1.5, 1.6, 1.7, 1.8 and 1.10 on screen, and the direction cards for 1.3, 1.4,
   1.9 and 1.11. Each adds itself to TKActivities.registry.
   Nothing in the play area shows a numeral. */
(() => {
  const { registry, countButton, countable, board, draggable, block, surface, fit, wait } = TKActivities;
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

  // The child's button sits centered at the bottom of the scene.
  function bottomButton(el, button) {
    button.classList.add('bottom-button');
    el.append(button);
    return button;
  }

  function checkButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'child-button check-button';
    button.innerHTML = '<span class="check-icon" aria-hidden="true"></span><span class="child-label">Check</span>';
    return button;
  }

  const byX = (a, b) => a.fx - b.fx || a.fy - b.fy;

  // --- 1.2 Count Toys in Different Arrangements: the same toys in a line, spread out, or bunched up ---

  // Spread out: corners and the middle, far enough apart that no toy covers another. Middle first, so
  // fewer toys still look scattered.
  const spreadAt = [[0.5, 0.55], [0.05, 0.1], [0.95, 0.05], [0.08, 0.95], [0.92, 0.9]];
  // Bunched up: touching, in toy widths from the middle.
  const bunchAt = [[0, -0.5], [-1, -0.5], [1, -0.5], [-0.5, 0.5], [0.5, 0.5]];

  function toyField(stage, kit) {
    const el = makeScene(stage, 'toy-field');
    const button = bottomButton(el, countButton());
    let toys = [];
    let arrangement = 'line';

    function layout() {
      const W = el.clientWidth;
      const field = el.clientHeight - button.offsetHeight - GAP * 1.5;
      const n = toys.length;
      const t = Math.floor(Math.max(36, Math.min(W / 5.8, field / 2.6, 150)));
      el.style.setProperty('--toy', t + 'px');
      toys.forEach((toy, i) => {
        let x;
        let y;
        if (arrangement === 'line') {
          x = W / 2 + (i - (n - 1) / 2) * t * 1.14;
          y = field / 2;
        } else if (arrangement === 'spread') {
          const [fx, fy] = spreadAt[i];
          x = t / 2 + fx * (W - t);
          y = t / 2 + fy * (field - t);
        } else {
          const [ox, oy] = bunchAt[i];
          x = W / 2 + ox * t * 1.02;
          y = field / 2 + oy * t * 1.02;
        }
        toy.style.left = (x - t / 2) + 'px';
        toy.style.top = (y - t / 2) + 'px';
      });
    }

    function clearMarks() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      toys.forEach(toy => toy.classList.remove('counted', 'lit', 'now'));
    }

    function arrange(to) {
      clearMarks();
      arrangement = to;
      el.dataset.arrangement = to;
      layout();
      kit.log({ event: 'arrange', to });
    }

    function build(n) {
      clearMarks();
      toys.forEach(toy => toy.remove());
      toys = Array.from({ length: n }, (_, i) => {
        const toy = countable(el, kit, TKToys.names[i], TKToys.svg(i), i);
        el.append(toy);
        return toy;
      });
      arrangement = 'line';
      el.dataset.arrangement = 'line';
      // New toys appear in place, then move smoothly from then on.
      el.classList.add('placing');
      layout();
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('placing')));
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, toys);
    });
    const observer = watchSize(el, layout);
    return {
      setAmount: build,
      action: id => arrange(id === 'spread' ? 'spread' : 'bunch'),
      again: () => arrange('line'),
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- A tray of blocks she drags onto a mat (1.6 and 1.10) ---

  function blockTray(el, area, kit, { onPick = () => {}, onDrop = () => {}, can = () => true, matZone }) {
    const blocks = Array.from({ length: 5 }, (_, slot) => {
      const piece = { el: block(), slot, size: () => ({ w: area.block, h: area.block }) };
      piece.el.classList.add('movable');
      area.add(piece);
      area.place(piece, 'tray', (slot + 0.5) / 5, 0.5);
      draggable(piece, el, kit, {
        can,
        pick: onPick,
        drop(p, center, cancelled) {
          if (!cancelled && area.inside(center, area.zones[matZone], area.block * 0.3)) {
            const { fx, fy } = area.fraction(center, matZone, p);
            area.place(p, matZone, fx, fy);
            kit.sound.tap();
            kit.log({ event: 'place', slot: p.slot, zone: matZone });
          } else {
            area.place(p, 'tray', (p.slot + 0.5) / 5, 0.5);
            kit.log({ event: 'return', slot: p.slot });
          }
          onDrop(p);
        },
      });
      return piece;
    });
    return {
      blocks,
      onMat: () => blocks.filter(piece => piece.zone === matZone).sort(byX),
      home() { blocks.forEach(piece => area.place(piece, 'tray', (piece.slot + 0.5) / 5, 0.5)); },
    };
  }

  // --- 1.6 Match My Mat ---

  // My mat's arrangements for each amount, as fractions of the mat. Each amount has two, used in turn.
  const arrangements = {
    0: [[]],
    1: [[[0.5, 0.5]], [[0.3, 0.68]]],
    2: [[[0.3, 0.5], [0.7, 0.5]], [[0.5, 0.25], [0.5, 0.75]]],
    3: [[[0.22, 0.22], [0.5, 0.5], [0.78, 0.78]], [[0.5, 0.25], [0.25, 0.75], [0.75, 0.75]]],
    4: [[[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]], [[0.22, 0.2], [0.22, 0.5], [0.22, 0.8], [0.52, 0.8]]],
    5: [[[0.22, 0.22], [0.78, 0.22], [0.5, 0.5], [0.22, 0.78], [0.78, 0.78]],
      [[0.16, 0.36], [0.39, 0.36], [0.62, 0.36], [0.85, 0.36], [0.5, 0.72]]],
  };

  function matchMat(stage, kit) {
    const el = makeScene(stage, 'match-mat');
    const area = board(el);
    const mineMat = surface(el, 'mini-mat mine');
    const hersMat = surface(el, 'mini-mat hers');
    const traySurface = surface(el, 'block-tray');
    const button = checkButton();
    el.append(button);
    const turns = {};
    let mine = [];
    let run = 0;

    function clearMatches() {
      run += 1;
      el.classList.remove('counting');
      el.querySelectorAll('.matched').forEach(piece => piece.classList.remove('matched', 'now'));
      mineMat.classList.remove('match');
      hersMat.classList.remove('match');
    }

    const tray = blockTray(el, area, kit, { matZone: 'hers', onPick: clearMatches });

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const bh = button.offsetHeight;
      const mat = Math.floor(Math.min((W - GAP) / 2, H - GAP - bh, (H - GAP) / 1.28));
      area.block = Math.floor(mat * 0.19);
      const trayH = Math.round(area.block * 1.4);
      const band = Math.max(bh, trayH);
      const top = Math.max(0, (H - (mat + GAP + band)) / 2);
      const left = (W - (mat * 2 + GAP)) / 2;
      area.zones.mine = { x: left, y: top, w: mat, h: mat };
      area.zones.hers = { x: left + mat + GAP, y: top, w: mat, h: mat };
      const trayW = Math.round(area.block * 6.4);
      const trayX = Math.min(W - trayW, left + mat * 1.5 + GAP - trayW / 2);
      const trayY = top + mat + GAP + (band - trayH) / 2;
      fit(mineMat, area.zones.mine);
      fit(hersMat, area.zones.hers);
      fit(traySurface, { x: trayX, y: trayY, w: trayW, h: trayH });
      area.zones.tray = { x: trayX + area.block * 0.2, y: trayY, w: trayW - area.block * 0.4, h: trayH };
      button.style.left = (left + mat / 2 - button.offsetWidth / 2) + 'px';
      button.style.top = (top + mat + GAP + (band - bh) / 2) + 'px';
      area.relayout();
    }

    function build(n) {
      clearMatches();
      mine.forEach(piece => area.remove(piece));
      const choices = arrangements[n];
      turns[n] = ((turns[n] ?? -1) + 1) % choices.length;
      mine = choices[turns[n]].map(([fx, fy], index) => {
        const piece = { el: block('block on my mat'), size: () => ({ w: area.block, h: area.block }) };
        piece.el.classList.add('fixed');
        area.add(piece);
        area.place(piece, 'mine', fx, fy);
        piece.index = index;
        return piece;
      });
      tray.home();
      el.dataset.mine = n;
      kit.log({ event: 'arrangement', count: n, turn: turns[n] });
    }

    // Check: each of my blocks finds the nearest of hers in the same spot, one pair at a time, and the pair glows.
    async function check() {
      clearMatches();
      const id = run;
      const pace = kit.pace();
      el.classList.add('counting');
      const hers = tray.onMat();
      const free = new Set(hers);
      kit.log({ event: 'check-start', mine: mine.length, hers: hers.length });
      let matched = 0;
      for (const mineBlock of mine) {
        if (!free.size) break;
        const near = [...free].sort((a, b) => (Math.abs(a.fx - mineBlock.fx) + Math.abs(a.fy - mineBlock.fy))
          - (Math.abs(b.fx - mineBlock.fx) + Math.abs(b.fy - mineBlock.fy)))[0];
        free.delete(near);
        el.querySelectorAll('.now').forEach(piece => piece.classList.remove('now'));
        mineBlock.el.classList.add('matched', 'now');
        near.el.classList.add('matched', 'now');
        kit.sound.tap();
        matched += 1;
        kit.log({ event: 'match', index: mineBlock.index });
        await wait(pace * 0.7);
        if (id !== run) return;
      }
      el.querySelectorAll('.now').forEach(piece => piece.classList.remove('now'));
      const same = hers.length === mine.length;
      mineMat.classList.toggle('match', same);
      hersMat.classList.toggle('match', same);
      el.classList.remove('counting');
      kit.log({ event: 'check-end', matched, mine: mine.length, hers: hers.length, same });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      check();
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: build,
      again() {
        clearMatches();
        tray.home();
      },
      destroy() {
        run += 1;
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 1.10 Match Claps to Counters: a block on the mat for each knock ---

  function knockMat(stage, kit) {
    const el = makeScene(stage, 'knock-mat');
    const area = board(el);
    const matSurface = surface(el, 'mini-mat');
    const traySurface = surface(el, 'block-tray');
    const button = bottomButton(el, countButton());
    let knocks = 0;

    const tray = blockTray(el, area, kit, {
      matZone: 'mat',
      onPick: () => { kit.countAlong.cancel(); el.classList.remove('counting', 'all-lit'); },
    });

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const bh = button.offsetHeight;
      area.block = Math.floor(Math.max(30, Math.min(W / 7.2, (H - bh - GAP * 2) / 4.2, 96)));
      const trayH = Math.round(area.block * 1.4);
      const trayW = Math.round(area.block * 6.4);
      const matH = H - bh - trayH - GAP * 2;
      const matW = Math.min(W, matH * 1.7);
      area.zones.mat = { x: (W - matW) / 2, y: 0, w: matW, h: matH };
      const trayX = (W - trayW) / 2;
      const trayY = matH + GAP;
      fit(matSurface, area.zones.mat);
      fit(traySurface, { x: trayX, y: trayY, w: trayW, h: trayH });
      area.zones.tray = { x: trayX + area.block * 0.2, y: trayY, w: trayW - area.block * 0.4, h: trayH };
      area.relayout();
    }

    function knock() {
      kit.sound.unlock();
      kit.sound.knock();
      knocks += 1;
      kit.log({ event: 'knock', knocks });
    }

    function again() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      el.querySelectorAll('.lit').forEach(piece => piece.classList.remove('lit', 'now'));
      tray.home();
      knocks = 0;
      kit.log({ event: 'listen-again' });
    }

    // Count with me plays back the knocks she heard, and each knock lights the next block on the mat.
    // With no knocks heard (the adult clapped instead), it counts the blocks with the wooden tap.
    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const blocks = tray.onMat().map(piece => piece.el);
      if (!knocks && !blocks.length) return;
      kit.countAlong(el, blocks, knocks ? { beats: knocks, sound: 'knock' } : {});
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      action: knock,
      again,
      get knocks() { return knocks; },
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 1.8 Feed the Stuffed Animal ---

  function feedBear(stage, kit) {
    const el = makeScene(stage, 'feed-bear');
    const area = board(el);
    const traySurface = surface(el, 'cookie-tray');
    const plate = document.createElement('div');
    plate.className = 'bear-plate';
    plate.setAttribute('aria-hidden', 'true');
    plate.innerHTML = TKThings.cropped('plate');
    el.append(plate);
    const bear = document.createElement('button');
    bear.type = 'button';
    bear.className = 'toy eater';
    bear.setAttribute('aria-label', 'bear');
    bear.innerHTML = TKThings.svg('bear');
    el.append(bear);
    const button = bottomButton(el, countButton());
    // Spots for cookies on the plate: three at the back, two in front.
    const spots = [[0.2, 0.3], [0.5, 0.3], [0.8, 0.3], [0.35, 0.72], [0.65, 0.72]];
    let sizes = { tray: 60, plate: 40 };
    let eating = 0;

    const cookies = Array.from({ length: 5 }, (_, slot) => {
      const piece = {
        el: document.createElement('div'),
        slot,
        size: zone => {
          const w = zone === 'plate' ? sizes.plate : sizes.tray;
          return { w, h: w / TKThings.aspect('cookie') };
        },
      };
      piece.el.className = 'piece cookie movable';
      piece.el.setAttribute('role', 'img');
      piece.el.setAttribute('aria-label', 'cookie');
      piece.el.innerHTML = TKThings.cropped('cookie');
      area.add(piece);
      area.place(piece, 'tray', (slot + 0.5) / 5, 0.5);
      draggable(piece, el, kit, {
        can: () => !eating,
        pick() {
          kit.countAlong.cancel();
          el.classList.remove('counting', 'all-lit');
        },
        drop(p, center, cancelled) {
          const taken = onPlate().filter(other => other !== p).map(other => `${other.fx},${other.fy}`);
          const free = spots.filter(spot => !taken.includes(spot.join()));
          if (!cancelled && free.length && area.inside(center, area.zones.plate, sizes.plate * 0.4)) {
            const zone = area.zones.plate;
            const at = [(center.x - zone.x) / zone.w, (center.y - zone.y) / zone.h];
            const away = spot => Math.hypot(spot[0] - at[0], (spot[1] - at[1]) * zone.h / zone.w);
            const [fx, fy] = free.sort((a, b) => away(a) - away(b))[0];
            area.place(p, 'plate', fx, fy);
            kit.sound.tap();
            kit.log({ event: 'place', slot: p.slot, zone: 'plate' });
          } else {
            area.place(p, 'tray', (p.slot + 0.5) / 5, 0.5);
            kit.log({ event: 'return', slot: p.slot });
          }
        },
      });
      return piece;
    });
    // Back row first, then the front, each from the left.
    const onPlate = () => cookies.filter(piece => piece.zone === 'plate').sort((a, b) => a.fy - b.fy || a.fx - b.fx);

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const bh = button.offsetHeight;
      sizes.tray = Math.floor(Math.max(44, Math.min(W / 7, 120, (H - bh) / 7)));
      const trayH = Math.round(sizes.tray / TKThings.aspect('cookie') * 2.3);
      const trayW = Math.round(sizes.tray * 6.4);
      const room = H - bh - trayH - GAP * 2;
      const plateRatio = 1 / TKThings.aspect('plate');
      // The bear and his plate share the room above the tray. Cookies on the plate's back rim stand a
      // little above it, so the plate sits that much lower.
      const rise = 0.15;
      const B = Math.floor(Math.min(room / (1 + 1.25 * (plateRatio + rise)), W * 0.5, 300));
      const pw = Math.round(Math.min(B * 1.25, W));
      const ph = pw * plateRatio;
      const top = Math.max(0, (room - B - ph - pw * rise) / 2);
      Object.assign(bear.style, { left: (W - B) / 2 + 'px', top: top + 'px', width: B + 'px', height: B + 'px' });
      fit(plate, { x: (W - pw) / 2, y: top + B + pw * rise, w: pw, h: ph });
      area.zones.plate = { x: (W - pw) / 2, y: top + B, w: pw, h: ph + pw * rise };
      sizes.plate = pw * 0.24;
      // A cookie is the same size on the tray as on the plate.
      sizes.tray = Math.min(sizes.tray, sizes.plate);
      const trayY = room + GAP;
      fit(traySurface, { x: (W - trayW) / 2, y: trayY, w: trayW, h: trayH });
      area.zones.tray = { x: (W - trayW) / 2 + sizes.tray * 0.2, y: trayY, w: trayW - sizes.tray * 0.4, h: trayH };
      area.relayout();
    }

    function home() {
      cookies.forEach(piece => {
        piece.el.classList.remove('eaten', 'lit', 'now');
        area.place(piece, 'tray', (piece.slot + 0.5) / 5, 0.5);
      });
    }

    // Tap the bear and he eats what's on his plate, one cookie at a time. Then the tray fills again.
    async function eat() {
      if (eating || el.classList.contains('counting')) return;
      const meal = onPlate();
      const id = ++eating;
      kit.sound.unlock();
      bear.classList.add('munch');
      for (const [index, piece] of meal.entries()) {
        piece.el.classList.add('eaten');
        kit.sound.tap();
        kit.log({ event: 'eat', index });
        await wait(kit.pace() * 0.55);
        if (id !== eating) return;
      }
      bear.classList.remove('munch');
      kit.log({ event: 'ate', count: meal.length });
      await wait(kit.pace() * 0.9);
      if (id !== eating) return;
      home();
      eating = 0;
      kit.log({ event: 'refill' });
    }

    bear.addEventListener('click', eat);
    button.addEventListener('click', () => {
      if (el.classList.contains('counting') || eating) return;
      kit.sound.unlock();
      const meal = onPlate();
      if (meal.length) kit.countAlong(el, meal.map(piece => piece.el));
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      again() {
        eating = 0;
        bear.classList.remove('munch');
        kit.countAlong.cancel();
        el.classList.remove('counting', 'all-lit');
        home();
      },
      destroy() {
        eating = -1;
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 1.7 Set the Table for a Tea Party ---

  const guestNames = ['bear', 'bunny', 'elephant', 'lamb'];
  // Plates first, then cups, spoons and food. Each sits at its own spot in a guest's place at the table.
  const courses = [
    { name: 'plate', at: [0.5, 0.62], width: 0.62 },
    { name: 'cup', at: [0.84, 0.3], width: 0.32 },
    { name: 'spoon', at: [0.14, 0.42], width: 0.28 },
    { name: 'little cake', at: [0.5, 0.42], width: 0.3 },
  ];
  const tableSvg = `<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
    <rect x="22" y="40" width="16" height="60" rx="5" fill="url(#tk-cherry)"/>
    <rect x="362" y="40" width="16" height="60" rx="5" fill="url(#tk-cherry)"/>
    <rect x="120" y="50" width="14" height="50" rx="5" fill="url(#tk-cherry)"/>
    <rect x="266" y="50" width="14" height="50" rx="5" fill="url(#tk-cherry)"/>
    <path d="M4 29 A196 28 0 0 0 396 29 L396 38 A196 28 0 0 1 4 38 Z" fill="url(#tk-cherry)"/>
    <ellipse cx="200" cy="29" rx="196" ry="28" fill="url(#tk-maple)" stroke="#6b4a31" stroke-opacity="0.3" stroke-width="1.2"
      vector-effect="non-scaling-stroke"/>
  </svg>`;

  function teaParty(stage, kit) {
    const el = makeScene(stage, 'tea-party');
    const area = board(el);
    const table = document.createElement('div');
    table.className = 'tea-table';
    table.innerHTML = tableSvg;
    const traySurface = surface(el, 'block-tray dish-tray');
    const button = bottomButton(el, countButton());
    let guests = [];
    let course = 0;
    let dishes = [];
    let placeW = 100;
    let slotW = 60;
    let trayH = 60;

    function size(piece, zone) {
      const c = courses[piece.course];
      const ratio = TKThings.aspect(c.name);
      // The same size in the cupboard as at the table, so nothing shrinks when she sets it down.
      let w = Math.min(placeW * c.width, (area.zones['place-0']?.h || 100) * 0.62 * ratio);
      if (zone === 'tray') w = Math.min(w, slotW * 0.84, trayH * 0.78 * ratio);
      return { w, h: w / ratio };
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const bh = button.offsetHeight;
      trayH = Math.round(Math.max(48, Math.min(H * 0.16, 110)));
      const room = H - bh - trayH - GAP * 2;
      const tw = Math.min(W, room * 2.6);
      const n = guests.length;
      const g = Math.floor(Math.min(tw / n * 0.9, room * 0.42, 190));
      // The guests sit behind the table, so its top hides their laps.
      const tableH = Math.min(room - g * 0.8, tw * 0.36);
      const top = Math.max(0, (room - g * 0.8 - tableH) / 2);
      const tx = (W - tw) / 2;
      const tableY = top + g * 0.8;
      placeW = tw / n;
      guests.forEach((guest, i) => {
        Object.assign(guest.style, { left: tx + placeW * (i + 0.5) - g / 2 + 'px', top: top + 'px', width: g + 'px', height: g + 'px' });
        area.zones[`place-${i}`] = { x: tx + placeW * i, y: top + g, w: placeW, h: tableY + tableH * 0.56 - top - g };
      });
      fit(table, { x: tx, y: tableY, w: tw, h: tableH });
      const trayW = Math.min(W, trayH * 6);
      slotW = (trayW - trayH * 0.3) / 5;
      fit(traySurface, { x: (W - trayW) / 2, y: room + GAP, w: trayW, h: trayH });
      area.zones.tray = { x: (W - trayW) / 2 + trayH * 0.15, y: room + GAP, w: trayW - trayH * 0.3, h: trayH };
      area.relayout();
    }

    const hasCourse = (guest, index) => dishes.some(d => d.course === index && d.zone === `place-${guest}`);

    function serve(index) {
      course = index;
      el.dataset.course = courses[index].name;
      for (let slot = 0; slot < 5; slot += 1) {
        const piece = { el: document.createElement('div'), slot, course: index, size: zone => size(piece, zone) };
        piece.el.className = 'piece dish movable';
        piece.el.setAttribute('role', 'img');
        piece.el.setAttribute('aria-label', courses[index].name);
        piece.el.innerHTML = TKThings.cropped(courses[index].name);
        dishes.push(piece);
        area.add(piece);
        area.place(piece, 'tray', (slot + 0.5) / 5, 0.5);
        draggable(piece, el, kit, {
          can: p => p.course === course && !p.el.classList.contains('fixed'),
          pick() {
            kit.countAlong.cancel();
            el.classList.remove('counting', 'all-lit');
          },
          drop: place,
        });
      }
    }

    function place(piece, center, cancelled) {
      const zone = cancelled ? null : area.zoneAt(center, guests.map((_, i) => `place-${i}`), 6);
      const guest = zone ? Number(zone.split('-')[1]) : -1;
      const c = courses[piece.course];
      if (zone && (piece.zone === zone || !hasCourse(guest, piece.course))) {
        area.place(piece, zone, c.at[0], c.at[1]);
        kit.sound.tap();
        kit.log({ event: 'set', what: c.name, guest });
        if (guests.every((_, i) => hasCourse(i, piece.course))) finishCourse();
      } else {
        area.place(piece, 'tray', (piece.slot + 0.5) / 5, 0.5);
        kit.log({ event: 'return', what: c.name });
      }
    }

    // Every guest has one: those stay put, the spares go back to the cupboard, and the next things come out.
    async function finishCourse() {
      const done = course;
      dishes.filter(d => d.course === done && d.zone !== 'tray').forEach(d => d.el.classList.add('fixed'));
      kit.log({ event: 'course-done', what: courses[done].name });
      await wait(450);
      if (course !== done || !el.isConnected) return;
      dishes.filter(d => d.course === done && d.zone === 'tray').forEach(d => {
        area.remove(d);
        dishes.splice(dishes.indexOf(d), 1);
      });
      if (done + 1 < courses.length) {
        serve(done + 1);
        kit.log({ event: 'next-course', what: courses[done + 1].name });
      } else {
        course = courses.length;
        guests.forEach(guest => {
          guest.classList.add('hop');
          setTimeout(() => guest.classList.remove('hop'), 420);
        });
        kit.log({ event: 'party-ready' });
      }
    }

    function build(n) {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      guests.forEach(guest => guest.remove());
      dishes.forEach(d => d.el.remove());
      area.pieces.length = 0;
      dishes = [];
      table.remove();
      guests = guestNames.slice(0, n).map((name, i) => {
        const guest = countable(el, kit, name, TKThings.svg(name), i);
        guest.classList.add('guest');
        el.append(guest);
        return guest;
      });
      el.append(table);
      layout();
      serve(0);
      el.dataset.guests = n;
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, guests);
    });
    let guestsNow = 4;
    const observer = watchSize(el, layout);
    return {
      setAmount(n) { guestsNow = n; build(n); },
      again: () => build(guestsNow),
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 1.5 Count Around the House: a kitchen, living room, bedroom, park and store, each with groups of
  // one to five things. She taps a group, and Count with me counts it. ---

  const SVG = 'http://www.w3.org/2000/svg';

  function aroundHouse(stage, kit) {
    const el = makeScene(stage, 'around-house');
    const frame = document.createElement('div');
    frame.className = 'room-frame';
    el.append(frame);
    const button = bottomButton(el, countButton());
    let groups = {};
    let picked = null;

    function show(index) {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      const place = TKRooms.places[index];
      frame.innerHTML = place.draw();
      const svg = frame.querySelector('svg');
      groups = {};
      picked = null;
      const boxes = {};
      svg.querySelectorAll('.item').forEach(item => {
        const name = item.dataset.group;
        const b = item.getBBox();
        item.dataset.cx = b.x + b.width / 2;
        item.dataset.cy = b.y + b.height / 2;
        item.setAttribute('aria-label', TKRooms.one[name] || name);
        (groups[name] ||= []).push(item);
        const box = boxes[name];
        boxes[name] = box
          ? { x0: Math.min(box.x0, b.x), y0: Math.min(box.y0, b.y), x1: Math.max(box.x1, b.x + b.width), y1: Math.max(box.y1, b.y + b.height) }
          : { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height };
      });
      // Count from left to right; things stacked in a column, from the top.
      Object.values(groups).forEach(items => items.sort((a, b) =>
        (Math.abs(a.dataset.cx - b.dataset.cx) < 4 ? a.dataset.cy - b.dataset.cy : a.dataset.cx - b.dataset.cx)));
      // A generous tap area over each group, so small things are easy to pick. Smaller groups sit on top.
      const hits = document.createElementNS(SVG, 'g');
      hits.setAttribute('class', 'hits');
      const pad = 14;
      Object.entries(boxes)
        .sort(([, a], [, b]) => (b.x1 - b.x0) * (b.y1 - b.y0) - (a.x1 - a.x0) * (a.y1 - a.y0))
        .forEach(([name, b]) => {
          const rect = document.createElementNS(SVG, 'rect');
          rect.setAttribute('class', 'hit');
          rect.box = { x0: b.x0 - pad, y0: b.y0 - pad, x1: b.x1 + pad, y1: b.y1 + pad };
          rect.setAttribute('role', 'button');
          rect.setAttribute('aria-label', name);
          rect.dataset.group = name;
          rect.addEventListener('click', () => pick(name));
          hits.append(rect);
        });
      svg.append(hits);
      sizeHits();
      kit.log({ event: 'room', place: place.id, groups: Object.fromEntries(Object.entries(groups).map(([name, items]) => [name, items.length])) });
    }

    // On an iPad or Mac each tap area is at least 48 px each way on screen (72 units on a large iPad), so on
    // a smaller iPad the areas of small groups grow to stay easy to tap. A phone's room is too small for that
    // without the areas covering each other, so there they stay at 72 units.
    function sizeHits() {
      const svg = frame.querySelector('svg');
      if (!svg) return;
      const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const phone = Math.min(innerWidth, innerHeight) < 600;
      const least = Math.max(72, scale && !phone ? 48 / scale : 72);
      svg.querySelectorAll('.hit').forEach(rect => {
        const b = rect.box;
        const w = Math.max(b.x1 - b.x0, least), h = Math.max(b.y1 - b.y0, least);
        rect.setAttribute('x', (b.x0 + b.x1 - w) / 2);
        rect.setAttribute('y', (b.y0 + b.y1 - h) / 2);
        rect.setAttribute('width', w);
        rect.setAttribute('height', h);
      });
    }

    function pick(name) {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      picked = name;
      el.querySelectorAll('.item').forEach(item => item.classList.toggle('picked', item.dataset.group === name));
      kit.sound.tap();
      kit.log({ event: 'pick', group: name, count: groups[name].length });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      if (!picked) { kit.log({ event: 'count-none' }); return; }
      kit.countAlong(el, groups[picked]);
    });

    function layout() {
      const W = el.clientWidth;
      const room = el.clientHeight - button.offsetHeight - GAP;
      const w = Math.min(W, room * 4 / 3);
      const h = w * 0.75;
      fit(frame, { x: (W - w) / 2, y: Math.max(0, (room - h) / 2), w, h });
      sizeHits();
    }

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: show,
      again() {
        kit.countAlong.cancel();
        el.classList.remove('counting', 'all-lit');
        picked = null;
        el.querySelectorAll('.item').forEach(item => item.classList.remove('picked', 'lit', 'now'));
      },
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  Object.assign(registry, {
    '1.2': {
      amounts: { label: 'Toys', min: 1, max: 5, sequence: [5] },
      actions: [{ id: 'spread', label: 'Spread out' }, { id: 'bunch', label: 'Bunch up' }],
      mount: toyField,
    },
    '1.3': { icon: 'fingers' },
    '1.4': { icon: 'fingers' },
    '1.5': {
      amounts: { label: 'Place', min: 0, max: 4, sequence: [0, 1, 2, 3, 4], names: TKRooms.places.map(place => place.name) },
      mount: aroundHouse,
    },
    '1.6': {
      amounts: { label: 'Blocks', min: 0, max: 5, sequence: [4, 2, 5, 3, 1, 0] },
      mount: matchMat,
    },
    '1.7': {
      amounts: { label: 'Guests', min: 1, max: 4, sequence: [4, 3, 2] },
      mount: teaParty,
    },
    '1.8': { mount: feedBear },
    '1.9': { icon: 'fingers' },
    '1.10': {
      actions: [{ id: 'knock', label: 'Knock' }],
      mount: knockMat,
    },
    '1.11': { icon: 'fingers' },
  });
})();
