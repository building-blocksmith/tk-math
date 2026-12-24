/* The TK Math shell: the play area, the adult's script panel, the contents menu and saved progress.
   Book data is in book.js, the built activities in activities.js. */
const appRoot = document.querySelector('.app');
const stage = document.querySelector('#stage');
const matCanvas = document.querySelector('.mat');
const statusLine = document.querySelector('#status');
const $ = selector => document.querySelector(selector);

const chapters = TK_BOOK.chapters;
const activities = chapters.flatMap(chapter => chapter.activities.map(activity => ({ ...activity, chapter })));
const byId = new Map(activities.map(activity => [activity.id, activity]));
const registry = TKActivities.registry;
const isBuilt = id => Object.hasOwn(registry, id);
const built = activities.filter(activity => isBuilt(activity.id));

// --- Saved progress: the current activity, finished activities, each activity's step, panel and sound ---
const STORE = 'tk-math-progress';
const defaults = () => ({ current: built[0].id, done: {}, steps: {}, panel: 'open', sound: true });
let progress = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
    const value = { ...defaults(), ...(saved || {}) };
    if (!isBuilt(value.current)) value.current = built[0].id;
    return value;
  } catch {
    return defaults();
  }
}

function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(progress));
  } catch {
    // Private browsing can refuse storage. The app still works for this visit.
  }
}

// --- Test and debugging hooks ---
const TK = {
  ready: false,
  pace: 1000,
  log: [],
  get progress() { return JSON.parse(JSON.stringify(progress)); },
  get current() { return currentId; },
  built: built.map(activity => activity.id),
};
window.TK = TK;
// The log keeps its last 500 entries. Each carries a running number, so a reader can ask for what
// came after a point even once older entries are gone.
let logSeq = 0;
const log = entry => {
  TK.logSeq = ++logSeq;
  TK.log.push({ ...entry, seq: logSeq, activity: currentId, t: Math.round(performance.now()) });
  if (TK.log.length > 500) TK.log.shift();
};

const sound = TKWood.sound;
const kit = { sound, log, pace: () => TK.pace };
kit.countAlong = TKActivities.makeCountAlong(kit);

// --- Script text: parts to the page, and back to the scripts file's own wording ---
const labels = { check: 'Check:', turn: 'Her turn:', watch: 'Watch for:' };

function addAdultText(parent, text) {
  // **Button** names the app's buttons. Show them the way the buttons look.
  text.split(/(\*\*[^*]+\*\*)/).forEach(piece => {
    if (!piece) return;
    if (piece.startsWith('**')) {
      const name = document.createElement('b');
      name.className = 'button-name';
      name.textContent = piece.slice(2, -2);
      parent.append(name);
    } else {
      parent.append(piece);
    }
  });
}

function renderParts(parent, parts) {
  parts.forEach((part, index) => {
    if (index) parent.append(' ');
    if ('say' in part) {
      const line = document.createElement('q');
      line.className = 'say';
      line.textContent = part.say;
      parent.append(line);
    } else if ('answer' in part) {
      const answer = document.createElement('span');
      answer.className = 'answer';
      answer.textContent = `(${part.answer})`;
      parent.append(answer);
    } else {
      const doing = document.createElement('span');
      doing.className = 'do';
      addAdultText(doing, part.do);
      parent.append(doing);
    }
  });
}

const partsText = parts => parts.map(part => ('say' in part ? `"${part.say}"`
  : 'answer' in part ? `(${part.answer})` : part.do)).join(' ');

function headingMarkdown(activity) {
  const tags = [activity.optional ? 'optional' : null, activity.format === 'card' ? 'direction card' : 'on screen', activity.pages];
  return `**${activity.id} ${activity.title}** · ${tags.filter(Boolean).join(' · ')}`;
}

TK.scriptMarkdown = id => {
  const activity = byId.get(id);
  if (!activity.lines) return null;
  return [headingMarkdown(activity), `_${activity.purpose}_`, ...activity.lines.map(line => {
    const label = labels[line.kind] ? labels[line.kind] + ' ' : '';
    return (line.n ? `${line.n}. ` : '- ') + label + partsText(line.parts);
  })].join('\n');
};
TK.headings = () => activities.map(headingMarkdown);
TK.readyMarkdown = () => chapters.map(chapter => `**${chapter.ready.label}** ${chapter.ready.text}`);

// --- Opening an activity ---
let currentId = null;
let handle = null;
let amount = null;
let amountIndex = 0;
let step = 0;

