/* Chapter 4, Numbers from Six to Ten: 4.3, 4.4, 4.5 and 4.7 on screen, and the direction cards for 4.1,
   4.2 and 4.6. 4.4 and 4.7 use Chapter 3's frame activity with a ten-frame; 4.5 is 2.7's shop with a
   nickel. Nothing in the play area shows a numeral. */
(() => {
  const { registry, board, block, fit } = TKActivities;
  const { GAP, makeScene, watchSize, frameGame } = TKParts;

  // --- 4.3 Race to Ten ---

  // Two ten-frames, hers and mine, and a coin. Heads adds one block, tails two: each tap on a frame adds
  // the next block, and a tap on a frame's last block takes it off again. A full frame glows.
  function raceToTen(stage, kit) {
    TKSmall.install();
    const el = makeScene(stage, 'race-to-ten');
    const area = board(el);
    const players = ['hers', 'mine'].map(who => {
      const card = TKFrames.frame(10);
      card.classList.add(`frame-${who}`, 'tappable');
      card.setAttribute('aria-hidden', 'false');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', who === 'hers' ? 'her ten-frame' : 'my ten-frame');
      el.append(card);
      const player = { who, card, blocks: [] };
      card.addEventListener('click', () => add(player));
      return player;
    });
    const coin = TKCoins.flipper(kit, side => { el.dataset.side = side; });
    el.append(coin.el);
    let cell = 60;

    function add(player) {
      if (player.blocks.length >= 10) return;
      kit.sound.unlock();
      const piece = { el: block(), size: () => ({ w: area.block, h: area.block }) };
      piece.el.classList.add('fixed');
      piece.el.addEventListener('click', event => {
        event.stopPropagation();
        if (player.blocks[player.blocks.length - 1] !== piece) return add(player);
        player.blocks.pop();
        area.remove(piece);
        sync(player);
        kit.log({ event: 'take-off', who: player.who, count: player.blocks.length });
      });
      area.add(piece);
      const { fx, fy } = TKFrames.cellAt(10, player.blocks.length);
      player.blocks.push(piece);
      area.place(piece, player.who, fx, fy);
      kit.sound.tap();
      sync(player);
      kit.log({ event: 'add', who: player.who, count: player.blocks.length });
    }

    function sync(player) {
      player.card.classList.toggle('full', player.blocks.length === 10);
      el.dataset[player.who] = player.blocks.length;
    }

    function layout() {
      const W = el.clientWidth;
      const H = el.clientHeight;
      // Side by side when that gives bigger boxes, one above the other otherwise. The coin sits between.
      const across = Math.min((W - GAP * 4) / (5.2 * 2 + 1.8), (H - GAP * 2) / 2.3);
      const stacked = Math.min((W - GAP * 2) / 5.2, (H - GAP * 4) / (2.3 * 2 + 1.8));
      const side = across >= stacked;
      cell = Math.floor(Math.min(side ? across : stacked, 120));
      const fb = TKFrames.frameBox(10, cell);
      const coinSize = Math.max(64, Math.min(cell * 1.5, 120));
      let boxes;
      if (side) {
        const total = fb.w * 2 + coinSize + GAP * 2;
        const x0 = (W - total) / 2;
        const y = (H - fb.h) / 2;
        boxes = [{ x: x0, y, w: fb.w, h: fb.h }, { x: x0 + fb.w + coinSize + GAP * 2, y, w: fb.w, h: fb.h }];
        fit(coin.el, { x: x0 + fb.w + GAP, y: (H - coinSize) / 2, w: coinSize, h: coinSize });
      } else {
        const total = fb.h * 2 + coinSize + GAP * 2;
        const y0 = (H - total) / 2;
        const x = (W - fb.w) / 2;
        boxes = [{ x, y: y0, w: fb.w, h: fb.h }, { x, y: y0 + fb.h + coinSize + GAP * 2, w: fb.w, h: fb.h }];
        fit(coin.el, { x: (W - coinSize) / 2, y: y0 + fb.h + GAP, w: coinSize, h: coinSize });
      }
      players.forEach((p, i) => {
        area.zones[p.who] = boxes[i];
        fit(p.card, boxes[i]);
        p.card.style.setProperty('--cell', cell + 'px');
      });
      area.block = Math.round(cell * 0.74);
      area.relayout();
    }

    function reset() {
      players.forEach(p => {
        p.blocks.forEach(b => area.remove(b));
        p.blocks = [];
        sync(p);
      });
      coin.reset();
      delete el.dataset.side;
      kit.log({ event: 'race-reset' });
    }

    const observer = watchSize(el, layout);
    layout();
    reset();
    return {
      setAmount() {},
      again: reset,
      destroy() {
        observer.disconnect();
        el.remove();
      },
    };
  }

  const tenPeek = [2000, 3000, 1500, 1000];

  Object.assign(registry, {
    '4.1': { icon: 'fingers' },
    '4.2': { icon: 'fingers' },
    '4.3': { mount: raceToTen },
    '4.4': {
      amounts: { label: 'Blocks', min: 6, max: 10, sequence: [7, 6, 8, 9, 10] },
      actions: [{ id: 'cover5', label: 'Cover five' }, { id: 'peek', label: 'Peek' }, { id: 'length', label: 'Peek length 2 s' }],
      mount: (stage, kit) => frameGame(stage, kit, { size: 10, cover: 'five+all', peekMs: tenPeek }),
    },
    '4.5': {
      amounts: { label: 'Price', min: 6, max: 10, sequence: [6, 7, 8, 9, 10] },
      actions: [{ id: 'give-back', label: 'Give back' }],
      mount: (stage, kit) => TKParts.toyShop(stage, kit, { nickel: true }),
    },
    '4.6': { icon: 'fingers' },
    '4.7': {
      amounts: { label: 'Blocks', min: 6, max: 10, sequence: [9, 6, 7, 8, 10] },
      actions: [{ id: 'peek', label: 'Peek' }],
      mount: (stage, kit) => frameGame(stage, kit, { size: 10, tray: true, cover: 'all', fillCheck: true, peekMs: [2000] }),
    },
  });
})();
