/* Shared wood and linen: the linen mat and the wooden tap, both from Block Tray.
   paintMat is Block Tray's mat. The tap plays wooden-tap.wav through an audio element, which
   iPad Safari allows once a tap has started it, with Block Tray's synthesized knock as a fallback. */
const TKWood = (() => {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function rectangle(g, x, y, w, h, radius) {
    const r = Math.min(radius, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function gradient(g, x, y, endX, endY, colors) {
    const fill = g.createLinearGradient(x, y, endX, endY);
    colors.forEach(([stop, color]) => fill.addColorStop(stop, color));
    return fill;
  }

  // Block Tray's linen mat with its dashed edge line.
  function paintMat(g, w, h, inset) {
    g.fillStyle = gradient(g, 0, 0, w * 0.7, h, [[0, '#faf1e0'], [0.55, '#ebdfca'], [1, '#dcd0b9']]);
    g.fillRect(0, 0, w, h);

    const linen = document.createElement('canvas');
    linen.width = 8;
    linen.height = 8;
    const thread = linen.getContext('2d');
    for (let i = 0; i < 8; i += 2) {
      thread.fillStyle = i % 4 === 0 ? '#66583a22' : '#fffaf052';
      thread.fillRect(i, 0, 1, 8);
      thread.fillRect(0, i, 8, 1);
    }
    thread.fillStyle = '#fff9ed65';
    thread.fillRect(0, 0, 2, 1);
    thread.fillRect(4, 4, 2, 1);
    g.fillStyle = g.createPattern(linen, 'repeat');
    g.globalAlpha = 0.48;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;

    rectangle(g, inset, inset, w - 2 * inset, h - 2 * inset, 15);
    g.lineWidth = 1;
    g.strokeStyle = '#8173583d';
    g.setLineDash([2, 3]);
    g.stroke();
    g.setLineDash([]);
  }

  // Paint a mat canvas to fill its own box. Returns the dashed line's inset.
  function fillMat(canvas) {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!w || !h) return 0;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const g = canvas.getContext('2d');
    g.setTransform(scale, 0, 0, scale, 0, 0);
    const inset = Math.round(clamp(Math.min(w, h) * 0.022, 7, 16));
    paintMat(g, w, h, inset);
    return inset;
  }

  // --- Sound ---
  const tapElement = new Audio('wooden-tap.wav?v=1');
  tapElement.id = 'wooden-tap';
  tapElement.preload = 'auto';
  // The knock for listening games (1.10) is the same recording played slower, so it sounds deeper.
  const knockElement = new Audio('wooden-tap.wav?v=1');
  knockElement.id = 'wooden-knock';
  knockElement.preload = 'auto';
  knockElement.preservesPitch = false;
  knockElement.webkitPreservesPitch = false;
  knockElement.playbackRate = 0.62;
  let enabled = true;
  let ready = false;
  let audio = null;
  let knock = null;
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  // Block Tray's synthesized wooden contact, used only if the recording can't play.
  function knockBuffer() {
    const { sampleRate } = audio;
    const length = Math.round(0.12 * sampleRate);
    const buffer = audio.createBuffer(1, length, sampleRate);
    const samples = buffer.getChannelData(0);
    const resonances = [[530, 0.18, 0.021], [940, 0.25, 0.014], [1580, 0.29, 0.008], [2470, 0.16, 0.005]];
    let seed = 27;
    let noise = 0;
    let peak = 0;
    for (let i = 0; i < length; i += 1) {
      const time = i / sampleRate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      noise += 0.44 * (seed / 2147483648 - 1 - noise);
      let signal = noise * 0.48 * Math.exp(-time / 0.006);
      for (const [frequency, level, decay] of resonances) {
        signal += Math.sin(2 * Math.PI * frequency * time) * level * Math.exp(-time / decay);
      }
      samples[i] = signal * Math.min(1, time / 0.0012) * Math.min(1, (length - i - 1) / (sampleRate * 0.012));
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    for (let i = 0; i < length; i += 1) samples[i] *= 0.34 / peak;
    return buffer;
  }

  // Call from a tap. iPad Safari starts sound only from a tap.
  function unlock() {
    if (!enabled) return;
    const SoundContext = window.AudioContext || window.webkitAudioContext;
    if (!SoundContext) return;
    try {
      if (!audio) audio = new SoundContext();
      if (audio.state !== 'running') audio.resume().then(() => { ready = true; notify(); }, () => {});
    } catch {
      // The pictures still work without sound.
    }
  }

  function playKnock(rate = 1) {
    if (!audio || audio.state !== 'running') return;
    if (!knock) knock = knockBuffer();
    const source = audio.createBufferSource();
    source.buffer = knock;
    source.playbackRate.value = rate;
    source.connect(audio.destination);
    source.onended = () => source.disconnect();
    source.start();
  }

  function tap() {
    if (!enabled) return;
    try {
      tapElement.currentTime = 0;
      tapElement.play().then(() => {
        if (!ready) { ready = true; notify(); }
      }, playKnock);
    } catch {
      playKnock();
    }
  }

  function knockSound() {
    if (!enabled) return;
    try {
      knockElement.currentTime = 0;
      knockElement.playbackRate = 0.62;
      knockElement.play().then(() => {
        if (!ready) { ready = true; notify(); }
      }, () => playKnock(0.62));
    } catch {
      playKnock(0.62);
    }
  }

  // Turning sound on from a tap should also call unlock().
  function setEnabled(on) {
    enabled = on;
    if (!on) { tapElement.pause(); knockElement.pause(); }
    notify();
  }

  const sound = {
    tap, knock: knockSound, unlock, setEnabled, element: tapElement,
    get enabled() { return enabled; },
    // Sound counts as on once a tap has started it.
    get on() { return enabled && (ready || audio?.state === 'running'); },
    subscribe(listener) { listeners.add(listener); },
  };

  return { fillMat, sound };
})();
