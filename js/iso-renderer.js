/* ==========================================================================
   Germanly — Procedural 2.5D Isometric Palace Renderer (Zero Dependencies)
   Renders a spacious 2400x1400 2.5D Isometric Multi-Zone Campus (4 connected
   isometric rooms/terraces per Palace) supporting 50–100+ clickable objects
   with Google Maps-style pan, zoom, and Spotlight Click-to-Focus.
   ========================================================================== */
(function () {
  const THEMES = {
    der: {
      skyTop: '#DBEAFE',
      skyBot: '#F8FAFC',
      wallLight: '#F6F2EB',
      wallMid: '#E6DDD0',
      wallEdge: '#CBBBA6',
      floorA: '#F4EFE7',
      floorB: '#E7DFD2',
      slabL: '#64748B',
      slabR: '#334155',
      accent: '#2563EB',
      accentLight: '#60A5FA',
      accentSoft: '#DBEAFE',
      accentDark: '#1E3A8A',
      zoneLabels: ['Royal Balcony', 'Living Lounge', 'Modern Study', 'Garden & Street'],
    },
    die: {
      skyTop: '#FFE4E6',
      skyBot: '#FFFBFB',
      wallLight: '#FFF6F7',
      wallMid: '#FCE7F3',
      wallEdge: '#F3C6D3',
      floorA: '#F7ECE6',
      floorB: '#EAD8CE',
      slabL: '#9F1239',
      slabR: '#6B0F2A',
      accent: '#E11D48',
      accentLight: '#FB7185',
      accentSoft: '#FFE4E6',
      accentDark: '#881337',
      zoneLabels: ['Sunlit Café', 'Cozy Kitchen', 'City Boutique', 'Park & Culture'],
    },
    das: {
      skyTop: '#D1FAE5',
      skyBot: '#F7FEFB',
      wallLight: '#F2FBF7',
      wallMid: '#DCFCE7',
      wallEdge: '#B8E5CB',
      floorA: '#F3EFE6',
      floorB: '#E4DDD0',
      slabL: '#047857',
      slabR: '#064E3B',
      accent: '#059669',
      accentLight: '#34D399',
      accentSoft: '#D1FAE5',
      accentDark: '#065F46',
      zoneLabels: ['Creative Studio', 'Cozy Bedroom', 'Kitchen & Tech', 'Street & Travel'],
    },
  };

  // Draws a clean 2.5D isometric box (extruded prism) centered at (x, y)
  function isoBox(x, y, w, d, h, topC, leftC, rightC) {
    const hw = w / 2;
    const hd = d / 2;
    const tx = x;
    const ty = y - h;
    return `
      <polygon points="${tx},${ty - hd} ${tx + hw},${ty} ${tx},${ty + hd} ${tx - hw},${ty}" fill="${topC}"/>
      <polygon points="${tx - hw},${ty} ${tx},${ty + hd} ${tx},${y + hd} ${tx - hw},${y}" fill="${leftC}"/>
      <polygon points="${tx + hw},${ty} ${tx},${ty + hd} ${tx},${y + hd} ${tx + hw},${y}" fill="${rightC}"/>
    `;
  }

  // Draws a 2.5D isometric object illustration tailored to each noun's visual shape
  function renderIsoObject(noun, t) {
    const { x, y } = noun.pos;
    const shape = noun.shape || 'pedestal';
    const c = noun.color || t.accent;
    const isAbstract = Boolean(noun.abstract);

    // Shadow beneath every 2.5D object
    const shadow = `<ellipse cx="${x}" cy="${y + 18}" rx="${isAbstract ? 30 : 34}" ry="13" fill="#0F172A" opacity="0.14"/>`;

    // Abstract / Non-tangible nouns get a sleek 2.5D floating holo-medallion + symbolic glyph
    if (isAbstract) {
      return `
        ${shadow}
        <g>
          <polygon points="${x},${y - 46} ${x + 36},${y - 26} ${x + 36},${y + 6} ${x},${y + 24} ${x - 36},${y + 6} ${x - 36},${y - 26}" fill="${t.accentSoft}" stroke="${t.accent}" stroke-width="2.5"/>
          <polygon points="${x},${y - 46} ${x + 36},${y - 26} ${x},${y - 8} ${x - 36},${y - 26}" fill="#FFFFFF" opacity="0.72"/>
          <circle cx="${x}" cy="${y - 12}" r="18" fill="${c}" opacity="0.92"/>
          <text x="${x}" y="${y - 5}" text-anchor="middle" font-size="18" fill="#FFFFFF">${noun.icon || '✦'}</text>
        </g>
      `;
    }

    switch (shape) {
      case 'person':
        return `
          ${shadow}
          <ellipse cx="${x}" cy="${y + 10}" rx="18" ry="8" fill="#1E293B"/>
          <path d="M${x - 16},${y - 22} C${x - 16},${y - 36} ${x + 16},${y - 36} ${x + 16},${y - 22} L${x + 20},${y + 10} L${x - 20},${y + 10} Z" fill="${c}"/>
          <circle cx="${x}" cy="${y - 44}" r="15" fill="#F6C5A2"/>
          <circle cx="${x - 5}" cy="${y - 45}" r="2" fill="#0F172A"/>
          <circle cx="${x + 5}" cy="${y - 45}" r="2" fill="#0F172A"/>
          <path d="M${x - 5},${y - 38} Q${x},${y - 34} ${x + 5},${y - 38}" stroke="#0F172A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          ${noun.crown ? `<polygon points="${x - 13},${y - 56} ${x - 9},${y - 70} ${x - 2},${y - 61} ${x},${y - 73} ${x + 4},${y - 61} ${x + 10},${y - 70} ${x + 13},${y - 56}" fill="#FBBF24" stroke="#D97706" stroke-width="1.5"/>` : ''}
        `;

      case 'table':
        return `
          ${shadow}
          <rect x="${x - 30}" y="${y - 12}" width="6" height="30" rx="2" fill="#78350F"/>
          <rect x="${x + 24}" y="${y - 12}" width="6" height="30" rx="2" fill="#5C280B"/>
          <rect x="${x - 3}" y="${y + 2}" width="6" height="28" rx="2" fill="#78350F"/>
          ${isoBox(x, y - 8, 86, 42, 8, '#D89B65', '#A66A38', '#824E24')}
        `;

      case 'chair':
        return `
          ${shadow}
          <rect x="${x - 18}" y="${y - 4}" width="5" height="24" rx="2" fill="#78350F"/>
          <rect x="${x + 14}" y="${y - 4}" width="5" height="24" rx="2" fill="#5C280B"/>
          ${isoBox(x, y - 2, 46, 24, 9, c, '#9A5F32', '#78350F')}
          <polygon points="${x - 22},${y - 12} ${x - 2},${y - 22} ${x - 2},${y - 52} ${x - 22},${y - 42}" fill="${c}" stroke="#78350F" stroke-width="2"/>
        `;

      case 'bed':
        return `
          ${shadow}
          ${isoBox(x, y + 6, 94, 48, 16, '#FFFFFF', '#92400E', '#78350F')}
          ${isoBox(x + 10, y - 4, 66, 36, 10, c, c, t.accentDark)}
          <ellipse cx="${x - 22}" cy="${y - 14}" rx="14" ry="8" fill="#E2E8F0"/>
        `;

      case 'tree':
        return `
          ${shadow}
          <rect x="${x - 6}" y="${y - 26}" width="12" height="44" rx="4" fill="#8B5A2B"/>
          <circle cx="${x}" cy="${y - 44}" r="28" fill="#10B981"/>
          <circle cx="${x - 18}" cy="${y - 34}" r="18" fill="#059669"/>
          <circle cx="${x + 18}" cy="${y - 34}" r="18" fill="#34D399"/>
          <circle cx="${x - 6}" cy="${y - 54}" r="10" fill="#A7F3D0" opacity="0.5"/>
        `;

      case 'vehicle':
        return `
          ${shadow}
          ${isoBox(x, y + 2, 76, 36, 16, c, c, t.accentDark)}
          ${isoBox(x - 4, y - 14, 44, 24, 14, '#E0F2FE', c, t.accentDark)}
          <circle cx="${x - 18}" cy="${y + 12}" r="8" fill="#0F172A"/>
          <circle cx="${x + 18}" cy="${y + 12}" r="8" fill="#0F172A"/>
        `;

      case 'animal':
        return `
          ${shadow}
          <ellipse cx="${x + 4}" cy="${y + 2}" rx="24" ry="13" fill="${c}"/>
          <circle cx="${x - 16}" cy="${y - 10}" r="13" fill="${c}"/>
          <polygon points="${x - 24},${y - 18} ${x - 22},${y - 30} ${x - 14},${y - 20}" fill="${c}"/>
          <polygon points="${x - 8},${y - 18} ${x - 10},${y - 30} ${x - 16},${y - 20}" fill="${c}"/>
          <circle cx="${x - 20}" cy="${y - 11}" r="2.2" fill="#0F172A"/>
          <circle cx="${x - 12}" cy="${y - 11}" r="2.2" fill="#0F172A"/>
          <text x="${x + 12}" y="${y + 6}" font-size="14">${noun.icon || ''}</text>
        `;

      case 'screen':
        return `
          ${shadow}
          ${isoBox(x, y + 4, 52, 26, 6, '#CBD5E1', '#94A3B8', '#64748B')}
          <polygon points="${x - 22},${y - 4} ${x + 16},${y - 22} ${x + 16},${y - 54} ${x - 22},${y - 36}" fill="#0F172A"/>
          <polygon points="${x - 19},${y - 8} ${x + 13},${y - 23} ${x + 13},${y - 49} ${x - 19},${y - 34}" fill="${c}"/>
          <text x="${x - 3}" y="${y - 24}" text-anchor="middle" font-size="14" fill="#FFFFFF">${noun.icon || ''}</text>
        `;

      case 'cabinet':
        return `
          ${shadow}
          ${isoBox(x, y + 8, 56, 30, 54, '#FFFFFF', c, t.accentDark)}
          <line x1="${x - 20}" y1="${y - 22}" x2="${x - 6}" y2="${y - 15}" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8"/>
          <text x="${x}" y="${y - 42}" text-anchor="middle" font-size="16">${noun.icon || ''}</text>
        `;

      case 'lamp':
        return `
          ${shadow}
          <rect x="${x - 3}" y="${y - 38}" width="6" height="52" rx="3" fill="#475569"/>
          <ellipse cx="${x}" cy="${y + 14}" rx="16" ry="7" fill="#334155"/>
          <path d="M${x - 22},${y - 34} C${x - 22},${y - 56} ${x + 22},${y - 56} ${x + 22},${y - 34} Z" fill="${c}"/>
          <ellipse cx="${x}" cy="${y - 34}" rx="22" ry="6" fill="#FDE68A"/>
        `;

      case 'food':
        return `
          ${shadow}
          <ellipse cx="${x}" cy="${y + 4}" rx="28" ry="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <circle cx="${x}" cy="${y - 6}" r="16" fill="${c}" opacity="0.18"/>
          <text x="${x}" y="${y + 2}" text-anchor="middle" font-size="24">${noun.icon || '🍎'}</text>
        `;

      case 'wall-art':
        return `
          <polygon points="${x - 26},${y - 16} ${x + 22},${y - 40} ${x + 22},${y + 4} ${x - 26},${y + 28}" fill="${t.accentDark}"/>
          <polygon points="${x - 22},${y - 12} ${x + 18},${y - 32} ${x + 18},${y} ${x - 22},${y + 20}" fill="#FFFFFF"/>
          <text x="${x - 2}" y="${y - 2}" text-anchor="middle" font-size="22">${noun.icon || '🖼️'}</text>
        `;

      default:
        // Tactile 2.5D Isometric Display Plinth with crisp icon
        return `
          ${shadow}
          ${isoBox(x, y + 8, 56, 28, 16, '#FFFFFF', t.accentSoft, t.wallEdge)}
          <circle cx="${x}" cy="${y - 18}" r="20" fill="${c}" opacity="0.14"/>
          <text x="${x}" y="${y - 10}" text-anchor="middle" font-size="26">${noun.icon || '✦'}</text>
        `;
    }
  }

  // Renders the 4 connected 2.5D Isometric Campus Zones on a spacious 2400x1400 stage
  function buildCampusBackdrop(t) {
    const zones = [
      { cx: 660, cy: 480, label: t.zoneLabels[0], wall: true },
      { cx: 1580, cy: 480, label: t.zoneLabels[1], wall: true },
      { cx: 740, cy: 1020, label: t.zoneLabels[2], wall: false },
      { cx: 1660, cy: 1020, label: t.zoneLabels[3], wall: false },
    ];

    const zonePlatforms = zones
      .map((z, idx) => {
        const w = 440;
        const d = 220;
        const slab = 26;
        const floorFill = idx % 2 === 0 ? t.floorA : t.floorB;

        const wallSvg = z.wall
          ? `
            <!-- 2.5D Left & Right Cutaway Walls -->
            <polygon points="${z.cx - w},${z.cy} ${z.cx},${z.cy - d} ${z.cx},${z.cy - d - 175} ${z.cx - w},${z.cy - 175}" fill="${t.wallLight}" stroke="${t.wallEdge}" stroke-width="2"/>
            <polygon points="${z.cx},${z.cy - d} ${z.cx + w},${z.cy} ${z.cx + w},${z.cy - 175} ${z.cx},${z.cy - d - 175}" fill="${t.wallMid}" stroke="${t.wallEdge}" stroke-width="2"/>
            <!-- Wall top cap -->
            <polygon points="${z.cx - w - 12},${z.cy - 180} ${z.cx},${z.cy - d - 185} ${z.cx + w + 12},${z.cy - 180} ${z.cx + w},${z.cy - 175} ${z.cx},${z.cy - d - 175} ${z.cx - w},${z.cy - 175}" fill="#FFFFFF"/>
          `
          : `
            <!-- Low 2.5D Glass Terrace Railing -->
            <polygon points="${z.cx - w},${z.cy} ${z.cx},${z.cy - d} ${z.cx},${z.cy - d - 52} ${z.cx - w},${z.cy - 52}" fill="${t.accentLight}" opacity="0.2"/>
            <line x1="${z.cx - w}" y1="${z.cy - 52}" x2="${z.cx}" y2="${z.cy - d - 52}" stroke="${t.accentDark}" stroke-width="5" opacity="0.55"/>
          `;

        return `
          <g>
            <!-- Ambient Floating Shadow -->
            <polygon points="${z.cx},${z.cy + d + 38} ${z.cx + w + 16},${z.cy + 24} ${z.cx},${z.cy - d + 12} ${z.cx - w - 16},${z.cy + 24}" fill="#0F172A" opacity="0.08"/>
            <!-- 3D Slab Sides -->
            <polygon points="${z.cx - w},${z.cy} ${z.cx},${z.cy + d} ${z.cx},${z.cy + d + slab} ${z.cx - w},${z.cy + slab}" fill="${t.slabL}"/>
            <polygon points="${z.cx},${z.cy + d} ${z.cx + w},${z.cy} ${z.cx + w},${z.cy + slab} ${z.cx},${z.cy + d + slab}" fill="${t.slabR}"/>
            <!-- Isometric Floor Diamond -->
            <polygon points="${z.cx},${z.cy - d} ${z.cx + w},${z.cy} ${z.cx},${z.cy + d} ${z.cx - w},${z.cy}" fill="${floorFill}" stroke="${t.wallEdge}" stroke-width="2"/>
            <!-- Subtle Isometric Grid Lines -->
            <g stroke="${t.wallEdge}" stroke-width="1" opacity="0.45">
              <line x1="${z.cx - w * 0.5}" y1="${z.cy - d * 0.5}" x2="${z.cx + w * 0.5}" y2="${z.cy + d * 0.5}"/>
              <line x1="${z.cx + w * 0.5}" y1="${z.cy - d * 0.5}" x2="${z.cx - w * 0.5}" y2="${z.cy + d * 0.5}"/>
            </g>
            ${wallSvg}
            <!-- Zone Floor Badge -->
            <g transform="translate(${z.cx - 88}, ${z.cy + d - 42})">
              <rect width="176" height="28" rx="14" fill="#FFFFFF" opacity="0.88" stroke="${t.accentSoft}" stroke-width="1.5"/>
              <text x="88" y="18" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="${t.accentDark}" letter-spacing="0.04em">${z.label.toUpperCase()}</text>
            </g>
          </g>
        `;
      })
      .join('');

    // Connecting sky-bridges between the 4 isometric zones
    const bridges = `
      <g opacity="0.85">
        <polygon points="1040,468 1190,468 1190,502 1040,502" fill="${t.accentSoft}" stroke="${t.accentLight}" stroke-width="2"/>
        <polygon points="1120,1008 1270,1008 1270,1042 1120,1042" fill="${t.accentSoft}" stroke="${t.accentLight}" stroke-width="2"/>
        <polygon points="685,680 735,680 755,815 705,815" fill="${t.accentSoft}" stroke="${t.accentLight}" stroke-width="2"/>
        <polygon points="1605,680 1655,680 1675,815 1625,815" fill="${t.accentSoft}" stroke="${t.accentLight}" stroke-width="2"/>
      </g>
    `;

    return `
      <g class="scene-backdrop">
        <defs>
          <linearGradient id="campus-sky-${t.accent.replace('#', '')}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${t.skyTop}"/>
            <stop offset="100%" stop-color="${t.skyBot}"/>
          </linearGradient>
        </defs>
        <rect width="2400" height="1400" fill="url(#campus-sky-${t.accent.replace('#', '')})"/>
        <!-- Soft decorative clouds -->
        <g fill="#FFFFFF" opacity="0.7">
          <ellipse cx="300" cy="120" rx="110" ry="28"/>
          <ellipse cx="1180" cy="95" rx="130" ry="30"/>
          <ellipse cx="2060" cy="135" rx="115" ry="28"/>
        </g>
        ${bridges}
        ${zonePlatforms}
      </g>
    `;
  }

  function renderPalaceSvg(palace) {
    const t = THEMES[palace.gender] || THEMES.der;
    const objectsSvg = palace.nouns
      .map((noun) => {
        return `
          <g class="noun-obj" data-noun-id="${noun.id}" data-tier="${noun.tier || 1}" tabindex="0" role="button" aria-label="${noun.article} ${noun.word}">
            ${renderIsoObject(noun, t)}
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 2400 1400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${palace.title}">
        ${buildCampusBackdrop(t)}
        ${objectsSvg}
      </svg>
    `;
  }

  window.GermanlyIsoRenderer = {
    renderPalaceSvg,
    VIEWBOX: { w: 2400, h: 1400 },
  };
})();
