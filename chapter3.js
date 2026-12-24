/* Chapter 3, Numbers from Zero to Five: 3.1, 3.2, 3.5, 3.6, 3.7 and 3.8 on screen, and the direction cards
   for 3.3 and 3.4. The frame activity here (frameGame) also serves 4.4 and 4.7.
   Nothing in the play area shows a numeral. */
(() => {
  const { registry, countButton, countable, board, draggable, block, surface, fit, wait } = TKActivities;
  const { GAP, makeScene, watchSize, bottomButton, seeded } = TKParts;

  // --- The five-frame and ten-frame (3.5, 3.6, 3.7; 4.4, 4.7) ---

  // Blocks fill the frame from the left with no gaps, as on page 44.
  // opts.size        5 or 10 boxes
  // opts.tray        a walnut tray of the other blocks, so she can fill or empty the frame
  // opts.cover       'all' covers the whole frame; 'five' covers the first five (4.4)
  // opts.closed      the cover starts closed, and closes again whenever the amount changes
  // opts.count       a Count with me button
  // opts.fillCheck   the frame glows when every box is full (3.7, 4.7)
  // opts.peekMs      the peek lengths the adult steps through with Peek length
  function frameGame(stage, kit, opts) {
    const { size = 5, tray = false, cover = '', closed = false, count = false, fillCheck = false, peekMs = [1000] } = opts;
    const el = makeScene(stage, `frame-game frame-game-${size}`);
    const area = board(el);
    const card = TKFrames.frame(size);
    el.append(card);
    const traySurface = tray ? surface(el, 'block-tray') : null;
    // Covers: 'all' covers the whole frame (peek-a-boo), 'five' only the first five (4.4).
    const covers = {};
    const state = {};
    cover.split('+').filter(Boolean).forEach(kind => {
      const c = TKFrames.cover(kind === 'five' ? 'cover-five' : 'cover-all');
      covers[kind] = c;
      state[kind] = false;
      el.append(c);
      c.addEventListener('click', () => {
        kit.sound.unlock();
        peekRun += 1;
        setCover(kind, !state[kind], 'tap');
        kit.sound.tap();
      });
    });
    const button = count ? bottomButton(el, countButton()) : null;
    let cell = 80;
    let blocks = [];
    let peekIndex = 0;
    let peekRun = 0;
    const covered = () => Object.values(state).some(Boolean);

    const onFrame = () => blocks.filter(b => b.zone === 'frame').sort((a, b) => a.cell - b.cell);
    const inTray = () => blocks.filter(b => b.zone === 'tray').sort((a, b) => a.slot - b.slot);

    function placeFrame(piece, i) {
      piece.cell = i;
      const { fx, fy } = TKFrames.cellAt(size, i);
      area.place(piece, 'frame', fx, fy);
    }
    function placeTray(piece, i) {
      piece.slot = i;
      const perRow = 5;
      const rows = Math.ceil(size / perRow);
      area.place(piece, 'tray', ((i % perRow) + 0.5) / perRow, (Math.floor(i / perRow) + 0.5) / rows);
    }
    // No gaps: the frame's blocks slide left, and the tray's blocks close up.
    function pack() {
      onFrame().forEach((b, i) => placeFrame(b, i));
      inTray().forEach((b, i) => placeTray(b, i));
      card.classList.toggle('full', fillCheck && onFrame().length === size);
    }

    function layout() {
      const W = el.clientWidth;
      const bh = button ? button.offsetHeight + GAP : 0;
      const rows = TKFrames.rowsOf(size);
      const trayRows = tray ? rows : 0;
      const H = el.clientHeight - bh;
      const heightUnits = rows * 1.06 + 0.2 + (tray ? trayRows * 0.95 + 0.25 + 0.4 : 0);
      cell = Math.floor(Math.min((W * 0.94) / 5.2, (H - GAP * 1.5) / heightUnits, 170));
      const fb = TKFrames.frameBox(size, cell);
      const total = fb.h + (tray ? GAP * 1.5 + trayRows * cell * 0.95 + cell * 0.25 : 0);
      const top = Math.max(0, (H - total) / 2);
      const left = (W - fb.w) / 2;
      area.zones.frame = { x: left, y: top, w: fb.w, h: fb.h };
      fit(card, area.zones.frame);
      card.style.setProperty('--cell', cell + 'px');
      if (tray) {
        const tw = Math.min(W, cell * 5 + cell * 0.4);
        const th = trayRows * cell * 0.95 + cell * 0.25;
        const tz = { x: (W - tw) / 2, y: top + fb.h + GAP * 1.5, w: tw, h: th };
        fit(traySurface, tz);
        area.zones.tray = { x: tz.x + cell * 0.2, y: tz.y + cell * 0.12, w: tw - cell * 0.4, h: th - cell * 0.24 };
      }
      if (covers.all) fit(covers.all, { x: left - 5, y: top - 5, w: fb.w + 10, h: fb.h + 10 });
      // The first five of a ten-frame are its top row, down to the thick line.
      if (covers.five) fit(covers.five, { x: left - 4, y: top - 4, w: fb.w + 8, h: cell * 1.16 + 6 });
      area.block = Math.round(cell * 0.74);
      area.relayout();
    }

    function setCover(kind, on, why) {
      if (!covers[kind]) return;
      state[kind] = on;
      covers[kind].classList.toggle('lifted', !on);
      if (covers.all) el.dataset.covered = state.all ? 'yes' : 'no';
      if (covers.five) el.dataset.five = state.five ? 'yes' : 'no';
      kit.log({ event: on ? 'cover' : 'lift', kind, why });
    }

    function build(n) {
      kit.countAlong.cancel();
      peekRun += 1;
      el.classList.remove('counting', 'all-lit');
      blocks.forEach(b => area.remove(b));
      blocks = Array.from({ length: tray ? size : n }, (_, i) => {
        const piece = { el: block(), size: () => ({ w: area.block, h: area.block }) };
        area.add(piece);
        if (tray) {
          piece.el.classList.add('movable');
          draggable(piece, el, kit, {
            can: () => !covered(),
            pick: () => { kit.countAlong.cancel(); el.classList.remove('counting', 'all-lit'); },
            drop(p, point, cancelled) {
              const toFrame = !cancelled && area.inside(point, area.zones.frame, cell * 0.3);
              if (toFrame && p.zone !== 'frame') {
                p.zone = 'frame';
                p.cell = 99;
                kit.sound.tap();
              } else if (!toFrame && p.zone === 'frame') {
                p.zone = 'tray';
                p.slot = 99;
              }
              pack();
              const onIt = onFrame().length;
              kit.log({ event: 'frame', count: onIt, full: onIt === size });
            },
          });
        } else {
          piece.el.classList.add('fixed');
        }
        if (i < n) placeFrame(piece, i); else placeTray(piece, i - n);
        return piece;
      });
      pack();
      el.dataset.blocks = n;
      if (covers.all) setCover('all', closed, 'amount');
      if (covers.five) setCover('five', false, 'amount');
      kit.log({ event: 'frame-set', count: n });
    }

    // Peek: the whole frame shows for a moment, then the cover comes back.
    async function peek() {
      if (!covers.all) return;
      const id = ++peekRun;
      const ms = peekMs[peekIndex % peekMs.length];
      if (covers.five) setCover('five', false, 'peek');
      setCover('all', true, 'peek');
      await wait(260);
      if (id !== peekRun) return;
      setCover('all', false, 'peek');
      kit.log({ event: 'peek', ms });
      await wait(ms);
      if (id !== peekRun) return;
      setCover('all', true, 'peek');
    }

    // With no tray (3.6), a tap on the open frame puts the cover back.
    card.addEventListener('click', () => {
      if (closed && covers.all && !state.all) {
        peekRun += 1;
        setCover('all', true, 'tap');
      }
    });
    if (button) {
      button.addEventListener('click', () => {
        if (el.classList.contains('counting')) return;
        kit.sound.unlock();
        kit.countAlong(el, onFrame().map(b => b.el));
      });
    }
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: build,
      action(id) {
        if (id === 'peek') peek();
        if (id === 'cover5') {
          peekRun += 1;
          if (covers.all) setCover('all', false, 'cover five');
          setCover('five', !state.five, 'button');
        }
        if (id === 'length') {
          peekIndex += 1;
          const ms = peekMs[peekIndex % peekMs.length];
          const label = document.querySelector('[data-action="length"]');
          if (label) label.textContent = `Peek length ${ms / 1000} s`;
          kit.log({ event: 'peek-length', ms });
        }
      },
      again() { build(+el.dataset.blocks || 0); },
      destroy() {
        kit.countAlong.cancel();
        peekRun += 1;
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 3.2 Hide the Toys ---

  // Five toys in a line, and a blanket with a lump for each toy under it. Tapping a toy in the line hides
  // it; tapping the blanket lifts it to check, and a tap on a toy under the lifted blanket brings it back.
  function hideToys(stage, kit) {
    TKSmall.install();
    TKToys.install();
    const el = makeScene(stage, 'hide-toys');
    const blanket = document.createElement('button');
    blanket.type = 'button';
    blanket.className = 'blanket';
    blanket.setAttribute('aria-label', 'blanket');
    el.append(blanket);
    let lifted = false;
    let scattered = false;
    let round = 0;
    let spots = [];
    let t = 100;
    let boxes = {};

    const toys = Array.from({ length: 5 }, (_, i) => {
      const toy = document.createElement('button');
      toy.type = 'button';
      toy.className = 'toy';
      toy.setAttribute('aria-label', TKToys.names[i]);
      toy.innerHTML = TKToys.svg(i);
      toy.index = i;
      toy.hidden5 = false;
      toy.addEventListener('click', () => {
        kit.sound.unlock();
        if (!toy.hidden5) {
          toy.hidden5 = true;
          lifted = false;
          kit.log({ event: 'hide', count: hiddenCount() });
        } else if (lifted) {
          toy.hidden5 = false;
          kit.log({ event: 'unhide', count: hiddenCount() });
        } else {
          return;
        }
        kit.sound.tap();
        render();
      });
      el.append(toy);
      return toy;
    });
    const hiddenCount = () => toys.filter(toy => toy.hidden5).length;

    blanket.addEventListener('click', () => {
      kit.sound.unlock();
      lifted = !lifted;
      kit.sound.tap();
      kit.log({ event: lifted ? 'lift' : 'cover', hidden: hiddenCount() });
      render();
    });

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      t = Math.floor(Math.max(44, Math.min(W / 6.4, H / 3.6, 150)));
      el.style.setProperty('--toy', t + 'px');
      const lineH = Math.min(H * 0.52, t * 2.4);
      boxes.line = { x: 0, y: 0, w: W, h: lineH };
      const bw = Math.min(W * 0.92, t * 6.2);
      const bh = Math.min(H - lineH - GAP, t * 1.7);
      boxes.blanket = { x: (W - bw) / 2, y: lineH + GAP, w: bw, h: bh };
      fit(blanket, boxes.blanket);
      render();
    }

    function render() {
      const n = hiddenCount();
      const b = boxes.blanket;
      if (!b) return;
      blanket.innerHTML = TKFrames.blanket(lifted ? 0 : n, Math.round(b.w), Math.round(b.h));
      blanket.classList.toggle('lifted', lifted);
      el.dataset.hidden = n;
      el.dataset.lifted = lifted ? 'yes' : 'no';
      const showing = toys.filter(toy => !toy.hidden5);
      const W = boxes.line.w;
      showing.forEach((toy, i) => {
        let x;
        let y;
        if (scattered) {
          const s = spots[toy.index];
          x = s.fx * (W - t) + t / 2;
          y = s.fy * (boxes.line.h - t) + t / 2;
        } else {
          x = W / 2 + (i - (showing.length - 1) / 2) * t * 1.14;
          y = boxes.line.h / 2;
        }
        Object.assign(toy.style, { left: x - t / 2 + 'px', top: y - t / 2 + 'px' });
        toy.classList.remove('under');
      });
      // Under the blanket: hidden while it's down, laid out in its place while it's lifted.
      toys.filter(toy => toy.hidden5).forEach((toy, i, under) => {
        const x = b.x + b.w * (0.06 + 0.88 * (i + 0.5) / Math.max(under.length, 1));
        const y = b.y + b.h * 0.55;
        Object.assign(toy.style, { left: x - t / 2 + 'px', top: y - t / 2 + 'px' });
        toy.classList.toggle('under', !lifted);
      });
    }

    function hide(n) {
      round += 1;
      lifted = false;
      toys.forEach(toy => { toy.hidden5 = false; });
      // Which toys hide changes each round, so she can't learn the places.
      const r = seeded(round * 11 + n);
      const order = toys.map(toy => ({ toy, k: r() })).sort((a, b) => a.k - b.k).map(o => o.toy);
      order.slice(0, n).forEach(toy => { toy.hidden5 = true; });
      render();
      kit.log({ event: 'hidden', count: n });
    }

    function scatterToys() {
      scattered = true;
      const r = seeded(round * 3 + 1);
      spots = TKParts.scatter(5, boxes.line.w, boxes.line.h, t * 1.05, r, t * 1.1)
        .map(s => ({ fx: (s.fx * boxes.line.w - t / 2) / Math.max(1, boxes.line.w - t), fy: (s.fy * boxes.line.h - t / 2) / Math.max(1, boxes.line.h - t) }));
      render();
      kit.log({ event: 'scatter' });
    }

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: hide,
      action: scatterToys,
      again() {
        scattered = false;
        lifted = false;
        toys.forEach(toy => { toy.hidden5 = false; });
        render();
      },
      destroy() {
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 3.8 Hidden Handfuls ---

  // Five blocks in a row. Hide splits them onto two linen mats, as the adult chose, and a hand comes down
  // over each. A tap on a hand lifts it to show its blocks, and another tap puts it back. Blocks on an
  // uncovered mat can go onto the five-frame below, which helps her see the empty boxes.
  function handfuls(stage, kit) {
    const el = makeScene(stage, 'handfuls');
    const area = board(el);
    const frameCard = TKFrames.frame(5);
    el.append(frameCard);
    const hands = ['left', 'right'].map(side => {
      const mat = surface(el, `hand-mat mat-${side}`);
      const hand = document.createElement('button');
      hand.type = 'button';
      hand.className = `hand hand-${side}`;
      hand.setAttribute('aria-label', `${side} hand`);
      hand.innerHTML = TKFrames.hand(side);
      hand.side = side;
      hand.mat = mat;
      hand.open = true;
      hand.addEventListener('click', () => {
        kit.sound.unlock();
        hand.open = !hand.open;
        kit.sound.tap();
        kit.log({ event: hand.open ? 'open' : 'close', hand: side, count: hand.holding().length });
        render();
      });
      hand.holding = () => blocks.filter(b => b.zone === side);
      el.append(hand);
      return hand;
    });
    let blocks = [];
    let split = 3;
    let boxes = {};

    function render() {
      hands.forEach(hand => {
        hand.classList.toggle('lifted', hand.open);
        hand.dataset.open = hand.open ? 'yes' : 'no';
        const box = hand.open ? boxes[`${hand.side}-up`] : boxes[`${hand.side}-down`];
        if (box) fit(hand, box);
        // Blocks on a mat sit in a little cluster, as they would after leaving a hand.
        hand.holding().sort((a, b) => a.order - b.order).forEach((b, i) => {
          b.el.classList.toggle('held', !hand.open);
          area.place(b, hand.side, [0.3, 0.7, 0.5, 0.3, 0.7][i], [0.32, 0.32, 0.68, 0.68, 0.68][i] - (i > 2 ? 0 : 0));
        });
      });
      blocks.filter(b => b.zone !== 'left' && b.zone !== 'right').forEach(b => b.el.classList.remove('held'));
      blocks.filter(b => b.zone === 'row').sort((a, b) => a.order - b.order).forEach((b, i) => area.place(b, 'row', (i + 0.5) / 5, 0.5));
      blocks.filter(b => b.zone === 'frame').sort((a, b) => a.order - b.order).forEach((b, i) => {
        const { fx, fy } = TKFrames.cellAt(5, i);
        area.place(b, 'frame', fx, fy);
      });
      el.dataset.left = hands[0].holding().length;
      el.dataset.right = hands[1].holding().length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      // Height, from the top: room for a lifted hand, the mats, the row of blocks, the five-frame.
      const matW = Math.min(W * 0.42, 300, H * 0.3 / 0.8);
      const matH = matW * 0.8;
      const handW = matW * 0.92;
      const handH = handW * 1.1;
      const lift = handH * 0.5;
      const cell = Math.floor(Math.min(W * 0.9 / 5.2, H * 0.15, 100));
      const size = Math.round(Math.min(matW * 0.28, cell * 0.74));
      area.block = size;
      const fb = TKFrames.frameBox(5, cell);
      const used = lift + matH + GAP + size * 1.4 + GAP + fb.h;
      const top = Math.max(0, (H - used) / 2) + lift;
      const gapX = Math.max(GAP, (W - matW * 2) / 3);
      hands.forEach((hand, i) => {
        const mat = { x: gapX + i * (matW + gapX), y: top, w: matW, h: matH };
        fit(hand.mat, mat);
        area.zones[hand.side] = { x: mat.x + matW * 0.08, y: mat.y + matH * 0.08, w: matW * 0.84, h: matH * 0.84 };
        const cx = mat.x + matW / 2;
        boxes[`${hand.side}-down`] = { x: cx - handW / 2, y: mat.y + matH * 0.55 - handH * 0.58, w: handW, h: handH };
        boxes[`${hand.side}-up`] = { x: cx - handW * 0.4, y: mat.y - lift - handH * 0.4, w: handW * 0.8, h: handH * 0.8 };
      });
      area.zones.row = { x: (W - size * 6.5) / 2, y: top + matH + GAP, w: size * 6.5, h: size * 1.4 };
      area.zones.frame = { x: (W - fb.w) / 2, y: top + matH + GAP * 2 + size * 1.4, w: fb.w, h: fb.h };
      fit(frameCard, area.zones.frame);
      frameCard.style.setProperty('--cell', cell + 'px');
      render();
      area.relayout();
    }

    function nearestZone(point) {
      const open = hands.filter(h => h.open).map(h => h.side);
      return area.zoneAt(point, [...open, 'frame', 'row'], area.block * 0.4);
    }

    function build(n) {
      split = n;
      blocks.forEach(b => area.remove(b));
      hands.forEach(h => { h.open = true; });
      blocks = Array.from({ length: 5 }, (_, i) => {
        const piece = { el: block(), order: i, zone: 'row', size: () => ({ w: area.block, h: area.block }) };
        piece.el.classList.add('movable');
        area.add(piece);
        area.place(piece, 'row', (i + 0.5) / 5, 0.5);
        draggable(piece, el, kit, {
          can: p => !p.el.classList.contains('held'),
          drop(p, point, cancelled) {
            const zone = cancelled ? null : nearestZone(point);
            if (zone && zone !== p.zone) {
              p.zone = zone;
              p.order = Date.now();
              kit.sound.tap();
              kit.log({ event: 'move', to: zone });
            }
            render();
          },
        });
        return piece;
      });
      render();
      kit.log({ event: 'handful-set', split: n });
    }

    // Hide: blocks still in the row (or on the frame) go onto the mats, the adult's split when all five
    // are in the row, otherwise onto the right mat; then both hands come down.
    function hide() {
      const loose = blocks.filter(b => b.zone === 'row' || b.zone === 'frame').sort((a, b) => a.order - b.order);
      if (loose.length === 5) {
        loose.forEach((b, i) => { b.zone = i < split ? 'left' : 'right'; });
      } else {
        loose.forEach(b => { b.zone = 'right'; });
      }
      hands.forEach(h => { h.open = false; });
      kit.sound.tap();
      kit.log({ event: 'hide', left: hands[0].holding().length, right: hands[1].holding().length });
      render();
    }

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: build,
      action: hide,
      again() { build(split); },
      destroy() {
        observer.disconnect();
        el.remove();
      },
    };
  }

  const fivePeek = [1000, 1500, 2000, 700];
  TKParts.frameGame = frameGame;
  TKParts.handfuls = handfuls;

  Object.assign(registry, {
    '3.1': {
      amounts: registry['1.5'].amounts,
      mount: (stage, kit) => registry['1.5'].mount(stage, kit),
    },
    '3.2': {
      amounts: { label: 'Hidden', min: 0, max: 5, sequence: [1, 2, 4, 3, 5, 0] },
      actions: [{ id: 'scatter', label: 'Scatter' }],
      mount: hideToys,
    },
    '3.3': { icon: 'fingers' },
    '3.4': { icon: 'fingers' },
    '3.5': {
      amounts: { label: 'Blocks', min: 0, max: 5, sequence: [3, 0, 1, 2, 4, 5] },
      mount: (stage, kit) => frameGame(stage, kit, { size: 5, tray: true, count: true }),
    },
    '3.6': {
      amounts: { label: 'Blocks', min: 0, max: 5, sequence: [1, 3, 5, 2, 4, 0] },
      actions: [{ id: 'peek', label: 'Peek' }, { id: 'length', label: 'Peek length 1 s' }],
      mount: (stage, kit) => frameGame(stage, kit, { size: 5, cover: 'all', closed: true, peekMs: fivePeek }),
    },
    '3.7': {
      amounts: { label: 'Blocks', min: 0, max: 5, sequence: [4, 2, 3, 1, 5, 0] },
      actions: [{ id: 'peek', label: 'Peek' }],
      mount: (stage, kit) => frameGame(stage, kit, { size: 5, tray: true, cover: 'all', fillCheck: true, peekMs: [1000] }),
    },
    '3.8': {
      amounts: { label: 'Left hand', min: 0, max: 5, sequence: [3, 1, 4, 2, 5, 0] },
      actions: [{ id: 'hide', label: 'Hide' }],
      mount: handfuls,
    },
  });
})();
