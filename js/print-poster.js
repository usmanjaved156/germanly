/* ==========================================================================
   Germanly — Print & PDF Poster Exporter (A3 / A4, With or Without Labels)
   Works cleanly on any 1920x1080 Hyper-Realistic Room in the 40-Room Palace.
   ========================================================================== */
(function () {
  const GENDER_COLORS = {
    der: { main: '#2563EB', border: '#93C5FD' },
    die: { main: '#E11D48', border: '#FDA4AF' },
    das: { main: '#059669', border: '#6EE7B7' },
  };

  function printOrSavePdf(room, options) {
    const { paper = 'A4', showLabels = true, showLegend = true } = options;
    const colors = GENDER_COLORS[room.gender] || GENDER_COLORS.der;
    const pageSize = paper === 'A3' ? 'A3 landscape' : 'A4 landscape';
    const imgUrl = new URL(room.image, window.location.href).href;

    const labelsHtml = showLabels
      ? room.nouns
          .map(
            (n) => `
          <div class="p-label" style="left:${n.x}%;top:${n.y}%;">
            <span class="p-art">${n.article}</span> ${n.word}
          </div>
        `
          )
          .join('')
      : '';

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
    @page { size: ${pageSize}; margin: 8mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; font-family: 'Segoe UI', system-ui, sans-serif; color: #0f172a; background: #fff; }
    .p-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
    .p-head h1 { margin: 0; font-size: ${paper === 'A3' ? '22px' : '16px'}; }
    .p-head span { font-size: 11px; font-weight: 700; color: ${colors.main}; }
    .p-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: 10px;
      overflow: hidden;
      border: 1.5px solid #cbd5e1;
    }
    .p-stage img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .p-label {
      position: absolute;
      transform: translate(-50%, -50%);
      padding: ${paper === 'A3' ? '3px 8px' : '2px 6px'};
      border-radius: 999px;
      background: rgba(255,255,255,0.93);
      border: 1.2px solid ${colors.border};
      font-size: ${paper === 'A3' ? '10.5px' : '8.5px'};
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 2px 6px rgba(0,0,0,0.22);
    }
    .p-art { color: ${colors.main}; font-weight: 800; }
    .p-legend {
      margin-top: 8px;
      display: grid;
      grid-template-columns: repeat(${paper === 'A3' ? 5 : 4}, 1fr);
      gap: 3px 10px;
      font-size: ${paper === 'A3' ? '9.5px' : '8px'};
      line-height: 1.35;
    }
    .p-leg-item span { color: #475569; }
  </style>
</head>
<body>
  <div class="p-head">
    <h1>Germanly · ${room.title}</h1>
    <span>${room.gender.toUpperCase()} Palace · ${room.nouns.length} Nouns · ${paper} ${showLabels ? 'Labeled' : 'Clean'}</span>
  </div>
  <div class="p-stage">
    <img src="${imgUrl}" alt="" />
    ${labelsHtml}
  </div>
  ${legendHtml}
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 350); };
  </script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=1200,height=850');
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
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const img = await loadImage(room.image);
    ctx.drawImage(img, 0, 0, 1920, 1080);

    if (showLabels) {
      ctx.font = '700 22px "Segoe UI", sans-serif';
      ctx.textBaseline = 'middle';
      room.nouns.forEach((n) => {
        const cx = (n.x / 100) * 1920;
        const cy = (n.y / 100) * 1080;
        const text = `${n.article} ${n.word}`;
        const tw = ctx.measureText(text).width;
        const pw = tw + 26;
        const ph = 36;
        const rx = cx - pw / 2;
        const ry = cy - ph / 2;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
        ctx.strokeStyle = colors.main;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(rx, ry, pw, ph, 18);
        ctx.fill();
        ctx.stroke();

        const artText = `${n.article} `;
        const artW = ctx.measureText(artText).width;
        ctx.fillStyle = colors.main;
        ctx.fillText(artText, rx + 13, cy + 1);
        ctx.fillStyle = '#0f172a';
        ctx.fillText(n.word, rx + 13 + artW, cy + 1);
      });
    }

    const link = document.createElement('a');
    link.download = `germanly-${room.id}-${showLabels ? 'labeled' : 'clean'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  window.GermanlyPrint = { printOrSavePdf, downloadPngPoster };
})();
