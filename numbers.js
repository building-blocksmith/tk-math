/* Chapter 5 on: written numerals, so these are the first drawings that may show one.
   Number cards 0 to 10 (the book's pages 93 to 97), picture stamps (5.2), cereal-ring snacks (5.1, 7.6),
   wooden tokens (5.3), stepping stones and a frog (5.4, 5.5), and a wall of cubbies (5.10).
   Numerals are set in the system's rounded face where it has one, large and plain, as a child would see
   them written on a card. */
const TKNumbers = (() => {
  // A number card as a DOM element, face up or face down. The numeral is text, so it stays crisp at any size.
  function card(n, { faceUp = true, className = '' } = {}) {
    const el = document.createElement('div');
    el.className = `num-card piece ${faceUp ? 'face-up' : 'face-down'} ${className}`.trim();
    el.dataset.n = n;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', faceUp ? `card ${n}` : 'card, face down');
    el.innerHTML = `<span class="num-front"><b>${n}</b></span><span class="num-back"></span>`;
    return el;
  }
  function turn(el, faceUp) {
    el.classList.toggle('face-up', faceUp);
    el.classList.toggle('face-down', !faceUp);
    el.setAttribute('aria-label', faceUp ? `card ${el.dataset.n}` : 'card, face down');
  }

  const stampDefs = {
    sun: `<circle cx="50" cy="50" r="20" fill="#e3b23c"/><g stroke="#e3b23c" stroke-width="7" stroke-linecap="round">
      <path d="M50 12 V22 M50 78 V88 M12 50 H22 M78 50 H88 M23 23 L30 30 M70 70 L77 77 M23 77 L30 70 M70 30 L77 23"/></g>`,
    star: `<path d="M50 10 L61 38 L91 39 L67 57 L76 87 L50 70 L24 87 L33 57 L9 39 L39 38 Z" fill="#d98a3d"/>`,
    heart: `<path d="M50 86 Q14 60 14 36 Q14 16 32 16 Q44 16 50 30 Q56 16 68 16 Q86 16 86 36 Q86 60 50 86 Z" fill="#c8553d"/>`,
    flower: `<g fill="#93729a"><circle cx="50" cy="26" r="15"/><circle cx="74" cy="44" r="15"/><circle cx="65" cy="72" r="15"/>
      <circle cx="35" cy="72" r="15"/><circle cx="26" cy="44" r="15"/></g><circle cx="50" cy="52" r="12" fill="#e3b23c"/>`,
    leaf: `<path d="M18 82 Q16 26 82 16 Q86 74 18 82 Z" fill="#6a994e"/><path d="M22 78 Q46 50 74 22" stroke="#4d7a37" stroke-width="4" fill="none"/>`,
  };
  const stampNames = Object.keys(stampDefs);
  // A stamp's picture, a little rough at the edges like ink.
  const stamp = name => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g opacity="0.92">${stampDefs[name]}</g></svg>`;

  // A round oat cereal ring.
  const snack = () => `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
    <ellipse cx="30" cy="53" rx="20" ry="4" fill="url(#sm-shadow)"/>
    <circle cx="30" cy="29" r="20" fill="#d9a85f"/><circle cx="30" cy="29" r="20" fill="url(#nb-oat)"/>
    <circle cx="30" cy="29" r="8" fill="#8a6a42" fill-opacity="0.55"/>
    <circle cx="30" cy="29" r="8.5" fill="none" stroke="#b78445" stroke-width="2"/>
    <g fill="#b98a4a" fill-opacity="0.6"><circle cx="18" cy="22" r="1.6"/><circle cx="40" cy="18" r="1.4"/><circle cx="43" cy="37" r="1.6"/><circle cx="20" cy="39" r="1.3"/></g></svg>`;

  // A wooden token: a peg with a painted top, sage for her and rust for the adult.
  const token = color => `<svg viewBox="0 0 80 100" aria-hidden="true" focusable="false">
    <ellipse cx="40" cy="94" rx="26" ry="5" fill="url(#sm-shadow)"/>
    <path d="M22 92 Q22 60 30 50 Q24 44 24 34 Q24 16 40 16 Q56 16 56 34 Q56 44 50 50 Q58 60 58 92 Z" fill="${color}"/>
    <path d="M22 92 Q22 60 30 50 Q24 44 24 34 Q24 16 40 16" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="3"/>
    <ellipse cx="40" cy="91" rx="18" ry="3" fill="#000" fill-opacity="0.12"/></svg>`;

  // A flat stepping stone, seen from above at a slant, with its numeral painted on.
  const stone = n => `<svg viewBox="0 0 120 80" aria-hidden="true" focusable="false">
    <ellipse cx="60" cy="46" rx="56" ry="30" fill="#5a4330" fill-opacity="0.18"/>
    <path d="M8 40 Q10 14 58 12 Q108 12 112 38 Q114 64 62 68 Q8 68 8 40 Z" fill="url(#nb-stone)"/>
    <path d="M14 34 Q24 16 60 16 Q92 16 104 30" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="3"/>
    <text x="60" y="51" text-anchor="middle" font-size="38" font-weight="700" fill="#3f3529" fill-opacity="0.85"
      font-family="ui-rounded, 'SF Pro Rounded', system-ui, sans-serif">${n}</text></svg>`;

  // A small green frog, sitting.
  const frog = () => `<svg viewBox="0 0 120 110" aria-hidden="true" focusable="false">
    <ellipse cx="60" cy="102" rx="46" ry="7" fill="url(#sm-shadow)"/>
    <path d="M16 96 Q8 80 24 74 Q30 92 46 98 Z" fill="#6f9455"/><path d="M104 96 Q112 80 96 74 Q90 92 74 98 Z" fill="#6f9455"/>
    <path d="M24 80 Q20 44 60 42 Q100 44 96 80 Q94 100 60 100 Q26 100 24 80 Z" fill="url(#nb-frog)"/>
    <path d="M40 92 Q60 98 80 92 Q72 84 60 84 Q48 84 40 92 Z" fill="#d9e3b5"/>
    <circle cx="40" cy="40" r="14" fill="url(#nb-frog)"/><circle cx="80" cy="40" r="14" fill="url(#nb-frog)"/>
    <circle cx="40" cy="38" r="8" fill="#fffbe9"/><circle cx="80" cy="38" r="8" fill="#fffbe9"/>
    <circle cx="41" cy="39" r="4.2" fill="#2d2a22"/><circle cx="81" cy="39" r="4.2" fill="#2d2a22"/>
    <path d="M46 66 Q60 74 74 66" stroke="#3f5a31" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

  // A pond's edge of grass with a stream of water across it, for the stones. 1000 by 600, stretched to fit.
  const meadow = () => `<svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <rect width="1000" height="600" fill="url(#nb-grass)"/>
    <path d="M0 170 Q260 110 520 190 Q780 270 1000 200 L1000 430 Q760 500 500 420 Q240 340 0 410 Z" fill="url(#nb-water)"/>
    <path d="M0 175 Q260 115 520 195 Q780 275 1000 205" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="6"/>
    <g fill="#ffffff" fill-opacity="0.18"><ellipse cx="300" cy="300" rx="60" ry="6"/><ellipse cx="700" cy="330" rx="80" ry="7"/></g></svg>`;

  const defs = `
  <svg class="tk-number-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <radialGradient id="nb-oat" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#f2d29a"/><stop offset="1" stop-color="#c08d4b" stop-opacity="0.4"/></radialGradient>
      <linearGradient id="nb-stone" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#dcd6c8"/><stop offset="1" stop-color="#aaa192"/></linearGradient>
      <linearGradient id="nb-frog" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#9fbf7a"/><stop offset="1" stop-color="#5f8a47"/></linearGradient>
      <linearGradient id="nb-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d4ad"/><stop offset="1" stop-color="#aebd8f"/></linearGradient>
      <linearGradient id="nb-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c4cc"/><stop offset="1" stop-color="#7fa3ae"/></linearGradient>
    </defs>
  </svg>`;
  function install() {
    TKSmall.install();
    if (!document.querySelector('.tk-number-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  const shuffle = (list, rand) => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  return { card, turn, stamp, stampNames, snack, token, stone, frog, meadow, install, shuffle };
})();
