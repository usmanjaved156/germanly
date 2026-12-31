/* ==========================================================================
   Germanly — 40-Room Hyper-Realistic Memory Palace Controller (Zero Deps)
   ========================================================================== */
(function () {
  const PROGRESS_KEY = 'germanly_palace_mastered_v3';
  const SRS_KEY = 'germanly_palace_srs_v3';
  const GRAMMAR_XP_KEY = 'germanly_grammar_xp_v1';
  const IMG_W = 1920;
  const IMG_H = 1080;

  const state = {
    gender: 'der',
    roomId: 'der-01',
    focusedNounId: null,
    focusedNounIds: [],
    showLabels: false,
    showUrdu: true,
    zoom: 1,
    panX: 0,
    panY: 0,
    quizActive: false,
    quizScope: 'room', // 'room' | 'all' (Global Daily Review across all 22 rooms!)
    quizTargetId: null,
    quizScore: 0,
    quizStreak: 0,
    storyPlaying: false,
    storyShowAllTrans: false,
    grammarTab: 'spatial',
    grammarXp: Number(localStorage.getItem(GRAMMAR_XP_KEY) || 0),
    drillList: [],
    drillIdx: 0,
    mastered: loadSet(PROGRESS_KEY),
    srsStats: loadJson(SRS_KEY, {}),
  };

  function loadSet(k) {
    try {
      return new Set(JSON.parse(localStorage.getItem(k) || '[]'));
    } catch {
      return new Set();
    }
  }

  function loadJson(k, fb) {
    try {
      return JSON.parse(localStorage.getItem(k) || '') || fb;
    } catch {
      return fb;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify([...state.mastered]));
      localStorage.setItem(SRS_KEY, JSON.stringify(state.srsStats));
    } catch {
      // Ignore storage errors
    }
  }

  const el = {
    body: document.body,
    totalBadge: document.getElementById('total-badge'),
    stage: document.getElementById('scene-stage'),
    viewport: document.getElementById('stage-viewport'),
    baseImg: document.getElementById('room-base-img'),
    spotImg: document.getElementById('room-spotlight-img'),
    spotRing: document.getElementById('spotlight-ring'),
    multiSpotLayer: document.getElementById('multi-spotlight-layer'),
    overlay: document.getElementById('overlay-layer'),
    focusHint: document.getElementById('focus-hint'),

    genderTabs: document.querySelectorAll('[data-gender-tab]'),
    btnRoomPicker: document.getElementById('btn-room-picker'),
    roomPickerLabel: document.getElementById('room-picker-label'),
    roomPickerCount: document.getElementById('room-picker-count'),
    roomPopover: document.getElementById('room-popover'),
    popoverTitle: document.getElementById('popover-title'),
    roomGrid: document.getElementById('room-grid'),
    btnRoomPrev: document.getElementById('btn-room-prev'),
    btnRoomNext: document.getElementById('btn-room-next'),
    btnPrint: document.getElementById('btn-print'),
    globalSearch: document.getElementById('global-search'),
    searchResults: document.getElementById('search-results'),

    btnStory: document.getElementById('btn-story'),
    btnGrammar: document.getElementById('btn-grammar'),
    btnLabels: document.getElementById('btn-labels'),
    btnQuiz: document.getElementById('btn-quiz'),
    btnAudioSettings: document.getElementById('btn-audio-settings'),
    prefUrdu: document.getElementById('pref-urdu'),
    prefSpeed: document.getElementById('pref-speed'),

    sceneTitle: document.getElementById('scene-title'),
    progressText: document.getElementById('progress-text'),

    compassBtns: document.querySelectorAll('[data-pan]'),
    compassCenter: document.getElementById('compass-center'),
    zoomIn: document.getElementById('zoom-in'),
    zoomOut: document.getElementById('zoom-out'),
    zoomReset: document.getElementById('zoom-reset'),

    quizBar: document.getElementById('quiz-bar'),
    quizScopeBtn: document.getElementById('quiz-scope-btn'),
    quizTarget: document.getElementById('quiz-target'),

    modalStory: document.getElementById('modal-story'),
    storyTitle: document.getElementById('story-title'),
    storySubtitle: document.getElementById('story-subtitle'),
    storySentences: document.getElementById('story-sentences'),
    btnStoryPlay: document.getElementById('btn-story-play'),
    storyPlayText: document.getElementById('story-play-text'),
    btnStoryAllTrans: document.getElementById('btn-story-all-trans'),
    wordPopover: document.getElementById('word-popover'),
    wpWord: document.getElementById('wp-word'),
    wpPos: document.getElementById('wp-pos'),
    wpAudio: document.getElementById('wp-audio'),
    wpMeaning: document.getElementById('wp-meaning'),
    wpPlural: document.getElementById('wp-plural'),
    wpSpotlight: document.getElementById('wp-spotlight'),

    modalGrammar: document.getElementById('modal-grammar'),
    grammarTitle: document.getElementById('grammar-title'),
    grammarTabs: document.querySelectorAll('[data-gtab]'),
    grammarXp: document.getElementById('grammar-xp'),
    grammarCheat: document.getElementById('grammar-cheat'),
    grammarContent: document.getElementById('grammar-content'),
    quizReplay: document.getElementById('quiz-replay'),
    quizSrsTag: document.getElementById('quiz-srs-tag'),
    quizFeedback: document.getElementById('quiz-feedback'),
    quizStreak: document.getElementById('quiz-streak'),
    quizScore: document.getElementById('quiz-score'),
    quizSkip: document.getElementById('quiz-skip'),
    quizExit: document.getElementById('quiz-exit'),

    drawer: document.getElementById('detail-drawer'),
    drawerClose: document.getElementById('drawer-close'),
    drawerPrev: document.getElementById('drawer-prev'),
    drawerNext: document.getElementById('drawer-next'),
    dArticleBadge: document.getElementById('d-article-badge'),
    dPlural: document.getElementById('d-plural'),
    dGerman: document.getElementById('d-german'),
    dEnglish: document.getElementById('d-english'),
    dUrduCard: document.getElementById('d-urdu-card'),
    dUrdu: document.getElementById('d-urdu'),
    dListen: document.getElementById('d-listen'),
    dRecBtn: document.getElementById('d-rec-btn'),
    dPlayMine: document.getElementById('d-play-mine'),
    dRecHint: document.getElementById('d-rec-hint'),
    dMaster: document.getElementById('d-master'),
    dMasterText: document.getElementById('d-master-text'),
    dMnemonic: document.getElementById('d-mnemonic'),
    dSentences: document.getElementById('d-sentences'),

    modalPrint: document.getElementById('modal-print'),
    printPaper: document.getElementById('print-paper'),
    printLabels: document.getElementById('print-labels'),
    printLegend: document.getElementById('print-legend'),
    btnDoPrint: document.getElementById('btn-do-print'),
    btnDownloadPng: document.getElementById('btn-download-png'),

    modalAudio: document.getElementById('modal-audio'),
    ttsProvider: document.getElementById('tts-provider'),
    browserVoiceWrap: document.getElementById('browser-voice-wrap'),
    browserVoiceSelect: document.getElementById('browser-voice-select'),
    apiKeyWrap: document.getElementById('api-key-wrap'),
    ttsApiKey: document.getElementById('tts-api-key'),
    btnTestVoice: document.getElementById('btn-test-voice'),
    btnSaveAudio: document.getElementById('btn-save-audio'),
  };

  function getRoom() {
    return window.GermanlyRegistry.getById(state.roomId);
  }

  /* ---------- Full-Screen Camera ---------- */
  function coverZoom() {
    return Math.max(window.innerWidth / IMG_W, window.innerHeight / IMG_H);
  }

  function clampPan() {
    const sw = IMG_W * state.zoom;
    const sh = IMG_H * state.zoom;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Never expose dark edge margins — always keep image cleanly covering viewport!
    if (sw <= vw) state.panX = (vw - sw) / 2;
    else state.panX = Math.max(vw - sw, Math.min(0, state.panX));

    if (sh <= vh) state.panY = (vh - sh) / 2;
    else state.panY = Math.max(vh - sh, Math.min(0, state.panY));
  }

  function applyCamera() {
    clampPan();
    el.viewport.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    el.zoomReset.textContent = `${Math.round((state.zoom / coverZoom()) * 100)}%`;
  }

  function fitCover() {
    state.zoom = coverZoom();
    state.panX = (window.innerWidth - IMG_W * state.zoom) / 2;
    state.panY = (window.innerHeight - IMG_H * state.zoom) / 2;
    applyCamera();
  }

  function setZoom(nextZoom) {
    const minZ = Math.min(coverZoom(), Math.min(window.innerWidth / IMG_W, window.innerHeight / IMG_H));
    const maxZ = coverZoom() * 2.6;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const wx = (cx - state.panX) / state.zoom;
    const wy = (cy - state.panY) / state.zoom;

    state.zoom = Math.max(minZ, Math.min(maxZ, nextZoom));
    state.panX = cx - wx * state.zoom;
    state.panY = cy - wy * state.zoom;
    applyCamera();
  }

  function panToObject(noun) {
    const targetX = (noun.x / 100) * IMG_W;
    const targetY = (noun.y / 100) * IMG_H;
    const openLab = !el.modalStory.classList.contains('hidden')
      ? el.modalStory
      : !el.modalGrammar.classList.contains('hidden')
      ? el.modalGrammar
      : null;

    state.zoom = Math.max(state.zoom, coverZoom() * 1.38);

    if (window.innerWidth > 820) {
      if (openLab && openLab.classList.contains('dock-left')) {
        // Drawer is docked on the LEFT -> center object in the RIGHT open area!
        const leftMargin = 470;
        state.panX = leftMargin + (window.innerWidth - leftMargin) / 2 - targetX * state.zoom;
      } else if (openLab && !openLab.dataset.customPos) {
        // Drawer is docked on the RIGHT -> center object in the LEFT open area!
        state.panX = (window.innerWidth - 470) / 2 - targetX * state.zoom;
      } else if (!openLab) {
        state.panX = (window.innerWidth - 360) / 2 - targetX * state.zoom;
      } else {
        state.panX = window.innerWidth / 2 - targetX * state.zoom;
      }
    } else {
      state.panX = window.innerWidth / 2 - targetX * state.zoom;
    }

    state.panY = window.innerHeight / 2 - targetY * state.zoom;
    applyCamera();
  }

  /* ---------- Smart Auto-Avoid + Draggable Side Boards ---------- */
  function autoPositionDrawerForNoun(noun) {
    if (!noun || window.innerWidth <= 820) return;
    const openLab = !el.modalStory.classList.contains('hidden')
      ? el.modalStory
      : !el.modalGrammar.classList.contains('hidden')
      ? el.modalGrammar
      : null;
    if (!openLab || openLab.dataset.customPos === '1') return;

    // If highlighted object is on the RIGHT half of the room, auto-move board to LEFT side!
    // If on the LEFT half, keep/move board to RIGHT side!
    openLab.classList.toggle('dock-left', noun.x > 52);
  }

  function resetDrawerPosition(drawerEl, dockLeft = false) {
    drawerEl.dataset.customPos = '';
    drawerEl.style.left = '';
    drawerEl.style.top = '';
    drawerEl.style.right = '';
    drawerEl.style.bottom = '';
    drawerEl.style.height = '';
    drawerEl.classList.toggle('dock-left', dockLeft);
  }

  function initDraggableDrawer(drawerEl) {
    const header = drawerEl.querySelector('.drag-header');
    if (!header) return;
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || window.innerWidth <= 820) return;
      const rect = drawerEl.getBoundingClientRect();
      dragging = true;
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      drawerEl.classList.remove('dock-left');
      drawerEl.classList.add('is-dragging-drawer');
      drawerEl.dataset.customPos = '1';
      drawerEl.style.left = `${rect.left}px`;
      drawerEl.style.top = `${rect.top}px`;
      drawerEl.style.right = 'auto';
      drawerEl.style.bottom = 'auto';
      drawerEl.style.height = `${rect.height}px`;
      header.setPointerCapture(e.pointerId);
    });

    header.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const w = drawerEl.offsetWidth;
      const h = drawerEl.offsetHeight;
      const nextLeft = Math.max(10, Math.min(window.innerWidth - w - 10, e.clientX - offsetX));
      const nextTop = Math.max(58, Math.min(window.innerHeight - Math.min(h, 140) - 10, e.clientY - offsetY));
      drawerEl.style.left = `${nextLeft}px`;
      drawerEl.style.top = `${nextTop}px`;
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      drawerEl.classList.remove('is-dragging-drawer');
      try {
        header.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }

    header.addEventListener('pointerup', stopDrag);
    header.addEventListener('pointercancel', stopDrag);
  }

  /* ---------- Visual Thumbnail Room Picker Popover ---------- */
  function toggleRoomPopover(forceOpen) {
    const next = typeof forceOpen === 'boolean' ? forceOpen : el.roomPopover.classList.contains('hidden');
    el.roomPopover.classList.toggle('hidden', !next);
    el.btnRoomPicker.setAttribute('aria-expanded', String(next));
  }

  function populateRoomSelect(gender) {
    const list = window.GermanlyRegistry.getByGender(gender);
    const activeIdx = list.findIndex((r) => r.id === state.roomId);
    const activeRoom = list[activeIdx] || list[0];

    if (activeRoom) {
      const done = activeRoom.nouns.filter((n) => state.mastered.has(n.id)).length;
      el.roomPickerLabel.textContent = `${activeIdx + 1}. ${activeRoom.shortTitle}`;
      el.roomPickerCount.textContent = `${done}/${activeRoom.nouns.length}`;
    }

    el.popoverTitle.textContent = `${gender.toUpperCase()} Palace · ${list.length} Rooms`;
    el.roomGrid.innerHTML = '';

    list.forEach((rm, idx) => {
      const done = rm.nouns.filter((n) => state.mastered.has(n.id)).length;
      const pct = rm.nouns.length ? Math.round((done / rm.nouns.length) * 100) : 0;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `room-card${rm.id === state.roomId ? ' is-active' : ''}`;
      card.innerHTML = `
        <img class="room-thumb" src="${rm.image}" alt="${rm.shortTitle}" loading="lazy" />
        <div class="room-card-meta">
          <span class="room-card-title">${idx + 1}. ${rm.shortTitle}</span>
          <div class="room-card-foot">
            <span class="room-card-prog"><i style="width:${pct}%"></i></span>
            <span class="room-card-count">${done}/${rm.nouns.length}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        toggleRoomPopover(false);
        renderRoom(rm.id);
      });
      el.roomGrid.appendChild(card);
    });
  }

  function switchGender(gender) {
    const list = window.GermanlyRegistry.getByGender(gender);
    if (list.length) renderRoom(list[0].id);
  }

  function stepRoom(dir) {
    const list = window.GermanlyRegistry.getByGender(state.gender);
    const idx = list.findIndex((r) => r.id === state.roomId);
    if (idx === -1 || !list.length) return;
    const next = list[(idx + dir + list.length) % list.length];
    renderRoom(next.id);
  }

  function renderRoom(roomId) {
    window.GermanlyRecorder?.clear();
    const room = window.GermanlyRegistry.getById(roomId);
    if (!room) return;

    state.roomId = roomId;
    state.gender = room.gender;
    state.focusedNounId = null;
    state.focusedNounIds = [];
    if (state.quizActive) exitQuiz();

    el.body.setAttribute('data-gender', room.gender);
    el.baseImg.src = room.image;
    el.spotImg.src = room.image;
    el.sceneTitle.textContent = `${room.gender.toUpperCase()} · ${room.title}`;

    el.genderTabs.forEach((tab) => {
      const active = tab.dataset.genderTab === room.gender;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    populateRoomSelect(room.gender);

    renderOverlays();
    updateSpotlight();
    updateProgress();
    fitCover();
    preloadAdjacentRooms(room);

    if (!el.modalStory.classList.contains('hidden')) openStoryModal();
    else if (!el.modalGrammar.classList.contains('hidden')) openGrammarModal(state.grammarTab);
  }

  // Smooth background preload of Prev & Next room images so switching feels instant
  function preloadAdjacentRooms(room) {
    const list = window.GermanlyRegistry.getByGender(room.gender);
    const idx = list.findIndex((r) => r.id === room.id);
    if (idx === -1 || list.length < 2) return;
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    [prev, next].forEach((rm) => {
      if (rm?.image) {
        const img = new Image();
        img.src = rm.image;
      }
    });
  }

  function renderOverlays() {
    const room = getRoom();
    el.overlay.innerHTML = '';

    room.nouns.forEach((noun) => {
      const [l, t, r, b] = noun.box;
      const isMastered = state.mastered.has(noun.id);

      const hit = document.createElement('div');
      hit.className = 'hit-area';
      hit.dataset.nounId = noun.id;
      hit.style.left = `${l}%`;
      hit.style.top = `${t}%`;
      hit.style.width = `${r - l}%`;
      hit.style.height = `${b - t}%`;
      hit.title = state.quizActive ? 'Click to select' : `${noun.article} ${noun.word}`;
      hit.addEventListener('click', (e) => {
        e.stopPropagation();
        if (wasDragged) return;
        handleNounClick(noun.id);
      });
      el.overlay.appendChild(hit);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot';
      btn.dataset.nounId = noun.id;
      btn.style.left = `${noun.x}%`;
      btn.style.top = `${noun.y}%`;
      btn.setAttribute('aria-label', `${noun.article} ${noun.word}`);
      if (isMastered) btn.classList.add('is-mastered');
      if (state.focusedNounId === noun.id) btn.classList.add('is-focused');

      if (state.showLabels && !state.quizActive) {
        btn.innerHTML = `
          <span class="hotspot-pill">
            <span class="art">${noun.article}</span> ${noun.word}
            ${isMastered ? '<span class="check-dot"></span>' : ''}
          </span>
        `;
      } else {
        btn.innerHTML = `<span class="hotspot-dot"></span>`;
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (wasDragged) return;
        handleNounClick(noun.id);
      });
      el.overlay.appendChild(btn);
    });
  }

  /* ---------- Photorealistic Spotlight ---------- */
  function handleNounClick(nounId) {
    if (state.quizActive) {
      checkQuizAnswer(nounId);
      return;
    }
    if (state.focusedNounId === nounId) {
      const noun = getRoom().nouns.find((n) => n.id === nounId);
      if (noun) window.GermanlyTTS.speak(`${noun.article} ${noun.word}`);
      return;
    }
    focusNoun(nounId);
  }

  function focusNoun(nounId) {
    const noun = getRoom().nouns.find((n) => n.id === nounId);
    if (!noun) return;

    if (!el.modalStory.classList.contains('hidden')) closeStoryModal(true);
    if (!el.modalGrammar.classList.contains('hidden')) closeGrammarModal(true);

    window.GermanlyRecorder?.clear();
    resetWordRecUI();

    state.focusedNounId = nounId;
    state.focusedNounIds = [nounId];
    panToObject(noun);
    updateSpotlight();
    openDrawer(noun);
    window.GermanlyTTS.speak(`${noun.article} ${noun.word}`);
  }

  function spotlightInRoomOnly(nounId) {
    if (!nounId) return;
    const noun = getRoom().nouns.find((n) => n.id === nounId);
    if (!noun) return;
    state.focusedNounId = nounId;
    state.focusedNounIds = [nounId];
    autoPositionDrawerForNoun(noun);
    panToObject(noun);
    updateSpotlight();
  }

  // Highlights ALL nouns referenced in a story sentence simultaneously & frames them cleanly!
  function spotlightMultipleInRoom(nounIds) {
    if (!Array.isArray(nounIds) || !nounIds.length) return;
    const room = getRoom();
    const nouns = nounIds
      .map((id) => room.nouns.find((n) => n.id === id))
      .filter(Boolean);
    if (!nouns.length) return;
    if (nouns.length === 1) {
      spotlightInRoomOnly(nouns[0].id);
      return;
    }

    state.focusedNounId = nouns[0].id;
    state.focusedNounIds = nouns.map((n) => n.id);

    // Auto-dock Story/Grammar board away from the average X of all highlighted nouns
    const avgX = nouns.reduce((s, n) => s + n.x, 0) / nouns.length;
    autoPositionDrawerForNoun({ x: avgX });

    // Compute combined bounding box so ALL highlighted objects fit cleanly in the open viewport
    let minL = 100, minT = 100, maxR = 0, maxB = 0;
    nouns.forEach((n) => {
      const [l, t, r, b] = n.box;
      if (l < minL) minL = l;
      if (t < minT) minT = t;
      if (r > maxR) maxR = r;
      if (b > maxB) maxB = b;
    });

    const cx = ((minL + maxR) / 2 / 100) * IMG_W;
    const cy = ((minT + maxB) / 2 / 100) * IMG_H;
    const spanW = Math.max(((maxR - minL) / 100) * IMG_W, 240);
    const spanH = Math.max(((maxB - minT) / 100) * IMG_H, 180);

    const openLab = !el.modalStory.classList.contains('hidden')
      ? el.modalStory
      : !el.modalGrammar.classList.contains('hidden')
      ? el.modalGrammar
      : null;

    const availW = window.innerWidth > 820 && openLab && !openLab.dataset.customPos
      ? window.innerWidth - 490
      : window.innerWidth - 40;
    const availH = window.innerHeight - 140;

    const fitGroupZoom = Math.min(availW / (spanW * 1.25), availH / (spanH * 1.25));
    state.zoom = Math.max(coverZoom(), Math.min(coverZoom() * 1.45, fitGroupZoom));

    if (window.innerWidth > 820 && openLab && openLab.classList.contains('dock-left')) {
      state.panX = 470 + (window.innerWidth - 470) / 2 - cx * state.zoom;
    } else if (window.innerWidth > 820 && openLab && !openLab.dataset.customPos) {
      state.panX = (window.innerWidth - 470) / 2 - cx * state.zoom;
    } else {
      state.panX = window.innerWidth / 2 - cx * state.zoom;
    }
    state.panY = window.innerHeight / 2 - cy * state.zoom;

    applyCamera();
    updateSpotlight();
  }

  function clearFocus() {
    window.GermanlyRecorder?.clear();
    resetWordRecUI();
    state.focusedNounId = null;
    state.focusedNounIds = [];
    updateSpotlight();
    closeDrawer();
    applyCamera();
  }

  function updateSpotlight() {
    const room = getRoom();
    const idList = state.focusedNounIds.length
      ? state.focusedNounIds
      : state.focusedNounId
      ? [state.focusedNounId]
      : [];
    const activeNouns = idList
      .map((id) => room.nouns.find((n) => n.id === id))
      .filter(Boolean);
    const hasFocus = activeNouns.length > 0;
    const sideLabOpen = !el.modalStory.classList.contains('hidden') || !el.modalGrammar.classList.contains('hidden');

    el.stage.classList.toggle('has-focus', hasFocus);
    el.focusHint.classList.toggle('hidden', !hasFocus || state.quizActive || sideLabOpen);
    el.multiSpotLayer.innerHTML = '';

    if (activeNouns.length === 1) {
      const [l, t, r, b] = activeNouns[0].box;
      el.spotImg.style.webkitMaskImage = 'none';
      el.spotImg.style.maskImage = 'none';
      el.spotImg.style.clipPath = `inset(${t}% ${100 - r}% ${100 - b}% ${l}% round 14px)`;
      el.spotImg.classList.remove('hidden');

      el.spotRing.style.left = `${l}%`;
      el.spotRing.style.top = `${t}%`;
      el.spotRing.style.width = `${r - l}%`;
      el.spotRing.style.height = `${b - t}%`;
      el.spotRing.classList.remove('hidden');
    } else if (activeNouns.length > 1) {
      el.spotImg.classList.add('hidden');
      el.spotRing.classList.add('hidden');

      const frag = document.createDocumentFragment();
      activeNouns.forEach((n) => {
        const [l, t, r, b] = n.box;

        const img = document.createElement('img');
        img.className = 'room-img room-spotlight-img';
        img.src = room.image;
        img.alt = '';
        img.draggable = false;
        img.style.clipPath = `inset(${t}% ${100 - r}% ${100 - b}% ${l}% round 14px)`;
        frag.appendChild(img);

        const ring = document.createElement('div');
        ring.className = 'spotlight-ring';
        ring.style.left = `${l}%`;
        ring.style.top = `${t}%`;
        ring.style.width = `${r - l}%`;
        ring.style.height = `${b - t}%`;
        frag.appendChild(ring);

        const tag = document.createElement('div');
        tag.className = 'multi-spot-tag';
        tag.style.left = `${(l + r) / 2}%`;
        tag.style.top = `${Math.max(t, 4)}%`;
        tag.textContent = `${n.article} ${n.word}`;
        frag.appendChild(tag);
      });
      el.multiSpotLayer.appendChild(frag);
    } else {
      el.spotImg.classList.add('hidden');
      el.spotRing.classList.add('hidden');
    }

    const activeSet = new Set(activeNouns.map((n) => n.id));
    el.overlay.querySelectorAll('.hotspot').forEach((btn) => {
      btn.classList.toggle('is-focused', activeSet.has(btn.dataset.nounId));
    });
  }

  /* ---------- Detail Drawer ---------- */
  function resetWordRecUI() {
    el.dRecBtn.classList.remove('is-recording');
    el.dRecBtn.title = 'Record your voice (temporary)';
    el.dPlayMine.classList.add('hidden');
    el.dRecHint.classList.add('hidden');
  }

  function openDrawer(noun) {
    const mastered = state.mastered.has(noun.id);
    el.dArticleBadge.textContent = noun.article;
    el.dPlural.textContent = `Pl: ${noun.plural}`;
    el.dGerman.textContent = `${noun.article} ${noun.word}`;
    el.dEnglish.textContent = noun.english;
    el.dUrdu.textContent = noun.urdu;
    el.dUrduCard.classList.toggle('hidden', !state.showUrdu);
    el.dMnemonic.textContent = noun.mnemonic;

    el.dMaster.classList.toggle('is-mastered', mastered);
    el.dMasterText.textContent = mastered ? 'Mastered' : 'Master';

    el.dSentences.innerHTML = '';
    noun.sentences.forEach((s, idx) => {
      const sKey = `sent:${noun.id}:${idx}`;
      const card = document.createElement('div');
      card.className = 'sentence-card';
      card.innerHTML = `
        <div>
          <p class="sentence-de">${s.de}</p>
          <p class="sentence-en">${s.en}</p>
        </div>
        <div class="sentence-actions">
          <button type="button" class="sentence-play" title="Listen in German">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
          <button type="button" class="rec-icon-btn" title="Record your voice (temporary)">
            <span class="rec-shape"></span>
          </button>
          <button type="button" class="play-mine-btn hidden" title="Play your recording">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </button>
        </div>
      `;

      const playBtn = card.querySelector('.sentence-play');
      const recBtn = card.querySelector('.rec-icon-btn');
      const mineBtn = card.querySelector('.play-mine-btn');

      playBtn.addEventListener('click', () => window.GermanlyTTS.speak(s.de));
      recBtn.addEventListener('click', async () => {
        if (window.GermanlyRecorder.isRecording()) {
          window.GermanlyRecorder.stop();
          return;
        }
        el.dSentences.querySelectorAll('.play-mine-btn').forEach((b) => b.classList.add('hidden'));
        el.dSentences.querySelectorAll('.rec-icon-btn').forEach((b) => b.classList.remove('is-recording'));
        resetWordRecUI();

        const ok = await window.GermanlyRecorder.start(sKey, {
          onStop: () => {
            recBtn.classList.remove('is-recording');
            recBtn.title = 'Re-record (temporary)';
            mineBtn.classList.remove('hidden');
          },
          onError: (msg) => {
            el.dRecHint.textContent = msg;
            el.dRecHint.classList.remove('hidden');
          },
        });
        if (ok) {
          recBtn.classList.add('is-recording');
          recBtn.title = 'Click to stop recording';
        }
      });
      mineBtn.addEventListener('click', () => window.GermanlyRecorder.playMine());
      el.dSentences.appendChild(card);
    });

    el.drawer.classList.add('is-open');
    el.drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    el.drawer.classList.remove('is-open');
    el.drawer.setAttribute('aria-hidden', 'true');
  }

  function navigateNoun(dir) {
    const nouns = getRoom().nouns;
    const idx = nouns.findIndex((n) => n.id === state.focusedNounId);
    const next = idx === -1 ? 0 : (idx + dir + nouns.length) % nouns.length;
    focusNoun(nouns[next].id);
  }

  function updateProgress() {
    const room = getRoom();
    const done = room.nouns.filter((n) => state.mastered.has(n.id)).length;
    el.progressText.textContent = `${done} / ${room.nouns.length} mastered`;

    let grandTotal = 0;
    ['der', 'die', 'das'].forEach((g) => {
      const list = window.GermanlyRegistry.getByGender(g);
      let gTotal = 0;
      let gDone = 0;
      list.forEach((rm) => {
        gTotal += rm.nouns.length;
        gDone += rm.nouns.filter((n) => state.mastered.has(n.id)).length;
      });
      grandTotal += gTotal;
      const badge = document.querySelector(`[data-gender-count="${g}"]`);
      if (badge) badge.textContent = `${gDone}/${gTotal}`;
    });

    el.totalBadge.textContent = `${grandTotal.toLocaleString()} Objects`;
  }

  /* ---------- Weighted SRS Quiz ---------- */
  function startQuiz() {
    state.quizActive = true;
    state.quizScore = 0;
    state.quizStreak = 0;
    clearFocus();
    fitCover();
    el.btnQuiz.classList.add('is-on');
    el.quizBar.classList.remove('hidden');
    el.quizScore.textContent = '0';
    el.quizStreak.textContent = '0';
    renderOverlays();
    pickNextWeightedSrs();
  }

  function exitQuiz() {
    state.quizActive = false;
    state.quizTargetId = null;
    state.focusedNounId = null;
    state.focusedNounIds = [];
    el.btnQuiz.classList.remove('is-on');
    el.quizBar.classList.add('hidden');
    updateSpotlight();
    renderOverlays();
  }

  function pickNextWeightedSrs() {
    let candidates = [];
    if (state.quizScope === 'all') {
      // Global Daily Review across ALL 22 rooms (502 objects!)
      window.GermanlyRegistry.getAll().forEach((rm) => {
        rm.nouns.forEach((n) => candidates.push({ room: rm, noun: n }));
      });
    } else {
      const room = getRoom();
      room.nouns.forEach((n) => candidates.push({ room, noun: n }));
    }

    const filtered = candidates.filter((c) => c.noun.id !== state.quizTargetId);
    const pool = filtered.length ? filtered : candidates;

    const weighted = pool.map((c) => {
      const mastered = state.mastered.has(c.noun.id);
      const stat = state.srsStats[c.noun.id] || { wrong: 0, right: 0 };
      let w = mastered ? 1.5 : 10;
      if (stat.wrong > stat.right) w += 6;
      return { ...c, w, mastered };
    });

    const total = weighted.reduce((s, i) => s + i.w, 0);
    let r = Math.random() * total;
    let picked = weighted[0];
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) {
        picked = item;
        break;
      }
    }

    // If Daily Review picked a word from another room, smoothly load that room while keeping quiz active!
    if (picked.room.id !== state.roomId) {
      state.roomId = picked.room.id;
      state.gender = picked.room.gender;
      el.body.setAttribute('data-gender', picked.room.gender);
      el.baseImg.src = picked.room.image;
      el.spotImg.src = picked.room.image;
      el.sceneTitle.textContent = `${picked.room.gender.toUpperCase()} · ${picked.room.title}`;
      el.genderTabs.forEach((tab) => {
        const active = tab.dataset.genderTab === picked.room.gender;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      populateRoomSelect(picked.room.gender);
      renderOverlays();
      updateProgress();
      fitCover();
    }

    state.quizTargetId = picked.noun.id;
    state.focusedNounId = null;
    state.focusedNounIds = [];
    updateSpotlight();
    el.quizTarget.textContent = `${picked.noun.article} ${picked.noun.word}`;
    el.quizSrsTag.textContent = picked.mastered ? 'SRS: Review (15%)' : 'SRS: Unmastered (85%)';
    el.quizFeedback.textContent = '';
    el.quizFeedback.className = 'quiz-feedback';
    window.GermanlyTTS.speak(`${picked.noun.article} ${picked.noun.word}`);
  }

  function checkQuizAnswer(clickedId) {
    const room = getRoom();
    const target = room.nouns.find((n) => n.id === state.quizTargetId);
    const clicked = room.nouns.find((n) => n.id === clickedId);
    if (!target || !clicked) return;

    const stat = state.srsStats[target.id] || { wrong: 0, right: 0 };
    if (clickedId === state.quizTargetId) {
      stat.right += 1;
      state.srsStats[target.id] = stat;
      let autoMasterMsg = '';
      if (stat.right >= 2 && !state.mastered.has(target.id)) {
        state.mastered.add(target.id);
        autoMasterMsg = ' · Auto-Mastered!';
        updateProgress();
        populateRoomSelect(state.gender);
      }
      saveState();
      state.quizScore += 1;
      state.quizStreak += 1;
      el.quizScore.textContent = String(state.quizScore);
      el.quizStreak.textContent = String(state.quizStreak);
      el.quizFeedback.textContent = `Richtig! ${target.english}${autoMasterMsg}`;
      el.quizFeedback.className = 'quiz-feedback is-correct';
      state.focusedNounId = clickedId;
      state.focusedNounIds = [clickedId];
      updateSpotlight();
      setTimeout(() => {
        if (state.quizActive) pickNextWeightedSrs();
      }, 1150);
    } else {
      stat.wrong += 1;
      state.srsStats[target.id] = stat;
      saveState();
      state.quizStreak = 0;
      el.quizStreak.textContent = '0';
      el.quizFeedback.textContent = `That was ${clicked.article} ${clicked.word}`;
      el.quizFeedback.className = 'quiz-feedback is-wrong';
    }
  }

  /* ---------- Global Search Across ALL Hyper-Realistic Rooms ---------- */
  function handleSearch() {
    const q = el.globalSearch.value.trim().toLowerCase();
    if (!q) {
      el.searchResults.classList.add('hidden');
      return;
    }

    const matches = [];
    for (const rm of window.GermanlyRegistry.getAll()) {
      for (const n of rm.nouns) {
        if (`${n.article} ${n.word} ${n.english} ${n.urdu}`.toLowerCase().includes(q)) {
          matches.push({ room: rm, noun: n });
          if (matches.length >= 16) break;
        }
      }
      if (matches.length >= 16) break;
    }

    if (!matches.length) {
      el.searchResults.innerHTML = `<div style="padding:10px;font-size:0.8rem;color:#64748b;">No object found for "${q}"</div>`;
    } else {
      el.searchResults.innerHTML = '';
      matches.forEach(({ room, noun }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-item';
        btn.innerHTML = `
          <div>
            <strong>${noun.article} ${noun.word}</strong>
            <small>${noun.english} · ${noun.urdu} (${room.shortTitle})</small>
          </div>
          <span class="search-badge b-${noun.article}">${noun.article}</span>
        `;
        btn.addEventListener('click', () => {
          el.searchResults.classList.add('hidden');
          el.globalSearch.value = '';
          if (state.roomId !== room.id) renderRoom(room.id);
          focusNoun(noun.id);
        });
        el.searchResults.appendChild(btn);
      });
    }
    el.searchResults.classList.remove('hidden');
  }

  /* ---------- Drag-to-Pan, Mobile Two-Finger Pinch-to-Zoom & Wheel Zoom ---------- */
  const activePointers = new Map();
  let isDragging = false;
  let wasDragged = false;
  let startX = 0;
  let startY = 0;
  let origPanX = 0;
  let origPanY = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;

  function getPinchDistance() {
    const pts = [...activePointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }

  el.stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.hotspot')) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      isDragging = false;
      wasDragged = true;
      pinchStartDist = getPinchDistance();
      pinchStartZoom = state.zoom;
      el.viewport.classList.add('is-dragging');
      return;
    }

    isDragging = true;
    wasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    origPanX = state.panX;
    origPanY = state.panY;
    el.viewport.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointers.size >= 2 && pinchStartDist > 0) {
      const dist = getPinchDistance();
      setZoom(pinchStartZoom * (dist / pinchStartDist));
      return;
    }

    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 5) wasDragged = true;
    state.panX = origPanX + dx;
    state.panY = origPanY + dy;
    applyCamera();
  });

  function endPointer(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) pinchStartDist = 0;
    if (!isDragging && activePointers.size === 0) {
      el.viewport.classList.remove('is-dragging');
      return;
    }
    if (isDragging && activePointers.size === 0) {
      isDragging = false;
      el.viewport.classList.remove('is-dragging');
      setTimeout(() => (wasDragged = false), 40);
    }
  }

  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  /* ---------- Phase 2: Interactive Story Mode Controller ---------- */
  function stopStoryPlayback() {
    state.storyPlaying = false;
    window.GermanlyTTS.stop();
    el.storyPlayText.innerHTML = '&#9654; Listen Full Story';
    el.storySentences.querySelectorAll('.story-line').forEach((l) => l.classList.remove('is-speaking'));
  }

  function hideWordPopover() {
    el.wordPopover.classList.add('hidden');
  }

  function showWordPopover(rawWord, rect) {
    const room = getRoom();
    const info = window.GermanlyStories.lookupWord(rawWord, room);
    if (!info) return;

    el.wpWord.textContent = info.word;
    if (el.wpPos) {
      el.wpPos.textContent = info.posLabel || 'Word';
      el.wpPos.className = `wp-pos pos-${info.pos || 'word'}`;
    }
    el.wpMeaning.textContent = state.showUrdu ? `${info.english} · ${info.urdu}` : info.english;
    el.wpPlural.textContent = info.plural ? `Plural: ${info.plural}` : '';
    el.wpPlural.classList.toggle('hidden', !info.plural);

    // Immediately speak the clicked word in German!
    window.GermanlyTTS.speak(info.word);
    el.wpAudio.onclick = () => window.GermanlyTTS.speak(info.word);

    if (info.nounId) {
      // Immediately spotlight the referenced object in the live room on the left!
      spotlightInRoomOnly(info.nounId);
      el.wpSpotlight.classList.remove('hidden');
      el.wpSpotlight.onclick = () => {
        closeStoryModal(true);
        focusNoun(info.nounId);
      };
    } else {
      el.wpSpotlight.classList.add('hidden');
    }

    const left = Math.max(14, Math.min(window.innerWidth - 290, rect.left));
    const top = Math.max(14, Math.min(window.innerHeight - 170, rect.bottom + 8));
    el.wordPopover.style.left = `${left}px`;
    el.wordPopover.style.top = `${top}px`;
    el.wordPopover.classList.remove('hidden');
  }

  function openStoryModal() {
    stopStoryPlayback();
    hideWordPopover();
    closeDrawer();
    if (!el.modalGrammar.classList.contains('hidden')) closeGrammarModal(true);
    window.GermanlyRecorder?.clear();

    const room = getRoom();
    const story = window.GermanlyStories.getStory(room);
    el.storyTitle.textContent = story.title;
    el.storySubtitle.textContent = story.subtitle;
    state.storyShowAllTrans = false;
    el.btnStoryAllTrans.textContent = 'Show All Translations';

    const roomNounSet = new Map(room.nouns.map((n) => [n.word.toLowerCase(), n.article]));
    el.storySentences.innerHTML = '';

    story.sentences.forEach((s, idx) => {
      const line = document.createElement('div');
      line.className = 'story-line';
      line.dataset.idx = String(idx);

      const refNounIds = window.GermanlyStories.getSentenceNounIds(s.de, room);
      line.dataset.refNouns = JSON.stringify(refNounIds);

      const wordsHtml = s.de
        .split(/(\s+)/)
        .map((tok) => {
          if (/^\s+$/.test(tok)) return tok;
          const clean = tok.replace(/[.,!?;:„“"()]/g, '').toLowerCase();
          const art = roomNounSet.get(clean);
          let cls = 's-word';
          if (art) {
            cls = `s-word is-noun-${art}`;
          } else {
            const pos = window.GermanlyStories.getWordPos(tok);
            if (pos === 'verb') cls = 's-word is-verb';
            else if (pos === 'adj') cls = 's-word is-adj';
            else if (pos === 'adv') cls = 's-word is-adv';
          }
          return `<span class="${cls}" data-token="${tok.replace(/"/g, '&quot;')}">${tok}</span>`;
        })
        .join('');

      line.innerHTML = `
        <div class="story-line-top">
          <p class="story-de">${wordsHtml}</p>
          <div class="story-line-actions">
            <button type="button" class="story-trans-btn" title="Translate full sentence">Translate</button>
            <button type="button" class="sentence-play" title="Listen sentence">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button type="button" class="rec-icon-btn" title="Record sentence (temporary)">
              <span class="rec-shape"></span>
            </button>
            <button type="button" class="play-mine-btn hidden" title="Play your recording">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </button>
          </div>
        </div>
        <div class="story-trans-box hidden">
          <span>${s.en}</span>
          ${state.showUrdu && s.ur ? `<span class="story-trans-ur">${s.ur}</span>` : ''}
        </div>
      `;

      const transBtn = line.querySelector('.story-trans-btn');
      const transBox = line.querySelector('.story-trans-box');
      const playBtn = line.querySelector('.sentence-play');
      const recBtn = line.querySelector('.rec-icon-btn');
      const mineBtn = line.querySelector('.play-mine-btn');

      // Clicking the sentence card highlights it, spotlights ALL referenced room objects, and reads it aloud!
      line.addEventListener('click', (e) => {
        if (e.target.closest('button') || e.target.closest('.s-word')) return;
        const sel = window.getSelection()?.toString().trim() || '';
        if (sel.includes(' ')) return;
        stopStoryPlayback();
        el.storySentences.querySelectorAll('.story-line').forEach((l) => l.classList.remove('is-active-line'));
        line.classList.add('is-active-line', 'is-speaking');
        if (refNounIds.length) spotlightMultipleInRoom(refNounIds);
        window.GermanlyTTS.speak(s.de, { onEnd: () => line.classList.remove('is-speaking') });
      });

      // Click any single word -> instant floating translation popover + audio + live room spotlight!
      line.querySelectorAll('.s-word').forEach((sp) => {
        sp.addEventListener('click', (e) => {
          e.stopPropagation();
          const sel = window.getSelection()?.toString().trim() || '';
          if (sel.includes(' ')) {
            transBox.classList.remove('hidden');
            transBtn.classList.add('is-on');
            hideWordPopover();
            return;
          }
          el.storySentences.querySelectorAll('.story-line').forEach((l) => l.classList.remove('is-active-line'));
          line.classList.add('is-active-line');
          showWordPopover(sp.dataset.token, sp.getBoundingClientRect());
        });
      });

      // Highlighting / selecting text across sentence reveals full sentence translation automatically
      line.addEventListener('mouseup', () => {
        const sel = window.getSelection()?.toString().trim() || '';
        if (sel.includes(' ')) {
          transBox.classList.remove('hidden');
          transBtn.classList.add('is-on');
          hideWordPopover();
        }
      });

      transBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = transBox.classList.toggle('hidden');
        transBtn.classList.toggle('is-on', !open);
      });

      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopStoryPlayback();
        el.storySentences.querySelectorAll('.story-line').forEach((l) => l.classList.remove('is-active-line'));
        line.classList.add('is-active-line', 'is-speaking');
        if (refNounIds.length) spotlightMultipleInRoom(refNounIds);
        window.GermanlyTTS.speak(s.de, { onEnd: () => line.classList.remove('is-speaking') });
      });

      recBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (window.GermanlyRecorder.isRecording()) {
          window.GermanlyRecorder.stop();
          return;
        }
        el.storySentences.querySelectorAll('.play-mine-btn').forEach((b) => b.classList.add('hidden'));
        el.storySentences.querySelectorAll('.rec-icon-btn').forEach((b) => b.classList.remove('is-recording'));
        const ok = await window.GermanlyRecorder.start(`story:${room.id}:${idx}`, {
          onStop: () => {
            recBtn.classList.remove('is-recording');
            mineBtn.classList.remove('hidden');
          },
        });
        if (ok) recBtn.classList.add('is-recording');
      });

      mineBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.GermanlyRecorder.playMine();
      });
      el.storySentences.appendChild(line);
    });

    el.modalStory.classList.remove('hidden');
    el.btnStory.classList.add('is-on');

    // Auto-spotlight ALL objects referenced in the opening sentence on the live room!
    const firstLine = el.storySentences.querySelector('.story-line');
    if (firstLine) {
      firstLine.classList.add('is-active-line');
      try {
        const ids = JSON.parse(firstLine.dataset.refNouns || '[]');
        if (ids.length) spotlightMultipleInRoom(ids);
      } catch {
        // ignore
      }
    }
  }

  function closeStoryModal(keepFocus = false) {
    stopStoryPlayback();
    hideWordPopover();
    window.GermanlyRecorder?.clear();
    el.modalStory.classList.add('hidden');
    el.btnStory.classList.remove('is-on');
    resetDrawerPosition(el.modalStory, false);
    if (!keepFocus) clearFocus();
  }

  function playFullStory() {
    if (state.storyPlaying) {
      stopStoryPlayback();
      return;
    }
    const story = window.GermanlyStories.getStory(getRoom());
    state.storyPlaying = true;
    el.storyPlayText.innerHTML = '&#9632; Stop Story';

    const lines = [...el.storySentences.querySelectorAll('.story-line')];
    let idx = 0;

    function speakNext() {
      if (!state.storyPlaying || idx >= story.sentences.length) {
        stopStoryPlayback();
        return;
      }
      lines.forEach((l, i) => {
        l.classList.toggle('is-speaking', i === idx);
        l.classList.toggle('is-active-line', i === idx);
      });
      const activeLine = lines[idx];
      activeLine?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      try {
        const ids = JSON.parse(activeLine?.dataset.refNouns || '[]');
        if (ids.length) spotlightMultipleInRoom(ids);
      } catch {
        // ignore
      }
      window.GermanlyTTS.speak(story.sentences[idx].de, {
        onEnd: () => {
          idx += 1;
          if (state.storyPlaying) setTimeout(speakNext, 260);
        },
      });
    }
    speakNext();
  }

  el.stage.addEventListener('click', (e) => {
    if (wasDragged) return;
    if (!e.target.closest('.hit-area') && !e.target.closest('.hotspot') && state.focusedNounId) {
      clearFocus();
    }
  });

  el.stage.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      setZoom(state.zoom * (e.deltaY < 0 ? 1.15 : 0.87));
    },
    { passive: false }
  );

  /* ---------- Phase 3: Spatial Grammar & Cases Lab Controller ---------- */
  function openGrammarModal(tabName = 'spatial') {
    window.GermanlyRecorder?.clear();
    closeDrawer();
    if (!el.modalStory.classList.contains('hidden')) closeStoryModal(true);

    state.grammarTab = tabName;
    const room = getRoom();
    el.grammarTitle.textContent = `Spatial Grammar · ${room.shortTitle}`;
    el.grammarXp.textContent = `XP: ${state.grammarXp}`;
    state.drillList = window.GermanlyGrammar.buildGrammarDrills(room);
    state.drillIdx = 0;

    el.grammarTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.gtab === tabName));
    el.modalGrammar.classList.remove('hidden');
    el.btnGrammar.classList.add('is-on');
    renderGrammarTab();
  }

  function closeGrammarModal(keepFocus = false) {
    window.GermanlyRecorder?.clear();
    el.modalGrammar.classList.add('hidden');
    el.btnGrammar.classList.remove('is-on');
    resetDrawerPosition(el.modalGrammar, false);
    if (!keepFocus) clearFocus();
  }

  function renderGrammarTab() {
    const room = getRoom();
    el.grammarContent.innerHTML = '';
    el.grammarCheat.classList.toggle('hidden', state.grammarTab === 'drill');

    if (state.grammarTab === 'spatial') {
      const items = window.GermanlyGrammar.getSpatialItems(room);
      items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `g-card${idx === 0 ? ' is-active-card' : ''}`;
        card.innerHTML = `
          <div class="g-card-top">
            <div class="g-badges">
              <span class="g-pill">${item.prep} + ${item.caseName}</span>
              <span class="g-pill-soft">Verb: ${item.verb}</span>
              <span class="g-pill-soft">${item.shift}</span>
            </div>
            <div class="sentence-actions">
              <button type="button" class="g-spotlight-btn">Spotlight &rarr;</button>
              <button type="button" class="sentence-play" title="Listen in German">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
              <button type="button" class="rec-icon-btn" title="Record sentence (temporary)"><span class="rec-shape"></span></button>
              <button type="button" class="play-mine-btn hidden" title="Play your recording">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              </button>
            </div>
          </div>
          <p class="g-de">${item.de}</p>
          <p class="g-en">${item.en}</p>
          ${state.showUrdu ? `<p class="g-ur">${item.ur}</p>` : ''}
        `;

        card.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          el.grammarContent.querySelectorAll('.g-card').forEach((c) => c.classList.remove('is-active-card'));
          card.classList.add('is-active-card');
          spotlightInRoomOnly(item.nounId);
          window.GermanlyTTS.speak(item.de);
        });
        card.querySelector('.g-spotlight-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          el.grammarContent.querySelectorAll('.g-card').forEach((c) => c.classList.remove('is-active-card'));
          card.classList.add('is-active-card');
          spotlightInRoomOnly(item.nounId);
        });
        card.querySelector('.sentence-play').addEventListener('click', (e) => {
          e.stopPropagation();
          spotlightInRoomOnly(item.nounId);
          window.GermanlyTTS.speak(item.de);
        });
        const recBtn = card.querySelector('.rec-icon-btn');
        const mineBtn = card.querySelector('.play-mine-btn');
        recBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          if (window.GermanlyRecorder.isRecording()) {
            window.GermanlyRecorder.stop();
            return;
          }
          el.grammarContent.querySelectorAll('.play-mine-btn').forEach((b) => b.classList.add('hidden'));
          el.grammarContent.querySelectorAll('.rec-icon-btn').forEach((b) => b.classList.remove('is-recording'));
          const ok = await window.GermanlyRecorder.start(`gram:${room.id}:${idx}`, {
            onStop: () => {
              recBtn.classList.remove('is-recording');
              mineBtn.classList.remove('hidden');
            },
          });
          if (ok) recBtn.classList.add('is-recording');
        });
        mineBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.GermanlyRecorder.playMine();
        });
        el.grammarContent.appendChild(card);
      });
      if (items[0]?.nounId) spotlightInRoomOnly(items[0].nounId);
      return;
    }

    if (state.grammarTab === 'adjectives') {
      const items = window.GermanlyGrammar.getAdjectiveItems(room);
      items.forEach((a, idx) => {
        const card = document.createElement('div');
        card.className = `g-card${idx === 0 ? ' is-active-card' : ''}`;
        const highlightedDe = window.GermanlyGrammar.highlightAdjAdv(a.de, a.adj, a.adv);
        card.innerHTML = `
          <div class="g-card-top">
            <div class="g-badges">
              <span class="g-pill">${a.phrase}</span>
              <span class="g-pill-adj">Adj: ${a.adj} ↔ ${a.opp}</span>
              ${a.adv ? `<span class="g-pill-adv">Adv: ${a.adv} (${a.advEn})</span>` : ''}
            </div>
            <div class="sentence-actions">
              <button type="button" class="g-spotlight-btn">Spotlight &rarr;</button>
              <button type="button" class="sentence-play" title="Listen in German">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
            </div>
          </div>
          <p class="g-de">${highlightedDe}</p>
          <p class="g-en">${a.en}</p>
          ${state.showUrdu ? `<p class="g-ur">${a.ur}${a.advUr ? ` · (${a.adv} = ${a.advUr})` : ''}</p>` : ''}
        `;
        card.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          el.grammarContent.querySelectorAll('.g-card').forEach((c) => c.classList.remove('is-active-card'));
          card.classList.add('is-active-card');
          spotlightInRoomOnly(a.nounId);
          window.GermanlyTTS.speak(a.de);
        });
        card.querySelector('.g-spotlight-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          el.grammarContent.querySelectorAll('.g-card').forEach((c) => c.classList.remove('is-active-card'));
          card.classList.add('is-active-card');
          spotlightInRoomOnly(a.nounId);
        });
        card.querySelector('.sentence-play').addEventListener('click', (e) => {
          e.stopPropagation();
          spotlightInRoomOnly(a.nounId);
          window.GermanlyTTS.speak(a.de);
        });
        el.grammarContent.appendChild(card);
      });
      if (items[0]?.nounId) spotlightInRoomOnly(items[0].nounId);
      return;
    }

    // Tab 3: Interactive Fill-in-the-Blank Grammar Drill
    const drill = state.drillList[state.drillIdx];
    if (!drill) {
      el.grammarContent.innerHTML = `<div class="drill-card"><p class="drill-prompt">All drills completed for this room!</p><button id="btn-drill-restart" class="btn-save" type="button">Practice Again</button></div>`;
      document.getElementById('btn-drill-restart')?.addEventListener('click', () => {
        state.drillIdx = 0;
        renderGrammarTab();
      });
      return;
    }

    // Automatically spotlight the exact object being quizzed in the live room on the left!
    if (drill.nounId) spotlightInRoomOnly(drill.nounId);

    const box = document.createElement('div');
    box.className = 'drill-card';
    box.innerHTML = `
      <div class="g-card-top">
        <div class="g-badges">
          <span class="g-pill">${drill.type}</span>
          <span class="g-pill-soft">Question ${state.drillIdx + 1} / ${state.drillList.length}</span>
        </div>
        <button type="button" class="sentence-play" title="Hear hint">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        </button>
      </div>
      <p class="drill-prompt">${drill.prompt}</p>
      <p class="g-en">${drill.en}${state.showUrdu ? ` · <em>${drill.ur}</em>` : ''}</p>
      <div class="drill-options">
        ${drill.options.map((o) => `<button type="button" class="drill-opt" data-opt="${o}">${o}</button>`).join('')}
      </div>
      <div class="drill-rule hidden"></div>
      <div class="modal-actions">
        <button type="button" class="btn-save drill-next hidden">Next Question &rarr;</button>
      </div>
    `;

    const ruleEl = box.querySelector('.drill-rule');
    const nextBtn = box.querySelector('.drill-next');
    box.querySelector('.sentence-play').addEventListener('click', () => window.GermanlyTTS.speak(drill.fullDe));

    box.querySelectorAll('.drill-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!nextBtn.classList.contains('hidden')) return;
        const chosen = btn.dataset.opt;
        const isCorrect = chosen === drill.answer;
        btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        if (!isCorrect) {
          box.querySelector(`[data-opt="${drill.answer}"]`)?.classList.add('is-correct');
        } else {
          state.grammarXp += 10;
          try {
            localStorage.setItem(GRAMMAR_XP_KEY, String(state.grammarXp));
          } catch {
            // Ignore
          }
          el.grammarXp.textContent = `XP: ${state.grammarXp}`;
        }
        ruleEl.innerHTML = `<strong>${isCorrect ? 'Richtig! (+10 XP)' : 'Not quite!'}</strong> ${drill.rule}<br/><em>${drill.fullDe}</em>`;
        ruleEl.classList.remove('hidden');
        nextBtn.classList.remove('hidden');
        window.GermanlyTTS.speak(drill.fullDe);
      });
    });

    nextBtn.addEventListener('click', () => {
      state.drillIdx = (state.drillIdx + 1) % state.drillList.length;
      renderGrammarTab();
    });

    el.grammarContent.appendChild(box);
  }

  /* ---------- Event Wiring ---------- */
  el.genderTabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      toggleRoomPopover(false);
      switchGender(tab.dataset.genderTab);
    })
  );
  el.btnRoomPicker.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleRoomPopover();
  });
  el.btnRoomPrev.addEventListener('click', () => {
    toggleRoomPopover(false);
    stepRoom(-1);
  });
  el.btnRoomNext.addEventListener('click', () => {
    toggleRoomPopover(false);
    stepRoom(1);
  });
  el.globalSearch.addEventListener('input', handleSearch);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) el.searchResults.classList.add('hidden');
    if (!e.target.closest('.room-switcher')) toggleRoomPopover(false);
    if (!e.target.closest('.word-popover') && !e.target.closest('.s-word')) hideWordPopover();
  });

  el.btnStory.addEventListener('click', () => {
    if (el.modalStory.classList.contains('hidden')) openStoryModal();
    else closeStoryModal();
  });
  el.btnGrammar.addEventListener('click', () => {
    if (el.modalGrammar.classList.contains('hidden')) openGrammarModal('spatial');
    else closeGrammarModal();
  });
  el.grammarTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.grammarTab = tab.dataset.gtab;
      el.grammarTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderGrammarTab();
    });
  });
  el.btnStoryPlay.addEventListener('click', playFullStory);
  el.btnStoryAllTrans.addEventListener('click', () => {
    state.storyShowAllTrans = !state.storyShowAllTrans;
    el.btnStoryAllTrans.textContent = state.storyShowAllTrans ? 'Hide All Translations' : 'Show All Translations';
    el.storySentences.querySelectorAll('.story-trans-box').forEach((b) => {
      b.classList.toggle('hidden', !state.storyShowAllTrans);
    });
    el.storySentences.querySelectorAll('.story-trans-btn').forEach((b) => {
      b.classList.toggle('is-on', state.storyShowAllTrans);
    });
  });

  el.quizScopeBtn.addEventListener('click', () => {
    state.quizScope = state.quizScope === 'room' ? 'all' : 'room';
    el.quizScopeBtn.textContent = state.quizScope === 'all' ? 'All Rooms (Daily)' : 'This Room';
    el.quizScopeBtn.classList.toggle('is-global', state.quizScope === 'all');
    if (state.quizActive) pickNextWeightedSrs();
  });

  el.compassBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const [dx, dy] = btn.dataset.pan.split(',').map(Number);
      state.panX += dx;
      state.panY += dy;
      applyCamera();
    });
  });
  el.compassCenter.addEventListener('click', fitCover);
  el.zoomIn.addEventListener('click', () => setZoom(state.zoom * 1.25));
  el.zoomOut.addEventListener('click', () => setZoom(state.zoom * 0.8));
  el.zoomReset.addEventListener('click', fitCover);

  el.btnLabels.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    el.btnLabels.classList.toggle('is-on', state.showLabels);
    renderOverlays();
  });

  el.btnQuiz.addEventListener('click', () => {
    if (state.quizActive) exitQuiz();
    else startQuiz();
  });

  el.prefUrdu.addEventListener('change', () => {
    state.showUrdu = el.prefUrdu.checked;
    el.dUrduCard.classList.toggle('hidden', !state.showUrdu);
  });

  el.prefSpeed.addEventListener('change', () => {
    window.GermanlyTTS.setRate(Number(el.prefSpeed.value));
  });

  el.drawerClose.addEventListener('click', clearFocus);
  el.drawerPrev.addEventListener('click', () => navigateNoun(-1));
  el.drawerNext.addEventListener('click', () => navigateNoun(1));
  el.dListen.addEventListener('click', () => {
    const n = getRoom().nouns.find((x) => x.id === state.focusedNounId);
    if (n) window.GermanlyTTS.speak(`${n.article} ${n.word}`);
  });

  el.dMaster.addEventListener('click', () => {
    if (!state.focusedNounId) return;
    if (state.mastered.has(state.focusedNounId)) state.mastered.delete(state.focusedNounId);
    else state.mastered.add(state.focusedNounId);
    saveState();
    const n = getRoom().nouns.find((x) => x.id === state.focusedNounId);
    if (n) openDrawer(n);
    renderOverlays();
    updateProgress();
    populateRoomSelect(state.gender);
  });

  el.dRecBtn.addEventListener('click', async () => {
    const n = getRoom().nouns.find((x) => x.id === state.focusedNounId);
    if (!n) return;
    if (window.GermanlyRecorder.isRecording()) {
      window.GermanlyRecorder.stop();
      return;
    }
    el.dSentences.querySelectorAll('.play-mine-btn').forEach((b) => b.classList.add('hidden'));
    el.dSentences.querySelectorAll('.rec-icon-btn').forEach((b) => b.classList.remove('is-recording'));

    const ok = await window.GermanlyRecorder.start(`word:${n.id}`, {
      onStop: () => {
        el.dRecBtn.classList.remove('is-recording');
        el.dRecBtn.title = 'Re-record (temporary)';
        el.dPlayMine.classList.remove('hidden');
        el.dRecHint.textContent = 'Recorded (temporary — auto-deletes on next word)';
        el.dRecHint.classList.remove('hidden');
      },
      onError: (msg) => {
        el.dRecHint.textContent = msg;
        el.dRecHint.classList.remove('hidden');
      },
    });
    if (ok) {
      el.dRecBtn.classList.add('is-recording');
      el.dRecBtn.title = 'Click to stop recording';
      el.dRecHint.textContent = 'Recording... click again to stop';
      el.dRecHint.classList.remove('hidden');
    }
  });
  el.dPlayMine.addEventListener('click', () => window.GermanlyRecorder.playMine());

  el.quizReplay.addEventListener('click', () => {
    const t = getRoom().nouns.find((n) => n.id === state.quizTargetId);
    if (t) window.GermanlyTTS.speak(`${t.article} ${t.word}`);
  });
  el.quizSkip.addEventListener('click', pickNextWeightedSrs);
  el.quizExit.addEventListener('click', exitQuiz);

  // Print / PDF Modal + Live Callout Poster Preview
  const printPreviewEl = document.getElementById('print-preview');
  function updatePrintPreview() {
    if (!printPreviewEl) return;
    const room = getRoom();
    const imgUrl = new URL(room.image, window.location.href).href;
    printPreviewEl.innerHTML = window.GermanlyPrint.buildVectorPosterSvg(
      room,
      { paper: el.printPaper.value, showLabels: el.printLabels.checked },
      imgUrl
    );
  }
  el.btnPrint.addEventListener('click', () => {
    updatePrintPreview();
    el.modalPrint.classList.remove('hidden');
  });
  el.printPaper.addEventListener('change', updatePrintPreview);
  el.printLabels.addEventListener('change', updatePrintPreview);
  el.btnDoPrint.addEventListener('click', () => {
    window.GermanlyPrint.printOrSavePdf(getRoom(), {
      paper: el.printPaper.value,
      showLabels: el.printLabels.checked,
      showLegend: el.printLegend.checked,
    });
  });
  el.btnDownloadPng.addEventListener('click', () => {
    window.GermanlyPrint.downloadPngPoster(getRoom(), {
      showLabels: el.printLabels.checked,
      showLegend: el.printLegend.checked,
    });
  });

  // Voice Settings Modal
  function populateVoices() {
    const voices = window.GermanlyTTS.getGermanVoices();
    const cur = window.GermanlyTTS.getSettings().voiceName;
    el.browserVoiceSelect.innerHTML = voices.length
      ? ''
      : '<option value="">Default System German Voice (de-DE)</option>';
    voices.forEach((v, i) => {
      const o = document.createElement('option');
      o.value = v.name;
      o.textContent = `${v.name} (${v.lang})${i === 0 ? ' — Recommended' : ''}`;
      if (v.name === cur) o.selected = true;
      el.browserVoiceSelect.appendChild(o);
    });
  }

  el.btnAudioSettings.addEventListener('click', () => {
    const s = window.GermanlyTTS.getSettings();
    el.prefUrdu.checked = state.showUrdu;
    el.prefSpeed.value = String(s.rate || 1);
    el.ttsProvider.value = s.provider;
    el.ttsApiKey.value = s.apiKey || '';
    populateVoices();
    el.browserVoiceWrap.classList.toggle('hidden', s.provider !== 'browser');
    el.apiKeyWrap.classList.toggle('hidden', s.provider === 'browser');
    el.modalAudio.classList.remove('hidden');
  });

  el.ttsProvider.addEventListener('change', () => {
    const p = el.ttsProvider.value;
    el.browserVoiceWrap.classList.toggle('hidden', p !== 'browser');
    el.apiKeyWrap.classList.toggle('hidden', p === 'browser');
  });

  el.btnSaveAudio.addEventListener('click', () => {
    window.GermanlyTTS.saveSettings({
      provider: el.ttsProvider.value,
      apiKey: el.ttsApiKey.value.trim(),
      voiceName: el.browserVoiceSelect.value,
    });
    el.modalAudio.classList.add('hidden');
  });

  el.btnTestVoice.addEventListener('click', () => {
    window.GermanlyTTS.saveSettings({
      provider: el.ttsProvider.value,
      apiKey: el.ttsApiKey.value.trim(),
      voiceName: el.browserVoiceSelect.value,
    });
    window.GermanlyTTS.speak('Der König sitzt entspannt am Holztisch.');
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.closeModal === 'modal-story') closeStoryModal();
      else if (btn.dataset.closeModal === 'modal-grammar') closeGrammarModal();
      else document.getElementById(btn.dataset.closeModal)?.classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) {
        if (bd.id === 'modal-story') closeStoryModal();
        else if (bd.id === 'modal-grammar') closeGrammarModal();
        else bd.classList.add('hidden');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'Escape') {
      toggleRoomPopover(false);
      closeStoryModal();
      closeGrammarModal();
      el.modalPrint.classList.add('hidden');
      el.modalAudio.classList.add('hidden');
      if (state.focusedNounId) clearFocus();
    } else if (e.key === 'ArrowRight' && state.focusedNounId && !state.quizActive) {
      navigateNoun(1);
    } else if (e.key === 'ArrowLeft' && state.focusedNounId && !state.quizActive) {
      navigateNoun(-1);
    } else if (e.key.toLowerCase() === 'l' && !state.quizActive) {
      el.btnLabels.click();
    } else if (e.key.toLowerCase() === 'q') {
      el.btnQuiz.click();
    } else if (e.key.toLowerCase() === 's' && !state.quizActive) {
      openStoryModal();
    } else if (e.key.toLowerCase() === 'g' && !state.quizActive) {
      openGrammarModal('spatial');
    }
  });

  initDraggableDrawer(el.modalStory);
  initDraggableDrawer(el.modalGrammar);

  document.querySelectorAll('[data-flip-drawer]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const drawer = document.getElementById(btn.dataset.flipDrawer);
      if (!drawer) return;
      const nextLeft = !drawer.classList.contains('dock-left');
      resetDrawerPosition(drawer, nextLeft);
      if (state.focusedNounId) {
        const noun = getRoom().nouns.find((n) => n.id === state.focusedNounId);
        if (noun) panToObject(noun);
      }
    });
  });

  if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = populateVoices;
  window.addEventListener('resize', applyCamera);

  renderRoom('der-01');
})();
