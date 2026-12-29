/* =====================================================================
   Free Sharing, URL Hash Encoding, QR Code & Standalone HTML Export
   Zero backend, zero paywall!
   ===================================================================== */

window.Share = (() => {
  function encodeData(data) {
    // Strip heavy photos & custom audio for compact URL links
    const slim = {
      n: data.name,
      m: data.month,
      d: data.day,
      c: data.cake,
      f: data.friend,
      b: data.bonds,
      t: data.template,
      msg: data.message,
      pe: data.passcodeEnabled ? 1 : 0,
      pc: data.passcodeEnabled ? data.passcode : '',
      ce: data.countdownEnabled ? 1 : 0,
      ct: data.countdownEnabled ? data.countdownTarget : '',
      wa: data.whatsapp || '',
      mt: data.musicTrack || 'musicbox',
    };
    const json = JSON.stringify(slim);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeData(hashStr) {
    try {
      const b64 = hashStr.replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64 + '==='.slice((b64.length + 3) % 4);
      const bin = atob(pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const s = JSON.parse(new TextDecoder().decode(bytes));
      return {
        name: s.n || 'Friend',
        month: s.m || 12,
        day: s.d || 29,
        cake: s.c || 'galaxy',
        friend: s.f || 'bunny',
        bonds: Array.isArray(s.b) ? s.b : ['Sweet', 'Loyal', 'My rock'],
        template: s.t || 'cute',
        message: s.msg || '',
        passcodeEnabled: Boolean(s.pe),
        passcode: s.pc || '',
        countdownEnabled: Boolean(s.ce),
        countdownTarget: s.ct || '',
        whatsapp: s.wa || '',
        musicTrack: s.mt || 'musicbox',
        photos: [],
      };
    } catch {
      return null;
    }
  }

  function buildShareURL(data) {
    const base = window.location.href.split('#')[0];
    return `${base}#b=${encodeData(data)}`;
  }

  function whatsappURL(data, link) {
    const phone = String(data.whatsapp || '').replace(/[^\d]/g, '');
    const text = `Happy Birthday ${data.name}! 🎂💖 I made a special interactive birthday card just for you. Open it here:\n${link}`;
    return phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  function qrImageURL(link) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(link)}`;
  }

  // Export a 100% self-contained single HTML card (works offline on ANY phone!)
  async function exportStandaloneCard(data, customAudioDataUrl) {
    const payload = JSON.stringify({
      ...data,
      // Keep photos & optional custom music inside the standalone file!
      customAudio: customAudioDataUrl || null,
    }).replace(/</g, '\\u003c');

    const safeFileName = `Happy-Birthday-${String(data.name || 'Friend').replace(/[^a-z0-9]+/gi, '-')}.html`;

    // When already running as a single-file bundle, clone current document HTML directly
    const isBundled = Boolean(document.querySelector('style[data-bundled="true"]'));
    let htmlText = '';

    if (isBundled) {
      const clone = document.documentElement.cloneNode(true);
      clone.querySelector('#builder-root').innerHTML = '';
      clone.querySelector('#modal-root').innerHTML = '';
      clone.querySelector('#modal-root').hidden = true;
      clone.querySelector('#player-root').hidden = true;
      const oldGift = clone.querySelector('#gift-data-script');
      if (oldGift) oldGift.remove();
      const s = document.createElement('script');
      s.id = 'gift-data-script';
      s.textContent = `window.__GIFT_DATA__ = ${payload};`;
      clone.querySelector('head').appendChild(s);
      htmlText = '<!DOCTYPE html>\n' + clone.outerHTML;
    } else {
      // Modular mode (served over http/https): inline CSS & JS automatically
      try {
        const fetchText = async (p) => (await fetch(p)).text();
        const [styles, tplStyles, art, aud, tpl, shr, app] = await Promise.all([
          fetchText('css/styles.css'),
          fetchText('css/templates.css'),
          fetchText('js/artwork.js'),
          fetchText('js/audio.js'),
          fetchText('js/templates.js'),
          fetchText('js/share.js'),
          fetchText('js/app.js'),
        ]);
        htmlText = buildHtmlDoc({ styles, tplStyles, art, aud, tpl, shr, app, payload, title: `Happy Birthday ${data.name}!` });
      } catch {
        // Fallback when opened via file:// without server
        throw new Error('Use the bundled single-file HTML (birthday-card.html) to export offline cards directly from file://.');
      }
    }

    const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return safeFileName;
  }

  function buildHtmlDoc({ styles, tplStyles, art, aud, tpl, shr, app, payload, title }) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#100919" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Caveat:wght@500;700&family=DM+Serif+Display&family=Dancing+Script:wght@600;700&family=Fredoka:wght@500;600;700&family=IBM+Plex+Mono:wght@500;700&family=Inter:wght@400;500;600;700;800&family=Style+Script&display=swap" rel="stylesheet" />
  <style data-bundled="true">${styles}\n${tplStyles}</style>
  <script id="gift-data-script">window.__GIFT_DATA__ = ${payload};<\/script>
</head>
<body>
  <div id="ambient-bg" class="ambient-bg" aria-hidden="true"><div class="ambient-orb orb-1"></div><div class="ambient-orb orb-2"></div><div class="ambient-orb orb-3"></div></div>
  <main id="builder-root" class="builder-root"></main>
  <div id="modal-root" class="modal-root" hidden></div>
  <div id="player-root" class="player-root" hidden>
    <div class="player-chrome" id="player-chrome">
      <button type="button" class="chrome-btn" id="player-close-btn" aria-label="Close">✕</button>
      <div class="player-chrome-right">
        <button type="button" class="chrome-btn" id="player-mute-btn" aria-label="Toggle music">🔊</button>
        <button type="button" class="chrome-btn" id="player-restart-btn" aria-label="Replay">↻</button>
      </div>
    </div>
    <div id="player-stage" class="player-stage"></div>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script>${art.replace(/<\/script>/gi, '<\\/script>')}<\/script>
  <script>${aud.replace(/<\/script>/gi, '<\\/script>')}<\/script>
  <script>${tpl.replace(/<\/script>/gi, '<\\/script>')}<\/script>
  <script>${shr.replace(/<\/script>/gi, '<\\/script>')}<\/script>
  <script>${app.replace(/<\/script>/gi, '<\\/script>')}<\/script>
</body>
</html>`;
  }

  return { encodeData, decodeData, buildShareURL, whatsappURL, qrImageURL, exportStandaloneCard };
})();