const steps = activity => (activity.lines || []).filter(line => line.n);
const notes = activity => (activity.lines || []).filter(line => !line.n);
// The nearest built activity before or after this one, in book order.
const neighbor = (id, direction) => {
  const index = activities.findIndex(activity => activity.id === id);
  for (let i = index + direction; i >= 0 && i < activities.length; i += direction) {
    if (isBuilt(activities[i].id)) return activities[i];
  }
  return null;
};

// preview opens an activity that isn't built yet, for screenshots of its direction card.
function open(id, { preview = false } = {}) {
  const activity = byId.get(id);
  if (!activity || (!isBuilt(id) && !preview)) return false;
  kit.countAlong.cancel();
  handle?.destroy();
  stage.replaceChildren();
  currentId = id;
  if (!preview) {
    progress.current = id;
    save();
  }
  const definition = registry[id] || {};
  step = Math.min(progress.steps[id] || 0, Math.max(0, steps(activity).length - 1));
  amountIndex = 0;
  amount = definition.amounts ? definition.amounts.sequence[0] : null;
  handle = activity.format === 'card'
    ? TKActivities.directionCard(stage, activity, definition.icon)
    : definition.mount(stage, kit);
  if (amount !== null) handle.setAmount(amount);
  stage.dataset.activity = id;
  stage.dataset.format = activity.format;
  renderPanel();
  statusLine.textContent = `${activity.id} ${activity.title}`;
  log({ event: 'open', id });
  return true;
}
TK.open = open;

function renderPanel() {
  const activity = byId.get(currentId);
  const definition = registry[currentId] || {};
  $('#where-number').textContent = `Chapter ${activity.chapter.number} · ${activity.id}`;
  $('#where-title').textContent = activity.title;
  const tags = [activity.format === 'card' ? 'Off screen' : 'On screen', activity.optional ? 'Optional' : null, activity.pages];
  $('#tags').textContent = tags.filter(Boolean).join(' · ');
  $('#purpose').textContent = activity.purpose || '';

  const list = $('#steps');
  list.replaceChildren();
  steps(activity).forEach((line, index) => {
    const item = document.createElement('li');
    item.className = 'step';
    item.dataset.kind = line.kind;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-button';
    button.dataset.index = index;
    const number = document.createElement('span');
    number.className = 'step-number';
    number.textContent = line.n;
    const text = document.createElement('span');
    text.className = 'step-text';
    if (labels[line.kind]) {
      const label = document.createElement('b');
      label.className = 'step-label';
      label.textContent = labels[line.kind];
      text.append(label, ' ');
    }
    renderParts(text, line.parts);
    button.append(number, text);
    button.addEventListener('click', () => setStep(index));
    item.append(button);
    list.append(item);
  });

  const noteBox = $('#notes');
  noteBox.replaceChildren();
  notes(activity).forEach(line => {
    const note = document.createElement('p');
    note.className = 'note';
    if (labels[line.kind]) {
      const label = document.createElement('b');
      label.textContent = labels[line.kind];
      note.append(label, ' ');
    }
    renderParts(note, line.parts);
    noteBox.append(note);
  });

  // The amount picker: a small row of amounts within the activity's range.
  const amounts = definition.amounts;
  const picker = $('#amounts');
  picker.hidden = !amounts || amounts.max === amounts.min;
  const chips = $('#amount-chips');
  chips.replaceChildren();
  if (amounts) {
    $('#amounts-label').textContent = amounts.label;
    chips.setAttribute('aria-label', amounts.label);
    for (let value = amounts.min; value <= amounts.max; value += 1) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'adult-button chip';
      chip.setAttribute('role', 'radio');
      chip.dataset.amount = value;
      chip.textContent = amounts.names ? amounts.names[value] : value;
      if (amounts.names) chip.classList.add('named');
      chip.addEventListener('click', () => setAmount(value));
      chips.append(chip);
    }
  }
  // The activity's own adult buttons, such as Spread out or Knock, sit before Again.
  document.querySelectorAll('#round-controls .action-button').forEach(button => button.remove());
  (definition.actions || []).forEach(({ id, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'adult-button text-button action-button';
    button.dataset.action = id;
    button.textContent = label;
    button.addEventListener('click', () => {
      log({ event: 'action', id });
      handle?.action?.(id);
    });
    $('#again').before(button);
  });
  $('#round-controls').hidden = activity.format === 'card';
  $('#next-round').hidden = !amounts || amounts.sequence.length < 2;
  syncAmount();
  syncSteps();

  const back = neighbor(currentId, -1);
  const next = neighbor(currentId, 1);
  const backButton = $('#activity-back');
  const nextButton = $('#activity-next');
  backButton.disabled = !back;
  nextButton.disabled = !next;
  backButton.textContent = back ? `‹ ${back.id}` : '‹ Previous';
  nextButton.textContent = next ? `${next.id} ›` : 'Next ›';
  backButton.setAttribute('aria-label', back ? `Previous activity: ${back.id} ${back.title}` : 'No earlier activity built yet');
  nextButton.setAttribute('aria-label', next ? `Next activity: ${next.id} ${next.title}` : 'No later activity built yet');
  // Start at the top, but on a short screen keep the current step in view rather than the purpose.
  $('#panel-body').scrollTop = 0;
  document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}

