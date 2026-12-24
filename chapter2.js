/* Chapter 2, Counting to Ten: 2.2, 2.4, 2.5, 2.6, 2.7 and 2.8 on screen, and the direction cards for
   2.1 and 2.3. Each adds itself to TKActivities.registry. Nothing in the play area shows a numeral. */
(() => {
  const { registry, toyLine, countButton, board, draggable, block, surface, fit } = TKActivities;
  const { GAP, makeScene, watchSize, bottomButton, scatter, readingOrder, touchGlow, svgPiece, backdrop, seeded } = TKParts;

  const center = el => {
    const b = el.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  };

  // --- 2.4 Count Scattered Objects and 2.5 Don't Move the Counters! ---

  // Blocks scattered on the mat. In 2.4 she can drag each one to the walnut tray as she counts it; in 2.5
  // they are glued down, and a touch leaves only a glow that fades.
  function scatteredBlocks(stage, kit, { glued }) {
    const el = makeScene(stage, glued ? 'scattered glued' : 'scattered');
    const area = board(el);
    const tray = glued ? null : surface(el, 'block-tray pile-tray');
    const button = bottomButton(el, countButton());
    let blocks = [];
    let round = 0;
    let size = 60;
    let wide = true;

    const pileSpot = (index, n = 10) => wide
      ? { fx: index % 2 ? 0.72 : 0.28, fy: (Math.floor(index / 2) + 0.5) / Math.ceil(n / 2) }
      : { fx: (Math.floor(index / 2) + 0.5) / Math.ceil(n / 2), fy: index % 2 ? 0.72 : 0.28 };

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      wide = W > H * 1.15;
      size = Math.floor(Math.max(44, Math.min(96, Math.min(W, H) * 0.14)));
      area.block = size;
      if (glued) {
        area.zones.field = { x: 0, y: 0, w: W, h: H };
      } else if (wide) {
        const tw = Math.round(size * 2.7);
        area.zones.field = { x: 0, y: 0, w: W - tw - GAP, h: H };
        area.zones.pile = { x: W - tw, y: Math.max(0, (H - size * 5.6) / 2), w: tw, h: Math.min(H, size * 5.6) };
      } else {
        const th = Math.round(size * 2.7);
        area.zones.field = { x: 0, y: 0, w: W, h: H - th - GAP };
        area.zones.pile = { x: Math.max(0, (W - size * 5.6) / 2), y: H - th, w: Math.min(W, size * 5.6), h: th };
      }
      if (tray) fit(tray, area.zones.pile);
      blocks.filter(b => b.zone === 'pile').forEach(b => Object.assign(b, pileSpot(b.pileIndex)));
      area.relayout();
    }

    function scatterBlocks() {
      const field = area.zones.field;
      const spots = scatter(blocks.length, field.w, field.h, size, seeded(round * 7 + blocks.length), size * 1.45);
      blocks.forEach((piece, i) => area.place(piece, 'field', spots[i].fx, spots[i].fy));
    }

    function clear() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      blocks.forEach(b => b.el.classList.remove('lit', 'now'));
    }

    function build(n) {
      clear();
      blocks.forEach(b => area.remove(b));
      round += 1;
      blocks = Array.from({ length: n }, (_, i) => {
        const piece = { el: block(), index: i, size: () => ({ w: size, h: size }) };
        area.add(piece);
        if (glued) {
          piece.el.classList.add('fixed');
          touchGlow(piece.el, kit, el, 'block');
        } else {
          piece.el.classList.add('movable');
          draggable(piece, el, kit, {
            can: () => true,
            pick: clear,
            drop(p, point, cancelled) {
              if (!cancelled && area.inside(point, area.zones.pile, size * 0.3)) {
                if (p.zone !== 'pile') p.pileIndex = blocks.filter(b => b.zone === 'pile').length;
                const spot = pileSpot(p.pileIndex);
                area.place(p, 'pile', spot.fx, spot.fy);
                kit.sound.tap();
                kit.log({ event: 'pile', count: blocks.filter(b => b.zone === 'pile').length });
              } else if (!cancelled && area.inside(point, area.zones.field)) {
                if (p.zone === 'pile') restack(p);
                const { fx, fy } = area.fraction(point, 'field', p);
                area.place(p, 'field', fx, fy);
              } else {
                area.place(p, p.zone, p.fx, p.fy);
              }
            },
          });
        }
        return piece;
      });
      layout();
      scatterBlocks();
      kit.log({ event: 'scatter', count: n, glued });
    }

    // A block taken back off the pile leaves no gap.
    function restack(leaving) {
      blocks.filter(b => b.zone === 'pile' && b.pileIndex > leaving.pileIndex).forEach(b => {
        b.pileIndex -= 1;
        const spot = pileSpot(b.pileIndex);
        area.place(b, 'pile', spot.fx, spot.fy);
      });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const field = blocks.filter(b => b.zone === 'field');
      const pile = blocks.filter(b => b.zone === 'pile').sort((a, b) => a.pileIndex - b.pileIndex);
      const order = readingOrder(field, b => center(b.el), size * 0.7).concat(pile);
      kit.countAlong(el, order.map(b => b.el));
    });
    const observer = watchSize(el, layout);
    return {
      setAmount: build,
      again() { build(blocks.length); },
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 2.6 Count Pictures: one dot picture at a time ---

  const pictureFor = count => TKSmall.pictureStyles.findIndex(style => style.count === count);

  function countPictures(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'dot-pictures');
    const frame = document.createElement('div');
    frame.className = 'picture-frame';
    el.append(frame);
    const button = bottomButton(el, countButton());
    let dots = [];

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const h = Math.min(H, W * 380 / 300);
      Object.assign(frame.style, { width: h * 300 / 380 + 'px', height: h + 'px', left: (W - h * 300 / 380) / 2 + 'px', top: (H - h) / 2 + 'px' });
    }

    function show(count) {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      frame.innerHTML = TKSmall.dotPicture(pictureFor(count));
      dots = [...frame.querySelectorAll('.item')];
      dots.forEach(dot => touchGlow(dot, kit, el, 'dot'));
      el.dataset.dots = dots.length;
      kit.log({ event: 'picture', count: dots.length });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const order = readingOrder(dots, d => ({ x: +d.dataset.x, y: +d.dataset.y }), 40);
      kit.countAlong(el, order);
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: show,
      again() {
        kit.countAlong.cancel();
        el.classList.remove('counting', 'all-lit');
        dots.forEach(d => d.classList.remove('lit', 'now', 'touched'));
      },
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  // --- 2.7 Play Store with Pennies ---

  // The shop's ten wooden toys sit on two shelves. She taps the one she wants, then drags pennies from her
  // dish to the counter. When Count with me finds exactly the price, the toy comes down to her.
  function toyShop(stage, kit, opts = {}) {
    TKSmall.install();
    // 4.5 adds a nickel: her dish holds one nickel and five pennies, and the nickel is worth five.
    const coinKinds = opts.nickel ? ['nickel', 'penny', 'penny', 'penny', 'penny', 'penny'] : Array(10).fill('penny');
    const worth = p => (p.kind === 'nickel' ? 5 : 1);
    const el = makeScene(stage, 'toy-shop');
    const area = board(el);
    const shelf = backdrop(el, TKSmall.shopShelf(), 'shop-shelf');
    const counter = backdrop(el, TKSmall.shopCounter(), 'shop-counter');
    const dish = backdrop(el, TKSmall.coinDish(), 'coin-dish');
    el.prepend(shelf, counter, dish);
    const button = bottomButton(el, countButton());
    let price = 8;
    let wanted = null;
    let coin = 50;
    let payCols = 10;
    let boxes = {};

    const dishSpots = opts.nickel
      ? [{ fx: 0.14, fy: 0.5 }, { fx: 0.42, fy: 0.27 }, { fx: 0.62, fy: 0.27 }, { fx: 0.82, fy: 0.27 }, { fx: 0.52, fy: 0.73 }, { fx: 0.72, fy: 0.73 }]
      : Array.from({ length: 10 }, (_, i) => ({ fx: ((i % 5) + 0.5) / 5, fy: i < 5 ? 0.27 : 0.73 }));

    const toys = Array.from({ length: 10 }, (_, i) => {
      const toy = document.createElement('button');
      toy.type = 'button';
      toy.className = 'toy shop-toy';
      toy.setAttribute('aria-label', TKToys.names[i]);
      toy.innerHTML = TKToys.svg(i);
      toy.addEventListener('click', () => {
        if (el.classList.contains('counting') || toy.classList.contains('bought')) return;
        kit.sound.unlock();
        toys.forEach(t => t.classList.remove('wanted'));
        toy.classList.add('wanted');
        wanted = toy;
        kit.sound.tap();
        kit.log({ event: 'want', toy: TKToys.names[i] });
      });
      el.append(toy);
      return toy;
    });

    const toDish = p => area.place(p, 'dish', dishSpots[p.slot].fx, dishSpots[p.slot].fy);
    // The nickel goes first in the row, so counting on from five reads left to right.
    const onCounter = () => pennies.filter(p => p.zone === 'counter').sort((a, b) => (worth(b) - worth(a)) || (a.order - b.order));
    // Pennies on the counter sit in a neat row, in the order she put them down, so they are easy to count.
    function arrangeCounter() {
      const paid = onCounter();
      const rows = Math.ceil(10 / payCols);
      paid.forEach((p, i) => {
        p.order = i;
        area.place(p, 'counter', ((i % payCols) + 0.5) / payCols, (Math.floor(i / payCols) + 0.5) / rows);
      });
    }

    const pennies = coinKinds.map((kind, i) => {
      const art = kind === 'nickel' ? TKCoins.nickel() : TKSmall.penny();
      const across = kind === 'nickel' ? 1.12 : 1;
      const piece = { el: svgPiece(art, kind, `${kind} movable`), kind, slot: i, order: 0, size: () => ({ w: coin * across, h: coin * across }) };
      area.add(piece);
      toDish(piece);
      draggable(piece, el, kit, {
        pick: clearLights,
        drop(p, point, cancelled) {
          const onTop = !cancelled && area.inside(point, area.zones.counter, coin * 0.5);
          if (onTop && p.zone !== 'counter') {
            p.order = 99;
            p.zone = 'counter';
            arrangeCounter();
            kit.sound.tap();
            kit.log({ event: 'pay', count: onCounter().length });
          } else if (onTop) {
            arrangeCounter();
          } else {
            toDish(p);
            arrangeCounter();
          }
        },
      });
      return piece;
    });

    function clearLights() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      pennies.forEach(p => p.el.classList.remove('lit', 'now'));
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      const shopW = Math.min(W, H * 1.55);
      const left = (W - shopW) / 2;
      const shelfH = H * (W < 520 ? 0.5 : 0.56);
      const counterH = H - shelfH;
      boxes = { shelf: { x: left, y: 0, w: shopW, h: shelfH }, counter: { x: left - 4, y: shelfH, w: shopW + 8, h: counterH } };
      fit(shelf, boxes.shelf);
      fit(counter, boxes.counter);
      const toy = Math.max(44, Math.min(shopW * 0.92 / 5 * 0.86, shelfH * 0.36));
      el.style.setProperty('--toy', toy + 'px');
      toys.forEach((t, i) => {
        const shelfTop = shelfH * (i < 5 ? 210 : 400) / 440;
        const x = left + shopW * (0.04 + 0.92 * ((i % 5) + 0.5) / 5);
        if (!t.classList.contains('bought')) {
          Object.assign(t.style, { width: toy + 'px', height: toy + 'px', left: x - toy / 2 + 'px', top: shelfTop - toy * 0.9 + 'px' });
        }
      });
      // The largest penny for which a row (or two) of paid pennies and her dish both fit the counter.
      const payW = shopW * 0.92;
      for (coin = 72; coin > 24; coin -= 1) {
        payCols = Math.min(10, Math.floor(payW / (coin * 1.1)));
        const rows = Math.ceil(10 / Math.max(1, payCols));
        if (payCols >= 5 && rows * coin * 1.12 + coin * 2.5 + 8 <= counterH * 0.96 && coin * 6.2 <= shopW * 0.6) break;
      }
      const rows = Math.ceil(10 / payCols);
      const payH = rows * coin * 1.12;
      area.zones.counter = { x: left + (shopW - payW) / 2, y: shelfH + 4, w: payW, h: payH };
      const dishBox = { x: left + shopW * 0.96 - coin * 6.2, y: shelfH + 4 + payH + 4, w: coin * 6.2, h: coin * 2.4 };
      fit(dish, dishBox);
      area.zones.dish = { x: dishBox.x + coin * 0.35, y: dishBox.y, w: dishBox.w - coin * 0.7, h: coin * 2.25 };
      const spot = Math.min(toy, counterH - payH - 8, dishBox.x - left - shopW * 0.06);
      boxes.bought = { x: left + shopW * 0.05, y: dishBox.y + dishBox.h - spot, w: spot };
      toys.filter(t => t.classList.contains('bought')).forEach(placeBought);
      arrangeCounter();
      area.relayout();
    }

    function placeBought(toy) {
      const b = boxes.bought;
      Object.assign(toy.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.w + 'px' });
    }

    function giveBack() {
      clearLights();
      pennies.forEach(p => {
        p.el.classList.remove('away');
        toDish(p);
      });
      toys.forEach(t => t.classList.remove('bought', 'wanted'));
      wanted = null;
      layout();
      kit.log({ event: 'give-back' });
    }

    button.addEventListener('click', async () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      const paid = onCounter();
      const done = await kit.countAlong(el, paid.map(p => p.el));
      if (done && wanted && paid.reduce((sum, p) => sum + worth(p), 0) === price) {
        // The storekeeper takes the pennies into the till, and the toy comes down to her.
        toys.filter(t => t.classList.contains('bought')).forEach(t => t.classList.remove('bought'));
        paid.forEach(p => {
          p.el.classList.add('away');
          p.zone = 'till';
          p.el.dataset.zone = 'till';
        });
        wanted.classList.remove('wanted');
        wanted.classList.add('bought');
        layout();
        kit.sound.tap();
        kit.log({ event: 'bought', toy: wanted.getAttribute('aria-label'), price });
        wanted = null;
      }
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount(n) {
        price = n;
        clearLights();
        kit.log({ event: 'price', price });
      },
      action: giveBack,
      again: giveBack,
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  TKParts.toyShop = toyShop;

  // --- 2.8 Tens Treasure Hunt ---

  // One treasure at a time spills from where it is kept. She counts out ten onto the kitchen counter, and
  // each pile stays there, so at the end the piles of ten sit side by side.
  const heapSizes = [13, 12, 12, 12];

  function treasureHunt(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'treasure-hunt');
    const area = board(el);
    const counter = backdrop(el, TKSmall.kitchenCounter(), 'kitchen-counter');
    const holder = backdrop(el, '', 'treasure-holder');
    el.prepend(counter, holder);
    const button = bottomButton(el, countButton());
    const kinds = TKSmall.treasures;
    let current = 0;
    const units = kinds.map(() => 56);
    const pileUnits = kinds.map(() => 40);
    const pileShape = k => (kinds[k].id === 'crayons' ? [2, 5] : [4, 3]);

    const pieces = kinds.map((kind, k) => {
      const r = seeded(k * 13 + 5);
      return Array.from({ length: heapSizes[k] }, (_, i) => {
        const piece = {
          el: svgPiece(kind.draw(i), kind.name, `treasure movable treasure-${k}`), kind: k, index: i,
          spot: { fx: 0.5, fy: 0.5 }, jitter: { x: r(), y: r() },
          // Counted piles sit at the front of the counter at a size that lets ten fit their place.
          size: zone => {
            const u = zone && zone.startsWith('pile') ? pileUnits[k] : units[k];
            return { w: u * kind.w / 64, h: u * kind.h / 64 };
          },
        };
        area.add(piece);
        area.place(piece, 'heap', piece.spot.fx, piece.spot.fy);
        draggable(piece, el, kit, {
          can: p => p.kind === current,
          pick: clearLights,
          drop(p, point, cancelled) {
            const onCounter = !cancelled && area.inside(point, area.zones.counter, units[k] * 0.3);
            if (onCounter && p.zone !== `pile${k}`) {
              p.pileIndex = pile(k).length;
              placeInPile(p);
              kit.sound.tap();
              kit.log({ event: 'pile', kind: kind.id, count: pile(k).length });
            } else if (onCounter) {
              placeInPile(p);
            } else {
              p.el.classList.add('movable');
              if (p.zone === `pile${k}`) {
                pile(k).filter(o => o.pileIndex > p.pileIndex).forEach(o => { o.pileIndex -= 1; placeInPile(o); });
              }
              area.place(p, 'heap', p.spot.fx, p.spot.fy);
            }
          },
        });
        return piece;
      });
    });
    const pile = k => pieces[k].filter(p => p.zone === `pile${k}`).sort((a, b) => a.pileIndex - b.pileIndex);

    // Piles fill a neat block, so ten of anything is easy to see and count.
    function placeInPile(p) {
      const k = p.kind;
      const [cols, rows] = pileShape(k);
      const col = p.pileIndex % cols;
      const row = Math.min(rows - 1, Math.floor(p.pileIndex / cols));
      // A pile may overlap like a real one: she has already counted these.
      p.el.classList.remove('movable');
      const zone = area.zones[`pile${k}`];
      const { w, h } = p.size(`pile${k}`);
      const fx = zone ? (w / 2 + col * (zone.w - w) / Math.max(1, cols - 1)) / zone.w : 0.5;
      const fy = zone ? (h / 2 + row * (zone.h - h) / Math.max(1, rows - 1)) / zone.h : 0.5;
      area.place(p, `pile${k}`, fx, fy);
    }

    function clearLights() {
      kit.countAlong.cancel();
      el.classList.remove('counting', 'all-lit');
      pieces.flat().forEach(p => p.el.classList.remove('lit', 'now'));
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight - button.offsetHeight - GAP;
      fit(counter, { x: 0, y: 0, w: W, h: H });
      // The counter's top runs from the backsplash (17%) to its front edge (83%).
      const backY = H * 0.19;
      const frontY = H * 0.82;
      const pileY = backY + (frontY - backY) * (H < 360 ? 0.6 : 0.52);
      const holderH = Math.min((pileY - backY) * 1.15, W * 0.26);
      const holderW = holderH * 160 / 180;
      fit(holder, { x: GAP, y: pileY - GAP - holderH, w: holderW, h: holderH });
      const heap = area.zones.heap = { x: GAP * 2 + holderW, y: backY, w: W - holderW - GAP * 3, h: pileY - GAP - backY };
      kinds.forEach((kind, k) => heapGrid(k, heap));
      const pileH = frontY - pileY;
      area.zones.counter = { x: 0, y: pileY - GAP, w: W, h: pileH + GAP };
      const slotW = (W - GAP * 5) / 4;
      kinds.forEach((kind, k) => {
        area.zones[`pile${k}`] = { x: GAP + k * (slotW + GAP), y: pileY, w: slotW, h: pileH };
        const [cols, rows] = pileShape(k);
        pileUnits[k] = Math.min(units[k], slotW / (cols * kind.w / 64) * 0.98, pileH / (1 + (rows - 1) * 0.7) / (kind.h / 64));
      });
      pieces.flat().filter(p => p.zone && p.zone.startsWith('pile')).forEach(placeInPile);
      area.relayout();
    }

    // The heap: a loose grid with room in each cell, so no two things touch, at the largest size that fits.
    function heapGrid(k, zone) {
      const kind = kinds[k];
      const n = pieces[k].length;
      let unit = 12;
      let cols = 1;
      let rows = n;
      for (let u = 64; u >= 12; u -= 1) {
        const w = u * kind.w / 64 * 1.12;
        const h = u * kind.h / 64 * 1.18;
        cols = Math.floor(zone.w / w);
        rows = Math.floor(zone.h / h);
        if (cols * rows >= n) { unit = u; break; }
      }
      units[k] = unit;
      const cells = Array.from({ length: cols * rows }, (_, i) => i);
      const r = seeded(k * 31 + 7);
      for (let i = cells.length - 1; i > 0; i -= 1) {
        const j = Math.floor(r() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
      }
      const w = unit * kind.w / 64;
      const h = unit * kind.h / 64;
      const cw = zone.w / cols;
      const ch = zone.h / rows;
      pieces[k].forEach((p, i) => {
        const cell = cells[i];
        const x = (cell % cols) * cw + w / 2 + p.jitter.x * Math.max(0, cw - w - 2);
        const y = Math.floor(cell / cols) * ch + h / 2 + p.jitter.y * Math.max(0, ch - h - 2);
        p.spot = { fx: x / zone.w, fy: y / zone.h };
        if (p.zone === 'heap') Object.assign(p, p.spot);
      });
    }

    function show(k) {
      clearLights();
      current = k;
      holder.innerHTML = TKSmall.container(kinds[k].id);
      pieces.flat().forEach(p => p.el.classList.toggle('away', p.kind !== k && p.zone === 'heap'));
      el.dataset.treasure = kinds[k].id;
      kit.log({ event: 'treasure', kind: kinds[k].id });
    }

    button.addEventListener('click', () => {
      if (el.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(el, pile(current).map(p => p.el));
    });
    const observer = watchSize(el, layout);
    layout();
    return {
      setAmount: show,
      again() {
        clearLights();
        pile(current).forEach(p => {
          p.el.classList.add('movable');
          area.place(p, 'heap', p.spot.fx, p.spot.fy);
        });
      },
      destroy() {
        kit.countAlong.cancel();
        observer.disconnect();
        el.remove();
      },
    };
  }

  Object.assign(registry, {
    '2.1': { icon: 'fingers' },
    '2.2': {
      amounts: { label: 'Toys', min: 6, max: 10, sequence: [10, 6, 7, 8, 9] },
      mount: (stage, kit) => toyLine(stage, kit, { gapAfterFive: true }),
    },
    '2.3': { icon: 'fingers' },
    '2.4': {
      amounts: { label: 'Blocks', min: 6, max: 10, sequence: [9, 6, 7, 8, 10] },
      mount: (stage, kit) => scatteredBlocks(stage, kit, { glued: false }),
    },
    '2.5': {
      amounts: { label: 'Blocks', min: 6, max: 10, sequence: [7, 6, 8, 9, 10] },
      mount: (stage, kit) => scatteredBlocks(stage, kit, { glued: true }),
    },
    '2.6': {
      amounts: { label: 'Dots', min: 6, max: 10, sequence: [10, 7, 9, 6, 8] },
      mount: countPictures,
    },
    '2.7': {
      amounts: { label: 'Price', min: 1, max: 10, sequence: [8, 3, 6, 10, 5] },
      actions: [{ id: 'give-back', label: 'Give back' }],
      mount: (stage, kit) => toyShop(stage, kit),
    },
    '2.8': {
      amounts: { label: 'Treasure', min: 0, max: 3, sequence: [0, 1, 2, 3], names: ['Crayons', 'Raisins', 'Cotton balls', 'Buttons'] },
      mount: treasureHunt,
    },
  });
})();
