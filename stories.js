/* Things for Chapters 6 and 7: wooden fish in two tones (6.3, 6.4, 7.4), a pond, a paper bag (6.5),
   a wooden die (6.6) and balloons (7.7). The cookies, plates and stuffed animals come from things.js,
   and the pennies from small.js. */
const TKStory = (() => {
  const tones = {
    light: ['#e9c995', '#c99a5e', '#a97b45'],
    dark: ['#8a5a3a', '#6b4129', '#4f2f1d'],
  };

  // A wooden fish, swimming right. 120 by 70.
  function fish(tone = 'light') {
    const [hi, mid, lo] = tones[tone];
    const id = `fs-${tone}`;
    return `<svg viewBox="0 0 120 70" aria-hidden="true" focusable="false">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
      <ellipse cx="58" cy="64" rx="44" ry="4.5" fill="#2e4a52" fill-opacity="0.22"/>
      <path d="M8 14 Q22 35 8 56 Q20 52 32 38 Q34 35 32 32 Q20 18 8 14 Z" fill="${mid}" stroke="${lo}" stroke-opacity="0.5" stroke-width="1.4"/>
      <path d="M28 35 Q44 8 78 8 Q110 10 114 35 Q110 60 78 62 Q44 62 28 35 Z" fill="url(#${id})" stroke="${lo}" stroke-opacity="0.55" stroke-width="1.6"/>
      <path d="M54 12 Q66 2 82 9" fill="${mid}" stroke="${lo}" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M76 12 Q68 35 76 58" stroke="${lo}" stroke-opacity="0.35" stroke-width="2" fill="none"/>
      <path d="M44 24 Q62 18 90 22 M42 46 Q64 52 92 48" stroke="${lo}" stroke-opacity="0.22" stroke-width="1.6" fill="none"/>
      <circle cx="96" cy="30" r="4.6" fill="#2d2a22"/><circle cx="97.4" cy="28.6" r="1.4" fill="#fff" fill-opacity="0.7"/>
      <path d="M40 20 Q60 12 84 14" stroke="#ffffff" stroke-opacity="0.3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  }

  // A round pond with reeds and a few stones at its edge. 400 by 300, stretched to fit.
  function pond() {
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><radialGradient id="pd-water" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stop-color="#b6d0d6"/><stop offset="1" stop-color="#7ea2ad"/></radialGradient></defs>
      <ellipse cx="200" cy="154" rx="196" ry="144" fill="#b9a98a"/>
      <ellipse cx="200" cy="150" rx="186" ry="134" fill="url(#pd-water)"/>
      <ellipse cx="200" cy="150" rx="186" ry="134" fill="none" stroke="#5f8790" stroke-opacity="0.5" stroke-width="4"/>
      <g fill="#ffffff" fill-opacity="0.22"><ellipse cx="140" cy="80" rx="46" ry="5"/><ellipse cx="270" cy="230" rx="60" ry="5"/></g>
      <g fill="#9a8f7c"><ellipse cx="40" cy="220" rx="20" ry="12"/><ellipse cx="360" cy="80" rx="16" ry="10"/><ellipse cx="372" cy="104" rx="11" ry="7"/></g>
      <g stroke="#6a8a4e" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M24 120 Q20 80 30 50"/><path d="M36 128 Q38 92 50 70"/><path d="M16 132 Q8 104 10 84"/>
        <path d="M372 230 Q380 196 372 170"/><path d="M384 238 Q396 210 394 186"/></g>
      <g fill="#7a5536"><rect x="26" y="42" width="8" height="20" rx="4"/><rect x="46" y="62" width="8" height="18" rx="4"/><rect x="367" y="162" width="8" height="18" rx="4"/></g></svg>`;
  }

  // A brown paper bag, its top folded over. 160 by 200.
  function bag() {
    return `<svg viewBox="0 0 160 200" aria-hidden="true" focusable="false">
      <ellipse cx="80" cy="194" rx="66" ry="6" fill="#5a4330" fill-opacity="0.2"/>
      <path d="M18 40 L142 40 L148 190 L12 190 Z" fill="#c9a676"/>
      <path d="M18 40 L142 40 L146 120 L14 120 Z" fill="#d3b385"/>
      <path d="M40 40 L36 190 M120 40 L124 190" stroke="#a88457" stroke-opacity="0.45" stroke-width="2"/>
      <path d="M14 26 L146 26 L142 56 L18 56 Z" fill="#b8925f"/>
      <path d="M14 26 Q80 18 146 26" stroke="#8f6c43" stroke-opacity="0.5" stroke-width="2" fill="none"/>
      <path d="M22 160 Q80 170 140 160" stroke="#a88457" stroke-opacity="0.3" stroke-width="2" fill="none"/></svg>`;
  }

  // A wooden die showing n pips. 100 by 100.
  const pipSpots = {
    1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]],
    4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
    6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]],
  };
  function die(n) {
    const pips = (pipSpots[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#3d2b20"/><circle cx="${x - 2}" cy="${y - 2}" r="2.4" fill="#fff" fill-opacity="0.18"/>`).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect x="6" y="9" width="90" height="90" rx="16" fill="#5a4330" fill-opacity="0.2"/>
      <rect x="4" y="4" width="90" height="90" rx="16" fill="url(#sm-maple-top)" stroke="#b08654" stroke-width="2"/>
      <rect x="4" y="4" width="90" height="90" rx="16" fill="url(#sm-woodgrain)" opacity="0.35"/>
      <path d="M14 12 Q49 6 84 12" stroke="#fff" stroke-opacity="0.35" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g transform="translate(-1 -1)">${pips}</g></svg>`;
  }

  // A balloon on a string, in the calm palette. 100 by 190.
  const balloonColors = ['#c8553d', '#e3b23c', '#7d9a6a', '#93729a', '#6f9bb0'];
  function balloon(i) {
    const c = balloonColors[i % balloonColors.length];
    return `<svg viewBox="0 0 100 190" aria-hidden="true" focusable="false">
      <path d="M50 112 Q42 136 54 156 Q62 172 50 190" stroke="#8b7a64" stroke-width="2" fill="none"/>
      <path d="M50 8 Q90 8 90 54 Q90 92 56 108 L50 112 L44 108 Q10 92 10 54 Q10 8 50 8 Z" fill="${c}"/>
      <path d="M44 108 L56 108 L53 116 L47 116 Z" fill="${c}"/>
      <ellipse cx="34" cy="38" rx="9" ry="16" transform="rotate(24 34 38)" fill="#fff" fill-opacity="0.35"/></svg>`;
  }

  return { fish, pond, bag, die, balloon };
})();
