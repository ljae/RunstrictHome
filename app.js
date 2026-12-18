/**
 * RunStrict Homepage — app.js
 * Interactive video-man phone demo (Poke + Siren Start), 21-stage transformation
 * explorer, Studio Full-Body Ranking Lineup & VS duel, 40-day GMT+2 season clock.
 */

'use strict';

(function () {
  // Resolve asset base safely for root ("/") and locale subdirectories ("/ko/", etc.)
  const LOCALE_RE = /^\/(ko|ja|es|fr|de|it|pt-br|ru|ar|hi)(\/|$)/i;
  const ASSET_BASE = LOCALE_RE.test(window.location.pathname) ? '/assets/man/' : 'assets/man/';

  // Load localized dynamic strings embedded by index.html / build-i18n.js
  function loadI18nData() {
    const el = document.getElementById('rs-i18n');
    if (!el) return null;
    try {
      return JSON.parse(el.textContent);
    } catch (e) {
      return null;
    }
  }

  const I18N = loadI18nData() || {};
  const STAGE_CODES = [
    'F05','F04','F03','F02','F01',
    'L01','L02','L03','L04','L05','L06','L07','L08','L09','L10','L11',
    'M01','M02','M03','M04','M05'
  ];

  // Shared user stage index (synced between Stage Slider and VS Duel "YOU")
  let currentUserStage = 5; // Default Stage 06 (L01 · Couch Fossil) for VS "YOU"

  // ═══════════════════════════════════════════════════════════════
  // 1. AUTO-RENEWING 40-DAY SEASON CLOCK (GMT+2)
  // ═══════════════════════════════════════════════════════════════
  window.RunStrictSeason = function computeSeason() {
    const DAY_MS = 86400000;
    const SEASON_DAYS = 40;
    const SEASON_MS = SEASON_DAYS * DAY_MS;
    const ANCHOR_START = new Date('2026-06-11T00:00:00+02:00').getTime();
    const ANCHOR_NUMBER = 5;

    const now = Date.now();
    let cycles = Math.floor((now - ANCHOR_START) / SEASON_MS);
    if (cycles < 0) cycles = 0;
    const startMs = ANCHOR_START + cycles * SEASON_MS;
    const endMs = startMs + SEASON_MS;
    const msLeft = Math.max(0, endMs - now);

    return {
      number: ANCHOR_NUMBER + cycles,
      dayNum: Math.min(SEASON_DAYS, Math.floor((now - startMs) / DAY_MS) + 1),
      daysLeft: Math.floor(msLeft / DAY_MS),
      hoursLeft: Math.floor((msLeft % DAY_MS) / 3600000),
      minsLeft: Math.floor((msLeft % 3600000) / 60000),
      pct: Math.min(100, Math.max(4, Math.round(((now - startMs) / SEASON_MS) * 100)))
    };
  };

  function initSeasonClock() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    function tick() {
      const s = window.RunStrictSeason();
      const sNum = String(s.number).padStart(2, '0');
      const dNum = String(s.dayNum).padStart(2, '0');
      set('tsSeason', 'S' + sNum);
      set('tsDay', dNum + '/40');
      set('tsDaysLeft', String(s.daysLeft).padStart(2, '0') + 'D');
      set('seasonNumLabel', 'S' + sNum);
      set('countDays', String(s.daysLeft).padStart(2, '0'));
      set('countHours', String(s.hoursLeft).padStart(2, '0'));
      set('countMins', String(s.minsLeft).padStart(2, '0'));
      const bar = document.getElementById('seasonBarFill');
      if (bar) bar.style.width = s.pct + '%';
    }
    tick();
    setInterval(tick, 30000);
  }

  // ═══════════════════════════════════════════════════════════════
  // 2. HERO INTERACTIVE VIDEO-MAN PHONE DEMO
  // ═══════════════════════════════════════════════════════════════
  function initPhoneDemo() {
    const hero = document.getElementById('hero');
    const frame = document.getElementById('phoneFrame');
    const screen = document.getElementById('phoneScreen');
    const video = document.getElementById('phoneVideo');
    const stageToggle = document.getElementById('phoneStageToggle');
    const stageToggleText = document.getElementById('phoneStageToggleText');
    const soundBtn = document.getElementById('phoneSoundBtn');
    const pokeBtn = document.getElementById('phonePokeBtn');
    const sirenBtn = document.getElementById('phoneSirenBtn');
    const sirenBtnText = document.getElementById('phoneSirenBtnText');
    const statusLine = document.getElementById('phoneStatusLine');
    const bubble = document.getElementById('phoneBubble');
    const bubbleText = document.getElementById('phoneBubbleText');
    const runHud = document.getElementById('phoneRunHud');
    const runKmEl = document.getElementById('phoneRunKm');
    const runPaceEl = document.getElementById('phoneRunPace');
    const runTimeEl = document.getElementById('phoneRunTime');

    if (!video || !frame) return;

    const ui = I18N.phone || {};
    const pokeLines = ui.pokeLines || [
      'Seriously?! Now?! 😤',
      '5 more minutes... 😴',
      'My bed is still warm. 🛌',
      'Outside is overrated. 🙄'
    ];
    const complaintLines = ui.complaintLines || [
      'Why force me to run now?! 😫',
      'I hate running. 😤',
      'Let\'s go back now. 🛌',
      'Okay. Okay. Just... breathe. 😮‍💨'
    ];
    const shoutLine = ui.shoutLine || 'Fine! FINE! I\'m going! 🚨';
    const labelStart = ui.btnStart || 'Siren Start';
    const labelStop = ui.btnStop || 'End Run';
    const statusSleep = ui.statusSleep || 'Asleep in bed · Tap him to poke';
    const statusPoke = ui.statusPoke || 'Woken up · Not happy about it';
    const statusSiren = ui.statusSiren || 'Siren beacon triggered · Waking up!';
    const statusRun = ui.statusRun || 'Street chase · Synced to your pace';
    const statusHome = ui.statusHome || 'Trudging back to bed...';
    const labelLookF05 = ui.lookF05 || '01 · Bed Anchor';
    const labelLookM05 = ui.lookM05 || '21 · Living Statue';

    let look = 'f05'; // 'f05' or 'm05'
    let phase = 'sleep'; // 'sleep' | 'poke' | 'siren' | 'shout' | 'lunge' | 'run' | 'home'
    let soundOn = false;
    let bubbleTimer = null;
    let runTicker = null;
    let runSeconds = 0;
    let runMeters = 0;
    let pokeIdx = 0;
    let complaintIdx = 0;

    // Optional real ElevenLabs voice clips (played ONLY when user turns sound on)
    const audioPoke = new Audio(ASSET_BASE + 'audio/poke_shout.mp3');
    const audioRunShout = new Audio(ASSET_BASE + 'audio/run_shout.mp3');
    audioPoke.preload = 'none';
    audioRunShout.preload = 'none';

    function playSound(audioObj) {
      if (!soundOn) return;
      try {
        audioObj.currentTime = 0;
        audioObj.play().catch(() => {});
      } catch (e) {}
    }

    function showBubble(msg, ms) {
      if (!bubble || !bubbleText) return;
      clearTimeout(bubbleTimer);
      bubbleText.textContent = msg;
      bubble.classList.add('show');
      if (ms > 0) {
        bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms);
      }
    }

    function hideBubble() {
      clearTimeout(bubbleTimer);
      if (bubble) bubble.classList.remove('show');
    }

    function setSirenLights(on) {
      frame.classList.toggle('siren-on', on);
      if (hero) hero.classList.toggle('siren-active', on);
    }

    function stopRunTicker() {
      if (runTicker) {
        clearInterval(runTicker);
        runTicker = null;
      }
      if (runHud) runHud.classList.remove('show');
    }

    function startRunTicker() {
      stopRunTicker();
      runSeconds = 0;
      runMeters = 120;
      complaintIdx = 0;
      if (runHud) runHud.classList.add('show');
      updateRunHud();
      showBubble(complaintLines[0], 3400);
      runTicker = setInterval(() => {
        runSeconds += 1;
        runMeters += 3.1;
        updateRunHud();
        if (runSeconds % 4 === 0) {
          complaintIdx = (complaintIdx + 1) % complaintLines.length;
          showBubble(complaintLines[complaintIdx], 3200);
        }
      }, 1000);
    }

    function updateRunHud() {
      if (runKmEl) runKmEl.textContent = (runMeters / 1000).toFixed(2);
      if (runPaceEl) runPaceEl.textContent = look === 'm05' ? "4'38\"" : "6'42\"";
      if (runTimeEl) {
        const m = String(Math.floor(runSeconds / 60)).padStart(2, '0');
        const s = String(runSeconds % 60).padStart(2, '0');
        runTimeEl.textContent = m + ':' + s;
      }
    }

    function playClip(file, loop) {
      const src = ASSET_BASE + 'video/' + file;
      video.loop = !!loop;
      if (!video.src.endsWith(src)) {
        video.src = src;
      } else {
        video.currentTime = 0;
      }
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }

    function enterSleep() {
      phase = 'sleep';
      setSirenLights(false);
      stopRunTicker();
      hideBubble();
      if (sirenBtn) sirenBtn.classList.remove('running');
      if (sirenBtnText) sirenBtnText.textContent = labelStart;
      if (statusLine) statusLine.textContent = statusSleep;
      playClip(look + '_sleep.mp4', true);
    }

    function triggerPoke() {
      if (phase !== 'sleep') return;
      phase = 'poke';
      frame.classList.remove('shake');
      void frame.offsetWidth;
      frame.classList.add('shake');
      setTimeout(() => frame.classList.remove('shake'), 500);

      const line = pokeLines[pokeIdx % pokeLines.length];
      pokeIdx++;
      showBubble(line, 3600);
      if (statusLine) statusLine.textContent = statusPoke;
      playClip(look + '_poke.mp4', false);
      setTimeout(() => {
        if (phase === 'poke') playSound(audioPoke);
      }, 360);
    }

    function triggerSirenStart() {
      if (phase === 'siren' || phase === 'shout' || phase === 'lunge' || phase === 'run') {
        // End Run -> go home
        stopRunTicker();
        setSirenLights(false);
        hideBubble();
        if (sirenBtn) sirenBtn.classList.remove('running');
        if (sirenBtnText) sirenBtnText.textContent = labelStart;
        if (look === 'f05') {
          phase = 'home';
          if (statusLine) statusLine.textContent = statusHome;
          playClip('f05_home.mp4', false);
        } else {
          enterSleep();
        }
        return;
      }

      phase = 'siren';
      setSirenLights(true);
      hideBubble();
      if (sirenBtn) sirenBtn.classList.add('running');
      if (sirenBtnText) sirenBtnText.textContent = labelStop;
      if (statusLine) statusLine.textContent = statusSiren;
      playClip(look + '_siren_wake.mp4', false);
    }

    video.addEventListener('ended', () => {
      if (phase === 'poke' || phase === 'home') {
        enterSleep();
      } else if (phase === 'siren') {
        phase = 'shout';
        showBubble(shoutLine, 3500);
        playClip(look + '_shout.mp4', false);
        setTimeout(() => {
          if (phase === 'shout') playSound(audioRunShout);
        }, look === 'f05' ? 1400 : 200);
      } else if (phase === 'shout') {
        if (look === 'f05') {
          phase = 'lunge';
          playClip('f05_lunge.mp4', false);
        } else {
          phase = 'run';
          setSirenLights(false);
          if (statusLine) statusLine.textContent = statusRun;
          playClip('m05_pov_run.mp4', true);
          startRunTicker();
        }
      } else if (phase === 'lunge') {
        phase = 'run';
        setSirenLights(false);
        if (statusLine) statusLine.textContent = statusRun;
        playClip('f05_pov_run.mp4', true);
        startRunTicker();
      }
    });

    if (screen) {
      screen.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        triggerPoke();
      });
    }
    if (pokeBtn) {
      pokeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerPoke();
      });
    }
    if (sirenBtn) {
      sirenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerSirenStart();
      });
    }
    if (stageToggle) {
      stageToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        look = look === 'f05' ? 'm05' : 'f05';
        stageToggle.dataset.look = look;
        if (stageToggleText) {
          stageToggleText.textContent = look === 'f05' ? labelLookF05 : labelLookM05;
        }
        enterSleep();
      });
    }
    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        soundOn = !soundOn;
        soundBtn.setAttribute('aria-pressed', String(soundOn));
        soundBtn.textContent = soundOn ? '🔊' : '🔇';
      });
    }

    // Boot initial sleep loop
    enterSleep();
  }

  // ═══════════════════════════════════════════════════════════════
  // 3. INTERACTIVE 21-STAGE TRANSFORMATION SLIDER
  // ═══════════════════════════════════════════════════════════════
  let onUserStageChanged = null;

  function initStageExplorer() {
    const section = document.getElementById('stages');
    const slider = document.getElementById('stageSlider');
    const photo = document.getElementById('stagePhoto');
    const codePill = document.getElementById('stageCodePill');
    const propFloatImg = document.getElementById('stagePropFloatImg');
    const ringFg = document.getElementById('stageRingFg');
    const ringNum = document.getElementById('stageRingNum');
    const capName = document.getElementById('stageCaptionName');
    const capLine = document.getElementById('stageCaptionLine');
    const bandTag = document.getElementById('stageBandTag');
    const kmBadge = document.getElementById('stageKmBadge');
    const panelName = document.getElementById('stagePanelName');
    const panelQuote = document.getElementById('stagePanelQuote');
    const propCardImg = document.getElementById('stagePropCardImg');
    const propCardName = document.getElementById('stagePropCardName');
    const propCardNote = document.getElementById('stagePropCardNote');
    const timelapseBtn = document.getElementById('timelapseBtn');
    const milestoneBtns = document.querySelectorAll('.milestone-btn');

    if (!slider || !photo) return;

    const stages = I18N.stages || [];
    const props = I18N.props || [];
    const bands = I18N.bands || {
      couch: 'THE COUCH ERA · STAGES 01–06',
      climb: 'THE GRUDGING CLIMB · STAGES 07–15',
      sanctuary: 'THE SANCTUARY · STAGES 16–21'
    };
    const roomNotes = I18N.roomNotes || {
      couch: 'Messy room: stacked pizza boxes, soda cans, overflowing laundry.',
      climb: 'Room clearing up: trash bags gone, crooked poster fixed, floor emerging.',
      sanctuary: 'Morning sanctuary: dumbbells, weight bench, gold trophies & sunlight.'
    };
    const timelapseLabels = I18N.timelapse || {
      play: '▶ Watch 300 km Timelapse',
      pause: '⏸ Pause Timelapse'
    };

    const RING_CIRC = 2 * Math.PI * 22; // r=22 => 138.23
    const preloaded = new Set();

    function prefetchStage(idx) {
      if (idx < 0 || idx > 20 || preloaded.has(idx)) return;
      preloaded.add(idx);
      const im = new Image();
      im.src = ASSET_BASE + 'stages/' + String(idx).padStart(2, '0') + '.webp';
    }

    function applyStage(idx) {
      idx = Math.max(0, Math.min(20, parseInt(idx, 10) || 0));
      currentUserStage = idx;
      const padded = String(idx).padStart(2, '0');
      const stageNum = String(idx + 1).padStart(2, '0');
      const code = STAGE_CODES[idx];
      const st = stages[idx] || { name: 'Stage ' + stageNum, line: '' };
      const propLabel = props[idx] || '';

      // Update stage photo + prefetch neighbors
      photo.src = ASSET_BASE + 'stages/' + padded + '.webp';
      photo.alt = st.name + ' (' + code + ')';
      prefetchStage(idx - 1);
      prefetchStage(idx + 1);
      prefetchStage(idx + 2);

      // Update prop icons
      const propSrc = ASSET_BASE + 'props/prop_' + padded + '.png';
      if (propFloatImg) { propFloatImg.src = propSrc; propFloatImg.alt = propLabel; }
      if (propCardImg) { propCardImg.src = propSrc; propCardImg.alt = propLabel; }
      if (propCardName) propCardName.textContent = propLabel;

      // Update ring progress (stage 0..20)
      const ratio = (idx + 1) / 21;
      if (ringFg) ringFg.style.strokeDashoffset = String(RING_CIRC * (1 - ratio));
      if (ringNum) ringNum.textContent = stageNum;
      if (codePill) codePill.textContent = 'STAGE ' + stageNum + ' / 21 · ' + code;

      // Update texts
      if (capName) capName.textContent = st.name;
      if (capLine) capLine.textContent = st.line;
      if (panelName) panelName.textContent = st.name;
      if (panelQuote) panelQuote.textContent = '“' + st.line + '”';

      // Approximate km range (15 steps per stage, 300+ at stage 20)
      const kmText = idx === 20
        ? '300+ km'
        : (idx === 0 ? '0–14 km' : (idx * 15) + '–' + (idx * 15 + 14) + ' km');
      if (kmBadge) kmBadge.textContent = kmText;

      // Dynamic lighting mood (Warm gloomy -> Electric climb -> Golden sunrise)
      let bandKey = 'couch';
      let aura = 'rgba(255, 0, 60, 0.14)';
      let glow = 'rgba(245, 158, 11, 0.22)';
      let accent = '#F59E0B';
      let pillBg = 'rgba(245, 158, 11, 0.16)';
      let pillBorder = 'rgba(245, 158, 11, 0.38)';

      if (idx >= 6 && idx <= 14) {
        bandKey = 'climb';
        aura = 'rgba(0, 141, 255, 0.15)';
        glow = 'rgba(0, 141, 255, 0.24)';
        accent = '#4DB8FF';
        pillBg = 'rgba(0, 141, 255, 0.16)';
        pillBorder = 'rgba(0, 141, 255, 0.38)';
      } else if (idx >= 15) {
        bandKey = 'sanctuary';
        aura = 'rgba(230, 184, 76, 0.18)';
        glow = 'rgba(230, 184, 76, 0.30)';
        accent = '#E6B84C';
        pillBg = 'rgba(230, 184, 76, 0.18)';
        pillBorder = 'rgba(230, 184, 76, 0.44)';
      }

      if (section) {
        section.style.setProperty('--stage-aura', aura);
        section.style.setProperty('--stage-glow', glow);
        section.style.setProperty('--stage-accent', accent);
        section.style.setProperty('--stage-pill-bg', pillBg);
        section.style.setProperty('--stage-pill-border', pillBorder);
      }
      if (bandTag) bandTag.textContent = bands[bandKey] || '';
      if (propCardNote) propCardNote.textContent = roomNotes[bandKey] || '';

      milestoneBtns.forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.stage, 10) === idx);
      });

      if (typeof onUserStageChanged === 'function') {
        onUserStageChanged(idx);
      }
    }

    let playTimer = null;
    function stopTimelapse() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      if (timelapseBtn) {
        timelapseBtn.classList.remove('playing');
        timelapseBtn.textContent = timelapseLabels.play;
      }
    }

    function toggleTimelapse() {
      if (playTimer) {
        stopTimelapse();
        return;
      }
      if (timelapseBtn) {
        timelapseBtn.classList.add('playing');
        timelapseBtn.textContent = timelapseLabels.pause;
      }
      // Preload all stages smoothly
      for (let i = 0; i <= 20; i++) prefetchStage(i);
      let v = parseInt(slider.value, 10);
      if (v >= 20) v = 0;
      slider.value = v;
      applyStage(v);
      playTimer = setInterval(() => {
        v++;
        if (v > 20) {
          stopTimelapse();
          return;
        }
        slider.value = v;
        applyStage(v);
      }, 380);
    }

    slider.addEventListener('input', () => {
      stopTimelapse();
      applyStage(slider.value);
    });

    milestoneBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimelapse();
        const st = parseInt(btn.dataset.stage, 10);
        slider.value = st;
        applyStage(st);
      });
    });

    if (timelapseBtn) {
      timelapseBtn.addEventListener('click', toggleTimelapse);
    }

    // Localize slider labels, milestone buttons, and prop rail from #rs-i18n
    const sliderLabels = document.querySelectorAll('.stage-slider-labels span');
    if (sliderLabels.length === 3 && stages.length >= 21) {
      sliderLabels[0].textContent = '01 · ' + stages[0].name;
      sliderLabels[1].textContent = '11 · ' + stages[10].name;
      sliderLabels[2].textContent = '21 · ' + stages[20].name;
    }
    milestoneBtns.forEach(btn => {
      const idx = parseInt(btn.dataset.stage, 10);
      if (stages[idx]) {
        btn.textContent = String(idx + 1).padStart(2, '0') + ' · ' + stages[idx].name;
      }
    });
    const propRailStages = [0, 2, 5, 10, 15, 18, 20];
    document.querySelectorAll('.props-rail .prop-hex-tile').forEach((tile, i) => {
      const stIdx = propRailStages[i];
      const lbl = tile.querySelector('.prop-hex-label');
      if (lbl && props[stIdx]) lbl.textContent = props[stIdx];
    });
    const toggleTxt = document.getElementById('phoneStageToggleText');
    if (toggleTxt && I18N.phone && I18N.phone.lookF05) {
      toggleTxt.textContent = I18N.phone.lookF05;
    }

    // Start on Stage 00 (Bed Anchor F05) so users immediately experience dragging toward M05
    slider.value = 0;
    applyStage(0);
  }

  // ═══════════════════════════════════════════════════════════════
  // 4. INTERACTIVE STUDIO LINEUP & HEAD-TO-HEAD VS DUEL
  // ═══════════════════════════════════════════════════════════════
  function initLineupVs() {
    const strip = document.getElementById('lineupStrip');
    if (!strip) return;

    const stages = I18N.stages || [];
    const vsStrings = I18N.vs || {
      you: 'YOU',
      ahead: '+{km} km ahead',
      behind: '-{km} km behind',
      tied: 'Dead even',
      stagesAhead: '+{n} stages',
      stagesBehind: '-{n} stages',
      sameStage: 'Same stage',
      verdictWin: 'You outran them this season.',
      verdictLose: 'Lace up. Your guy is getting nervous.',
      verdictTie: 'One more km breaks the tie.'
    };

    const RUNNERS = [
      { id: 'r1', rank: 1, name: 'Minjun', flag: '🇰🇷', stage: 20, km: 284.6, isMe: false },
      { id: 'r2', rank: 2, name: 'Elena', flag: '🇪🇸', stage: 18, km: 241.2, isMe: false },
      { id: 'r3', rank: 3, name: 'Kenji', flag: '🇯🇵', stage: 16, km: 208.5, isMe: false },
      { id: 'r4', rank: 14, name: 'Chloe', flag: '🇫🇷', stage: 12, km: 142.8, isMe: false },
      { id: 'me', rank: 42, name: vsStrings.you, flag: '🏃', stage: currentUserStage, km: 76.4, isMe: true },
      { id: 'r6', rank: 77, name: 'Lucas', flag: '🇧🇷', stage: 4, km: 38.0, isMe: false },
      { id: 'r7', rank: 98, name: 'Omar', flag: '🇦🇪', stage: 0, km: 11.5, isMe: false }
    ];

    const LEADER_KM = RUNNERS[0].km;
    let selectedRivalId = 'r1';

    function stageName(idx) {
      return (stages[idx] && stages[idx].name) || ('Stage ' + (idx + 1));
    }

    function renderStrip() {
      const me = RUNNERS.find(r => r.isMe);
      if (me) {
        me.stage = currentUserStage;
        me.km = Math.round((14 + currentUserStage * 12.2) * 10) / 10;
      }

      strip.innerHTML = '';
      RUNNERS.forEach(r => {
        const padded = String(r.stage).padStart(2, '0');
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'lineup-cell' +
          (r.isMe ? ' is-me' : '') +
          (r.id === selectedRivalId ? ' selected' : '');
        cell.dataset.rank = String(r.rank);
        cell.setAttribute('aria-label', '#' + r.rank + ' ' + r.name + ' ' + r.km + ' km');

        const pct = Math.max(8, Math.min(100, Math.round((r.km / LEADER_KM) * 100)));
        cell.innerHTML = `
          <div class="lineup-cell-head">
            <span class="lineup-rank">#${r.rank}</span>
            <img class="lineup-prop" src="${ASSET_BASE}props/prop_${padded}.png" alt="" loading="lazy" />
          </div>
          <div class="lineup-figure-wrap">
            <img class="lineup-cutout" src="${ASSET_BASE}cutouts/${padded}.webp" alt="${r.name}" loading="lazy" />
          </div>
          <div class="lineup-name">${r.flag} ${r.name}</div>
          <div class="lineup-km">${r.km.toFixed(1)} km</div>
          <div class="lineup-bar-track"><div class="lineup-bar-fill" style="width:${pct}%"></div></div>
        `;

        cell.addEventListener('click', () => {
          if (!r.isMe) {
            selectedRivalId = r.id;
            renderStrip();
            renderVs();
          }
        });
        strip.appendChild(cell);
      });
    }

    function renderVs() {
      const me = RUNNERS.find(r => r.isMe);
      const rival = RUNNERS.find(r => r.id === selectedRivalId) || RUNNERS[0];
      if (!me || !rival) return;

      const mePad = String(me.stage).padStart(2, '0');
      const rvPad = String(rival.stage).padStart(2, '0');

      const setImg = (id, src) => { const el = document.getElementById(id); if (el) el.src = src; };
      const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

      setImg('vsMeCutout', ASSET_BASE + 'cutouts/' + mePad + '.webp');
      setImg('vsMeProp', ASSET_BASE + 'props/prop_' + mePad + '.png');
      setTxt('vsMeTag', '#' + me.rank);
      setTxt('vsMeName', vsStrings.you);
      setTxt('vsMeStage', stageName(me.stage) + ' · ' + me.km.toFixed(1) + ' km');

      setImg('vsRivalCutout', ASSET_BASE + 'cutouts/' + rvPad + '.webp');
      setImg('vsRivalProp', ASSET_BASE + 'props/prop_' + rvPad + '.png');
      setTxt('vsRivalTag', '#' + rival.rank);
      setTxt('vsRivalName', rival.flag + ' ' + rival.name);
      setTxt('vsRivalStage', stageName(rival.stage) + ' · ' + rival.km.toFixed(1) + ' km');

      const kmDiff = me.km - rival.km;
      const stDiff = me.stage - rival.stage;

      const kmGapText = Math.abs(kmDiff) < 0.05
        ? vsStrings.tied
        : (kmDiff > 0 ? vsStrings.ahead : vsStrings.behind).replace('{km}', Math.abs(kmDiff).toFixed(1));

      const stGapText = stDiff === 0
        ? vsStrings.sameStage
        : (stDiff > 0 ? vsStrings.stagesAhead : vsStrings.stagesBehind).replace('{n}', String(Math.abs(stDiff)));

      const verdict = Math.abs(kmDiff) < 0.05
        ? vsStrings.verdictTie
        : (kmDiff > 0 ? vsStrings.verdictWin : vsStrings.verdictLose);

      setTxt('vsKmGap', kmGapText);
      setTxt('vsStageGap', stGapText);
      setTxt('vsVerdict', verdict);
    }

    onUserStageChanged = () => {
      renderStrip();
      renderVs();
    };

    renderStrip();
    renderVs();
  }

  // ═══════════════════════════════════════════════════════════════
  // 5. NAVIGATION, SCROLL PROGRESS, FAQ & REVEAL
  // ═══════════════════════════════════════════════════════════════
  window.toggleNav = function () {
    const mobile = document.getElementById('navMobile');
    if (mobile) mobile.classList.toggle('open');
  };

  function initChrome() {
    const nav = document.getElementById('mainNav');
    const bar = document.getElementById('scrollProgressFill');
    const mobile = document.getElementById('navMobile');

    if (mobile) {
      mobile.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => mobile.classList.remove('open'));
      });
    }

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle('scrolled', y > 24);
      if (bar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (docH > 0 ? Math.min(100, (y / docH) * 100) : 0) + '%';
      }
    }, { passive: true });

    // FAQ accordion
    document.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(o => {
          o.classList.remove('open');
          const b = o.querySelector('.faq-q');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Scroll reveal
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.10, rootMargin: '0px 0px -30px 0px' });
      document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    // Close language dropdown when clicking outside
    document.addEventListener('click', (e) => {
      document.querySelectorAll('details.lang-switch[open]').forEach(d => {
        if (!d.contains(e.target)) d.removeAttribute('open');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSeasonClock();
    initChrome();
    initPhoneDemo();
    initLineupVs();
    initStageExplorer();
  });
})();
