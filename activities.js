/* The activities that are built, keyed by their number in the book. An activity that is not here is
   listed, dimmed, in the menu.

   Each on-screen activity has:
     amounts  the amount picker in the script panel: a label, the range, and the amounts the script
              steps through, in the script's order.
     mount(stage, kit)  draws the activity into the play area and returns
              { setAmount(n), again(), destroy() }.
   An activity can also list adult actions, buttons in the script panel that call handle.action(id).
   kit gives sound (kit.sound.tap(), kit.sound.knock()), countAlong(scene, items) and log(event).
   Chapter 1's other activities are in chapter1.js.

   Nothing in the play area shows a numeral before Chapter 5. */
const TKActivities = (() => {
  const wait = ms => new Promise(done => setTimeout(done, ms));

  // "Count with me": each item lights in turn, one count apart, with a soft wooden tap. After the last,
  // the whole group glows together for a moment, because the last number counted is how many.
  // beats sets how many counts there are when it differs from the items (1.10 replays the knocks she heard),
  // and sound chooses the tap or the knock.
  function makeCountAlong(kit) {
    let run = 0;
    async function countAlong(scene, items, { beats = items.length, sound = 'tap' } = {}) {
      const id = ++run;
      const pace = kit.pace();
      scene.classList.add('counting');
      items.forEach(item => item.classList.remove('lit', 'now', 'counted'));
      kit.log({ event: 'count-start', count: items.length, beats });
      for (let index = 0; index < beats; index += 1) {
        if (id !== run) return false;
        const item = items[index];
        items.forEach(other => other.classList.remove('now'));
        item?.classList.add('lit', 'now');
        kit.sound[sound]();
        kit.log(item ? { event: 'lit', index, label: item.getAttribute('aria-label') } : { event: 'beat', index });
        await wait(pace);
      }
      if (id !== run) return false;
      items.forEach(item => item.classList.remove('now'));
      // The group glows together only when every count found one item and every item was counted.
      if (beats === items.length && beats > 0) {
        scene.classList.add('all-lit');
        kit.log({ event: 'all-lit', count: items.length });
      }
      await wait(pace * 1.4);
      if (id !== run) return false;
      scene.classList.remove('all-lit', 'counting');
      items.forEach(item => item.classList.remove('lit'));
      kit.log({ event: 'count-end' });
      return true;
    }
    countAlong.cancel = () => { run += 1; };
    return countAlong;
  }

  // The child's large "Count with me" button, in the play area.
  function countButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'child-button count-along';
    button.innerHTML = '<span class="count-icon" aria-hidden="true"><i></i><i></i><i></i></span>'
      + '<span class="child-label">Count with me</span>';
    return button;
  }

  // A toy, stuffed animal or other countable thing she taps. Each tap counts it once: it hops, taps,
  // and keeps a soft glow until Again.
  function countable(scene, kit, label, svg, index) {
    const toy = document.createElement('button');
    toy.type = 'button';
    toy.className = 'toy';
    toy.setAttribute('aria-label', label);
    toy.innerHTML = svg;
    toy.addEventListener('click', () => {
      if (scene.classList.contains('counting')) return;
      kit.sound.unlock();
      if (toy.classList.contains('counted')) {
        kit.log({ event: 'tap-again', index });
        return;
      }
      toy.classList.add('counted', 'hop');
      setTimeout(() => toy.classList.remove('hop'), 420);
      kit.sound.tap();
      kit.log({ event: 'counted', index });
    });
    return toy;
  }

  // Toys standing in a line. Each tap counts a toy once.
  function toyLine(stage, kit, { first = 0, gapAfterFive = false } = {}) {
    const scene = document.createElement('div');
    scene.className = 'scene toy-line';
    const row = document.createElement('div');
    row.className = 'toy-row';
    const button = countButton();
    scene.append(row, button);
    stage.append(scene);
    let toys = [];
    let count = 0;

    function size() {
      const box = scene.getBoundingClientRect();
      if (!box.width) return;
      const gap = 0.14;
      const extra = gapAfterFive && count > 5 ? 0.5 : 0;
      const across = (box.width - 24) / (count + (count - 1) * gap + extra);
      const tall = (box.height - button.offsetHeight - 40) * 0.8;
      // Past five, a screen too narrow for one row of large toys puts the next toys in a second row,
      // so the five still stand apart, as long as two rows give bigger toys.
      const stacked = Math.floor(Math.min((box.width - 24) / (5 + 4 * gap), (tall - 16) / 2 / 1.08, 172));
      const twoRows = gapAfterFive && count > 5 && across < 76 && stacked > across;
      row.classList.toggle('two-rows', twoRows);
      const toy = twoRows ? stacked : Math.floor(Math.max(36, Math.min(across, tall, 172)));
      scene.style.setProperty('--toy', toy + 'px');
    }

    function build(n) {
      count = n;
      kit.countAlong.cancel();
      scene.classList.remove('counting', 'all-lit');
      row.replaceChildren();
      toys = Array.from({ length: n }, (_, index) => {
        const toy = countable(scene, kit, TKToys.names[(first + index) % TKToys.count], TKToys.svg(first + index), index);
        if (gapAfterFive && index === 5) {
          toy.classList.add('after-five');
          const gap = document.createElement('span');
          gap.className = 'row-break';
          row.append(gap);
        }
        row.append(toy);
        return toy;
      });
      size();
    }

    button.addEventListener('click', () => {
      if (scene.classList.contains('counting')) return;
      kit.sound.unlock();
      kit.countAlong(scene, toys);
    });

    const resize = new ResizeObserver(size);
    resize.observe(scene);
    return {
      setAmount: build,
      again() {
        kit.countAlong.cancel();
        scene.classList.remove('counting', 'all-lit');
        toys.forEach(toy => toy.classList.remove('counted', 'lit', 'now'));
      },
      destroy() {
        kit.countAlong.cancel();
        resize.disconnect();
        scene.remove();
      },
    };
  }

  // Off-screen activities show a calm card for the adult. Its text is the activity's own title and purpose.
  const cardIcons = {
    fingers: `<svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M38 112 L36 76 Q30 66 26 56 Q23 49 29 47 Q35 46 39 55 L44 64 L44 24 Q44 17 50 17 Q56 17 56 24 L56 56
        L57 14 Q57 7 63 7 Q69 7 69 14 L69 56 L71 20 Q71 13 77 13 Q83 13 83 20 L83 60 L85 32 Q85 26 91 26 Q97 26 96 33
        L94 82 Q92 100 80 112 Z" fill="url(#tk-maple)" stroke="#6b4a31" stroke-opacity="0.45" stroke-width="1.6"
        stroke-linejoin="round"/></svg>`,
  };

  function directionCard(stage, activity, icon = 'fingers') {
    const card = document.createElement('div');
    card.className = 'scene direction-card';
    card.innerHTML = `<div class="card">
      <div class="card-icon">${cardIcons[icon] || cardIcons.fingers}</div>
      <p class="card-kicker">Away from the screen</p>
      <h2 class="card-title"></h2>
      <p class="card-purpose"></p>
      <p class="card-note">Set the screen aside and follow the script.</p>
    </div>`;
    card.querySelector('.card-title').textContent = activity.title;
    card.querySelector('.card-purpose').textContent = activity.purpose || '';
    stage.append(card);
    return { setAmount() {}, again() {}, destroy() { card.remove(); } };
  }

  const registry = {
    '1.1': {
      amounts: { label: 'Toys', min: 1, max: 5, sequence: [5] },
      mount: (stage, kit) => toyLine(stage, kit),
    },
  };

  // --- Things she drags: blocks, dishes and cookies ---

  // Each piece sits in a named zone, a rectangle of the scene, at a fraction of the zone's width and height,
  // so it keeps its place when the iPad turns or the script panel opens. layout() sets the zones.
  function board(scene) {
    const zones = {};
    const pieces = [];
    // For the browser test: where each zone is.
    scene.tkZones = zones;
    const inside = (point, zone, room = 0) => zone && point.x >= zone.x - room && point.x <= zone.x + zone.w + room
      && point.y >= zone.y - room && point.y <= zone.y + zone.h + room;
    function position(piece) {
      const zone = zones[piece.zone];
      if (!zone) return;
      const { w, h } = piece.size(piece.zone);
      piece.el.style.width = w + 'px';
      piece.el.style.height = h + 'px';
      piece.el.style.left = (zone.x + piece.fx * zone.w - w / 2) + 'px';
      piece.el.style.top = (zone.y + piece.fy * zone.h - h / 2) + 'px';
    }
    return {
      zones,
      pieces,
      inside,
      zoneAt(point, names, room = 0) {
        return names.find(name => inside(point, zones[name], room)) || null;
      },
      add(piece) {
        pieces.push(piece);
        scene.append(piece.el);
        position(piece);
        return piece;
      },
      place(piece, zone, fx, fy) {
        Object.assign(piece, { zone, fx, fy });
        piece.el.dataset.zone = zone;
        position(piece);
      },
      // The fraction of a zone at a point, kept far enough in that the whole piece stays inside.
      fraction(point, zone, piece) {
        const box = zones[zone];
        const { w, h } = piece.size(zone);
        const clamp = (value, half) => Math.min(1 - half, Math.max(half, value));
        return {
          fx: clamp((point.x - box.x) / box.w, Math.min(0.5, w / 2 / box.w)),
          fy: clamp((point.y - box.y) / box.h, Math.min(0.5, h / 2 / box.h)),
        };
      },
      relayout() { pieces.forEach(position); },
      remove(piece) {
        piece.el.remove();
        pieces.splice(pieces.indexOf(piece), 1);
      },
    };
  }

  // Drag with a finger or the mouse. drop gets the piece's center in scene coordinates when she lets go.
  function draggable(piece, scene, kit, { can = () => true, pick = () => {}, drop }) {
    const el = piece.el;
    el.addEventListener('pointerdown', event => {
      if (!can(piece) || scene.classList.contains('counting')) return;
      event.preventDefault();
      kit.sound.unlock();
      try { el.setPointerCapture(event.pointerId); } catch { /* Synthetic pointers can't always be captured. */ }
      const sceneBox = scene.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const grab = { x: event.clientX - box.left, y: event.clientY - box.top };
      const start = { x: event.clientX, y: event.clientY };
      el.classList.add('dragging');
      pick(piece);
      const follow = move => {
        el.style.left = (move.clientX - sceneBox.left - grab.x) + 'px';
        el.style.top = (move.clientY - sceneBox.top - grab.y) + 'px';
      };
      const release = up => {
        el.removeEventListener('pointermove', follow);
        el.removeEventListener('pointerup', release);
        el.removeEventListener('pointercancel', release);
        el.classList.remove('dragging');
        const now = el.getBoundingClientRect();
        const center = { x: now.left - sceneBox.left + now.width / 2, y: now.top - sceneBox.top + now.height / 2 };
        // A mouse drag ends with a click on the piece. Once the piece has really moved, that click
        // is swallowed, so a drop is never read as a tap (in 7.6 it would eat the snack just placed).
        if (Math.hypot(up.clientX - start.x, up.clientY - start.y) > 6) {
          const swallow = click => {
            if (el.contains(click.target)) { click.stopPropagation(); click.preventDefault(); }
          };
          scene.addEventListener('click', swallow, true);
          setTimeout(() => scene.removeEventListener('click', swallow, true), 400);
        }
        drop(piece, center, up.type === 'pointercancel');
      };
      el.addEventListener('pointermove', follow);
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
    });
  }

  // A maple block, as in Block Tray.
  function block(label = 'block') {
    const el = document.createElement('div');
    el.className = 'piece block';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label);
    return el;
  }

  // A walnut tray or a small linen mat drawn into a zone.
  function surface(scene, className) {
    const el = document.createElement('div');
    el.className = className;
    el.setAttribute('aria-hidden', 'true');
    scene.append(el);
    return el;
  }

  function fit(el, zone) {
    Object.assign(el.style, { left: zone.x + 'px', top: zone.y + 'px', width: zone.w + 'px', height: zone.h + 'px' });
  }

  return {
    registry, makeCountAlong, directionCard, countButton, countable, toyLine, board, draggable, block, surface, fit, wait,
  };
})();
