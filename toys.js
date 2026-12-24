/* Small wooden toys, drawn in code as SVG. Each toy sits in a 120 by 120 box on a baseline at y = 108.
   Maple and walnut carry a shared grain filter. Painted parts use soft plant-dye colors over the grain. */
const TKToys = (() => {
  const defs = `
  <svg class="tk-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute">
    <defs>
      <linearGradient id="tk-maple" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#f3dcb6"/><stop offset="0.45" stop-color="#e0bd8e"/><stop offset="1" stop-color="#bf9064"/>
      </linearGradient>
      <linearGradient id="tk-maple-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e9cba0"/><stop offset="0.6" stop-color="#d4aa7c"/><stop offset="1" stop-color="#b3835a"/>
      </linearGradient>
      <linearGradient id="tk-walnut" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#8a5e40"/><stop offset="1" stop-color="#4d3121"/>
      </linearGradient>
      <linearGradient id="tk-cherry" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#c18a62"/><stop offset="1" stop-color="#8d5a3b"/>
      </linearGradient>
      <linearGradient id="tk-sage" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#a7b796"/><stop offset="1" stop-color="#6f8461"/>
      </linearGradient>
      <linearGradient id="tk-ochre" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#e2b86c"/><stop offset="1" stop-color="#b8873a"/>
      </linearGradient>
      <linearGradient id="tk-rust" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#c97d5d"/><stop offset="1" stop-color="#8f4a34"/>
      </linearGradient>
      <linearGradient id="tk-slate" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#93a9b7"/><stop offset="1" stop-color="#5e7586"/>
      </linearGradient>
      <linearGradient id="tk-cream" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#f6eedc"/><stop offset="1" stop-color="#d8c7a4"/>
      </linearGradient>
      <radialGradient id="tk-shadow">
        <stop offset="0" stop-color="#5a432d" stop-opacity="0.42"/><stop offset="1" stop-color="#5a432d" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="tk-glow">
        <stop offset="0" stop-color="#ffd98a" stop-opacity="0.95"/><stop offset="0.55" stop-color="#f7cf7c" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#f7cf7c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="tk-sheen" cx="0.3" cy="0.22" r="0.75">
        <stop offset="0" stop-color="#fff6e2" stop-opacity="0.55"/><stop offset="1" stop-color="#fff6e2" stop-opacity="0"/>
      </radialGradient>
      <!-- Long, faint grain lines over the whole toy, darker in the wood than in the paint. -->
      <filter id="tk-grain" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.014 0.11" numOctaves="2" seed="11" result="noise"/>
        <feColorMatrix in="noise" type="matrix"
          values="0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.15  0.62 0 0 0 -0.31" result="lines"/>
        <feComposite in="lines" in2="SourceGraphic" operator="in" result="grain"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
      </filter>
    </defs>
  </svg>`;

  const shadow = '<ellipse cx="60" cy="108.5" rx="46" ry="6" fill="url(#tk-shadow)"/>';
  const edge = 'stroke="#6b4a31" stroke-opacity="0.35" stroke-width="0.9"';

  // [name for people, drawing]. The first five are the five toys of Chapter 1.
  const toys = [
    ['wooden car', `
      <path d="M14 90 Q14 75 29 73 L43 72 Q50 52 65 51 L81 51 Q93 51 97 70 L104 72 Q110 75 110 87 L110 92 Q110 97 104 97 L20 97 Q14 97 14 90 Z" fill="url(#tk-maple)" ${edge}/>
      <path d="M52 71 Q57 59 66 58 L79 58 Q87 58 89 71 Z" fill="#5d3f2b" fill-opacity="0.55"/>
      <path d="M18 84 L106 84" stroke="#a87b55" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="34" cy="97" r="11.5" fill="url(#tk-walnut)"/><circle cx="34" cy="97" r="4" fill="url(#tk-maple)"/>
      <circle cx="89" cy="97" r="11.5" fill="url(#tk-walnut)"/><circle cx="89" cy="97" r="4" fill="url(#tk-maple)"/>`],
    ['peg doll', `
      <path d="M41 108 L41 66 Q41 55 60 55 Q79 55 79 66 L79 108 Q60 111 41 108 Z" fill="url(#tk-sage)" ${edge}/>
      <path d="M41 92 Q60 96 79 92 L79 108 Q60 111 41 108 Z" fill="url(#tk-maple-shade)" fill-opacity="0.9"/>
      <circle cx="60" cy="38" r="17" fill="url(#tk-maple)" ${edge}/>
      <path d="M43.5 36 Q44 21 60 21 Q76 21 76.5 36 Q68 30 60 30.5 Q52 30 43.5 36 Z" fill="url(#tk-ochre)"/>
      <circle cx="54" cy="41" r="1.6" fill="#5d3f2b"/><circle cx="66" cy="41" r="1.6" fill="#5d3f2b"/>`],
    ['wooden duck', `
      <path d="M14 70 Q28 80 44 80 L80 80 Q106 80 106 94 Q104 108 82 108 L40 108 Q16 106 14 70 Z" fill="url(#tk-maple)" ${edge}/>
      <rect x="72" y="62" width="22" height="22" fill="url(#tk-maple)"/>
      <circle cx="84" cy="58" r="17" fill="url(#tk-maple)" ${edge}/>
      <path d="M99 53 Q114 54 113 60 Q108 66 99 64 Z" fill="url(#tk-ochre)" ${edge}/>
      <circle cx="89" cy="53" r="2.2" fill="#4d3121"/>
      <path d="M36 88 Q54 84 70 92 Q56 100 40 96" fill="none" stroke="#9c6f4b" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>`],
    ['sailboat', `
      <rect x="58" y="16" width="4.5" height="72" rx="2" fill="url(#tk-walnut)"/>
      <path d="M65 22 L65 80 L101 80 Q94 48 65 22 Z" fill="url(#tk-cream)" ${edge}/>
      <path d="M56 36 L56 80 L28 80 Q35 58 56 36 Z" fill="url(#tk-cream)" ${edge}/>
      <path d="M62 16 L74 19.5 L62 23 Z" fill="url(#tk-rust)"/>
      <path d="M12 85 L108 85 Q101 108 80 108 L40 108 Q19 108 12 85 Z" fill="url(#tk-cherry)" ${edge}/>
      <path d="M17 92 L103 92" stroke="#f3dcb6" stroke-opacity="0.4" stroke-width="1.4"/>`],
    ['train engine', `
      <rect x="14" y="82" width="94" height="14" rx="4" fill="url(#tk-walnut)"/>
      <rect x="16" y="57" width="58" height="29" rx="13" fill="url(#tk-maple)" ${edge}/>
      <path d="M25 58 L23 40 L39 40 L37 58 Z" fill="url(#tk-walnut)"/>
      <rect x="70" y="38" width="34" height="48" rx="4" fill="url(#tk-maple-shade)" ${edge}/>
      <rect x="77" y="45" width="20" height="16" rx="3" fill="#5d3f2b" fill-opacity="0.55"/>
      <rect x="66" y="31" width="42" height="9" rx="3" fill="url(#tk-rust)"/>
      <circle cx="32" cy="98" r="9.5" fill="url(#tk-walnut)"/><circle cx="56" cy="98" r="9.5" fill="url(#tk-walnut)"/>
      <circle cx="88" cy="98" r="9.5" fill="url(#tk-walnut)"/>
      <circle cx="32" cy="98" r="3" fill="url(#tk-maple)"/><circle cx="56" cy="98" r="3" fill="url(#tk-maple)"/>
      <circle cx="88" cy="98" r="3" fill="url(#tk-maple)"/>`],
    ['wooden tree', `
      <path d="M53 108 L55 70 L65 70 L67 108 Q60 110 53 108 Z" fill="url(#tk-maple-shade)" ${edge}/>
      <path d="M60 14 Q92 16 94 48 Q94 76 60 78 Q26 76 26 48 Q28 16 60 14 Z" fill="url(#tk-sage)" ${edge}/>
      <path d="M60 14 Q92 16 94 48 Q94 76 60 78 Q26 76 26 48 Q28 16 60 14 Z" fill="url(#tk-sheen)"/>`],
    ['mushroom', `
      <path d="M46 108 L48 64 Q60 60 72 64 L74 108 Q60 110 46 108 Z" fill="url(#tk-cream)" ${edge}/>
      <path d="M13 69 Q15 25 60 23 Q105 25 107 69 Q60 79 13 69 Z" fill="url(#tk-rust)" ${edge}/>
      <circle cx="40" cy="47" r="5.5" fill="#f4ead6"/><circle cx="64" cy="37" r="4.5" fill="#f4ead6"/>
      <circle cx="84" cy="54" r="5" fill="#f4ead6"/><circle cx="58" cy="60" r="3.5" fill="#f4ead6"/>`],
    ['wooden whale', `
      <path d="M10 82 Q10 52 46 52 Q78 52 91 75 L103 61 Q109 58 112 64 L106 84 L114 95 Q112 102 104 98 L92 90 Q81 108 46 108 Q10 107 10 82 Z" fill="url(#tk-slate)" ${edge}/>
      <path d="M14 90 Q24 104 46 105 Q74 106 86 94 Q60 98 14 90 Z" fill="url(#tk-cream)" fill-opacity="0.85"/>
      <circle cx="30" cy="76" r="2.4" fill="#2f3a42"/>`],
    ['stacking rings', `
      <rect x="57" y="22" width="6" height="80" rx="3" fill="url(#tk-maple)"/>
      <rect x="18" y="96" width="84" height="12" rx="5" fill="url(#tk-walnut)"/>
      <rect x="24" y="84" width="72" height="13" rx="6.5" fill="url(#tk-rust)" ${edge}/>
      <rect x="30" y="72" width="60" height="13" rx="6.5" fill="url(#tk-ochre)" ${edge}/>
      <rect x="36" y="60" width="48" height="13" rx="6.5" fill="url(#tk-sage)" ${edge}/>
      <rect x="42" y="48" width="36" height="13" rx="6.5" fill="url(#tk-slate)" ${edge}/>
      <rect x="47" y="36" width="26" height="13" rx="6.5" fill="url(#tk-cream)" ${edge}/>
      <circle cx="60" cy="28" r="9" fill="url(#tk-maple)" ${edge}/>`],
    ['spinning top', `
      <rect x="56" y="24" width="8" height="34" rx="3" fill="url(#tk-walnut)"/>
      <circle cx="60" cy="24" r="6" fill="url(#tk-walnut)"/>
      <path d="M60 108 L28 70 Q24 61 34 57 L86 57 Q96 61 92 70 Z" fill="url(#tk-maple)" ${edge}/>
      <path d="M26 66 Q60 74 94 66 L90.5 72 Q60 80 29.5 72 Z" fill="url(#tk-rust)"/>`],
  ];

  function install() {
    if (!document.querySelector('.tk-defs')) document.body.insertAdjacentHTML('afterbegin', defs);
  }

  function svg(index) {
    const [, drawing] = toys[index % toys.length];
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">'
      + '<ellipse class="glow-ring" cx="60" cy="107" rx="58" ry="13" fill="url(#tk-glow)" opacity="0"/>'
      + `${shadow}<g filter="url(#tk-grain)">${drawing}</g>`
      + '</svg>';
  }

  return { install, svg, names: toys.map(([name]) => name), count: toys.length };
})();
