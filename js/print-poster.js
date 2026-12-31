/* ==========================================================================
   Germanly — DK Visual Dictionary Callout Poster Exporter (A3 / A4 PDF + PNG)
   Places LARGE, A4-readable German labels cleanly in the outer margins with
   thin, non-crossing leader lines pointing to exact anchor pins on the photo.
   ZERO items are ever covered by labels!
   ========================================================================== */
(function () {
  const GENDER_COLORS = {
    der: { main: '#2563EB', soft: '#EFF6FF', border: '#93C5FD' },
    die: { main: '#E11D48', soft: '#FFF1F2', border: '#FDA4AF' },
    das: { main: '#059669', soft: '#ECFDF5', border: '#6EE7B7' },
  };

  // Shared 2400 x 1560 logical poster geometry (matches A4/A3 Landscape cleanly)
  const W = 2400;
  const H = 1560;
  const IMG_X = 340;
  const IMG_Y = 235;
  const IMG_W = 1720;
  const IMG_H = 968; // exact 16:9

  function computeCalloutLayout(room) {
    const left = [];
    const right = [];
    const top = [];
    const bottom = [];

    room.nouns.forEach((n) => {
      const px = IMG_X + (n.x / 100) * IMG_W;
      const py = IMG_Y + (n.y / 100) * IMG_H;
      const entry = { noun: n, px, py };

      if (n.x < 17) left.push(entry);
      else if (n.x > 83) right.push(entry);
      else if (n.y < 48) top.push(entry);
      else bottom.push(entry);
    });

    // Sort each rail monotonically so leader lines NEVER cross each other
    left.sort((a, b) => a.py - b.py);
    right.sort((a, b) => a.py - b.py);
    top.sort((a, b) => a.px - b.px);
    bottom.sort((a, b) => a.px - b.px);

    const items = [];

    // Left margin rail (right-aligned pills facing the photo)
    const lStep = left.length > 1 ? (IMG_H - 90) / (left.length - 1) : 0;
    left.forEach((it, i) => {
      const ly = left.length === 1 ? IMG_Y + IMG_H / 2 : IMG_Y + 45 + i * lStep;
      const lx = IMG_X - 36;
      items.push({
        ...it,
        side: 'left',
        lx,
        ly,
        ax: lx,
        ay: ly,
        elbowX: IMG_X - 14,
        elbowY: ly,
      });
    });

    // Right margin rail (left-aligned pills facing the photo)
    const rStep = right.length > 1 ? (IMG_H - 90) / (right.length - 1) : 0;
    right.forEach((it, i) => {
      const ly = right.length === 1 ? IMG_Y + IMG_H / 2 : IMG_Y + 45 + i * rStep;
      const lx = IMG_X + IMG_W + 36;
      items.push({
        ...it,
        side: 'right',
        lx,
        ly,
        ax: lx,
        ay: ly,
        elbowX: IMG_X + IMG_W + 14,
        elbowY: ly,
      });
    });

    // Top margin rail (staggered 2 rows if > 6 items so large pills never touch)
    const topStart = IMG_X - 110;
    const topSpan = IMG_W + 220;
    const topUseTwoRows = top.length > 6;
    top.forEach((it, i) => {
      const t = top.length > 1 ? i / (top.length - 1) : 0.5;
      const lx = topStart + t * topSpan;
      const ly = topUseTwoRows ? (i % 2 === 0 ? 112 : 178) : 152;
      items.push({
        ...it,
        side: 'top',
        lx,
        ly,
        ax: lx,
        ay: ly + 24,
        elbowX: lx,
        elbowY: IMG_Y - 12,
      });
    });

    // Bottom margin rail (staggered 2 rows if > 6 items so large pills never touch)
    const botStart = IMG_X - 150;
    const botSpan = IMG_W + 300;
    const botUseTwoRows = bottom.length > 6;
    bottom.forEach((it, i) => {
      const t = bottom.length > 1 ? i / (bottom.length - 1) : 0.5;
      const lx = botStart + t * botSpan;
      const ly = botUseTwoRows ? (i % 2 === 0 ? IMG_Y + IMG_H + 74 : IMG_Y + IMG_H + 150) : IMG_Y + IMG_H + 92;
      items.push({
        ...it,
        side: 'bottom',
        lx,
        ly,
        ax: lx,
        ay: ly - 24,
        elbowX: lx,
        elbowY: IMG_Y + IMG_H + 12,
      });
    });

    return items;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildVectorPosterSvg(room, options, imgHref) {
    const { showLabels = true, paper = 'A4' } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;
    const items = showLabels ? computeCalloutLayout(room) : [];

    // Estimate pill width cleanly for crisp vector SVG boxes
    function pillWidth(n) {
      const labelLen = `${n.article} ${n.word}`.length;
      return Math.max(150, Math.min(300, labelLen * 15.2 + 34));
    }

    const linesSvg = items
      .map((it) => {
        const d = `M ${it.ax.toFixed(1)} ${it.ay.toFixed(1)} L ${it.elbowX.toFixed(1)} ${it.elbowY.toFixed(1)} L ${it.px.toFixed(1)} ${it.py.toFixed(1)}`;
        return `
          <path d="${d}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="${d}" fill="none" stroke="${colors.main}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="${it.px.toFixed(1)}" cy="${it.py.toFixed(1)}" r="7" fill="${colors.main}" stroke="#ffffff" stroke-width="2.6" />
        `;
      })
      .join('');

    const pillsSvg = items
      .map((it) => {
        const pw = pillWidth(it.noun);
        const ph = 48;
        let rx = it.lx - pw / 2;
        if (it.side === 'left') rx = it.lx - pw;
        else if (it.side === 'right') rx = it.lx;
        rx = Math.max(16, Math.min(W - pw - 16, rx));
        const ry = it.ly - ph / 2;
        const tx = rx + pw / 2;
        const ty = it.ly + 9;

        return `
          <g>
            <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${pw.toFixed(1)}" height="${ph}" rx="12"
              fill="#ffffff" stroke="${colors.border}" stroke-width="2.2" />
            <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle"
              font-family="Segoe UI, system-ui, -apple-system, sans-serif" font-size="25" font-weight="800">
              <tspan fill="${colors.main}">${escapeXml(it.noun.article)} </tspan><tspan fill="#0f172a">${escapeXml(it.noun.word)}</tspan>
            </text>
          </g>
        `;
      })
      .join('');

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;background:#ffffff;border-radius:10px;">
        <defs>
          <clipPath id="photo-clip">
            <rect x="${IMG_X}" y="${IMG_Y}" width="${IMG_W}" height="${IMG_H}" rx="16" />
          </clipPath>
        </defs>

        <!-- Clean Poster Header -->
        <text x="48" y="54" font-family="Segoe UI, system-ui, sans-serif" font-size="34" font-weight="800" fill="#0f172a">
          Germanly · ${escapeXml(room.title)}
        </text>
        <text x="${W - 48}" y="52" text-anchor="end" font-family="Segoe UI, system-ui, sans-serif" font-size="22" font-weight="700" fill="${colors.main}">
          ${room.gender.toUpperCase()} Palace · ${room.nouns.length} Nouns · ${escapeXml(paper)} ${showLabels ? 'Callout Poster' : 'Clean Poster'}
        </text>

        <!-- Unobstructed Hyper-Realistic Room Photo -->
        <image href="${imgHref}" x="${IMG_X}" y="${IMG_Y}" width="${IMG_W}" height="${IMG_H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photo-clip)" />
        <rect x="${IMG_X}" y="${IMG_Y}" width="${IMG_W}" height="${IMG_H}" rx="16" fill="none" stroke="#cbd5e1" stroke-width="2.5" />

        <!-- Thin Non-Crossing Leader Lines + Anchor Pins -->
        ${linesSvg}

        <!-- Large A4-Readable Outer Callout Labels -->
        ${pillsSvg}
      </svg>
    `;
  }

  function printOrSavePdf(room, options) {
    const { paper = 'A4', showLabels = true, showLegend = true } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;
    const pageSize = paper === 'A3' ? 'A3 landscape' : 'A4 landscape';
    const imgUrl = new URL(room.image, window.location.href).href;

    const posterSvg = buildVectorPosterSvg(room, { showLabels, paper }, imgUrl);

    const legendHtml = showLegend
      ? `
        <div class="p-legend">
          ${room.nouns
            .map(
              (n) =>
                `<div class="p-leg-item"><strong><span style="color:${colors.main}">${n.article}</span> ${n.word}</strong> <span>— ${n.english} (${n.urdu})</span></div>`
            )
            .join('')}
        </div>
      `
      : '';

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Germanly Poster — ${room.title} (${paper})</title>
  <style>
    @page { size: ${pageSize}; margin: 6mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; font-family: 'Segoe UI', system-ui, sans-serif; color: #0f172a; background: #fff; }
    .poster-wrap { width: 100%; }
    .p-legend {
      margin-top: 6px;
      padding: 6px 10px;
      border-top: 1px solid #e2e8f0;
      display: grid;
      grid-template-columns: repeat(${paper === 'A3' ? 5 : 4}, 1fr);
      gap: 3px 12px;
      font-size: ${paper === 'A3' ? '10px' : '8.5px'};
      line-height: 1.35;
    }
    .p-leg-item span { color: #475569; }
  </style>
</head>
<body>
  <div class="poster-wrap">${posterSvg}</div>
  ${legendHtml}
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 450); };
  </script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=1280,height=880');
    if (!win) {
      alert('Please allow pop-ups in your browser to open the A3/A4 Print & PDF sheet.');
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function downloadPngPoster(room, options) {
    const { showLabels = true } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Clean white poster background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.font = '800 34px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(`Germanly · ${room.title}`, 48, 54);

    ctx.font = '700 22px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = colors.main;
    ctx.textAlign = 'right';
    ctx.fillText(`${room.gender.toUpperCase()} Palace · ${room.nouns.length} Nouns`, W - 48, 52);

    // Rounded photo clip
    const img = await loadImage(room.image);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(IMG_X, IMG_Y, IMG_W, IMG_H, 16);
    ctx.clip();
    ctx.drawImage(img, IMG_X, IMG_Y, IMG_W, IMG_H);
    ctx.restore();

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(IMG_X, IMG_Y, IMG_W, IMG_H, 16);
    ctx.stroke();

    if (showLabels) {
      const items = computeCalloutLayout(room);

      // 1. Draw crisp thin leader lines with white halo + anchor pin dots
      items.forEach((it) => {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(it.ax, it.ay);
        ctx.lineTo(it.elbowX, it.elbowY);
        ctx.lineTo(it.px, it.py);
        ctx.stroke();

        ctx.strokeStyle = colors.main;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(it.ax, it.ay);
        ctx.lineTo(it.elbowX, it.elbowY);
        ctx.lineTo(it.px, it.py);
        ctx.stroke();

        ctx.fillStyle = colors.main;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(it.px, it.py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // 2. Draw large, bold A4-readable outer callout pills
      ctx.font = '800 25px "Segoe UI", system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      items.forEach((it) => {
        const artText = `${it.noun.article} `;
        const wordText = it.noun.word;
        const artW = ctx.measureText(artText).width;
        const wordW = ctx.measureText(wordText).width;
        const pw = Math.max(150, artW + wordW + 34);
        const ph = 48;

        let rx = it.lx - pw / 2;
        if (it.side === 'left') rx = it.lx - pw;
        else if (it.side === 'right') rx = it.lx;
        rx = Math.max(16, Math.min(W - pw - 16, rx));
        const ry = it.ly - ph / 2;

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = colors.border;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(rx, ry, pw, ph, 12);
        ctx.fill();
        ctx.stroke();

        const startX = rx + (pw - (artW + wordW)) / 2;
        ctx.fillStyle = colors.main;
        ctx.fillText(artText, startX, it.ly + 1);
        ctx.fillStyle = '#0f172a';
        ctx.fillText(wordText, startX + artW, it.ly + 1);
      });
    }

    const link = document.createElement('a');
    link.download = `germanly-${room.id}-${showLabels ? 'callout-poster' : 'clean'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  window.GermanlyPrint = { printOrSavePdf, downloadPngPoster, buildVectorPosterSvg };
})();
