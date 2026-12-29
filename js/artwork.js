/* =====================================================================
   Custom Shaded SVG Artwork Library (zero external image dependencies)
   4 Cakes • 3 Mascots • Heart QR • Balloons • Gift • Basket • Pixel Cake
   ===================================================================== */

window.Art = (() => {
  const CAKES = [
    { id: 'galaxy', name: 'Galaxy Classic' },
    { id: 'chocolate', name: 'Chocolate Fantasy' },
    { id: 'princess', name: 'Princess Double Storey' },
    { id: 'strawberry', name: 'Strawberry Princess' },
  ];

  const FRIENDS = [
    { id: 'bunny', name: 'Bunny' },
    { id: 'kitty', name: 'Kitty' },
    { id: 'teddy', name: 'Teddy' },
  ];

  const BONDS = [
    { id: 'Sweet', emoji: '🍬' },
    { id: 'Loyal', emoji: '🤝' },
    { id: 'My rock', emoji: '🪨' },
    { id: 'Bestie', emoji: '💖' },
    { id: 'Always there', emoji: '🌟' },
    { id: 'Kind heart', emoji: '🤍' },
  ];

  function candleMarkup(x = 100, y = 44) {
    return `
      <g class="cake-candle">
        <rect x="${x - 5}" y="${y}" width="10" height="32" rx="3" fill="url(#cndStripe)" />
        <line x1="${x}" y1="${y}" x2="${x}" y2="${y - 6}" stroke="#3b2732" stroke-width="2" stroke-linecap="round"/>
        <g class="candle-flame">
          <ellipse cx="${x}" cy="${y - 16}" rx="12" ry="15" fill="rgba(255,214,80,0.34)"/>
          <path d="M${x} ${y - 29} C${x + 9} ${y - 18}, ${x + 8} ${y - 8}, ${x} ${y - 6} C${x - 8} ${y - 8}, ${x - 9} ${y - 18}, ${x} ${y - 29} Z" fill="url(#flameGrad)"/>
          <path d="M${x} ${y - 20} C${x + 4} ${y - 14}, ${x + 4} ${y - 9}, ${x} ${y - 8} C${x - 4} ${y - 9}, ${x - 4} ${y - 14}, ${x} ${y - 20} Z" fill="#fffbe6"/>
        </g>
      </g>`;
  }

  function cakeDefs() {
    return `<defs>
      <linearGradient id="cndStripe" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff7eb6"/><stop offset="50%" stop-color="#fff0f6"/><stop offset="100%" stop-color="#ff4d94"/>
      </linearGradient>
      <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff380"/><stop offset="55%" stop-color="#ff9f1c"/><stop offset="100%" stop-color="#ff4d4d"/>
      </linearGradient>
      <linearGradient id="galaxyGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2b1b5a"/><stop offset="52%" stop-color="#6c3ea8"/><stop offset="100%" stop-color="#e84393"/>
      </linearGradient>
      <linearGradient id="chocoGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6f3f2a"/><stop offset="100%" stop-color="#3c1f14"/>
      </linearGradient>
      <linearGradient id="princessGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffd1e8"/><stop offset="55%" stop-color="#ff8cc2"/><stop offset="100%" stop-color="#e3569b"/>
      </linearGradient>
      <linearGradient id="strawGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff4f7"/><stop offset="100%" stop-color="#f7b7cb"/>
      </linearGradient>
      <radialGradient id="plateGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ded6e8"/>
      </radialGradient>
    </defs>`;
  }

  function cakeSVG(id = 'galaxy', showCandle = true) {
    const plate = `<ellipse cx="100" cy="166" rx="76" ry="15" fill="rgba(20,8,35,0.22)"/>
                   <ellipse cx="100" cy="160" rx="70" ry="13" fill="url(#plateGrad)"/>`;
    let body = '';
    let candleY = 48;

    if (id === 'chocolate') {
      body = `
        <rect x="42" y="102" width="116" height="58" rx="14" fill="url(#chocoGrad)"/>
        <path d="M42 114 Q52 132 62 116 Q74 138 86 116 Q100 136 114 116 Q128 134 138 116 Q150 130 158 114 L158 98 Q158 84 142 84 L58 84 Q42 84 42 98 Z" fill="#2a120a"/>
        <ellipse cx="100" cy="86" rx="58" ry="12" fill="#4f291a"/>
        <circle cx="68" cy="86" r="8" fill="#d62828"/><circle cx="100" cy="88" r="9" fill="#d62828"/><circle cx="132" cy="86" r="8" fill="#d62828"/>
        <circle cx="66" cy="83" r="2.2" fill="rgba(255,255,255,0.7)"/><circle cx="98" cy="85" r="2.4" fill="rgba(255,255,255,0.7)"/><circle cx="130" cy="83" r="2.2" fill="rgba(255,255,255,0.7)"/>
        <rect x="54" y="138" width="92" height="5" rx="2.5" fill="#d99a6c" opacity="0.5"/>
      `;
      candleY = 54;
    } else if (id === 'princess') {
      body = `
        <rect x="38" y="114" width="124" height="46" rx="12" fill="url(#princessGrad)"/>
        <path d="M38 124 Q52 138 66 124 Q82 140 100 124 Q118 140 134 124 Q148 138 162 124 L162 114 L38 114 Z" fill="#fff5fa"/>
        <rect x="58" y="76" width="84" height="42" rx="11" fill="url(#princessGrad)"/>
        <path d="M58 86 Q72 100 86 86 Q100 102 114 86 Q128 100 142 86 L142 76 L58 76 Z" fill="#fff5fa"/>
        <circle cx="52" cy="144" r="3" fill="#ffd700"/><circle cx="74" cy="146" r="3" fill="#ffd700"/><circle cx="100" cy="146" r="3" fill="#ffd700"/><circle cx="126" cy="146" r="3" fill="#ffd700"/><circle cx="148" cy="144" r="3" fill="#ffd700"/>
        <path d="M84 74 L90 62 L100 70 L110 62 L116 74 Z" fill="#ffd700" stroke="#d49400" stroke-width="1.5"/>
      `;
      candleY = 44;
    } else if (id === 'strawberry') {
      body = `
        <rect x="42" y="96" width="116" height="64" rx="14" fill="url(#strawGrad)"/>
        <rect x="42" y="124" width="116" height="12" fill="#ff7aa2" opacity="0.72"/>
        <path d="M42 106 Q54 124 68 106 Q84 126 100 106 Q116 126 132 106 Q146 122 158 106 L158 92 Q158 82 142 82 L58 82 Q42 82 42 92 Z" fill="#ff5c8a"/>
        <ellipse cx="100" cy="84" rx="58" ry="12" fill="#ff85a8"/>
        <path d="M68 86 C64 76,74 68,80 78 C84 84,74 92,68 86 Z" fill="#e61c4f"/>
        <path d="M126 86 C122 76,132 68,138 78 C142 84,132 92,126 86 Z" fill="#e61c4f"/>
        <path d="M95 86 C91 74,103 66,108 78 C112 85,100 94,95 86 Z" fill="#e61c4f"/>
        <circle cx="72" cy="144" r="3" fill="#ff5c8a"/><circle cx="100" cy="144" r="3" fill="#ff5c8a"/><circle cx="128" cy="144" r="3" fill="#ff5c8a"/>
      `;
      candleY = 50;
    } else {
      // galaxy
      body = `
        <rect x="42" y="96" width="116" height="64" rx="14" fill="url(#galaxyGrad)"/>
        <path d="M42 108 Q54 128 68 108 Q84 130 100 108 Q116 130 132 108 Q146 126 158 108 L158 92 Q158 82 142 82 L58 82 Q42 82 42 92 Z" fill="rgba(255,255,255,0.22)"/>
        <ellipse cx="100" cy="84" rx="58" ry="12" fill="#522e91"/>
        <circle cx="64" cy="128" r="2.2" fill="#ffe66d"/><circle cx="88" cy="140" r="1.8" fill="#ffffff"/>
        <circle cx="114" cy="124" r="2.5" fill="#7bf1f5"/><circle cx="136" cy="138" r="2" fill="#ffe66d"/>
        <circle cx="78" cy="116" r="1.6" fill="#ff9fd6"/><circle cx="126" cy="114" r="1.8" fill="#fff"/>
        <path d="M98 130 L100 124 L102 130 L108 132 L102 134 L100 140 L98 134 L92 132 Z" fill="#fff5b8"/>
        <circle cx="62" cy="86" r="3" fill="#ffe66d"/><circle cx="138" cy="86" r="3" fill="#7bf1f5"/>
      `;
      candleY = 50;
    }

    return `<svg viewBox="0 0 200 185" xmlns="http://www.w3.org/2000/svg">${cakeDefs()}${plate}${body}${showCandle ? candleMarkup(100, candleY) : ''}</svg>`;
  }

  function friendSVG(id = 'bunny') {
    if (id === 'kitty') {
      return `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="kitG" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#f8dce7"/></radialGradient></defs>
        <path d="M28 56 L22 18 L56 38 Z" fill="#fff" stroke="#e3b6c8" stroke-width="3" stroke-linejoin="round"/>
        <path d="M32 50 L28 28 L49 41 Z" fill="#ff9ec2"/>
        <path d="M112 56 L118 18 L84 38 Z" fill="#fff" stroke="#e3b6c8" stroke-width="3" stroke-linejoin="round"/>
        <path d="M108 50 L112 28 L91 41 Z" fill="#ff9ec2"/>
        <ellipse cx="70" cy="78" rx="46" ry="40" fill="url(#kitG)" stroke="#e3b6c8" stroke-width="3"/>
        <circle cx="52" cy="74" r="5" fill="#2b1929"/><circle cx="88" cy="74" r="5" fill="#2b1929"/>
        <circle cx="53.5" cy="72.2" r="1.8" fill="#fff"/><circle cx="89.5" cy="72.2" r="1.8" fill="#fff"/>
        <ellipse cx="40" cy="86" rx="8" ry="5" fill="#ff9ec2" opacity="0.65"/>
        <ellipse cx="100" cy="86" rx="8" ry="5" fill="#ff9ec2" opacity="0.65"/>
        <path d="M66 83 Q70 80 74 83 Q70 89 66 83 Z" fill="#ff6699"/>
        <path d="M62 90 Q66 95 70 90 Q74 95 78 90" fill="none" stroke="#3b2033" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M18 76 L34 80 M18 86 L34 86 M122 76 L106 80 M122 86 L106 86" stroke="#b98ea0" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M88 30 C96 22,106 28,96 36 C106 42,96 48,88 40 C80 48,70 42,80 36 C70 28,80 22,88 30 Z" fill="#ff4d8d"/>
        <circle cx="88" cy="35" r="4.5" fill="#ffd166"/>
      </svg>`;
    }
    if (id === 'teddy') {
      return `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="tedG" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#e3a978"/><stop offset="100%" stop-color="#b57142"/></radialGradient></defs>
        <circle cx="34" cy="40" r="18" fill="#b57142" stroke="#854b25" stroke-width="3"/>
        <circle cx="34" cy="40" r="9.5" fill="#f3cfa8"/>
        <circle cx="106" cy="40" r="18" fill="#b57142" stroke="#854b25" stroke-width="3"/>
        <circle cx="106" cy="40" r="9.5" fill="#f3cfa8"/>
        <ellipse cx="70" cy="78" rx="45" ry="42" fill="url(#tedG)" stroke="#854b25" stroke-width="3"/>
        <ellipse cx="70" cy="88" rx="20" ry="15" fill="#f6d8b8"/>
        <circle cx="52" cy="70" r="5" fill="#2a160c"/><circle cx="88" cy="70" r="5" fill="#2a160c"/>
        <circle cx="53.5" cy="68.2" r="1.7" fill="#fff"/><circle cx="89.5" cy="68.2" r="1.7" fill="#fff"/>
        <ellipse cx="40" cy="82" rx="7.5" ry="4.5" fill="#ff8fab" opacity="0.58"/>
        <ellipse cx="100" cy="82" rx="7.5" ry="4.5" fill="#ff8fab" opacity="0.58"/>
        <ellipse cx="70" cy="83" rx="6" ry="4.5" fill="#3a1e10"/>
        <path d="M62 92 Q70 98 78 92" fill="none" stroke="#3a1e10" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M64 118 L70 112 L76 118 L84 113 L82 126 L70 120 L58 126 L56 113 Z" fill="#e84393"/>
      </svg>`;
    }
    // bunny
    return `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="bunG" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f7dce8"/></radialGradient></defs>
      <ellipse cx="48" cy="34" rx="13" ry="30" transform="rotate(-10 48 34)" fill="#fff" stroke="#e4b6c9" stroke-width="3"/>
      <ellipse cx="48" cy="36" rx="6.5" ry="20" transform="rotate(-10 48 36)" fill="#ffa8c9"/>
      <ellipse cx="92" cy="34" rx="13" ry="30" transform="rotate(10 92 34)" fill="#fff" stroke="#e4b6c9" stroke-width="3"/>
      <ellipse cx="92" cy="36" rx="6.5" ry="20" transform="rotate(10 92 36)" fill="#ffa8c9"/>
      <ellipse cx="70" cy="84" rx="44" ry="39" fill="url(#bunG)" stroke="#e4b6c9" stroke-width="3"/>
      <circle cx="53" cy="79" r="5" fill="#2b1929"/><circle cx="87" cy="79" r="5" fill="#2b1929"/>
      <circle cx="54.5" cy="77.2" r="1.8" fill="#fff"/><circle cx="88.5" cy="77.2" r="1.8" fill="#fff"/>
      <ellipse cx="40" cy="91" rx="8.5" ry="5" fill="#ff9ac0" opacity="0.68"/>
      <ellipse cx="100" cy="91" rx="8.5" ry="5" fill="#ff9ac0" opacity="0.68"/>
      <path d="M66 88 Q70 85 74 88 Q70 93 66 88 Z" fill="#ff6699"/>
      <path d="M63 95 Q66.5 99 70 95 Q73.5 99 77 95" fill="none" stroke="#3b2033" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M58 118 C58 111, 70 111, 70 118 C70 111, 82 111, 82 118 C82 126, 70 131, 70 131 C70 131, 58 126, 58 118 Z" fill="#ff4d8d"/>
    </svg>`;
  }

  function heartQRSVG() {
    // Crisp decorative heart filled with geometric QR-style blocks
    let blocks = '';
    const seed = [
      [3,2],[4,2],[5,2],[8,2],[9,2],[10,2],
      [2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,3],
      [2,4],[3,4],[5,4],[6,4],[7,4],[9,4],[10,4],[11,4],
      [2,5],[4,5],[6,5],[8,5],[11,5],
      [3,6],[4,6],[5,6],[7,6],[8,6],[10,6],
      [4,7],[6,7],[7,7],[9,7],[10,7],
      [5,8],[6,8],[8,8],[9,8],
      [6,9],[7,9],[8,9],
      [7,10]
    ];
    for (const [cx, cy] of seed) {
      blocks += `<rect x="${cx * 9 + 14}" y="${cy * 9 + 10}" width="6.5" height="6.5" rx="1.4" fill="rgba(255,255,255,0.92)"/>`;
    }
    return `<svg viewBox="0 0 160 148" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hqGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff4b8b"/><stop offset="55%" stop-color="#c8215b"/><stop offset="100%" stop-color="#8b1443"/>
        </linearGradient>
      </defs>
      <path d="M80 136 C26 98, 6 66, 6 42 C6 18, 25 4, 46 4 C61 4, 73 12, 80 25 C87 12, 99 4, 114 4 C135 4, 154 18, 154 42 C154 66, 134 98, 80 136 Z" fill="url(#hqGrad)"/>
      <path d="M80 128 C32 94, 14 64, 14 42 C14 23, 29 12, 46 12 C60 12, 72 20, 80 34 C88 20, 100 12, 114 12 C131 12, 146 23, 146 42 C146 64, 128 94, 80 128 Z" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2"/>
      ${blocks}
    </svg>`;
  }

  function balloonSVG(color = '#ff5c93') {
    return `<svg viewBox="0 0 80 105" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="bl${color.slice(1)}" cx="32%" cy="28%" r="65%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.75"/><stop offset="35%" stop-color="${color}"/><stop offset="100%" stop-color="${color}"/></radialGradient></defs>
      <path d="M40 78 Q34 92 43 102" fill="none" stroke="rgba(160,110,130,0.75)" stroke-width="2" stroke-linecap="round"/>
      <polygon points="36,78 44,78 40,70" fill="${color}"/>
      <ellipse cx="40" cy="40" rx="31" ry="35" fill="url(#bl${color.slice(1)})"/>
      <ellipse cx="29" cy="24" rx="7" ry="12" transform="rotate(-22 29 24)" fill="rgba(255,255,255,0.5)"/>
    </svg>`;
  }

  function giftSVG(lidColor = '#ff4d8d', ribbonColor = '#ffd700') {
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="144" rx="56" ry="10" fill="rgba(0,0,0,0.18)"/>
      <rect x="26" y="70" width="108" height="72" rx="12" fill="${lidColor}"/>
      <rect x="70" y="70" width="20" height="72" fill="${ribbonColor}"/>
      <rect x="18" y="48" width="124" height="28" rx="10" fill="${lidColor}" filter="brightness(1.06)"/>
      <rect x="70" y="48" width="20" height="28" fill="${ribbonColor}"/>
      <path d="M80 48 C62 18, 28 24, 42 46 C48 54, 68 50, 80 48 Z" fill="${ribbonColor}"/>
      <path d="M80 48 C98 18, 132 24, 118 46 C112 54, 92 50, 80 48 Z" fill="${ribbonColor}"/>
      <circle cx="80" cy="47" r="9" fill="#fff099"/>
    </svg>`;
  }

  function envelopeSVG(color = '#ffd37a') {
    return `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="16" width="130" height="82" rx="12" fill="#fff7e8" stroke="${color}" stroke-width="4"/>
      <path d="M12 20 L75 68 L138 20" fill="#ffe8c4" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M75 64 C66 54, 52 58, 56 70 C59 78, 75 86, 75 86 C75 86, 91 78, 94 70 C98 58, 84 54, 75 64 Z" fill="#e84393"/>
    </svg>`;
  }

  function pixelCakeSVG(color = '#ff7ab6', lit = true) {
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
      <rect x="18" y="96" width="84" height="8" fill="#d9d2e8"/>
      <rect x="24" y="76" width="72" height="20" fill="${color}"/>
      <rect x="24" y="76" width="72" height="6" fill="#fff5fa"/>
      <rect x="34" y="58" width="52" height="18" fill="${color}"/>
      <rect x="34" y="58" width="52" height="6" fill="#fff5fa"/>
      <rect x="46" y="42" width="28" height="16" fill="${color}"/>
      <rect x="46" y="42" width="28" height="5" fill="#fff5fa"/>
      <rect x="57" y="24" width="6" height="18" fill="#ffe066"/>
      ${lit ? `<g class="candle-flame"><rect x="55" y="10" width="10" height="12" fill="#ff9f1c"/><rect x="57" y="12" width="6" height="8" fill="#fff78a"/></g>` : ''}
    </svg>`;
  }

  function melonCakeSVG() {
    return `<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
      <g class="melon-half melon-half--l">
        <path d="M110 18 L24 114 Q66 132 110 132 Z" fill="#2e8b57"/>
        <path d="M110 22 L34 108 Q70 124 110 124 Z" fill="#fff2e2"/>
        <path d="M110 28 L42 103 Q74 117 110 117 Z" fill="#ff4757"/>
        <circle cx="80" cy="86" r="3.2" fill="#2c1414"/><circle cx="96" cy="96" r="3.2" fill="#2c1414"/><circle cx="72" cy="102" r="3.2" fill="#2c1414"/>
      </g>
      <g class="melon-half melon-half--r">
        <path d="M110 18 L196 114 Q154 132 110 132 Z" fill="#2e8b57"/>
        <path d="M110 22 L186 108 Q150 124 110 124 Z" fill="#fff2e2"/>
        <path d="M110 28 L178 103 Q146 117 110 117 Z" fill="#ff4757"/>
        <circle cx="140" cy="86" r="3.2" fill="#2c1414"/><circle cx="124" cy="96" r="3.2" fill="#2c1414"/><circle cx="148" cy="102" r="3.2" fill="#2c1414"/>
      </g>
      <rect x="106" y="4" width="8" height="22" rx="2" fill="#ffe066"/>
      <g class="candle-flame"><circle cx="110" cy="2" r="6" fill="#ff9f1c"/></g>
    </svg>`;
  }

  return {
    CAKES,
    FRIENDS,
    BONDS,
    cakeSVG,
    friendSVG,
    heartQRSVG,
    balloonSVG,
    giftSVG,
    envelopeSVG,
    pixelCakeSVG,
    melonCakeSVG,
  };
})();
