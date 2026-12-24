/* Stuffed animals, toy dishes and food, drawn in code as SVG. Each sits in a 120 by 120 box on a baseline
   at y = 108, like the toys in toys.js, and uses its gradients (TKToys.install adds them).
   The animals carry a soft felt texture instead of wood grain. The dishes are glazed cream ware. */
const TKThings = (() => {
  const defs = `
  <svg class="tk-thing-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <linearGradient id="tk-fawn" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#cfa477"/><stop offset="1" stop-color="#94663f"/>
      </linearGradient>
      <linearGradient id="tk-fawn-light" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#f0dcbd"/><stop offset="1" stop-color="#d6b48a"/>
      </linearGradient>
      <linearGradient id="tk-oat" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#f1eadc"/><stop offset="1" stop-color="#c7b9a1"/>
      </linearGradient>
      <linearGradient id="tk-blush" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e8b9a8"/><stop offset="1" stop-color="#c98d7b"/>
      </linearGradient>
      <linearGradient id="tk-mist" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#b7c3c9"/><stop offset="1" stop-color="#7d8e98"/>
      </linearGradient>
      <linearGradient id="tk-taupe" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#9c8572"/><stop offset="1" stop-color="#6c5848"/>
      </linearGradient>
      <linearGradient id="tk-glaze" x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0" stop-color="#fbf6ea"/><stop offset="0.7" stop-color="#ece0c8"/><stop offset="1" stop-color="#d7c6a6"/>
      </linearGradient>
      <linearGradient id="tk-tea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b98353"/><stop offset="1" stop-color="#8a5a35"/>
      </linearGradient>
      <linearGradient id="tk-bake" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#e7bd7c"/><stop offset="1" stop-color="#b98449"/>
      </linearGradient>
      <!-- A soft, even fuzz for felt and plush. -->
      <filter id="tk-felt" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise"/>
        <feColorMatrix in="noise" type="matrix"
          values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.18  0.36 0 0 0 -0.14" result="fuzz"/>
        <feComposite in="fuzz" in2="SourceGraphic" operator="in" result="felt"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="felt"/></feMerge>
      </filter>
    </defs>
  </svg>`;

  const shadow = (rx = 40) => `<ellipse cx="60" cy="108.5" rx="${rx}" ry="5.5" fill="url(#tk-shadow)"/>`;
  const soft = 'stroke="#5e4634" stroke-opacity="0.28" stroke-width="0.9"';
  const edge = 'stroke="#6b4a31" stroke-opacity="0.35" stroke-width="0.9"';
  const eye = (x, y) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#3d2b20"/><circle cx="${x + 0.7}" cy="${y - 0.8}" r="0.6" fill="#fff" fill-opacity="0.7"/>`;

  // [name, kind, drawing]. Kind decides the texture: plush animals get felt, wood gets grain, dishes and food stay smooth.
  const things = [
    ['bear', 'plush', `
      <circle cx="40" cy="28" r="9" fill="url(#tk-fawn)" ${soft}/><circle cx="40" cy="28" r="4.5" fill="url(#tk-fawn-light)"/>
      <circle cx="80" cy="28" r="9" fill="url(#tk-fawn)" ${soft}/><circle cx="80" cy="28" r="4.5" fill="url(#tk-fawn-light)"/>
      <ellipse cx="60" cy="84" rx="26" ry="22" fill="url(#tk-fawn)" ${soft}/>
      <ellipse cx="60" cy="88" rx="15" ry="13" fill="url(#tk-fawn-light)"/>
      <ellipse cx="37" cy="83" rx="8" ry="14" transform="rotate(22 37 83)" fill="url(#tk-fawn)" ${soft}/>
      <ellipse cx="83" cy="83" rx="8" ry="14" transform="rotate(-22 83 83)" fill="url(#tk-fawn)" ${soft}/>
      <ellipse cx="43" cy="102" rx="11" ry="7" fill="url(#tk-fawn)" ${soft}/><ellipse cx="43" cy="102.5" rx="6" ry="4" fill="url(#tk-fawn-light)"/>
      <ellipse cx="77" cy="102" rx="11" ry="7" fill="url(#tk-fawn)" ${soft}/><ellipse cx="77" cy="102.5" rx="6" ry="4" fill="url(#tk-fawn-light)"/>
      <circle cx="60" cy="46" r="22" fill="url(#tk-fawn)" ${soft}/>
      <ellipse cx="60" cy="54" rx="10" ry="7.5" fill="url(#tk-fawn-light)"/>
      <ellipse cx="60" cy="50.5" rx="3.8" ry="2.7" fill="#3d2b20"/>
      <path d="M60 53 L60 56 M56.5 57 Q60 59.5 63.5 57" fill="none" stroke="#3d2b20" stroke-width="1.3" stroke-linecap="round"/>
      ${eye(51, 43)}${eye(69, 43)}`],
    ['bunny', 'plush', `
      <ellipse cx="49" cy="22" rx="7" ry="19" transform="rotate(-10 49 22)" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="49" cy="23" rx="3.2" ry="13" transform="rotate(-10 49 23)" fill="url(#tk-blush)" fill-opacity="0.8"/>
      <ellipse cx="71" cy="22" rx="7" ry="19" transform="rotate(10 71 22)" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="71" cy="23" rx="3.2" ry="13" transform="rotate(10 71 23)" fill="url(#tk-blush)" fill-opacity="0.8"/>
      <ellipse cx="60" cy="87" rx="23" ry="20" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="39" cy="86" rx="7" ry="12" transform="rotate(20 39 86)" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="81" cy="86" rx="7" ry="12" transform="rotate(-20 81 86)" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="45" cy="103" rx="11" ry="6" fill="url(#tk-oat)" ${soft}/>
      <ellipse cx="75" cy="103" rx="11" ry="6" fill="url(#tk-oat)" ${soft}/>
      <circle cx="60" cy="52" r="19" fill="url(#tk-oat)" ${soft}/>
      <path d="M57 56 L63 56 L60 59.5 Z" fill="url(#tk-blush)"/>
      <path d="M60 59.5 L60 61.5 M56.5 62.5 Q60 64.5 63.5 62.5" fill="none" stroke="#7d5c4b" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="47" cy="58" r="3.5" fill="#e3a796" fill-opacity="0.35"/><circle cx="73" cy="58" r="3.5" fill="#e3a796" fill-opacity="0.35"/>
      ${eye(52, 49)}${eye(68, 49)}`],
    ['elephant', 'plush', `
      <ellipse cx="35" cy="50" rx="16" ry="19" fill="url(#tk-mist)" ${soft}/><ellipse cx="36" cy="51" rx="10" ry="13" fill="url(#tk-blush)" fill-opacity="0.55"/>
      <ellipse cx="85" cy="50" rx="16" ry="19" fill="url(#tk-mist)" ${soft}/><ellipse cx="84" cy="51" rx="10" ry="13" fill="url(#tk-blush)" fill-opacity="0.55"/>
      <ellipse cx="60" cy="87" rx="25" ry="21" fill="url(#tk-mist)" ${soft}/>
      <rect x="37" y="92" width="17" height="15" rx="7" fill="url(#tk-mist)" ${soft}/>
      <rect x="66" y="92" width="17" height="15" rx="7" fill="url(#tk-mist)" ${soft}/>
      <circle cx="60" cy="48" r="19" fill="url(#tk-mist)" ${soft}/>
      <path d="M54 58 Q53 74 58 82 Q62 88 68 84 Q71 81 67 79 Q63 80 62 75 Q61 66 66 58 Z" fill="url(#tk-mist)" ${soft}/>
      ${eye(51, 45)}${eye(69, 45)}`],
    ['lamb', 'plush', `
      <g fill="url(#tk-oat)" ${soft}>
        <circle cx="40" cy="82" r="12"/><circle cx="52" cy="72" r="12"/><circle cx="68" cy="72" r="12"/><circle cx="80" cy="82" r="12"/>
        <circle cx="44" cy="96" r="12"/><circle cx="60" cy="99" r="12"/><circle cx="76" cy="96" r="12"/><circle cx="60" cy="84" r="15"/>
      </g>
      <ellipse cx="38" cy="46" rx="11" ry="5" transform="rotate(20 38 46)" fill="url(#tk-taupe)" ${soft}/>
      <ellipse cx="82" cy="46" rx="11" ry="5" transform="rotate(-20 82 46)" fill="url(#tk-taupe)" ${soft}/>
      <ellipse cx="60" cy="52" rx="15" ry="19" fill="url(#tk-taupe)" ${soft}/>
      <g fill="url(#tk-oat)" ${soft}>
        <circle cx="51" cy="34" r="7"/><circle cx="60" cy="31" r="7.5"/><circle cx="69" cy="34" r="7"/>
      </g>
      <ellipse cx="60" cy="63" rx="5" ry="3" fill="#4f3e32"/>
      ${eye(53, 49)}${eye(67, 49)}`],
    ['tea table', 'wood', `
      <rect x="22" y="66" width="9" height="42" rx="3" fill="url(#tk-cherry)"/>
      <rect x="89" y="66" width="9" height="42" rx="3" fill="url(#tk-cherry)"/>
      <rect x="55.5" y="70" width="9" height="40" rx="3" fill="url(#tk-cherry)"/>
      <path d="M4 56 A56 16 0 0 0 116 56 L116 62 A56 16 0 0 1 4 62 Z" fill="url(#tk-cherry)" ${edge}/>
      <ellipse cx="60" cy="56" rx="56" ry="16" fill="url(#tk-maple)" ${edge}/>`],
    ['plate', 'dish', `
      <ellipse cx="60" cy="98" rx="46" ry="12" fill="#c9b796"/>
      <ellipse cx="60" cy="95" rx="46" ry="12" fill="url(#tk-glaze)" stroke="#8f9d7c" stroke-width="2.2"/>
      <ellipse cx="60" cy="96" rx="30" ry="7.5" fill="#e3d6bc" stroke="#cdbd9d" stroke-width="0.8"/>`],
    ['cup', 'dish', `
      <ellipse cx="60" cy="102" rx="34" ry="7" fill="url(#tk-glaze)" stroke="#8f9d7c" stroke-width="1.8"/>
      <path d="M80 76 Q96 74 95 85 Q94 95 78 95" fill="none" stroke="url(#tk-glaze)" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M80 76 Q96 74 95 85 Q94 95 78 95" fill="none" stroke="#8f9d7c" stroke-opacity="0.5" stroke-width="0.9"/>
      <path d="M38 68 L82 68 Q82 92 72 101 L48 101 Q38 92 38 68 Z" fill="url(#tk-glaze)" ${edge}/>
      <path d="M39.5 78 Q60 82 80.5 78" fill="none" stroke="#8f9d7c" stroke-width="2.5"/>
      <ellipse cx="60" cy="68" rx="22" ry="5.5" fill="url(#tk-tea)" stroke="#e8dcc4" stroke-width="2"/>`],
    ['spoon', 'wood', `
      <path d="M24 98 L76 52" stroke="url(#tk-maple-shade)" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="86" cy="43" rx="12" ry="17" transform="rotate(48 86 43)" fill="url(#tk-maple)" ${edge}/>
      <ellipse cx="87" cy="42" rx="7.5" ry="11.5" transform="rotate(48 87 42)" fill="#b88a5f" fill-opacity="0.35"/>`],
    ['little cake', 'food', `
      <path d="M30 76 L90 76 L90 100 Q60 106 30 100 Z" fill="url(#tk-bake)" ${edge}/>
      <path d="M30 86 Q60 91 90 86" fill="none" stroke="#c97d5d" stroke-width="3"/>
      <path d="M28 74 Q30 64 60 64 Q90 64 92 74 Q92 80 86 79 Q84 85 79 80 Q72 86 66 80 Q60 86 54 80 Q48 86 41 80 Q36 85 34 79 Q28 80 28 74 Z" fill="#fbf3e6" ${edge}/>
      <circle cx="60" cy="60" r="6" fill="url(#tk-rust)"/><path d="M60 54 Q62 50 66 50" fill="none" stroke="#6f8461" stroke-width="1.6" stroke-linecap="round"/>`],
    ['cookie', 'food', `
      <ellipse cx="60" cy="98" rx="32" ry="11" fill="#a8743f"/>
      <ellipse cx="60" cy="93" rx="32" ry="11" fill="url(#tk-bake)" ${edge}/>
      <g fill="#6b4630"><ellipse cx="48" cy="91" rx="3.2" ry="1.8"/><ellipse cx="64" cy="88" rx="3" ry="1.7"/>
        <ellipse cx="72" cy="95" rx="3.2" ry="1.8"/><ellipse cx="55" cy="98" rx="2.8" ry="1.6"/><ellipse cx="80" cy="90" rx="2.2" ry="1.3"/></g>`],
  ];

  function install() {
    if (typeof TKToys !== 'undefined') TKToys.install();
    if (!document.querySelector('.tk-thing-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  const texture = { plush: 'url(#tk-felt)', wood: 'url(#tk-grain)' };

  function svg(name) {
    const found = things.find(([n]) => n === name);
    if (!found) throw new Error(`No drawing for ${name}`);
    const [, kind, drawing] = found;
    const filter = texture[kind] ? ` filter="${texture[kind]}"` : '';
    const rx = kind === 'dish' || kind === 'food' ? 34 : kind === 'wood' && name === 'tea table' ? 56 : 40;
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">'
      + '<ellipse class="glow-ring" cx="60" cy="107" rx="58" ry="13" fill="url(#tk-glow)" opacity="0"/>'
      + `${shadow(rx)}<g${filter}>${drawing}</g>`
      + '</svg>';
  }

  // Tight boxes around the dishes and food, for pieces she drags: [x, y, width, height] of the 120 box.
  const crops = {
    plate: [12, 81, 96, 32], cup: [24, 60, 74, 52], spoon: [18, 22, 86, 84],
    'little cake': [24, 48, 72, 62], cookie: [26, 80, 68, 32],
  };
  const aspect = name => (crops[name] ? crops[name][2] / crops[name][3] : 1);

  function cropped(name) {
    const [x, y, w, h] = crops[name];
    return svg(name).replace('viewBox="0 0 120 120"', `viewBox="${x} ${y} ${w} ${h}"`);
  }

  return { install, svg, cropped, aspect, names: things.map(([name]) => name) };
})();
