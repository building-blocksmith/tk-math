/* Chapter 5, Written Numerals from 0 to 10: every activity is on screen. From here on the play area
   may show numerals; it never shows +, − or =. The number cards are the book's two sets (pages 93 to 97). */
(() => {
  const { registry, countButton, board, draggable, fit, wait } = TKActivities;
  const { GAP, makeScene, watchSize, bottomButton, childButton, seeded, scatter, svgPiece, backdrop } = TKParts;
  const { card: numberCard, turn, shuffle } = TKNumbers;
  const ELEVEN = Array.from({ length: 11 }, (_, i) => i);

  // Eleven cards in rows that fit the box: one row when wide, otherwise 0–5 above 6–10.
  // Returns each card's center and the card size (5 wide by 7 tall, or `tall` times as tall as wide).
  function cardRows(box, count, { tall = 1.4, gap = 0.18, rowsWanted } = {}) {
    let best = null;
    const options = rowsWanted ? [rowsWanted] : [1, 2, 3];
    options.forEach(rows => {
      const per = Math.ceil(count / rows);
      const w = Math.min(box.w / (per + (per + 1) * gap), box.h / (rows * tall + (rows + 1) * gap * tall));
      if (!best || w > best.w) best = { w, rows, per };
    });
    const { w, rows, per } = best;
    const h = w * tall;
    const rowH = h * (1 + gap);
    const top = box.y + (box.h - rows * rowH + h * gap) / 2;
    const spots = Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / per);
      const inRow = row === rows - 1 ? count - per * (rows - 1) : per;
      const col = i - row * per;
      const left = box.x + (box.w - inRow * w * (1 + gap) + w * gap) / 2;
      return { x: left + col * w * (1 + gap) + w / 2, y: top + row * rowH + h / 2 };
    });
    return { w, h, spots, rows };
  }

  function place(el, x, y, w, h) {
    Object.assign(el.style, { left: x - w / 2 + 'px', top: y - h / 2 + 'px', width: w + 'px', height: h + 'px' });
  }

  // --- 5.1 Number Snack and 5.2 Making Number Pictures ---

  // The cards stay written once 5.1 writes them, and carry over to 5.2.
  const shared = { written: false };

  // Eleven tall cards with the numeral at the top and room for ten things below it, in two columns of five
  // like a ten-frame on its side. kind 'snack': she drags oat rings from the bowl. kind 'stamp': she
  // picks a picture and taps a card to stamp it.
  function cardsWithThings(stage, kit, kind) {
    TKNumbers.install();
    const el = makeScene(stage, `number-cards ${kind}-cards`);
    const area = board(el);
    const cards = ELEVEN.map(n => {
      const c = numberCard(n, { className: 'tall-card' });
      c.classList.remove('piece');
      c.classList.toggle('blank', kind === 'snack' && !shared.written);
      c.things = [];
      el.append(c);
      return c;
    });
    let bowl = null;
    let stamps = [];
    let stampName = TKNumbers.stampNames[0];
    let lastCard = null;
    let layoutInfo = null;
    const button = bottomButton(el, countButton());

    // Ten places on a card, below its numeral: two columns of five, filled down then across.
    function thingSpot(c, i) {
      const box = c.box;
      const col = i < 5 ? 0 : 1;
      const row = i % 5;
      return { x: box.x + box.w * (col ? 0.71 : 0.29), y: box.y + box.h * (0.36 + row * 0.13) };
    }
    const thingSize = () => (layoutInfo ? Math.min(layoutInfo.w * 0.36, layoutInfo.h * 0.12) : 20);

    function layoutThings(c) {
      const s = thingSize();
      c.things.forEach((t, i) => {
        const spot = thingSpot(c, i);
        place(t, spot.x, spot.y, s, s);
      });
    }

    function addThing(c, html, label) {
      if (c.things.length >= 10) return false;
      const t = svgPiece(html, label, `card-thing fixed ${kind}`);
      t.addEventListener('click', event => {
        event.stopPropagation();
        if (el.classList.contains('counting')) return;
        c.things.splice(c.things.indexOf(t), 1);
        t.remove();
        layoutThings(c);
        kit.sound.tap();
        kit.log({ event: 'take-off', card: +c.dataset.n, count: c.things.length });
      });
      el.append(t);
      c.things.push(t);
      layoutThings(c);
      lastCard = c;
      kit.sound.tap();
      kit.log({ event: kind === 'snack' ? 'snack' : 'stamp', card: +c.dataset.n, count: c.things.length });
      return true;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP * 2;
      const sideW = kind === 'snack' ? Math.min(W * 0.2, 150) : Math.min(W * 0.16, 110);
      const wide = W > H * 1.2;
      const cardBox = wide ? { x: sideW + GAP, y: 0, w: W - sideW - GAP, h: H } : { x: 0, y: 0, w: W, h: H - Math.min(H * 0.18, 120) - GAP };
      layoutInfo = cardRows(cardBox, 11, { tall: 1.9, gap: 0.12 });
      cards.forEach((c, i) => {
        const s = layoutInfo.spots[i];
        c.box = { x: s.x - layoutInfo.w / 2, y: s.y - layoutInfo.h / 2, w: layoutInfo.w, h: layoutInfo.h };
        fit(c, c.box);
        c.style.setProperty('--card', layoutInfo.w + 'px');
        layoutThings(c);
      });
      const side = wide ? { x: 0, y: (H - Math.min(H, sideW * 2.4)) / 2, w: sideW, h: Math.min(H, sideW * 2.4) }
        : { x: 0, y: cardBox.h + GAP, w: W, h: H - cardBox.h - GAP };
      area.zones.side = side;
      if (kind === 'snack') layoutBowl(side, wide);
      else layoutStamps(side, wide);
      area.relayout();
    }

    // 5.1: a bowl of oat rings. The ring on top can be dragged to a card, and another takes its place.
    let loose = null;
    function layoutBowl(side, wide) {
      const size = wide ? side.w * 0.9 : Math.min(side.w * 0.45, side.h * 0.95 / 0.62);
      const bowlBox = { x: side.x + (side.w - size) / 2, y: side.y + (side.h - size * 0.62) / 2, w: size, h: size * 0.62 };
      fit(bowl, bowlBox);
      area.zones.bowl = { x: bowlBox.x + size * 0.3, y: bowlBox.y, w: size * 0.4, h: size * 0.3 };
      if (loose) area.relayout();
    }
    function newSnack() {
      const s = Math.max(44, thingSize() * 1.3);
      const piece = { el: svgPiece(TKNumbers.snack(), 'oat ring', 'snack movable'), size: () => ({ w: s, h: s }) };
      area.add(piece);
      area.place(piece, 'bowl', 0.5, 0.5);
      draggable(piece, el, kit, {
        can: () => shared.written,
        drop(p, point) {
          const c = cards.find(k => area.inside(point, k.box, 6));
          if (c && addThing(c, TKNumbers.snack(), 'oat ring')) {
            area.remove(p);
            loose = newSnack();
          } else {
            area.place(p, 'bowl', 0.5, 0.5);
          }
        },
      });
      return piece;
    }

    // 5.2: five picture stamps to choose from. Tapping a card stamps the chosen picture on it.
    function layoutStamps(side, wide) {
      const n = stamps.length;
      const size = wide ? Math.min(side.w * 0.8, (side.h - GAP * (n - 1)) / n) : Math.min(side.h * 0.8, (side.w - GAP * (n - 1)) / n);
      stamps.forEach((s, i) => {
        const x = wide ? side.x + side.w / 2 : side.x + side.w / 2 + (i - (n - 1) / 2) * (size + GAP);
        const y = wide ? side.y + side.h / 2 + (i - (n - 1) / 2) * (size + GAP) : side.y + side.h / 2;
        place(s, x, y, Math.max(44, size), Math.max(44, size));
      });
    }

    if (kind === 'snack') {
      bowl = backdrop(el, `<svg viewBox="0 0 200 124" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="114" rx="84" ry="9" fill="url(#sm-shadow)"/>
        <path d="M8 40 Q12 112 100 114 Q188 112 192 40 Z" fill="url(#sm-walnut)"/>
        <ellipse cx="100" cy="40" rx="92" ry="22" fill="#5d4029"/><ellipse cx="100" cy="42" rx="84" ry="17" fill="#d9a85f"/>
        <g fill="#c99550">${Array.from({ length: 14 }, (_, i) => `<circle cx="${30 + (i % 7) * 23}" cy="${36 + Math.floor(i / 7) * 10 + (i % 2) * 3}" r="8"/>`).join('')}</g>
        <g fill="#8a6a42" fill-opacity="0.5">${Array.from({ length: 14 }, (_, i) => `<circle cx="${30 + (i % 7) * 23}" cy="${36 + Math.floor(i / 7) * 10 + (i % 2) * 3}" r="3"/>`).join('')}</g>
        </svg>`, 'snack-bowl');
      loose = newSnack();
    } else {
      stamps = TKNumbers.stampNames.map(name => {
        const s = document.createElement('button');
        s.type = 'button';
        s.className = 'stamp-choice';
        s.setAttribute('aria-label', `${name} stamp`);
        s.innerHTML = TKNumbers.stamp(name);
        s.addEventListener('click', () => {
          kit.sound.unlock();
          stampName = name;
          stamps.forEach(o => o.classList.toggle('chosen', o === s));
          kit.sound.tap();
          kit.log({ event: 'choose', stamp: name });
        });
        el.append(s);
        return s;
      });
      stamps[0].classList.add('chosen');
      cards.forEach(c => c.addEventListener('click', () => {
        if (el.classList.contains('counting')) return;
        kit.sound.unlock();
        addThing(c, TKNumbers.stamp(stampName), `${stampName} picture`);
      }));
    }

    // Count with me counts what is on the card she last filled; before that, it counts along the cards.
    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      if (lastCard && lastCard.things.length) kit.countAlong(el, lastCard.things);
      else kit.countAlong(el, cards);
    });

    async function write() {
      if (shared.written && !cards.some(c => c.classList.contains('blank'))) return;
      cards.forEach(c => c.classList.add('blank'));
      for (const c of cards) {
        await wait(kit.pace() * 0.6);
        if (!el.isConnected) return;
        c.classList.remove('blank');
        c.classList.add('writing');
        kit.sound.tap();
        kit.log({ event: 'write', n: +c.dataset.n });
      }
      shared.written = true;
      el.dataset.written = 'yes';
    }

    async function snackTime() {
      kit.log({ event: 'snack-time' });
      const eaten = cards.flatMap(c => c.things);
      eaten.forEach((t, i) => setTimeout(() => t.classList.add('eaten'), i * 40));
      await wait(eaten.length * 40 + 500);
      cards.forEach(c => { c.things.forEach(t => t.remove()); c.things = []; });
      lastCard = null;
    }

    function clearAll() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      cards.forEach(c => { c.things.forEach(t => t.remove()); c.things = []; });
      lastCard = null;
    }

    el.dataset.written = shared.written ? 'yes' : 'no';
    if (kind === 'stamp') cards.forEach(c => c.classList.remove('blank'));
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      action(id) {
        if (id === 'write') write();
        if (id === 'snack-time') snackTime();
      },
      again: clearAll,
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 5.3 Number Race Game ---

  // A path of spaces 0 to 10, two wooden tokens on 0, and a coin. A tap on a token hops it one space
  // (heads is one hop, tails two); dragging a token puts it on any space, to set a move right.
  function numberRace(stage, kit) {
    TKNumbers.install();
    const el = makeScene(stage, 'number-race');
    const spaces = ELEVEN.map(n => {
      const s = document.createElement('div');
      s.className = 'race-space';
      s.dataset.n = n;
      s.innerHTML = `<b>${n}</b>`;
      el.append(s);
      return s;
    });
    const area = board(el);
    const coin = TKCoins.flipper(kit, () => {});
    el.append(coin.el);
    let spots = [];
    let sz = 60;
    const tokens = [['hers', '#7d9a6a'], ['mine', '#b5654a']].map(([who, color], k) => {
      const piece = { el: svgPiece(TKNumbers.token(color), who === 'hers' ? 'her token' : 'my token', `token token-${who} movable`), who, at: 0, k,
        size: () => ({ w: sz * 0.5, h: sz * 0.62 }) };
      area.add(piece);
      draggable(piece, el, kit, {
        drop(p, point) {
          const near = spots.map((s, n) => ({ n, d: Math.hypot(s.x - point.x, s.y - point.y) })).sort((a, b) => a.d - b.d)[0];
          const moved = near && near.n !== p.at && near.d < sz * 0.7;
          if (moved) p.at = near.n;
          else if (p.at < 10) p.at += 1;
          put(p);
          kit.sound.tap();
          kit.log({ event: 'move', who: p.who, at: p.at });
        },
      });
      return piece;
    });

    function put(p) {
      const s = spots[p.at];
      if (!s) return;
      area.zones[`at-${p.who}`] = { x: s.x - sz / 2, y: s.y - sz / 2, w: sz, h: sz };
      // Both tokens can share a space, side by side.
      area.place(p, `at-${p.who}`, p.k ? 0.79 : 0.21, 0.42);
      el.dataset[p.who] = p.at;
      p.el.classList.toggle('home', p.at === 10);
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const coinSize = Math.max(64, Math.min(120, Math.min(W, H) * 0.2));
      // A winding path: a row of six (0–5) and a row of five coming back (6–10), like a board game.
      const pathBox = { x: 0, y: 0, w: W, h: H - coinSize - GAP * 2 };
      sz = Math.floor(Math.min(pathBox.w / 6.6, pathBox.h / 2.6, 150));
      const rowY = [pathBox.h / 2 - sz * 0.62, pathBox.h / 2 + sz * 0.62];
      spots = ELEVEN.map(n => {
        const row = n < 6 ? 0 : 1;
        const col = n < 6 ? n : 10 - n + 0.5;
        return { x: W / 2 + (col - 2.5) * sz * 1.06, y: rowY[row] };
      });
      spaces.forEach((s, n) => place(s, spots[n].x, spots[n].y, sz, sz));
      el.style.setProperty('--space', sz + 'px');
      fit(coin.el, { x: (W - coinSize) / 2, y: H - coinSize - GAP / 2, w: coinSize, h: coinSize });
      tokens.forEach(put);
    }

    function reset() {
      tokens.forEach(p => { p.at = 0; put(p); });
      coin.reset();
      kit.log({ event: 'race-reset' });
    }
    const observer = watchSize(el, layout);
    layout();
    return { setAmount() {}, again: reset, destroy() { observer.disconnect(); el.remove(); } };
  }

  // --- 5.4 Number Jump and 5.5 Mixed-Up Number Jump ---

  // Stepping stones 0 to 10 across a stream. She taps a stone and the frog hops to it. In 5.5 the stones
  // are scattered. Animal swaps the frog for the bunny, for "a different animal".
  function numberJump(stage, kit, mixed) {
    TKNumbers.install();
    TKThings.install();
    const el = makeScene(stage, `number-jump${mixed ? ' mixed' : ''}`);
    backdrop(el, TKNumbers.meadow(), 'meadow');
    let round = 0;
    let animal = 0;
    let at = -1;
    let spots = [];
    let sz = 80;
    const stones = ELEVEN.map(n => {
      const s = document.createElement('button');
      s.type = 'button';
      s.className = 'stone';
      s.dataset.n = n;
      s.setAttribute('aria-label', `stone ${n}`);
      s.innerHTML = TKNumbers.stone(n);
      s.addEventListener('click', () => hop(n));
      el.append(s);
      return s;
    });
    const hopper = document.createElement('div');
    hopper.className = 'hopper';
    hopper.setAttribute('role', 'img');
    el.append(hopper);
    const animals = [['frog', TKNumbers.frog()], ['bunny', TKThings.svg('bunny')]];

    function drawAnimal() {
      hopper.innerHTML = animals[animal][1];
      hopper.setAttribute('aria-label', animals[animal][0]);
    }

    function putHopper(jump) {
      const w = sz * 0.62;
      const spot = at < 0 ? spots.start : spots[at];
      hopper.classList.toggle('jump', !!jump);
      place(hopper, spot.x, spot.y - sz * 0.22, w, w);
      el.dataset.at = at;
    }

    function hop(n) {
      kit.sound.unlock();
      at = n;
      hopper.classList.remove('jump');
      void hopper.offsetWidth;
      putHopper(true);
      kit.sound.tap();
      kit.log({ event: 'hop', to: n });
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      sz = Math.floor(Math.max(56, Math.min(W / 6.6, H / 3.4, 170)));
      if (mixed) {
        const r = seeded(round * 17 + 3);
        const field = scatter(11, W - sz * 0.2, H - sz * 0.9, sz * 1.05, r, sz * 1.12);
        spots = field.map(s => ({ x: sz * 0.1 + s.fx * (W - sz * 0.2), y: sz * 0.7 + s.fy * (H - sz * 0.9) }));
      } else {
        // In order along a gentle S across the stream: six going right, five coming back.
        spots = ELEVEN.map(n => {
          const row = n < 6 ? 0 : 1;
          const col = n < 6 ? n : 10 - n + 0.5;
          return { x: W / 2 + (col - 2.5) * Math.min(sz * 1.08, W / 6.2), y: H * (row ? 0.7 : 0.32) + Math.sin(col) * sz * 0.08 };
        });
      }
      spots.start = mixed ? { x: sz * 0.45, y: H - sz * 0.35 } : { x: W / 2 - 3.1 * Math.min(sz * 1.08, W / 6.2), y: H * 0.32 };
      if (!mixed && spots.start.x < sz * 0.3) spots.start = { x: sz * 0.4, y: H * 0.1 + sz * 0.1 };
      stones.forEach((s, n) => place(s, spots[n].x, spots[n].y, sz, sz * 0.66));
      putHopper(false);
    }

    function again() {
      at = -1;
      if (mixed) round += 1;
      layout();
      kit.log({ event: 'jump-reset' });
    }
    drawAnimal();
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount() {},
      action(id) {
        if (id === 'animal') { animal = (animal + 1) % animals.length; drawAnimal(); }
        if (id === 'scatter') again();
      },
      again,
      destroy() { observer.disconnect(); el.remove(); },
    };
  }

  // --- 5.6 Number Card Matching and 5.7 Number Card Line-Up ---

  // A row of eleven places. In 5.6 the first set lies face up in the row and she matches the second set
  // under it, turning each card over from a face-down pile. In 5.7 the row is empty and she puts the
  // shuffled cards in order.
  function cardRow(stage, kit, matching) {
    TKNumbers.install();
    const el = makeScene(stage, `card-row${matching ? ' matching' : ' line-up'}`);
    const area = board(el);
    let round = 0;
    let layoutInfo = null;
    let cards = [];
    const guides = ELEVEN.map(n => {
      const g = matching ? numberCard(n, { className: 'guide fixed' }) : document.createElement('div');
      if (!matching) g.className = 'card-slot';
      g.classList.remove('piece');
      el.append(g);
      return g;
    });
    // In 5.6, a dashed place under each card shows where its match goes.
    const matchSlots = matching ? ELEVEN.map(() => {
      const m = document.createElement('div');
      m.className = 'card-slot';
      el.append(m);
      return m;
    }) : [];
    const pile = matching ? document.createElement('button') : null;
    if (pile) {
      pile.type = 'button';
      pile.className = 'card-pile';
      pile.setAttribute('aria-label', 'face-down pile');
      pile.innerHTML = '<span class="num-back"></span><span class="num-back"></span><span class="num-back"></span>';
      pile.addEventListener('click', () => {
        const next = cards.find(c => c.zone === 'pile');
        if (!next || cards.some(c => c.zone === 'turned')) return;
        kit.sound.unlock();
        turn(next.el, true);
        next.el.classList.add('movable');
        area.place(next, 'turned', 0.5, 0.5);
        kit.sound.tap();
        kit.log({ event: 'turn-over', n: next.n });
        syncPile();
      });
      el.append(pile);
    }
    const syncPile = () => {
      const left = cards.filter(c => c.zone === 'pile').length;
      if (pile) {
        pile.dataset.left = left;
        pile.classList.toggle('empty', left === 0);
      }
    };

    // Which place in the row a point is under, if any.
    function slotAt(point) {
      const { w, spots } = layoutInfo;
      return spots.findIndex(s => Math.abs(point.x - s.x) < w * 0.6 && Math.abs(point.y - (s.y + area.slotDy)) < layoutInfo.h * 0.7);
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const rowsWanted = W / H > 1.5 ? 1 : 2;
      // The row (and, in 5.6, a second row under it for the matches) takes the top; the pile or the loose
      // cards take the rest.
      const rowShare = matching ? 0.72 : 0.5;
      const rowBox = { x: 0, y: 0, w: W, h: H * rowShare };
      const tall = matching ? 2.7 : 1.4;
      layoutInfo = cardRows(rowBox, 11, { tall, gap: 0.16, rowsWanted });
      const ch = layoutInfo.w * 1.4;
      layoutInfo.cardH = ch;
      area.slotDy = matching ? ch * 0.56 : 0;
      guides.forEach((g, n) => {
        const s = layoutInfo.spots[n];
        place(g, s.x, s.y - (matching ? ch * 0.56 : 0), layoutInfo.w, ch);
        g.style.setProperty('--card', layoutInfo.w + 'px');
      });
      ELEVEN.forEach(n => {
        const s = layoutInfo.spots[n];
        area.zones[`slot${n}`] = { x: s.x - layoutInfo.w / 2, y: s.y + area.slotDy - ch / 2, w: layoutInfo.w, h: ch };
        if (matchSlots[n]) fit(matchSlots[n], area.zones[`slot${n}`]);
      });
      const below = { x: 0, y: rowBox.h + GAP, w: W, h: H - rowBox.h - GAP };
      if (matching) {
        const pw = Math.min(below.h / 1.4 * 0.9, W * 0.2);
        const ph = pw * 1.4;
        const cx = W / 2 - pw * 0.7;
        place(pile, cx, below.y + below.h / 2, pw, ph);
        area.zones.pile = { x: cx - pw / 2, y: below.y + below.h / 2 - ph / 2, w: pw, h: ph };
        area.zones.turned = { x: cx + pw * 0.9, y: area.zones.pile.y, w: pw, h: ph };
        area.cardW = pw;
      } else {
        area.zones.loose = below;
        // The loose cards lie in a jumbled grid, a little apart, so none hides another.
        area.looseGrid = cardRows({ x: 0, y: 0, w: below.w, h: below.h }, 11, { tall: 1.4, gap: 0.35 });
        area.cardW = Math.min(layoutInfo.w, area.looseGrid.w);
      }
      el.style.setProperty('--card', layoutInfo.w + 'px');
      area.relayout();
    }

    function deal() {
      round += 1;
      cards.forEach(c => area.remove(c));
      const r = seeded(round * 29 + (matching ? 7 : 1));
      const order = shuffle(ELEVEN, r);
      const grid = area.looseGrid;
      const looseSpots = matching ? [] : grid.spots.map(sp => ({
        fx: (sp.x + (r() - 0.5) * grid.w * 0.2) / area.zones.loose.w,
        fy: (sp.y + (r() - 0.5) * grid.w * 0.2) / area.zones.loose.h,
      }));
      cards = order.map((n, i) => {
        const piece = { el: numberCard(n, { faceUp: !matching }), n, size: zone => {
          const inRow = zone && zone.startsWith('slot');
          const w = inRow ? layoutInfo.w : area.cardW;
          return { w, h: w * 1.4 };
        } };
        if (!matching) piece.el.classList.add('movable');
        area.add(piece);
        if (matching) area.place(piece, 'pile', 0.5, 0.5);
        else area.place(piece, 'loose', looseSpots[i].fx, looseSpots[i].fy);
        piece.home = matching ? null : looseSpots[i];
        draggable(piece, el, kit, {
          can: p => p.el.classList.contains('movable'),
          drop(p, point) {
            const slot = slotAt(point);
            const taken = slot >= 0 && cards.some(o => o !== p && o.zone === `slot${slot}`);
            if (slot >= 0 && !taken) {
              area.place(p, `slot${slot}`, 0.5, 0.5);
              kit.sound.tap();
              kit.log({ event: 'place', n: p.n, slot });
            } else if (matching) {
              area.place(p, p.zone, 0.5, 0.5);
            } else {
              const f = area.fraction(point, 'loose', p);
              area.place(p, 'loose', f.fx, f.fy);
            }
            el.dataset.placed = cards.filter(c => c.zone.startsWith('slot')).length;
          },
        });
        return piece;
      });
      el.dataset.placed = 0;
      syncPile();
      kit.log({ event: 'deal' });
    }

    const observer = watchSize(el, layout);
    layout();
    deal();
    return {
      setAmount() {},
      action: deal,
      again: deal,
      destroy() { observer.disconnect(); el.remove(); },
    };
  }

  // --- 5.8 Number Memory Game ---

  // Twenty-two cards face down. A turn is two cards: a pair goes to that player's side, otherwise both
  // turn back. Turns alternate, shown by the glow on her side or mine.
  function memoryGame(stage, kit) {
    TKNumbers.install();
    const el = makeScene(stage, 'memory-game');
    const area = board(el);
    const sides = ['hers', 'mine'].map(who => {
      const s = document.createElement('div');
      s.className = `keep keep-${who}`;
      s.setAttribute('aria-label', who === 'hers' ? 'her pairs' : 'my pairs');
      el.append(s);
      return { who, el: s, kept: [] };
    });
    let cards = [];
    let up = [];
    let whose = 0;
    let round = 0;
    let cell = { w: 60, h: 84 };
    let cols = 6;

    function showTurn() {
      sides.forEach((s, i) => s.el.classList.toggle('turn', i === whose));
      el.dataset.turn = sides[whose].who;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const wide = W > H;
      const keepShare = 0.14;
      const grid = wide ? { x: W * keepShare, y: 0, w: W * (1 - keepShare * 2), h: H } : { x: 0, y: H * keepShare, w: W, h: H * (1 - keepShare * 2) };
      // As many columns as give the biggest cards.
      const fitW = c => Math.min(grid.w / (c * 1.14), grid.h / (Math.ceil(22 / c) * 1.4 * 1.1));
      cols = [3, 4, 5, 6, 8].reduce((best, c) => (fitW(c) > fitW(best) ? c : best), 4);
      const rows = Math.ceil(22 / cols);
      const w = fitW(cols);
      cell = { w, h: w * 1.4 };
      area.zones.grid = { x: grid.x + (grid.w - cols * w * 1.14) / 2, y: grid.y + (grid.h - rows * cell.h * 1.1) / 2, w: cols * w * 1.14, h: rows * cell.h * 1.1 };
      area.rows = rows;
      const keepBoxes = wide
        ? [{ x: GAP / 2, y: H * 0.1, w: W * keepShare - GAP, h: H * 0.8 }, { x: W * (1 - keepShare) + GAP / 2, y: H * 0.1, w: W * keepShare - GAP, h: H * 0.8 }]
        : [{ x: W * 0.1, y: H * (1 - keepShare) + GAP / 2, w: W * 0.8, h: H * keepShare - GAP }, { x: W * 0.1, y: GAP / 2, w: W * 0.8, h: H * keepShare - GAP }];
      sides.forEach((s, i) => {
        fit(s.el, keepBoxes[i]);
        area.zones[`keep-${s.who}`] = keepBoxes[i];
      });
      area.wide = wide;
      cards.forEach(spotCard);
      sides.forEach(s => s.kept.forEach(keepSpot));
    }

    function spotCard(c) {
      if (c.kept) return;
      area.place(c, 'grid', ((c.i % cols) + 0.5) / cols, (Math.floor(c.i / cols) + 0.5) / area.rows);
    }
    function keepSpot(c, k) {
      const s = sides.find(o => o.kept.includes(c));
      const i = s.kept.indexOf(c);
      const along = (Math.floor(i / 2) + 0.5) / 11 * 0.9 + 0.05 + (i % 2) * 0.02;
      area.place(c, `keep-${s.who}`, area.wide ? 0.5 + (i % 2) * 0.08 : along, area.wide ? along : 0.5 + (i % 2) * 0.06);
    }

    function deal() {
      round += 1;
      cards.forEach(c => area.remove(c));
      sides.forEach(s => { s.kept = []; });
      up = [];
      whose = 0;
      const order = shuffle([...ELEVEN, ...ELEVEN], seeded(round * 41 + 5));
      cards = order.map((n, i) => {
        const piece = { el: numberCard(n, { faceUp: false, className: 'tappable movable' }), n, i,
          size: zone => {
            if (!zone || !zone.startsWith('keep')) return cell;
            // Kept pairs are small enough to sit inside their tray.
            const k = area.zones[zone];
            const h = Math.min(cell.h * 0.55, (area.wide ? k.w : k.h) * 0.8);
            return { w: h / 1.4, h };
          } };
        piece.el.addEventListener('click', () => flip(piece));
        area.add(piece);
        spotCard(piece);
        return piece;
      });
      showTurn();
      el.dataset.pairs = '0,0';
      kit.log({ event: 'deal' });
    }

    async function flip(c) {
      if (c.kept || up.length >= 2 || up.includes(c)) return;
      kit.sound.unlock();
      turn(c.el, true);
      up.push(c);
      kit.sound.tap();
      kit.log({ event: 'flip', n: c.n });
      if (up.length < 2) return;
      const [a, b] = up;
      const id = round;
      await wait(a.n === b.n ? 1100 : 1800);
      if (id !== round) return;
      if (a.n === b.n) {
        const side = sides[whose];
        [a, b].forEach(card => {
          card.kept = true;
          card.el.classList.remove('movable', 'tappable');
          card.el.classList.add('kept');
          side.kept.push(card);
          keepSpot(card);
        });
        kit.log({ event: 'pair', who: side.who, n: a.n });
      } else {
        turn(a.el, false);
        turn(b.el, false);
      }
      up = [];
      whose = 1 - whose;
      showTurn();
      el.dataset.pairs = sides.map(s => s.kept.length / 2).join(',');
    }

    const observer = watchSize(el, layout);
    layout();
    deal();
    return { setAmount() {}, again: deal, destroy() { round += 1; observer.disconnect(); el.remove(); } };
  }

  // --- 5.9 Go Fish Game ---

  // Her five cards face up at the bottom, my five face down at the top, the pond between. On her turn she
  // taps a card to ask for that number: if I have it, mine comes over and the pair goes down by her; if
  // not, my cards give a small shake ("Go fish!") and she takes a card from the pond. On my turn one of my
  // cards stands up, face up, to ask her. She taps her match to give it, or Go fish if she has none.
  function goFish(stage, kit) {
    TKNumbers.install();
    const el = makeScene(stage, 'go-fish');
    const area = board(el);
    const fishButton = childButton('Go fish', 'go-fish-button');
    el.append(fishButton);
    let round = 0;
    let cards = [];
    let whose = 'hers';
    let asking = null;
    let cw = 60;
    let waitingForPond = false;

    const hand = who => cards.filter(c => c.zone === `hand-${who}`);
    const pond = () => cards.filter(c => c.zone === 'pond');
    const pairs = who => cards.filter(c => c.zone === `pairs-${who}`);

    function arrange() {
      ['hers', 'mine'].forEach(who => {
        const h = hand(who).sort((a, b) => a.n - b.n || a.id - b.id);
        h.forEach((c, i) => area.place(c, `hand-${who}`, (i + 0.5) / Math.max(h.length, 1), 0.5));
        const p = pairs(who).sort((a, b) => a.order - b.order);
        p.forEach((c, i) => area.place(c, `pairs-${who}`, (Math.floor(i / 2) + 0.5) / 11 + (i % 2) * 0.012, 0.5));
      });
      pond().forEach(c => area.place(c, 'pond', c.spot.fx, c.spot.fy));
      const asked = asking && cards.includes(asking);
      cards.forEach(c => c.el.classList.toggle('asking', asked && c === asking));
      el.dataset.turn = whose;
      el.dataset.hers = hand('hers').length;
      el.dataset.mine = hand('mine').length;
      el.dataset.pond = pond().length;
      el.dataset.pairs = `${pairs('hers').length / 2},${pairs('mine').length / 2}`;
      fishButton.hidden = !(whose === 'mine' && asking);
      el.classList.toggle('fishing', waitingForPond);
      el.classList.toggle('her-turn', whose === 'hers');
    }

    let order = 0;
    function layDown(who) {
      // Any pair in a hand goes down in front of that player.
      const h = hand(who);
      ELEVEN.forEach(n => {
        const same = h.filter(c => c.n === n);
        if (same.length >= 2) same.slice(0, 2).forEach(c => { c.zone = `pairs-${who}`; c.order = order += 1; turn(c.el, true); c.el.classList.remove('movable'); });
      });
    }

    function deal() {
      round += 1;
      cards.forEach(c => area.remove(c));
      const r = seeded(round * 53 + 11);
      const all = shuffle([...ELEVEN, ...ELEVEN], r);
      const pondSpots = pondGrid(r);
      cards = all.map((n, i) => {
        const piece = { el: numberCard(n, { faceUp: false }), n, id: i, spot: pondSpots[(i - 10) % 12] || { fx: 0.5, fy: 0.5 },
          size: zone => (zone && zone.startsWith('pairs') ? { w: cw * 0.6, h: cw * 0.84 }
            : zone === 'pond' ? { w: area.pondW, h: area.pondW * 1.4 } : { w: cw, h: cw * 1.4 }) };
        area.add(piece);
        piece.zone = i < 5 ? 'hand-hers' : i < 10 ? 'hand-mine' : 'pond';
        if (piece.zone === 'hand-hers') turn(piece.el, true);
        piece.el.classList.toggle('movable', piece.zone !== 'hand-mine');
        piece.el.addEventListener('click', () => tapCard(piece));
        return piece;
      });
      layDown('hers');
      layDown('mine');
      whose = 'hers';
      asking = null;
      waitingForPond = false;
      arrange();
      kit.log({ event: 'deal' });
    }

    function drawFrom(who) {
      const c = pond()[0];
      if (!c) return null;
      c.zone = `hand-${who}`;
      if (who === 'hers') turn(c.el, true);
      c.el.classList.toggle('movable', who === 'hers');
      return c;
    }

    async function tapCard(c) {
      kit.sound.unlock();
      const id = round;
      if (whose === 'hers' && !waitingForPond && c.zone === 'hand-hers') {
        // She asks for this number.
        kit.log({ event: 'ask', who: 'hers', n: c.n });
        const match = hand('mine').find(o => o.n === c.n);
        if (match) {
          turn(match.el, true);
          match.zone = 'hand-hers';
          match.el.classList.add('movable');
          kit.sound.tap();
          layDown('hers');
          arrange();
          kit.log({ event: 'given', to: 'hers', n: c.n });
        } else {
          el.classList.remove('shake');
          void el.offsetWidth;
          el.classList.add('shake');
          waitingForPond = pond().length > 0;
          kit.log({ event: 'go-fish', who: 'hers' });
          if (!waitingForPond) await myTurn(id);
          arrange();
        }
        return;
      }
      if (whose === 'hers' && waitingForPond && c.zone === 'pond') {
        drawFrom('hers');
        kit.sound.tap();
        waitingForPond = false;
        layDown('hers');
        kit.log({ event: 'draw', who: 'hers', n: c.n });
        arrange();
        await wait(900);
        if (id === round) await myTurn(id);
        return;
      }
      if (whose === 'mine' && asking && c.zone === 'hand-hers') {
        if (c.n !== asking.n) {
          c.el.classList.remove('nudge');
          void c.el.offsetWidth;
          c.el.classList.add('nudge');
          return;
        }
        c.zone = 'hand-mine';
        kit.sound.tap();
        kit.log({ event: 'given', to: 'mine', n: c.n });
        asking = null;
        layDown('mine');
        arrange();
        await wait(900);
        if (id === round) await myTurn(id);
      }
    }

    // My turn: if my hand is empty I take from the pond; otherwise one of my cards stands up to ask.
    async function myTurn(id) {
      if (finished()) return endTurn();
      whose = 'mine';
      if (!hand('mine').length && pond().length) {
        drawFrom('mine');
        layDown('mine');
      }
      const mine = hand('mine');
      if (!mine.length) return endTurn();
      asking = mine[Math.floor(seeded(round * 7 + pond().length)() * mine.length)];
      turn(asking.el, true);
      kit.log({ event: 'ask', who: 'mine', n: asking.n });
      arrange();
      if (id !== round) return undefined;
      return undefined;
    }

    function endTurn() {
      whose = 'hers';
      asking = null;
      // If her hand is empty, she takes from the pond to keep playing.
      if (!hand('hers').length && pond().length) {
        drawFrom('hers');
        layDown('hers');
      }
      arrange();
    }

    const finished = () => cards.every(c => c.zone.startsWith('pairs'));

    fishButton.addEventListener('click', async () => {
      if (!asking) return;
      kit.sound.unlock();
      const id = round;
      turn(asking.el, false);
      asking = null;
      drawFrom('mine');
      layDown('mine');
      kit.sound.tap();
      kit.log({ event: 'go-fish', who: 'mine' });
      arrange();
      await wait(700);
      if (id === round) endTurn();
    });

    // The pond's cards lie in a jumbled grid, a little apart, so none hides another.
    function pondGrid(r) {
      const z = area.zones.pond;
      const grid = TKParts.cardRows({ x: 0, y: 0, w: z.w, h: z.h }, 12, { tall: 1.4, gap: 0.3 });
      area.pondW = Math.min(cw, grid.w);
      return grid.spots.map(sp => ({ fx: (sp.x + (r() - 0.5) * grid.w * 0.15) / z.w, fy: (sp.y + (r() - 0.5) * grid.w * 0.15) / z.h }));
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      cw = Math.floor(Math.min(W / 8.2, H / 7.4, 110));
      const handH = cw * 1.5;
      const pairsH = cw * 0.95;
      const pairsW = Math.min(W, cw * 0.62 * 11 * 1.15);
      area.zones['hand-mine'] = { x: (W - cw * 7.6) / 2, y: 0, w: cw * 7.6, h: handH };
      area.zones['pairs-mine'] = { x: (W - pairsW) / 2, y: handH + GAP / 2, w: pairsW, h: pairsH };
      area.zones['hand-hers'] = { x: (W - cw * 7.6) / 2, y: H - handH, w: cw * 7.6, h: handH };
      area.zones['pairs-hers'] = { x: (W - pairsW) / 2, y: H - handH - pairsH - GAP / 2, w: pairsW, h: pairsH };
      const pondTop = handH + pairsH + GAP;
      const pondH = H - 2 * (handH + pairsH + GAP);
      const fishW = Math.max(120, cw * 1.6);
      area.zones.pond = { x: GAP, y: pondTop, w: W - fishW - GAP * 3, h: pondH };
      const bh = 64;
      fit(fishButton, { x: W - fishW - GAP, y: pondTop + (pondH - bh) / 2, w: fishW, h: bh });
      el.style.setProperty('--card', cw + 'px');
      if (cards.length) {
        const r = seeded(round * 53 + 12);
        const spots = pondGrid(r);
        cards.forEach((c, i) => { c.spot = spots[(i + 2) % 12]; });
        arrange();
      }
    }

    const observer = watchSize(el, layout);
    layout();
    deal();
    return { setAmount() {}, again: deal, destroy() { round += 1; observer.disconnect(); el.remove(); } };
  }

  // --- 5.10 Number Scavenger Hunt ---

  // A wall of cubbies around the house, each holding a group of things from none to ten. She drags each
  // card to the cubby whose group matches; a tap on a cubby counts its group with her.
  function scavengerHunt(stage, kit) {
    TKNumbers.install();
    const el = makeScene(stage, 'scavenger-hunt');
    const area = board(el);
    const shelf = backdrop(el, '', 'cubby-wall');
    let round = 0;
    let cubbies = [];
    let cards = [];
    let cell = 100;
    let cols = 4;
    const kinds = [
      ['penny', () => TKSmall.penny(), 1, 1],
      ['crayon', i => TKSmall.crayon(i), 150 / 44, 1],
      ['button', i => TKSmall.button(i), 1, 1],
      ['cotton ball', () => TKSmall.cottonBall(), 80 / 72, 1],
      ['raisin', i => TKSmall.raisin(i + 3), 64 / 54, 1],
      ['block', null, 1, 1],
    ];

    function build() {
      round += 1;
      cubbies.forEach(c => { c.el.remove(); c.items.forEach(i => i.remove()); });
      cards.forEach(c => area.remove(c));
      const r = seeded(round * 61 + 9);
      // Twelve cubbies: eleven groups, 0 to 10, in mixed-up places, and a plant in the last.
      const amounts = shuffle([...ELEVEN, -1], r);
      cubbies = amounts.map((amount, i) => {
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'cubby';
        c.dataset.amount = amount;
        c.setAttribute('aria-label', amount < 0 ? 'cubby with a plant' : 'cubby');
        el.append(c);
        const kind = kinds[(i + round) % kinds.length];
        const items = amount < 0 ? [] : Array.from({ length: amount }, (_, k) => {
          const item = kind[1] ? svgPiece(kind[1](k), kind[0], 'cubby-thing') : TKActivities.block(kind[0]);
          item.classList.add('cubby-thing');
          el.append(item);
          return item;
        });
        const cubby = { el: c, amount, items, kind, i };
        c.addEventListener('click', () => {
          if (el.classList.contains('counting') || amount < 0) return;
          kit.sound.unlock();
          kit.countAlong(el, items);
        });
        if (amount < 0) c.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 90 L64 90 L68 66 L32 66 Z" fill="#b5654a"/><path d="M50 66 Q30 40 40 18 Q52 36 50 66 Q60 30 76 26 Q70 52 50 66 Q40 52 22 48 Q36 66 50 66" fill="#6a994e"/></svg>';
        return cubby;
      });
      const order = shuffle(ELEVEN, r);
      cards = order.map((n, i) => {
        const piece = { el: numberCard(n, { className: 'movable' }), n, slot: i, size: () => ({ w: area.cardW, h: area.cardW * 1.4 }) };
        area.add(piece);
        draggable(piece, el, kit, {
          drop(p, point) {
            const c = cubbies.find(o => o.amount >= 0 && area.inside(point, o.box, 8));
            const taken = c && cards.some(o => o !== p && o.zone === `cubby${c.i}`);
            if (c && !taken) {
              area.place(p, `cubby${c.i}`, 0.12, 0.2);
              kit.sound.tap();
              kit.log({ event: 'place', n: p.n, group: c.amount });
            } else {
              area.place(p, 'tray', ...trayAt(p.slot));
            }
            el.dataset.placed = cards.filter(o => o.zone.startsWith('cubby')).length;
          },
        });
        area.place(piece, 'tray', ...trayAt(i));
        return piece;
      });
      el.dataset.placed = 0;
      layout();
      kit.log({ event: 'hunt' });
    }

    // Where a card waits in the tray: one row of eleven, or six above five.
    function trayAt(slot) {
      if (area.trayRows !== 2) return [(slot + 0.5) / 11, 0.5];
      const top = slot < 6;
      return [top ? (slot + 0.5) / 6 : (slot - 6 + 1) / 6, top ? 0.25 : 0.75];
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      cols = W > H ? 4 : 3;
      const rows = 12 / cols;
      const cardW = Math.max(44 / 1.4 + 2, Math.min(W / 13, 80));
      // On a narrow screen the cards wait in two rows, six above five.
      area.trayRows = cardW * 1.2 * 11 > W ? 2 : 1;
      const trayH = (cardW * 1.4 + GAP / 2) * area.trayRows + GAP / 2;
      const wallBox = { x: 0, y: 0, w: W, h: H - trayH - GAP };
      const cw = Math.min(wallBox.w / cols, wallBox.h / rows * 1.4);
      const ch = cw / 1.4;
      const left = (W - cw * cols) / 2;
      const top = (wallBox.h - ch * rows) / 2;
      fit(shelf, { x: left - 8, y: top - 8, w: cw * cols + 16, h: ch * rows + 16 });
      cubbies.forEach((c, i) => {
        const box = { x: left + (i % cols) * cw + 4, y: top + Math.floor(i / cols) * ch + 4, w: cw - 8, h: ch - 8 };
        c.box = box;
        fit(c.el, box);
        area.zones[`cubby${c.i}`] = box;
        // Things sit on the cubby floor in two rows of five, to the right of where the card goes.
        const unit = Math.min(box.w * 0.7 / 5.4, box.h * 0.36);
        const [, , wide] = c.kind;
        c.items.forEach((item, k) => {
          const w = wide > 1.5 ? unit * 1.9 : unit;
          const perRow = wide > 1.5 ? 3 : 5;
          const x = box.x + box.w * 0.3 + (k % perRow + 0.5) * (box.w * 0.68 / perRow);
          const y = box.y + box.h * (Math.floor(k / perRow) * 0.26 + 0.42);
          place(item, x, Math.min(y, box.y + box.h - unit * 0.6), w, w / wide);
        });
      });
      area.cardW = Math.min(cardW, cw * 0.22 > 30 ? cardW : cardW);
      const trayW = Math.min(W, cardW * 1.2 * Math.ceil(11 / area.trayRows));
      area.zones.tray = { x: (W - trayW) / 2, y: H - trayH, w: trayW, h: trayH };
      cards.forEach(p => { if (p.zone === 'tray') area.place(p, 'tray', ...trayAt(p.slot)); });
      area.relayout();
    }

    const observer = watchSize(el, layout);
    build();
    return { setAmount() {}, again: build, destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); } };
  }

  TKParts.cardRows = cardRows;

  Object.assign(registry, {
    '5.1': {
      actions: [{ id: 'write', label: 'Write' }, { id: 'snack-time', label: 'Snack time' }],
      mount: (stage, kit) => cardsWithThings(stage, kit, 'snack'),
    },
    '5.2': { mount: (stage, kit) => cardsWithThings(stage, kit, 'stamp') },
    '5.3': { mount: numberRace },
    '5.4': { actions: [{ id: 'animal', label: 'Animal' }], mount: (stage, kit) => numberJump(stage, kit, false) },
    '5.5': { actions: [{ id: 'scatter', label: 'Scatter' }], mount: (stage, kit) => numberJump(stage, kit, true) },
    '5.6': { mount: (stage, kit) => cardRow(stage, kit, true) },
    '5.7': { actions: [{ id: 'shuffle', label: 'Shuffle' }], mount: (stage, kit) => cardRow(stage, kit, false) },
    '5.8': { mount: memoryGame },
    '5.9': { mount: goFish },
    '5.10': { mount: scavengerHunt },
  });
})();