function syncAmount() {
  document.querySelectorAll('#amount-chips .chip').forEach(chip => {
    chip.setAttribute('aria-checked', String(Number(chip.dataset.amount) === amount));
  });
}

function setAmount(value) {
  if (!handle || amount === value) return;
  amount = value;
  const sequence = registry[currentId]?.amounts?.sequence || [];
  if (sequence.includes(value)) amountIndex = sequence.indexOf(value);
  handle.setAmount(value);
  syncAmount();
  log({ event: 'amount', amount: value });
}
TK.setAmount = setAmount;

function setStep(index) {
  step = index;
  progress.steps[currentId] = index;
  save();
  syncSteps();
}

function syncSteps() {
  const activity = byId.get(currentId);
  const total = steps(activity).length;
  document.querySelectorAll('#steps .step').forEach((item, index) => {
    item.classList.toggle('past', index < step);
    const button = item.querySelector('.step-button');
    if (index === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  const last = step >= total - 1;
  const done = !!progress.done[currentId];
  const next = $('#step-next');
  $('#step-back').disabled = step === 0;
  next.textContent = last ? (done ? 'Done ✓' : 'Done') : 'Next step';
  next.dataset.action = last ? 'done' : 'step';
  next.classList.toggle('finished', last && done);
  next.setAttribute('aria-label', last ? (done ? 'Finished. Tap to keep it finished' : 'Done: mark this activity finished') : 'Next step');
  $('#panel').classList.toggle('is-done', done);
  $('#activity-next').classList.toggle('suggested', done && !$('#activity-next').disabled);
  document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}

function markDone(id, value) {
  if (value) progress.done[id] = true;
  else delete progress.done[id];
  save();
  log({ event: value ? 'done' : 'undone', id });
}

// --- Panel controls ---
$('#step-back').addEventListener('click', () => setStep(Math.max(0, step - 1)));
$('#step-next').addEventListener('click', () => {
  if ($('#step-next').dataset.action === 'done') {
    markDone(currentId, true);
    statusLine.textContent = `${currentId} is finished.`;
    syncSteps();
    return;
  }
  setStep(step + 1);
});
$('#activity-back').addEventListener('click', () => {
  const back = neighbor(currentId, -1);
  if (back) open(back.id);
});
$('#activity-next').addEventListener('click', () => {
  const next = neighbor(currentId, 1);
  if (next) open(next.id);
});
$('#again').addEventListener('click', () => {
  handle?.again();
  log({ event: 'again' });
});
$('#next-round').addEventListener('click', () => {
  const sequence = registry[currentId]?.amounts?.sequence;
  if (!sequence) return;
  amountIndex = (amountIndex + 1) % sequence.length;
  amount = null;
  setAmount(sequence[amountIndex]);
});

function setPanel(state) {
  progress.panel = state;
  save();
  appRoot.dataset.panel = state;
  const open = state === 'open';
  $('#collapse').setAttribute('aria-expanded', String(open));
  $('#collapse').setAttribute('aria-label', open ? 'Hide the script' : 'Show the script');
  if (open) document.querySelector('#steps [aria-current="step"]')?.scrollIntoView({ block: 'nearest' });
}
$('#collapse').addEventListener('click', () => setPanel(progress.panel === 'open' ? 'collapsed' : 'open'));

function syncSound() {
  const button = $('#sound');
  button.setAttribute('aria-pressed', String(sound.on));
  button.title = sound.on ? 'Turn off wooden sounds' : 'Turn on wooden sounds';
}
sound.subscribe(syncSound);
$('#sound').addEventListener('click', () => {
  if (sound.on) {
    sound.setEnabled(false);
    progress.sound = false;
  } else {
    sound.setEnabled(true);
    sound.unlock();
    sound.tap();
    progress.sound = true;
  }
  save();
  syncSound();
});
// iPad Safari starts sound only after a tap, so the first tap anywhere readies it.
document.addEventListener('pointerdown', () => sound.unlock(), { capture: true });

// --- The contents menu ---
const menu = $('#menu');

function buildMenu() {
  const list = $('#menu-list');
  list.replaceChildren();
  for (const chapter of chapters) {
    const section = document.createElement('section');
    section.className = 'menu-chapter';
    const heading = document.createElement('h3');
    heading.textContent = `Chapter ${chapter.number}: ${chapter.title}`;
    const rows = document.createElement('ol');
    rows.className = 'menu-rows';
    for (const activity of chapter.activities) {
      const row = document.createElement('li');
      row.className = 'menu-row';
      row.dataset.id = activity.id;
      const openButton = document.createElement('button');
      openButton.type = 'button';
      openButton.className = 'menu-open';
      openButton.innerHTML = '<span class="menu-number"></span><span class="menu-title"></span><span class="menu-tags"></span>';
      openButton.querySelector('.menu-number').textContent = activity.id;
      openButton.querySelector('.menu-title').textContent = activity.title;
      const tags = [activity.optional ? 'Optional' : null, activity.format === 'card' ? 'Off screen' : null,
        isBuilt(activity.id) ? null : 'Not built yet'];
      openButton.querySelector('.menu-tags').textContent = tags.filter(Boolean).join(' · ');
      if (!isBuilt(activity.id)) {
        openButton.disabled = true;
        row.classList.add('unbuilt');
      }
      openButton.addEventListener('click', () => {
        if (open(activity.id)) closeMenu();
      });
      const mark = document.createElement('button');
      mark.type = 'button';
      mark.className = 'menu-mark';
      mark.addEventListener('click', () => {
        if (!progress.done[activity.id]) return;
        markDone(activity.id, false);
        refreshMenu();
        if (activity.id === currentId) syncSteps();
      });
      row.append(mark, openButton);
      rows.append(row);
    }
    const ready = document.createElement('p');
    ready.className = 'menu-ready';
    const label = document.createElement('b');
    label.textContent = chapter.ready.label;
    ready.append(label, ' ' + chapter.ready.text);
    section.append(heading, rows, ready);
    list.append(section);
  }
}

function refreshMenu() {
  document.querySelectorAll('.menu-row').forEach(row => {
    const { id } = row.dataset;
    const done = !!progress.done[id];
    row.classList.toggle('done', done);
    row.classList.toggle('current', id === currentId);
    const openButton = row.querySelector('.menu-open');
    if (id === currentId) openButton.setAttribute('aria-current', 'true');
    else openButton.removeAttribute('aria-current');
    const mark = row.querySelector('.menu-mark');
    mark.disabled = !done;
    mark.setAttribute('aria-label', done ? `${id} is finished. Tap to uncheck` : `${id} is not finished`);
  });
}

function openMenu() {
  refreshMenu();
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
  menu.hidden = false;
  document.querySelector('.menu-row.current')?.scrollIntoView({ block: 'center' });
  $('#menu-close').focus();
}

function closeMenu() {
  menu.hidden = true;
  $('#menu-button').focus();
}

$('#menu-button').addEventListener('click', openMenu);
$('#menu-close').addEventListener('click', closeMenu);
menu.addEventListener('click', event => {
  if (event.target === menu) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) closeMenu();
});
$('#reset').addEventListener('click', () => {
  $('#reset').hidden = true;
  $('#reset-confirm').hidden = false;
});
$('#reset-cancel').addEventListener('click', () => {
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
});
$('#reset-yes').addEventListener('click', () => {
  const keep = { panel: progress.panel, sound: progress.sound };
  progress = { ...defaults(), ...keep };
  save();
  log({ event: 'reset' });
  open(progress.current);
  refreshMenu();
  $('#reset-confirm').hidden = true;
  $('#reset').hidden = false;
});

// --- The linen mat fills the play area ---
new ResizeObserver(() => {
  const inset = TKWood.fillMat(matCanvas);
  appRoot.style.setProperty('--mat-inset', inset + 'px');
}).observe(matCanvas);

// --- Start ---
TKThings.install();
buildMenu();
setPanel(progress.panel);
sound.setEnabled(progress.sound);
syncSound();
open(progress.current);
TK.ready = true;

// Offline use from the Home Screen, once the app is served over HTTPS (or at localhost on the Mac).
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
