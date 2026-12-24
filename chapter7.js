/* Chapter 7, Addition and Subtraction Stories: every activity is on screen. The adult tells the story;
   the screen holds the things in it, and Count with me checks how many there are now. No signs, ever. */
(() => {
  const { registry, countButton, board, draggable, block, fit, wait } = TKActivities;
  const { GAP, makeScene, watchSize, bottomButton, seeded, svgPiece, backdrop } = TKParts;

  function place(el, x, y, w, h) {
    Object.assign(el.style, { left: x - w / 2 + 'px', top: y - h / 2 + 'px', width: w + 'px', height: h + 'px' });
  }

  // --- 7.1, 7.2, 7.5 Penny Stories ---

  // A linen mat and a dish of pennies. A penny dragged onto the mat joins the group on the side it was
  // dropped, so there is a gap between the first group and the one that joins it. Dragged off the mat,
  // it goes back to the dish. In 7.5 the pennies start on the mat, and the story takes them away.
  function pennyStories(stage, kit, { total, startOnMat = false }) {
    TKSmall.install();
    const el = makeScene(stage, 'penny-stories');
    const area = board(el);
    const mat = backdrop(el, '', 'story-mat');
    const dish = backdrop(el, TKSmall.coinDish(), 'coin-dish');
    const button = bottomButton(el, countButton());
    let coin = 60;
    let start = 3;

    const pennies = Array.from({ length: total }, (_, i) => {
      const piece = { el: svgPiece(TKSmall.penny(), 'penny', 'penny movable'), slot: i, group: null, order: i, size: () => ({ w: coin, h: coin }) };
      area.add(piece);
      draggable(piece, el, kit, {
        pick: () => { kit.countAlong.cancel(); el.classList.remove('counting', 'all-lit'); },
        drop(p, point, cancelled) {
          const onMat = !cancelled && area.inside(point, area.zones.mat, coin * 0.3);
          if (onMat) {
            const group = point.x < area.zones.mat.x + area.zones.mat.w / 2 ? 'first' : 'second';
            if (p.group !== group) p.order = Date.now();
            p.group = group;
            kit.sound.tap();
          } else {
            p.group = null;
          }
          arrange();
          kit.log({ event: 'move', onMat: pennies.filter(o => o.group).length });
        },
      });
      return piece;
    });

    // Each group sits in a neat cluster in its half of the mat; the dish keeps the rest in a row.
    function arrange() {
      ['first', 'second'].forEach(group => {
        const members = pennies.filter(p => p.group === group).sort((a, b) => a.order - b.order);
        const n = members.length;
        const cols = n > 4 ? 3 : 2;
        members.forEach((p, i) => {
          const row = Math.floor(i / cols);
          const rows = Math.ceil(n / cols);
          const inRow = Math.min(cols, n - row * cols);
          const fx = (group === 'first' ? 0.25 : 0.75) + ((i % cols) - (inRow - 1) / 2) * 0.13;
          const fy = 0.5 + (row - (rows - 1) / 2) * 0.3;
          area.place(p, 'mat', fx, fy);
        });
      });
      pennies.filter(p => !p.group).sort((a, b) => a.slot - b.slot).forEach((p, i, rest) => {
        area.place(p, 'dish', (i + 0.5) / total, 0.5);
      });
      el.dataset.mat = pennies.filter(p => p.group).length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const matW = Math.min(W, H * 1.8);
      const matH = Math.min(H * 0.62, matW / 1.9);
      // No floor above the mat's own spacing, so a group of five never overlaps on a phone.
      coin = Math.max(28, Math.min(matW * 0.1, matH * 0.26, 100));
      const matBox = { x: (W - matW) / 2, y: GAP / 2, w: matW, h: matH };
      fit(mat, matBox);
      area.zones.mat = matBox;
      // The dish holds every penny in one row, so the pennies shrink a little if the screen is narrow.
      const dishW = Math.min(W, coin * (total + 1) * 1.1);
      coin = Math.min(coin, dishW / ((total + 1) * 1.1));
      const dishBox = { x: (W - dishW) / 2, y: matH + GAP * 2, w: dishW, h: Math.min(H - matH - GAP * 2, coin * 1.8) };
      fit(dish, dishBox);
      area.zones.dish = { x: dishBox.x + coin * 0.5, y: dishBox.y, w: dishW - coin, h: dishBox.h * 0.9 };
      arrange();
      area.relayout();
    }

    function reset(n = start) {
      start = n;
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      pennies.forEach((p, i) => {
        p.group = startOnMat && i < n ? 'first' : null;
        p.order = i;
      });
      arrange();
      kit.log({ event: 'pennies', onMat: startOnMat ? n : 0 });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const order = ['first', 'second'].flatMap(g => pennies.filter(p => p.group === g).sort((a, b) => a.order - b.order));
      kit.countAlong(el, order.map(p => p.el));
    });

    const observer = watchSize(el, layout);
    layout();
    reset(startOnMat ? 3 : 0);
    return {
      setAmount: n => reset(n),
      again: () => reset(start),
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 7.3 Add Handfuls ---

  // The adult's two hands, lifted, and the blocks they held on two linen mats. The adult picks the two
  // handfuls; on her turn she drags blocks from the tray onto the mats. Count with me counts the larger
  // handful first, so the lights count on from it.
  function addHandfuls(stage, kit, pairs) {
    TKSmall.install();
    const el = makeScene(stage, 'add-handfuls');
    const area = board(el);
    const mats = ['left', 'right'].map(side => {
      const mat = TKActivities.surface(el, `hand-mat mat-${side}`);
      const hand = document.createElement('div');
      hand.className = `hand hand-${side} lifted`;
      hand.setAttribute('aria-hidden', 'true');
      hand.innerHTML = TKFrames.hand(side);
      el.append(hand);
      return { side, mat, hand };
    });
    const tray = TKActivities.surface(el, 'block-tray');
    const button = bottomButton(el, countButton());
    let blocks = [];
    let pair = pairs[0];

    const on = side => blocks.filter(b => b.zone === side).sort((a, b) => a.order - b.order);
    function arrange() {
      ['left', 'right'].forEach(side => on(side).forEach((b, i) => {
        area.place(b, side, ((i % 3) + 0.5) / 3, (Math.floor(i / 3) + 0.5) / 3);
      }));
      blocks.filter(b => b.zone === 'tray').sort((a, b) => a.slot - b.slot).forEach((b, i) => area.place(b, 'tray', (i + 0.5) / 10, 0.5));
      el.dataset.left = on('left').length;
      el.dataset.right = on('right').length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      // On a short, wide screen (a phone on its side) the lifted hands rest beside their mats;
      // otherwise just above them. In mat widths: hand 0.68 tall, mat 0.9, tray 0.34.
      // The blocks are never smaller than she can grab (26 px on a phone, 44 on an iPad or Mac),
      // and the mats fit around them.
      const beside = W > H * 1.25;
      const least = Math.min(innerWidth, innerHeight) < 600 ? 26 : 44;
      const want = Math.max(least, Math.min(W / 11.5, 72));
      const roomFor = s => (beside
        ? Math.min(W / 3.6, 300, (H - GAP * 2 - s * 1.4) / 0.9)
        : Math.min(W * 0.42, 300, (H - GAP * 3 - s * 1.4) / 1.58));
      const size = Math.round(Math.max(least, Math.min(want, roomFor(want) * 0.24)));
      const matW = Math.max(roomFor(size), size / 0.25);
      const matH = matW * 0.9;
      const handW = matW * 0.62;
      const handH = handW * 1.1;
      area.block = size;
      const trayH = size * 1.4;
      const total = (beside ? 0 : handH + GAP) + matH + GAP * 2 + trayH;
      const top = Math.max(0, (H - total) / 2) + (beside ? 0 : handH + GAP);
      const groupW = handW + GAP / 2 + matW;
      const left = (W - groupW * 2 - GAP * 2) / 2;
      const gapX = Math.max(GAP, (W - matW * 2) / 3);
      mats.forEach((m, i) => {
        const x = beside ? (i === 0 ? left + handW + GAP / 2 : left + groupW + GAP * 2) : gapX + i * (matW + gapX);
        const box = { x, y: top, w: matW, h: matH };
        fit(m.mat, box);
        area.zones[m.side] = { x: box.x + matW * 0.08, y: box.y + matH * 0.08, w: matW * 0.84, h: matH * 0.84 };
        const hand = beside
          ? { x: i === 0 ? x - handW - GAP / 2 : x + matW + GAP / 2, y: top + (matH - handH) / 2, w: handW, h: handH }
          : { x: x + (matW - handW) / 2, y: top - handH - GAP / 2, w: handW, h: handH };
        fit(m.hand, hand);
      });
      const trayW = Math.min(W, size * 11.5);
      const trayBox = { x: (W - trayW) / 2, y: top + matH + GAP * 2, w: trayW, h: trayH };
      fit(tray, trayBox);
      area.zones.tray = { x: trayBox.x + size * 0.4, y: trayBox.y, w: trayW - size * 0.8, h: trayH };
      arrange();
      area.relayout();
    }

    function build(i) {
      pair = pairs[i] || pair;
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      blocks.forEach(b => area.remove(b));
      blocks = Array.from({ length: 10 }, (_, k) => {
        const piece = { el: block(), slot: k, order: k, zone: 'tray', size: () => ({ w: area.block, h: area.block }) };
        piece.el.classList.add('movable');
        area.add(piece);
        piece.zone = k < pair[0] ? 'left' : k < pair[0] + pair[1] ? 'right' : 'tray';
        draggable(piece, el, kit, {
          pick: () => { kit.countAlong.cancel(); el.classList.remove('counting', 'all-lit'); },
          drop(p, point, cancelled) {
            const zone = cancelled ? null : area.zoneAt(point, ['left', 'right'], area.block * 0.4);
            const next = zone && on(zone).length < 9 ? zone : 'tray';
            if (next !== p.zone) { p.zone = next; p.order = Date.now(); kit.sound.tap(); }
            arrange();
          },
        });
        return piece;
      });
      arrange();
      kit.log({ event: 'handfuls', left: pair[0], right: pair[1] });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const [a, b] = [on('left'), on('right')];
      const order = a.length >= b.length ? [...a, ...b] : [...b, ...a];
      kit.countAlong(el, order.map(p => p.el));
    });

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: build,
      again: () => build(pairs.indexOf(pair)),
      destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); },
    };
  }

  // --- 7.4 Fish Pond Addition Stories ---

  // One pond with light fish and dark fish. Count with me counts the light fish, then the dark.
  function pondStory(stage, kit, pairs) {
    TKSmall.install();
    const el = makeScene(stage, 'pond-story');
    const pond = backdrop(el, TKStory.pond(), 'pond');
    const button = bottomButton(el, countButton());
    let fish = [];
    let pair = pairs[0];
    let box = null;

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const pw = Math.min(W, H * 1.45);
      const ph = pw / 1.45;
      box = { x: (W - pw) / 2, y: (H - ph) / 2, w: pw, h: ph };
      fit(pond, box);
      arrange();
    }

    // The light fish swim together on the left and the dark on the right, as two drawn groups.
    function arrange() {
      if (!box) return;
      const size = Math.min(box.w * 0.15, 120);
      fish.forEach(f => {
        const groupX = f.tone === 'light' ? 0.3 : 0.7;
        const cols = 2;
        const rows = Math.ceil(f.groupSize / cols);
        const fx = groupX + ((f.i % cols) - 0.5) * 0.17;
        const fy = 0.5 + (Math.floor(f.i / cols) - (rows - 1) / 2) * 0.2;
        place(f.el, box.x + fx * box.w, box.y + fy * box.h, size, size * 70 / 120);
      });
    }

    function build(i) {
      pair = pairs[i] || pair;
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      fish.forEach(f => f.el.remove());
      fish = [];
      ['light', 'dark'].forEach((tone, k) => {
        for (let j = 0; j < pair[k]; j += 1) {
          const f = svgPiece(TKStory.fish(tone), `${tone} fish`, `fish fixed fish-${tone}`);
          el.append(f);
          fish.push({ el: f, tone, i: j, groupSize: pair[k] });
        }
      });
      el.dataset.light = pair[0];
      el.dataset.dark = pair[1];
      arrange();
      kit.log({ event: 'pond', light: pair[0], dark: pair[1] });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, fish.map(f => f.el));
    });

    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: build,
      again: () => build(pairs.indexOf(pair)),
      destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); },
    };
  }

  // --- 7.6 Subtraction Snack ---

  // A ten-frame and a bowl of oat rings. She drags one snack into each box, filling from the left. Then,
  // as the giant, she taps the snacks: each tap eats the last one, from the right end of the bottom row
  // first, so what is left always fills the frame from the left.
  function subtractionSnack(stage, kit) {
    TKNumbers.install();
    const el = makeScene(stage, 'subtraction-snack');
    const area = board(el);
    const card = TKFrames.frame(10);
    el.append(card);
    const bowl = backdrop(el, `<svg viewBox="0 0 200 124" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="114" rx="84" ry="9" fill="url(#sm-shadow)"/>
      <path d="M8 40 Q12 112 100 114 Q188 112 192 40 Z" fill="url(#sm-walnut)"/>
      <ellipse cx="100" cy="40" rx="92" ry="22" fill="#5d4029"/><ellipse cx="100" cy="42" rx="84" ry="17" fill="#d9a85f"/></svg>`, 'snack-bowl');
    const button = bottomButton(el, countButton());
    let snacks = [];
    let loose = null;
    let size = 50;

    const inFrame = () => snacks.filter(s => s.zone === 'frame');
    function arrange() {
      inFrame().forEach((s, i) => {
        const { fx, fy } = TKFrames.cellAt(10, i);
        area.place(s, 'frame', fx, fy);
      });
      el.dataset.snacks = inFrame().length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const bowlH = Math.min(H * 0.24, 120);
      const cell = Math.floor(Math.min(W * 0.92 / 5.2, (H - bowlH - GAP * 2) / 2.3, 150));
      const fb = TKFrames.frameBox(10, cell);
      const top = Math.max(0, (H - fb.h - bowlH - GAP * 2) / 2);
      area.zones.frame = { x: (W - fb.w) / 2, y: top, w: fb.w, h: fb.h };
      fit(card, area.zones.frame);
      card.style.setProperty('--cell', cell + 'px');
      size = Math.max(44, cell * 0.7);
      const bw = bowlH * 1.6;
      const bowlBox = { x: (W - bw) / 2, y: top + fb.h + GAP * 2, w: bw, h: bowlH };
      fit(bowl, bowlBox);
      area.zones.bowl = { x: bowlBox.x + bw * 0.3, y: bowlBox.y, w: bw * 0.4, h: bowlH * 0.5 };
      arrange();
      area.relayout();
    }

    function eat() {
      if (el.classList.contains('counting')) return;
      const last = inFrame().pop();
      if (!last) return;
      kit.sound.unlock();
      last.el.classList.add('eaten');
      last.zone = 'eaten';
      setTimeout(() => area.remove(last), 360);
      snacks.splice(snacks.indexOf(last), 1);
      kit.sound.tap();
      el.dataset.snacks = inFrame().length;
      kit.log({ event: 'eat', left: inFrame().length });
    }

    function newSnack() {
      const piece = { el: svgPiece(TKNumbers.snack(), 'oat ring', 'snack movable'), size: () => ({ w: size, h: size }) };
      area.add(piece);
      area.place(piece, 'bowl', 0.5, 0.5);
      snacks.push(piece);
      piece.el.addEventListener('click', () => { if (piece.zone === 'frame') eat(); });
      draggable(piece, el, kit, {
        can: p => p.zone === 'bowl',
        drop(p, point) {
          if (area.inside(point, area.zones.frame, size * 0.3) && inFrame().length < 10) {
            p.zone = 'frame';
            p.el.classList.remove('movable');
            p.el.classList.add('fixed');
            arrange();
            kit.sound.tap();
            kit.log({ event: 'snack', count: inFrame().length });
            loose = newSnack();
          } else {
            area.place(p, 'bowl', 0.5, 0.5);
          }
        },
      });
      return piece;
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, inFrame().map(s => s.el));
    });

    function reset() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      snacks.forEach(s => area.remove(s));
      snacks = [];
      loose = newSnack();
      arrange();
    }

    const observer = watchSize(el, layout);
    layout();
    reset();
    return { setAmount() {}, again: reset, destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); } };
  }

  // --- 7.7 Balloon Subtraction Stories ---

  // Balloons float in a row, swaying a little. A tap pops one gently: it shrinks away with a soft sound.
  function balloons(stage, kit) {
    const el = makeScene(stage, 'balloons');
    const button = bottomButton(el, countButton());
    let list = [];
    let count = 5;

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const n = list.length;
      const w = Math.max(56, Math.min(W / (n + 1), H * 0.5 * 100 / 190, 150));
      const h = w * 190 / 100;
      list.forEach((b, i) => {
        const x = W / 2 + (i - (n - 1) / 2) * w * 1.1;
        const y = H / 2 + (i % 2 ? h * 0.06 : -h * 0.06);
        place(b, x, y, w, h);
      });
    }

    function build(n) {
      count = n;
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      list.forEach(b => b.remove());
      list = Array.from({ length: n }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'balloon toy';
        b.setAttribute('aria-label', 'balloon');
        b.innerHTML = TKStory.balloon(i);
        b.style.animationDelay = `${-i * 0.7}s`;
        b.addEventListener('click', () => {
          if (b.classList.contains('popped') || el.classList.contains('counting')) return;
          kit.sound.unlock();
          b.classList.add('popped');
          kit.sound.knock();
          el.dataset.left = list.filter(o => !o.classList.contains('popped')).length;
          kit.log({ event: 'pop', left: +el.dataset.left });
        });
        el.append(b);
        return b;
      });
      el.dataset.left = n;
      layout();
      kit.log({ event: 'balloons', count: n });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, list.filter(b => !b.classList.contains('popped')));
    });

    const observer = watchSize(el, layout);
    return {
      setAmount: build,
      again: () => build(count),
      destroy() { kit.countAlong.cancel(); observer.disconnect(); el.remove(); },
    };
  }

  const handPairs = [[3, 4], [2, 5], [4, 0], [6, 2], [1, 3], [5, 3]];
  const fishPairs = [[2, 3], [1, 4], [3, 0], [4, 2], [0, 5], [5, 3]];
  const names = pairs => pairs.map(([a, b]) => `${a}, ${b}`);

  Object.assign(registry, {
    '7.1': { mount: (stage, kit) => pennyStories(stage, kit, { total: 5 }) },
    '7.2': { mount: (stage, kit) => pennyStories(stage, kit, { total: 7 }) },
    '7.3': {
      amounts: { label: 'Hands', min: 0, max: handPairs.length - 1, sequence: handPairs.map((_, i) => i), names: names(handPairs) },
      mount: (stage, kit) => addHandfuls(stage, kit, handPairs),
    },
    '7.4': {
      amounts: { label: 'Fish', min: 0, max: fishPairs.length - 1, sequence: fishPairs.map((_, i) => i), names: names(fishPairs) },
      mount: (stage, kit) => pondStory(stage, kit, fishPairs),
    },
    '7.5': {
      amounts: { label: 'Pennies', min: 1, max: 5, sequence: [3, 4, 5] },
      mount: (stage, kit) => pennyStories(stage, kit, { total: 5, startOnMat: true }),
    },
    '7.6': { mount: subtractionSnack },
    '7.7': {
      amounts: { label: 'Balloons', min: 1, max: 5, sequence: [5, 4, 5] },
      mount: balloons,
    },
  });
})();
