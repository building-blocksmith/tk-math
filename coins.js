/* Coins for Chapters 4, 5 and 7: the penny's back (a shield) for flipping, the nickel, and a coin she
   flips with a tap (4.3, 5.3). Like the penny in small.js, they carry no lettering and no date.
   TK.flipNext ('heads' or 'tails') sets the next flip, for the browser test. */
const TKCoins = (() => {
  const shadow = '<ellipse cx="50" cy="91" rx="40" ry="6" fill="url(#sm-shadow)"/>';

  function pennyTails() {
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${shadow}
      <circle cx="50" cy="50" r="44" fill="url(#sm-copper-rim)"/>
      <circle cx="50" cy="50" r="38.5" fill="url(#sm-copper)"/>
      <circle cx="50" cy="50" r="38.5" fill="none" stroke="#6e3a1c" stroke-opacity="0.35" stroke-width="1.2"/>
      <path d="M33 30 H67 V52 Q67 68 50 76 Q33 68 33 52 Z" fill="#7a3f1e" fill-opacity="0.26"/>
      <path d="M33 30 H67 V39 H33 Z" fill="#7a3f1e" fill-opacity="0.22"/>
      <path d="M38 41 V60 M43 41 V66 M48 41 V71 M53 41 V71 M58 41 V66 M63 41 V60" stroke="#7a3f1e" stroke-opacity="0.3" stroke-width="2.2"/>
      <path d="M27 34 Q50 24 73 34" fill="none" stroke="#f9d2b0" stroke-opacity="0.5" stroke-width="2.4"/>
      <path d="M33 30 V52 Q33 68 50 76" fill="none" stroke="#f9d2b0" stroke-opacity="0.45" stroke-width="1.3"/>
      <ellipse cx="38" cy="30" rx="16" ry="9" fill="#fff2e2" fill-opacity="0.25" transform="rotate(-30 38 30)"/></svg>`;
  }

  const nickelDefs = `<defs>
    <radialGradient id="cn-nickel" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#f4f4ef"/><stop offset="0.55" stop-color="#c9cbc4"/><stop offset="1" stop-color="#8e918a"/></radialGradient>
    <linearGradient id="cn-nickel-rim" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#e4e5df"/><stop offset="1" stop-color="#7d807a"/></linearGradient></defs>`;

  // A nickel: silver, a little larger than a penny, with a profile facing the other way.
  function nickel() {
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${nickelDefs}${shadow}
      <circle cx="50" cy="50" r="46" fill="url(#cn-nickel-rim)"/>
      <circle cx="50" cy="50" r="40.5" fill="url(#cn-nickel)"/>
      <circle cx="50" cy="50" r="40.5" fill="none" stroke="#5d605b" stroke-opacity="0.35" stroke-width="1.2"/>
      <g transform="translate(100 0) scale(-1 1)">
        <path d="M36 82 Q34 70 38 64 Q34 58 35 47 Q36 32 49 29 Q61 27 64 37 Q66 41 65 45 L69 50 L65 52 Q66 55 64 57
          Q65 60 62 61 Q60 66 55 66 L55 70 Q65 73 68 82 Z" fill="#55585a" fill-opacity="0.26"/>
        <path d="M44 31 Q50 22 60 30" fill="none" stroke="#55585a" stroke-opacity="0.3" stroke-width="5" stroke-linecap="round"/>
      </g>
      <ellipse cx="38" cy="30" rx="16" ry="9" fill="#ffffff" fill-opacity="0.35" transform="rotate(-30 38 30)"/></svg>`;
  }

  // The coin she flips: a big child's button that spins and lands heads (the profile) or tails (the shield).
  function flipper(kit, onLand) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'coin-flip';
    button.setAttribute('aria-label', 'Flip the coin');
    button.innerHTML = `<span class="coin-face">${TKSmall.penny()}</span>`;
    let spinning = false;
    let side = null;
    button.addEventListener('click', () => {
      if (spinning) return;
      kit.sound.unlock();
      spinning = true;
      side = window.TK.flipNext || (Math.random() < 0.5 ? 'heads' : 'tails');
      window.TK.flipNext = null;
      button.classList.remove('landed');
      button.classList.add('spinning');
      kit.log({ event: 'flip' });
      setTimeout(() => {
        button.querySelector('.coin-face').innerHTML = side === 'heads' ? TKSmall.penny() : pennyTails();
        button.dataset.side = side;
        button.classList.remove('spinning');
        button.classList.add('landed');
        spinning = false;
        kit.sound.tap();
        kit.log({ event: 'landed', side });
        onLand(side);
      }, 900);
    });
    return { el: button, side: () => side, reset() { side = null; delete button.dataset.side; button.classList.remove('landed'); } };
  }

  return { pennyTails, nickel, flipper };
})();
