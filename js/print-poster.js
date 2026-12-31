/* ==========================================================================
   Germanly — Full-Size 1-Page A4/A3 Print & PNG Poster Exporter
   - Full-width, full-size room photo (NO shrinking for outer margins!)
   - Big, A4-readable German labels placed INSIDE the photo
   - Smart local offset: large objects hold their label cleanly; small or
     crowded items (key, spoon, apple, face) nudge slightly aside with a
     short, thin connector line + tiny pin so NOTHING is ever covered!
   - Strictly fits on 1 SINGLE A4/A3 Landscape page with translations below!
   ========================================================================== */
(function () {
  const GENDER_COLORS = {
    der: { main: '#2563EB', border: '#93C5FD' },
    die: { main: '#E11D48', border: '#FDA4AF' },
    das: { main: '#059669', border: '#6EE7B7' },
  };

  const IMG_W = 1920;
  const IMG_H = 1080;

  function rectsOverlap(a, b, pad = 6) {
    return !(
      a.x + a.w + pad <= b.x ||
      b.x + b.w + pad <= a.x ||
      a.y + a.h + pad <= b.y ||
      b.y + b.h + pad <= a.y
    );
  }

  function pointInRect(px, py, r, pad = 4) {
    return px >= r.x - pad && px <= r.x + r.w + pad && py >= r.y - pad && py <= r.y + r.h + pad;
  }

  // Smart In-Photo Collision-Free Placement:
  // Keeps labels INSIDE the full-size photo, nudges only small/crowded items slightly aside
  // with a short, thin connector line so small objects (key, spoon, apple) stay 100% visible!
  function computeInPhotoLayout(room) {
    const placed = [];
    const ph = 40;
    const faceRe = /könig|königin|kind|mann|frau|arzt|koch|bäcker|lehrer|pilot/i;

    // Place small/crowded items first so they get the cleanest nearby spots
    const ordered = [...room.nouns].sort((a, b) => {
      const areaA = (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]);
      const areaB = (b.box[2] - b.box[0]) * (b.box[3] - b.box[1]);
      return areaA - areaB;
    });

    ordered.forEach((n) => {
      const px = (n.x / 100) * IMG_W;
      const py = (n.y / 100) * IMG_H;
      const [l, t, r, b] = n.box;
      const bw = ((r - l) / 100) * IMG_W;
      const bh = ((b - t) / 100) * IMG_H;

      const labelLen = `${n.article} ${n.word}`.length;
      const pw = Math.max(122, Math.min(275, labelLen * 13.6 + 30));

      const isSmallOrFace = bw < pw * 1.15 || bh < ph * 2.1 || faceRe.test(n.word);
      const halfH = Math.min(bh / 2, 75);
      const halfW = Math.min(bw / 2, 90);

      // Candidate center positions around (px, py)
      const candidates = isSmallOrFace
        ? [
            { cx: px, cy: py - halfH - ph / 2 - 14 },
            { cx: px, cy: py + halfH + ph / 2 + 14 },
            { cx: px + halfW + pw / 2 + 14, cy: py },
            { cx: px - halfW - pw / 2 - 14, cy: py },
            { cx: px + halfW + pw / 2 + 10, cy: py - halfH - ph / 2 - 10 },
            { cx: px - halfW - pw / 2 - 10, cy: py - halfH - ph / 2 - 10 },
            { cx: px + halfW + pw / 2 + 10, cy: py + halfH + ph / 2 + 10 },
            { cx: px - halfW - pw / 2 - 10, cy: py + halfH + ph / 2 + 10 },
            { cx: px, cy: py - halfH - ph * 1.7 - 18 },
            { cx: px, cy: py + halfH + ph * 1.7 + 18 },
            { cx: px + pw * 0.9, cy: py - ph * 1.5 },
            { cx: px - pw * 0.9, cy: py - ph * 1.5 },
            { cx: px + pw * 0.9, cy: py + ph * 1.5 },
            { cx: px - pw * 0.9, cy: py + ph * 1.5 },
            { cx: px, cy: py - ph * 2.8 },
            { cx: px, cy: py + ph * 2.8 },
          ]
        : [
            { cx: px, cy: py },
            { cx: px, cy: py - ph - 12 },
            { cx: px, cy: py + ph + 12 },
            { cx: px + pw * 0.65, cy: py },
            { cx: px - pw * 0.65, cy: py },
            { cx: px, cy: py - ph * 2.1 },
            { cx: px, cy: py + ph * 2.1 },
          ];

      let bestRect = null;
      let bestScore = Infinity;

      for (const c of candidates) {
        const rx = Math.max(14, Math.min(IMG_W - pw - 14, c.cx - pw / 2));
        const ry = Math.max(14, Math.min(IMG_H - ph - 14, c.cy - ph / 2));
        const rect = { x: rx, y: ry, w: pw, h: ph };

        let overlaps = 0;
        for (const p of placed) {
          if (rectsOverlap(rect, p.rect, 6)) overlaps += 1;
        }
        const coversAnchor = isSmallOrFace && pointInRect(px, py, rect, 2) ? 1 : 0;
        const dist = Math.hypot(rx + pw / 2 - px, ry + ph / 2 - py);
        const score = overlaps * 10000 + coversAnchor * 4000 + dist;

        if (score < bestScore) {
          bestScore = score;
          bestRect = rect;
          if (overlaps === 0 && coversAnchor === 0) break;
        }
      }

      // Compute nearest point on the pill border to (px, py) for a short clean connector line
      const nearestX = Math.max(bestRect.x, Math.min(px, bestRect.x + bestRect.w));
      const nearestY = Math.max(bestRect.y, Math.min(py, bestRect.y + bestRect.h));
      const lineLen = Math.hypot(nearestX - px, nearestY - py);
      const showLine = lineLen > 10;

      placed.push({
        noun: n,
        px,
        py,
        rect: bestRect,
        ax: nearestX,
        ay: nearestY,
        showLine,
      });
    });

    return placed;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildVectorPosterSvg(room, options, imgHref) {
    const { showLabels = true } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;
    const items = showLabels ? computeInPhotoLayout(room) : [];

    // Only draw short, thin connector lines for items whose label was offset!
    const linesSvg = items
      .filter((it) => it.showLine)
      .map(
        (it) => `
          <line x1="${it.ax.toFixed(1)}" y1="${it.ay.toFixed(1)}" x2="${it.px.toFixed(1)}" y2="${it.py.toFixed(1)}"
            stroke="rgba(255,255,255,0.92)" stroke-width="4.2" stroke-linecap="round" />
          <line x1="${it.ax.toFixed(1)}" y1="${it.ay.toFixed(1)}" x2="${it.px.toFixed(1)}" y2="${it.py.toFixed(1)}"
            stroke="${colors.main}" stroke-width="2" stroke-linecap="round" />
          <circle cx="${it.px.toFixed(1)}" cy="${it.py.toFixed(1)}" r="5.5" fill="${colors.main}" stroke="#ffffff" stroke-width="2.2" />
        `
      )
      .join('');

    const pillsSvg = items
      .map((it) => {
        const { x, y, w, h } = it.rect;
        const tx = x + w / 2;
        const ty = y + h / 2 + 8;
        return `
          <g>
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="12"
              fill="rgba(255,255,255,0.95)" stroke="${colors.border}" stroke-width="2" />
            <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle"
              font-family="Segoe UI, system-ui, -apple-system, sans-serif" font-size="23" font-weight="800">
              <tspan fill="${colors.main}">${escapeXml(it.noun.article)} </tspan><tspan fill="#0f172a">${escapeXml(it.noun.word)}</tspan>
            </text>
          </g>
        `;
      })
      .join('');

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${IMG_W} ${IMG_H}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="display:block;border-radius:10px;">
        <defs>
          <clipPath id="full-photo-clip">
            <rect x="0" y="0" width="${IMG_W}" height="${IMG_H}" rx="14" />
          </clipPath>
        </defs>
        <image href="${imgHref}" x="0" y="0" width="${IMG_W}" height="${IMG_H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#full-photo-clip)" />
        ${linesSvg}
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

    // Compact 5-column translation strip at the bottom — guaranteed to fit on ONE A4 page!
    const cols = paper === 'A3' ? 6 : 5;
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
    @page { size: ${pageSize}; margin: 5mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      font-family: 'Segoe UI', system-ui, sans-serif;
      color: #0f172a;
      background: #fff;
      overflow: hidden;
    }
    .sheet {
      width: 100%;
      height: 100vh;
      max-height: ${paper === 'A3' ? '285mm' : '198mm'};
      display: flex;
      flex-direction: column;
      gap: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .p-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-shrink: 0;
      padding: 0 2px;
    }
    .p-head h1 { margin: 0; font-size: ${paper === 'A3' ? '18px' : '13px'}; font-weight: 800; }
    .p-head span { font-size: ${paper === 'A3' ? '12px' : '9.5px'}; font-weight: 700; color: ${colors.main}; }
    .poster-wrap {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .p-legend {
      flex-shrink: 0;
      padding-top: 4px;
      border-top: 1px solid #cbd5e1;
      display: grid;
      grid-template-columns: repeat(${cols}, minmax(0, 1fr));
      gap: 2px 8px;
      font-size: ${paper === 'A3' ? '9.5px' : '7.6px'};
      line-height: 1.28;
    }
    .p-leg-item { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .p-leg-item span { color: #475569; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="p-head">
      <h1>Germanly · ${room.title}</h1>
      <span>${room.gender.toUpperCase()} Palace · ${room.nouns.length} Nouns · ${paper}</span>
    </div>
    <div class="poster-wrap">${posterSvg}</div>
    ${legendHtml}
  </div>
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 400); };
  </script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=1280,height=860');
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
    const { showLabels = true, showLegend = true } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;

    // Full-width 1920px image + compact bottom translation strip if enabled
    const cols = 4;
    const rows = showLegend ? Math.ceil(room.nouns.length / cols) : 0;
    const legendH = showLegend ? rows * 28 + 36 : 0;
    const canvas = document.createElement('canvas');
    canvas.width = IMG_W;
    canvas.height = IMG_H + legendH;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const img = await loadImage(room.image);
    ctx.drawImage(img, 0, 0, IMG_W, IMG_H);

    if (showLabels) {
      const items = computeInPhotoLayout(room);

      // 1. Short thin connector lines ONLY for nudged items
      items.forEach((it) => {
        if (!it.showLine) return;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(it.ax, it.ay);
        ctx.lineTo(it.px, it.py);
        ctx.stroke();

        ctx.strokeStyle = colors.main;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(it.ax, it.ay);
        ctx.lineTo(it.px, it.py);
        ctx.stroke();

        ctx.fillStyle = colors.main;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(it.px, it.py, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // 2. Large crisp in-photo pills
      ctx.font = '800 23px "Segoe UI", system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      items.forEach((it) => {
        const { x, y, w, h } = it.rect;
        const artText = `${it.noun.article} `;
        const wordText = it.noun.word;
        const artW = ctx.measureText(artText).width;
        const wordW = ctx.measureText(wordText).width;
        const pw = Math.max(w, artW + wordW + 28);
        const rx = Math.max(12, Math.min(IMG_W - pw - 12, x + (w - pw) / 2));

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = colors.border;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(rx, y, pw, h, 12);
        ctx.fill();
        ctx.stroke();

        const startX = rx + (pw - (artW + wordW)) / 2;
        ctx.fillStyle = colors.main;
        ctx.fillText(artText, startX, y + h / 2 + 1);
        ctx.fillStyle = '#0f172a';
        ctx.fillText(wordText, startX + artW, y + h / 2 + 1);
      });
    }

    // 3. Bottom translations strip right inside the PNG too!
    if (showLegend) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, IMG_H, IMG_W, legendH);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, IMG_H);
      ctx.lineTo(IMG_W, IMG_H);
      ctx.stroke();

      const colW = (IMG_W - 60) / cols;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      room.nouns.forEach((n, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const tx = 30 + col * colW;
        const ty = IMG_H + 26 + row * 28;

        ctx.font = '800 17px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = colors.main;
        const aTxt = `${n.article} `;
        ctx.fillText(aTxt, tx, ty);
        const aW = ctx.measureText(aTxt).width;

        ctx.fillStyle = '#0f172a';
        const wTxt = `${n.word} `;
        ctx.fillText(wTxt, tx + aW, ty);
        const wW = ctx.measureText(wTxt).width;

        ctx.font = '500 15px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText(`— ${n.english} (${n.urdu})`, tx + aW + wW, ty);
      });
    }

    const link = document.createElement('a');
    link.download = `germanly-${room.id}-${showLabels ? 'poster' : 'clean'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  window.GermanlyPrint = { printOrSavePdf, downloadPngPoster, buildVectorPosterSvg };
})();
