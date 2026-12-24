/* Chapter 6, Comparing Quantities and Numbers: every activity is on screen. Two sides face each other
   throughout: the bunny and the bear, her pond and mine, her bag and mine. Nothing keeps score; the
   adult and child say who has more. */
(() => {
  const { registry, countButton, board, draggable, block, fit, wait } = TKActivities;
  const { GAP, makeScene, watchSize, bottomButton, seeded, scatter, svgPiece, backdrop } = TKParts;

  function place(el, x, y, w, h) {
    Object.assign(el.style, { left: x - w / 2 + 'px', top: y - h / 2 + 'px', width: w + 'px', height: h + 'px' });
  }

  // A ten-frame card in a box, with `n` fixed blocks filled from the left. Returns the blocks.
  function frameBlocks(el, card, box, n, old = []) {
    old.forEach(b => b.remove());
    const cell = Math.min(box.w / 5.2, box.h / 2.26);
    const fb = TKFrames.frameBox(10, cell);
    const zone = { x: box.x + (box.w - fb.w) / 2, y: box.y + (box.h - fb.h) / 2, w: fb.w, h: fb.h };
    fit(card, zone);
    card.style.setProperty('--cell', cell + 'px');
    const size = cell * 0.74;
    return Array.from({ length: n }, (_, i) => {
      const b = block();
      b.classList.add('fixed');
      const { fx, fy } = TKFrames.cellAt(10, i);
      place(b, zone.x + fx * zone.w, zone.y + fy * zone.h, size, size);
      el.append(b);
      return b;
    });
  }

  // --- 6.1 and 6.2 Compare Cookies ---

  // The bunny and the bear sit behind their plates. Serve heaps cookies on the plates; Line up (6.2) puts
  // them in two even rows, one across from the other. A tap on a plate counts its cookies.
  function compareCookies(stage, kit, pairs, lineUp) {
    TKThings.install();
    const el = makeScene(stage, `compare-cookies${lineUp ? ' line-up-cookies' : ''}`);
    const sides = [['bunny', 0], ['bear', 1]].map(([animal, k]) => {
      const a = document.createElement('div');
      a.className = `animal animal-${animal}`;
      a.setAttribute('role', 'img');
      a.setAttribute('aria-label', animal);
      a.innerHTML = TKThings.svg(animal);
      const plate = document.createElement('button');
      plate.type = 'button';
      plate.className = `cookie-plate plate-${animal}`;
      plate.setAttribute('aria-label', `${animal}'s plate`);
      plate.innerHTML = TKThings.cropped('plate');
      el.append(a, plate);
      const side = { animal, k, a, plate, cookies: [] };
      plate.addEventListener('click', () => {
        if (el.classList.contains('counting') || !side.cookies.length) return;
        kit.sound.unlock();
        kit.countAlong(el, side.cookies);
      });
      return side;
    });
    let pair = pairs[0];
    let served = false;
    let lined = false;
    let geo = null;

    function cookieSpots(side, n) {
      const { plate } = geo[side.k];
      const r = seeded(n * 7 + side.k * 3 + pairs.indexOf(pair) * 11);
      // A heap: rings of cookies from the middle of the plate out, a little jittered.
      return Array.from({ length: n }, (_, i) => {
        const ring = i === 0 ? 0 : i < 7 ? 1 : 2;
        const inRing = i === 0 ? 1 : ring === 1 ? Math.min(6, n - 1) : n - 7;
        const at = ring === 0 ? 0 : (ring === 1 ? i - 1 : i - 7);
        const angle = (at / inRing) * Math.PI * 2 + ring * 0.5 + r() * 0.3;
        const rx = plate.w * [0, 0.2, 0.34][ring];
        const ry = plate.h * [0, 0.16, 0.27][ring];
        return { x: plate.x + plate.w / 2 + Math.cos(angle) * rx, y: plate.y + plate.h * 0.42 + Math.sin(angle) * ry - i * 0.6 };
      });
    }

    function lineSpots(side, n) {
      const { row } = geo;
      const step = Math.min(row.w / 10, geo.cookie * 1.15);
      const y = row.y + (side.k ? row.h * 0.75 : row.h * 0.25);
      return Array.from({ length: n }, (_, i) => ({ x: row.x + row.w / 2 + (i - 4.5) * step, y }));
    }

    function arrange() {
      if (!geo) return;
      sides.forEach(side => {
        const n = side.cookies.length;
        const spots = lined ? lineSpots(side, n) : cookieSpots(side, n);
        // In a line-up, both rows start from the same left edge so each cookie faces one across.
        side.cookies.forEach((c, i) => {
          const s = lined ? { x: geo.row.x + geo.row.w / 2 + (i - 4.5) * Math.min(geo.row.w / 10, geo.cookie * 1.15), y: spots[i].y } : spots[i];
          place(c, s.x, s.y, geo.cookie, geo.cookie * TKThings.aspect('cookie') ** -1);
          c.style.zIndex = lined ? 2 : 2 + i;
        });
      });
      el.dataset.lined = lined ? 'yes' : 'no';
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const colW = W / 2;
      const animal = Math.min(colW * 0.62, H * 0.36, 240);
      const plateW = Math.min(colW * 0.9, animal * 1.5, 340);
      const plateH = plateW * 32 / 96;
      const rowH = lineUp ? Math.min(H * 0.22, 140) : 0;
      const top = Math.max(0, (H - animal - plateH * 1.4 - rowH - GAP) / 2);
      geo = sides.map(side => {
        const cx = colW * (side.k + 0.5);
        place(side.a, cx, top + animal / 2, animal, animal);
        const plate = { x: cx - plateW / 2, y: top + animal * 0.82, w: plateW, h: plateH * 1.4 };
        fit(side.plate, plate);
        return { plate };
      });
      geo.cookie = Math.min(plateW * 0.26, 90);
      geo.row = { x: GAP, y: top + animal * 0.82 + plateH * 1.4 + GAP, w: W - GAP * 2, h: Math.max(rowH, geo.cookie * 1.4) };
      arrange();
    }

    function serve() {
      served = true;
      lined = false;
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      sides.forEach((side, k) => {
        side.cookies.forEach(c => c.remove());
        side.cookies = Array.from({ length: pair[k] }, () => {
          const c = svgPiece(TKThings.cropped('cookie'), 'cookie', 'cookie fixed');
          el.append(c);
          return c;
        });
      });
      el.dataset.bunny = pair[0];
      el.dataset.bear = pair[1];
      arrange();
      kit.sound.tap();
      kit.log({ event: 'serve', bunny: pair[0], bear: pair[1] });
    }

    function clear() {
      served = false;
      lined = false;
      sides.forEach(side => { side.cookies.forEach(c => c.remove()); side.cookies = []; });
      el.dataset.bunny = 0;
      el.dataset.bear = 0;
    }

    const observer = watchSize(el, layout);
    layout();
    clear();
    return {
      setAmount(i) {
        pair = pairs[i];
        if (served) serve(); else clear();
      },
      action(id) {
        if (id === 'serve') serve();
        if (id === 'line-up') {
          lined = !lined;
          arrange();
          kit.log({ event: lined ? 'line-up' : 'heap' });
        }
      },
      again: clear,
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 6.3, 6.4 Fish in the Pond (and 7.4's pond) ---

  // My pond holds the adult's fish; her pond fills from a crate of wooden fish she drags from. A fish
  // dragged out of her pond goes back to the crate. A tap on a pond counts its fish.
  function fishPonds(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'fish-ponds');
    const area = board(el);
    const ponds = ['mine', 'hers'].map(who => {
      const p = document.createElement('button');
      p.type = 'button';
      p.className = `pond pond-${who}`;
      p.setAttribute('aria-label', who === 'mine' ? 'my pond' : 'her pond');
      p.innerHTML = TKStory.pond();
      el.append(p);
      const pond = { who, el: p, fish: [] };
      p.addEventListener('click', () => {
        if (el.classList.contains('counting')) return;
        const fish = pond.fish.map(f => f.el || f);
        if (!fish.length) return;
        kit.sound.unlock();
        kit.countAlong(el, fish);
      });
      return pond;
    });
    const [mine, hers] = ponds;
    const crate = backdrop(el, `<svg viewBox="0 0 200 110" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="104" rx="90" ry="6" fill="url(#sm-shadow)"/>
      <rect x="10" y="30" width="180" height="70" rx="6" fill="url(#sm-walnut)"/>
      <path d="M10 52 H190 M10 76 H190" stroke="#3b2a1c" stroke-opacity="0.35" stroke-width="3"/>
      <rect x="10" y="24" width="180" height="12" rx="4" fill="#7a5536"/></svg>`, 'fish-crate');
    let size = 60;
    let slots = [];
    let loose = null;

    // Ten places in a pond, in a loose oval, so the fish never overlap.
    function pondSlots(box) {
      return Array.from({ length: 10 }, (_, i) => {
        const row = Math.floor(i / 4);
        const inRow = row === 2 ? 2 : 4;
        const col = row === 2 ? i - 8 : i % 4;
        const fx = 0.5 + (col - (inRow - 1) / 2) * 0.2 + (row === 1 ? 0.04 : -0.03);
        const fy = [0.3, 0.52, 0.74][row];
        return { x: box.x + fx * box.w, y: box.y + fy * box.h };
      });
    }

    function placeFish() {
      ponds.forEach(pond => {
        pond.fish.forEach((f, i) => {
          const s = pond.slots[i];
          if (f.el) {
            area.zones[`fish-${pond.who}-${i}`] = { x: s.x - size, y: s.y - size * 0.3, w: size * 2, h: size * 0.6 };
            area.place(f, `fish-${pond.who}-${i}`, 0.5, 0.5);
          } else {
            place(f, s.x, s.y, size, size * 70 / 120);
          }
        });
      });
      el.dataset.mine = mine.fish.length;
      el.dataset.hers = hers.fish.length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const crateH = Math.min(H * 0.2, 110);
      const pondsH = H - crateH - GAP * 3;
      const below = { x: (W - Math.min(W * 0.4, crateH * 1.8)) / 2, y: H - crateH - GAP / 2, w: Math.min(W * 0.4, crateH * 1.8), h: crateH };
      const sideW = Math.min(W * 0.28, 120);
      const options = [
        { ponds: [{ x: GAP, y: GAP, w: W / 2 - GAP * 1.5, h: pondsH }, { x: W / 2 + GAP / 2, y: GAP, w: W / 2 - GAP * 1.5, h: pondsH }], crate: below },
        { ponds: [{ x: GAP, y: 0, w: W - GAP * 2, h: pondsH / 2 }, { x: GAP, y: pondsH / 2 + GAP, w: W - GAP * 2, h: pondsH / 2 }], crate: below },
        // On a small upright phone, the crate can wait beside the two ponds instead of below them.
        { ponds: [{ x: GAP / 2, y: 0, w: W - sideW - GAP * 2, h: (H - GAP) / 2 }, { x: GAP / 2, y: (H - GAP) / 2 + GAP, w: W - sideW - GAP * 2, h: (H - GAP) / 2 }],
          crate: { x: W - sideW - GAP / 2, y: (H - sideW / 1.8) / 2, w: sideW, h: sideW / 1.8 } },
      ];
      // Side by side or stacked, whichever makes the ponds bigger; the crate moves beside them only
      // when the ponds would otherwise be too small for her fish.
      const pondWidth = o => Math.min(o.ponds[0].w, o.ponds[0].h * 1.45);
      const usual = pondWidth(options[1]) > pondWidth(options[0]) + 4 ? options[1] : options[0];
      const best = pondWidth(usual) < 200 && pondWidth(options[2]) > pondWidth(usual) ? options[2] : usual;
      const pondBoxes = best.ponds;
      ponds.forEach((pond, i) => {
        const b = pondBoxes[i];
        const pw = Math.min(b.w, b.h * 1.45);
        const ph = pw / 1.45;
        const box = { x: b.x + (b.w - pw) / 2, y: b.y + (b.h - ph) / 2, w: pw, h: ph };
        fit(pond.el, box);
        pond.box = box;
        pond.slots = pondSlots({ x: box.x + pw * 0.06, y: box.y + ph * 0.04, w: pw * 0.88, h: ph * 0.92 });
        area.zones[`pond-${pond.who}`] = box;
      });
      // A fish is never wider than the space between its spots, so none overlaps another.
      size = Math.min(Math.max(26, Math.min(mine.box.w * 0.17, mine.box.h * 0.36, 120)), mine.box.w * 0.88 * 0.2 * 0.94);
      const crateBox = best.crate;
      fit(crate, crateBox);
      area.zones.crate = { x: crateBox.x, y: crateBox.y, w: crateBox.w, h: crateBox.h * 0.6 };
      if (loose) area.place(loose, 'crate', 0.5, 0.5);
      placeFish();
      area.relayout();
    }

    function newFish() {
      const piece = { el: svgPiece(TKStory.fish('light'), 'fish', 'fish movable'), size: () => ({ w: size, h: size * 70 / 120 }) };
      area.add(piece);
      area.place(piece, 'crate', 0.5, 0.5);
      draggable(piece, el, kit, {
        pick: () => { kit.countAlong.cancel(); el.classList.remove('counting', 'all-lit'); },
        drop(p, point) {
          const inPond = area.inside(point, hers.box, 4);
          const was = hers.fish.indexOf(p);
          if (inPond && was < 0 && hers.fish.length < 10) {
            hers.fish.push(p);
            loose = newFish();
            kit.sound.tap();
          } else if (!inPond && was >= 0) {
            hers.fish.splice(was, 1);
            area.remove(p);
          }
          if (p === loose) area.place(p, 'crate', 0.5, 0.5);
          placeFish();
          kit.log({ event: 'fish', hers: hers.fish.length });
        },
      });
      return piece;
    }

    function setMine(n) {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      mine.fish.forEach(f => f.remove());
      mine.fish = Array.from({ length: n }, () => {
        const f = svgPiece(TKStory.fish('dark'), 'fish', 'fish fixed');
        el.append(f);
        return f;
      });
      placeFish();
      kit.log({ event: 'my-pond', count: n });
    }

    function clearHers() {
      hers.fish.forEach(f => area.remove(f));
      hers.fish = [];
      placeFish();
    }

    const observer = watchSize(el, layout);
    layout();
    loose = newFish();
    return {
      setAmount: setMine,
      again: clearHers,
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 6.5 Who Has More? ---

  // Two paper bags of ten blocks. A tap on a bag takes a handful, and the blocks land on that player's
  // ten-frame. TK.handfulNext sets the next handful, for the browser test.
  function whoHasMore(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'who-has-more');
    let round = 0;
    const sides = ['hers', 'mine'].map((who, k) => {
      const bag = document.createElement('button');
      bag.type = 'button';
      bag.className = `paper-bag bag-${who}`;
      bag.setAttribute('aria-label', who === 'hers' ? 'her bag' : 'my bag');
      bag.innerHTML = TKStory.bag();
      const card = TKFrames.frame(10);
      card.classList.add(`frame-${who}`);
      el.append(card, bag);
      const side = { who, k, bag, card, blocks: [], n: 0 };
      bag.addEventListener('click', () => {
        kit.sound.unlock();
        round += 1;
        const r = seeded(round * 13 + k * 5);
        side.n = window.TK.handfulNext || 2 + Math.floor(r() * 8);
        window.TK.handfulNext = null;
        draw(side);
        kit.sound.tap();
        kit.log({ event: 'handful', who, count: side.n });
      });
      return side;
    });
    let boxes = [];

    function draw(side) {
      side.blocks = frameBlocks(el, side.card, boxes[side.k].frame, side.n, side.blocks);
      side.blocks.forEach((b, i) => { b.style.transitionDelay = `${i * 40}ms`; });
      el.dataset[side.who] = side.n;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const wide = W > H * 1.2;
      boxes = sides.map(side => {
        if (wide) {
          const colW = W / 2 - GAP;
          const x = side.k ? W / 2 + GAP / 2 : GAP / 2;
          const bagH = Math.min(H * 0.4, colW * 0.6);
          return { bag: { x: x + (colW - bagH * 0.8) / 2, y: H * 0.06, w: bagH * 0.8, h: bagH }, frame: { x, y: H * 0.06 + bagH + GAP, w: colW, h: H * 0.9 - bagH - GAP } };
        }
        const rowH = H / 2 - GAP;
        const y = side.k ? H / 2 + GAP / 2 : 0;
        const bagW = Math.min(W * 0.3, rowH * 0.7);
        return { bag: { x: GAP, y: y + (rowH - bagW * 1.25) / 2, w: bagW, h: bagW * 1.25 }, frame: { x: bagW + GAP * 2, y, w: W - bagW - GAP * 3, h: rowH } };
      });
      sides.forEach(side => {
        fit(side.bag, boxes[side.k].bag);
        draw(side);
      });
    }

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      again() { sides.forEach(side => { side.n = 0; draw(side); }); },
      destroy() { observer.disconnect(); el.remove(); },
    };
  }

  // --- 6.6 Dice War ---

  // Two wooden dice. A tap rolls one. Blocks puts matching blocks on two ten-frames below, to compare.
  // TK.rollNext sets the next roll, for the browser test.
  function diceWar(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'dice-war');
    let count = 0;
    let showBlocks = false;
    const sides = ['hers', 'mine'].map((who, k) => {
      const die = document.createElement('button');
      die.type = 'button';
      die.className = `wood-die die-${who}`;
      die.setAttribute('aria-label', who === 'hers' ? 'her die' : 'my die');
      const card = TKFrames.frame(10);
      card.classList.add(`frame-${who}`);
      el.append(card, die);
      const side = { who, k, die, card, n: 0, blocks: [] };
      die.addEventListener('click', async () => {
        if (die.classList.contains('rolling')) return;
        kit.sound.unlock();
        count += 1;
        die.classList.add('rolling');
        for (let i = 0; i < 6; i += 1) {
          die.innerHTML = TKStory.die(1 + ((i * 5 + count + k) % 6));
          await wait(90);
        }
        side.n = window.TK.rollNext || 1 + Math.floor(seeded(count * 17 + k)() * 6);
        window.TK.rollNext = null;
        die.innerHTML = TKStory.die(side.n);
        die.classList.remove('rolling');
        el.dataset[who] = side.n;
        kit.sound.tap();
        kit.log({ event: 'roll', who, n: side.n });
        if (showBlocks) layout();
      });
      die.innerHTML = TKStory.die(k ? 5 : 2);
      return side;
    });

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const dieSize = Math.min(W * 0.28, H * 0.34, 200);
      sides.forEach(side => {
        const cx = W * (side.k ? 0.72 : 0.28);
        place(side.die, cx, H * 0.26, dieSize, dieSize);
        const frame = { x: cx - W * 0.22, y: H * 0.26 + dieSize / 2 + GAP * 2, w: W * 0.44, h: H - (H * 0.26 + dieSize / 2 + GAP * 3) };
        side.blocks = frameBlocks(el, side.card, frame, showBlocks ? side.n : 0, side.blocks);
        side.card.hidden = !showBlocks;
      });
    }

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      action() {
        showBlocks = !showBlocks;
        layout();
        kit.log({ event: showBlocks ? 'blocks' : 'no-blocks' });
      },
      again() {
        showBlocks = false;
        sides.forEach(side => { side.n = 0; delete el.dataset[side.who]; });
        layout();
      },
      destroy() { observer.disconnect(); el.remove(); },
    };
  }

  // --- 6.7 Ten-Frame War and 6.8 War Card Game ---

  // Each player has a face-down pile, half of two shuffled sets of cards. A tap on your pile turns your
  // top card over. In 6.7 a tap on your ten-frame adds a block, and a tap on its last block takes it off.
  // A tap on the bigger card sends both cards to that player's winnings, laid out in a row to count.
  function cardWar(stage, kit, frames) {
    TKNumbers.install();
    const el = makeScene(stage, `card-war${frames ? ' with-frames' : ''}`);
    const area = board(el);
    let round = 0;
    let cw = 60;
    const sides = ['hers', 'mine'].map((who, k) => {
      const pile = document.createElement('button');
      pile.type = 'button';
      pile.className = `card-pile pile-${who}`;
      pile.setAttribute('aria-label', who === 'hers' ? 'her pile' : 'my pile');
      pile.innerHTML = '<span class="num-back"></span><span class="num-back"></span><span class="num-back"></span>';
      const won = document.createElement('button');
      won.type = 'button';
      won.className = `winnings won-${who}`;
      won.setAttribute('aria-label', who === 'hers' ? 'her winnings' : 'my winnings');
      el.append(pile, won);
      const side = { who, k, pile, won, cards: [], up: null, blocks: [], card: null };
      if (frames) {
        side.card = TKFrames.frame(10);
        side.card.classList.add(`frame-${who}`, 'tappable');
        el.append(side.card);
        side.card.addEventListener('click', () => addBlock(side));
      }
      pile.addEventListener('click', () => {
        if (side.up) return;
        const next = side.cards.find(c => c.zone === `pile-${who}`);
        if (!next) return;
        kit.sound.unlock();
        TKNumbers.turn(next.el, true);
        next.el.classList.add('tappable');
        area.place(next, `up-${who}`, 0.5, 0.5);
        side.up = next;
        kit.sound.tap();
        kit.log({ event: 'turn-over', who, n: next.n });
        sync();
      });
      won.addEventListener('click', () => {
        const mine = side.cards.filter(c => c.zone === `won-${who}`);
        if (!mine.length || el.classList.contains('counting')) return;
        kit.sound.unlock();
        kit.countAlong(el, mine.map(c => c.el));
      });
      return side;
    });

    function addBlock(side) {
      if (side.blocks.length >= 10) return;
      kit.sound.unlock();
      const b = block();
      b.classList.add('fixed');
      b.addEventListener('click', event => {
        event.stopPropagation();
        if (side.blocks[side.blocks.length - 1] !== b) return addBlock(side);
        side.blocks.pop();
        b.remove();
        el.dataset[`${side.who}Blocks`] = side.blocks.length;
        return undefined;
      });
      el.append(b);
      side.blocks.push(b);
      placeBlocks(side);
      kit.sound.tap();
      el.dataset[`${side.who}Blocks`] = side.blocks.length;
    }
    function placeBlocks(side) {
      const z = area.zones[`frame-${side.who}`];
      if (!z) return;
      const size = z.cell * 0.74;
      side.blocks.forEach((b, i) => {
        const { fx, fy } = TKFrames.cellAt(10, i);
        place(b, z.x + fx * z.w, z.y + fy * z.h, size, size);
      });
    }

    function take(winner) {
      const [a, b] = sides;
      if (!a.up || !b.up) return;
      [a.up, b.up].forEach(c => {
        c.zone = `won-${winner.who}`;
        c.el.classList.remove('tappable');
        c.order = (c.order || 0) + Date.now();
      });
      kit.log({ event: 'win', who: winner.who, cards: [a.up.n, b.up.n] });
      a.up = null;
      b.up = null;
      sides.forEach(s => { s.blocks.forEach(x => x.remove()); s.blocks = []; el.dataset[`${s.who}Blocks`] = 0; });
      kit.sound.tap();
      sync();
    }

    function sync() {
      sides.forEach(side => {
        const won = side.cards.filter(c => c.zone === `won-${side.who}`);
        // Winnings for this player come from both players' card lists.
        const all = sides.flatMap(s => s.cards).filter(c => c.zone === `won-${side.who}`).sort((x, y) => x.order - y.order);
        all.forEach((c, i) => area.place(c, `won-${side.who}`, (i + 0.5) / 22 * 0.95 + 0.02, 0.5));
        side.pile.classList.toggle('empty', !side.cards.some(c => c.zone === `pile-${side.who}`));
        el.dataset[`${side.who}Won`] = all.length;
        void won;
      });
      sides.forEach(side => side.cards.filter(c => c.zone === `pile-${side.who}`).forEach(c => area.place(c, `pile-${side.who}`, 0.5, 0.5)));
      el.dataset.hersUp = sides[0].up ? sides[0].up.n : '';
      el.dataset.mineUp = sides[1].up ? sides[1].up.n : '';
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      // Two halves, hers below and mine above, each: pile, the turned card, (a ten-frame), and winnings.
      const half = H / 2;
      cw = Math.floor(Math.min(W / (frames ? 8 : 5.5), half / 2.4, 110));
      const ch = cw * 1.4;
      sides.forEach(side => {
        const top = side.k ? 0 : half;
        const wonH = cw * 0.84 + 8;
        const rowY = side.k ? top + wonH + GAP / 2 : top + GAP / 2;
        const wonY = side.k ? top : top + half - wonH;
        const midH = half - wonH - GAP;
        const cy = rowY + midH / 2;
        const left = frames ? GAP : (W - cw * 2.6) / 2;
        place(side.pile, left + cw / 2 + 3, cy, cw, ch);
        area.zones[`pile-${side.who}`] = { x: left, y: cy - ch / 2, w: cw, h: ch };
        area.zones[`up-${side.who}`] = { x: left + cw * 1.3, y: cy - ch / 2, w: cw, h: ch };
        area.zones[`won-${side.who}`] = { x: GAP, y: wonY, w: W - GAP * 2, h: wonH };
        fit(side.won, area.zones[`won-${side.who}`]);
        if (frames) {
          const fx = left + cw * 2.6 + GAP;
          const cell = Math.min((W - fx - GAP) / 5.2, midH / 2.3);
          const fb = TKFrames.frameBox(10, cell);
          const z = { x: fx + (W - fx - GAP - fb.w) / 2, y: cy - fb.h / 2, w: fb.w, h: fb.h, cell };
          area.zones[`frame-${side.who}`] = z;
          fit(side.card, z);
          side.card.style.setProperty('--cell', cell + 'px');
          placeBlocks(side);
        }
      });
      el.style.setProperty('--card', cw + 'px');
      area.relayout();
    }

    function deal() {
      round += 1;
      sides.forEach(s => { s.cards.forEach(c => area.remove(c)); s.cards = []; s.up = null; s.blocks.forEach(b => b.remove()); s.blocks = []; });
      const all = TKNumbers.shuffle([...Array(11).keys(), ...Array(11).keys()], seeded(round * 31 + 2));
      all.forEach((n, i) => {
        const side = sides[i % 2];
        const piece = { el: TKNumbers.card(n, { faceUp: false }), n, order: i, size: zone => (zone && zone.startsWith('won') ? { w: cw * 0.6, h: cw * 0.84 } : { w: cw, h: cw * 1.4 }) };
        piece.el.addEventListener('click', () => {
          const owner = sides.find(s => s.up === piece);
          if (owner) take(owner);
        });
        area.add(piece);
        area.place(piece, `pile-${side.who}`, 0.5, 0.5);
        side.cards.push(piece);
      });
      sync();
      kit.log({ event: 'deal' });
    }

    const observer = watchSize(el, layout);
    layout();
    deal();
    return { setAmount() {}, again: deal, destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); } };
  }

  // Each round's plates: very different amounts in 6.1, five or fewer in 6.2, sometimes equal or empty.
  const farPairs = [[9, 2], [1, 8], [0, 6], [10, 3], [7, 0]];
  const nearPairs = [[4, 2], [3, 3], [1, 5], [0, 2], [5, 4], [2, 2]];
  const names = pairs => pairs.map(([a, b]) => `${a}, ${b}`);

  TKParts.fishPonds = fishPonds;

  Object.assign(registry, {
    '6.1': {
      amounts: { label: 'Cookies', min: 0, max: farPairs.length - 1, sequence: farPairs.map((_, i) => i), names: names(farPairs) },
      actions: [{ id: 'serve', label: 'Serve' }],
      mount: (stage, kit) => compareCookies(stage, kit, farPairs, false),
    },
    '6.2': {
      amounts: { label: 'Cookies', min: 0, max: nearPairs.length - 1, sequence: nearPairs.map((_, i) => i), names: names(nearPairs) },
      actions: [{ id: 'serve', label: 'Serve' }, { id: 'line-up', label: 'Line up' }],
      mount: (stage, kit) => compareCookies(stage, kit, nearPairs, true),
    },
    '6.3': {
      amounts: { label: 'My fish', min: 0, max: 10, sequence: [4, 6, 3, 0, 8] },
      mount: fishPonds,
    },
    '6.4': {
      amounts: { label: 'My fish', min: 0, max: 10, sequence: [5, 6, 3, 2, 5, 8, 6, 7, 3, 1] },
      mount: fishPonds,
    },
    '6.5': { mount: whoHasMore },
    '6.6': { actions: [{ id: 'blocks', label: 'Blocks' }], mount: diceWar },
    '6.7': { mount: (stage, kit) => cardWar(stage, kit, true) },
    '6.8': { mount: (stage, kit) => cardWar(stage, kit, false) },
  });
})();
