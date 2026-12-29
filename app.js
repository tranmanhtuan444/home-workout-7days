// Ứng dụng theo dõi giáo án tập luyện 7 ngày tại nhà
(() => {
  const STORAGE_KEY = 'home_workout_7days_state_v1';

  const defaultState = {
    activeDay: 1,
    filter: 'all',
    theme: 'dark',
    completed: {}, // { [exerciseId]: true }
    notes: {},     // { [dayNumber]: string }
    sound: true
  };

  let state = loadState();
  let expandedIds = new Set();
  let selectedLegendColor = null;
  let toastTimer = null;

  // Web Audio helper (no external audio files needed)
  let audioCtx = null;
  function playTone(freq = 660, duration = 0.14, volume = 0.08) {
    if (!state.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = volume;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {}
      };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota issues
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function getDayPlan(dayNum) {
    return WORKOUT_PLAN.find(d => d.day === dayNum) || WORKOUT_PLAN[0];
  }

  function getDayStats(dayPlan) {
    const total = dayPlan.exercises.length;
    const done = dayPlan.exercises.filter(ex => !!state.completed[ex.id]).length;
    return {
      total,
      done,
      pending: total - done,
      pct: total ? Math.round((done / total) * 100) : 0,
      isComplete: total > 0 && done === total
    };
  }

  function getOverallStats() {
    let totalEx = 0;
    let doneEx = 0;
    let daysDone = 0;
    let kegelDone = 0;
    WORKOUT_PLAN.forEach(d => {
      const ds = getDayStats(d);
      totalEx += ds.total;
      doneEx += ds.done;
      if (ds.isComplete) daysDone += 1;
      const kegelEx = d.exercises.find(e => e.category === 'kegel');
      if (kegelEx && state.completed[kegelEx.id]) kegelDone += 1;
    });
    return {
      totalEx,
      doneEx,
      pendingEx: totalEx - doneEx,
      pct: totalEx ? Math.round((doneEx / totalEx) * 100) : 0,
      daysDone,
      kegelDone
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'dark');
  }

  // ==================== RENDERERS ====================
  function renderStats() {
    const ov = getOverallStats();
    document.getElementById('overallPercent').textContent = `${ov.pct}%`;
    document.getElementById('overallBar').style.width = `${ov.pct}%`;
    document.getElementById('overallDetail').textContent =
      `${ov.doneEx} / ${ov.totalEx} bài tập đã hoàn thành`;
    document.getElementById('daysDoneCount').textContent = ov.daysDone;
    const daysLeft = 7 - ov.daysDone;
    document.getElementById('daysLeftText').textContent =
      daysLeft === 0 ? 'Xuất sắc! Hoàn thành cả 7 ngày' : `Còn ${daysLeft} ngày chưa hoàn thành`;
    document.getElementById('kegelDoneCount').textContent = ov.kegelDone;
    document.getElementById('kegelFootText').textContent =
      ov.kegelDone === 7
        ? 'Đã hoàn tất 7/7 buổi Kegel!'
        : `Còn ${7 - ov.kegelDone} buổi Kegel chưa hoàn thành`;
    document.getElementById('pendingTotalCount').textContent = ov.pendingEx;
  }

  function renderDayStrip() {
    const strip = document.getElementById('dayStrip');
    strip.innerHTML = WORKOUT_PLAN.map(d => {
      const ds = getDayStats(d);
      const isActive = d.day === state.activeDay;
      const statusClass = ds.isComplete ? 'done' : ds.done > 0 ? 'partial' : 'todo';
      const statusIcon = ds.isComplete ? '✓' : ds.done > 0 ? '•' : '';
      const stateText = ds.isComplete
        ? 'Hoàn thành'
        : ds.done > 0
          ? `Còn ${ds.pending} bài`
          : 'Chưa hoàn thành';

      return `
        <button type="button" class="day-pill ${isActive ? 'active' : ''} ${ds.isComplete ? 'complete' : ''}" data-day="${d.day}">
          <div class="day-pill-top">
            <span class="day-pill-num">${d.shortLabel} • ${d.weekday}</span>
            <span class="day-status-dot ${statusClass}">${statusIcon}</span>
          </div>
          <div class="day-pill-title">${d.title}</div>
          <div class="day-pill-progress">
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${ds.pct}%"></div></div>
            <span class="mini-count">${ds.done}/${ds.total}</span>
          </div>
          <span class="day-pill-state ${ds.isComplete ? 'done' : ''}">${stateText}</span>
        </button>
      `;
    }).join('');

    strip.querySelectorAll('.day-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextDay = Number(btn.dataset.day);
        if (nextDay === state.activeDay) return;
        state.activeDay = nextDay;
        selectedLegendColor = null;
        stopKegelTimer(true);
        saveState();
        renderAll();
      });
    });
  }

  function renderDayHero(dayPlan) {
    const ds = getDayStats(dayPlan);
    const hero = document.getElementById('dayHero');
    const pillClass = ds.isComplete ? 'done' : 'pending';
    const pillLabel = ds.isComplete
      ? '✓ Đã hoàn thành cả ngày'
      : ds.done > 0
        ? `Đang tập dở • còn ${ds.pending} bài chưa hoàn thành`
        : 'Chưa hoàn thành';

    const muscleChips = dayPlan.muscles.map(m => `<span class="meta-chip">${m}</span>`).join('');
    hero.innerHTML = `
      <div class="hero-top">
        <div style="flex:1; min-width: 220px;">
          <div class="hero-eyebrow">
            <span class="day-badge">${dayPlan.shortLabel} • ${dayPlan.weekday}</span>
            <span class="status-pill ${pillClass}">${pillLabel}</span>
          </div>
          <h2 class="hero-title">${dayPlan.title}</h2>
          <p class="hero-subtitle">${dayPlan.subtitle}</p>
        </div>
        <div class="day-progress-ring">
          <div class="ring-big" style="color:${ds.isComplete ? 'var(--ok-text)' : 'var(--text)'}">${ds.done}/${ds.total}</div>
          <div class="ring-sub">${ds.pct}% hoàn thành</div>
        </div>
      </div>
      <p class="hero-summary">${dayPlan.summary}</p>
      <div class="hero-meta-row">
        ${muscleChips}
        <span class="meta-chip">⏱ ${dayPlan.duration}</span>
        <span class="meta-chip">🔥 ${dayPlan.calories}</span>
        <span class="meta-chip">Cường độ: ${dayPlan.intensity}</span>
      </div>
      <div class="progress-track hero-bar">
        <div class="progress-fill" style="width:${ds.pct}%"></div>
      </div>
    `;
  }

  function renderExercises(dayPlan) {
    const ds = getDayStats(dayPlan);
    document.getElementById('countAll').textContent = ds.total;
    document.getElementById('countPending').textContent = ds.pending;
    document.getElementById('countDone').textContent = ds.done;

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.filter === state.filter);
    });

    const filtered = dayPlan.exercises.filter(ex => {
      const isDone = !!state.completed[ex.id];
      if (state.filter === 'pending') return !isDone;
      if (state.filter === 'done') return isDone;
      return true;
    });

    const container = document.getElementById('exerciseList');
    if (filtered.length === 0) {
      if (state.filter === 'pending') {
        container.innerHTML = `
          <div class="empty-filter">
            <h3>Tuyệt vời! Không còn bài nào chưa hoàn thành 🎉</h3>
            <p>Bạn đã tick xong toàn bộ ${ds.total} bài của ${dayPlan.shortLabel}. Hãy nghỉ ngơi và chuẩn bị cho ngày tiếp theo.</p>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="empty-filter">
            <h3>Chưa có bài tập nào được tick hoàn thành</h3>
            <p>Hãy chuyển sang tab "Tất cả" hoặc "Chưa hoàn thành" và tick khi tập xong từng bài.</p>
          </div>
        `;
      }
      return;
    }

    container.innerHTML = filtered.map(ex => {
      const isDone = !!state.completed[ex.id];
      const isExpanded = expandedIds.has(ex.id);
      const color = BOARD_COLORS[ex.colorKey] || BOARD_COLORS.bodyweight;
      const stepsHtml = ex.steps.map(s => `<li>${s}</li>`).join('');
      const hasRest = ex.restSec && ex.restSec > 0;
      const isKegel = ex.category === 'kegel';

      return `
        <article class="ex-card ${isDone ? 'done' : ''} ${isExpanded ? 'expanded' : ''}" data-id="${ex.id}" data-color="${ex.colorKey}" style="--card-accent:${color.hex}">
          <div class="ex-main">
            <button type="button" class="check-btn" data-action="toggle" aria-label="${isDone ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </button>

            <div class="ex-content" data-action="expand">
              <div class="ex-tags">
                <span class="color-tag" style="background:${color.bg};color:${color.hex};border:1px solid ${color.border}">
                  <span class="dot" style="background:${color.hex}"></span>${color.name}
                </span>
                <span class="cat-tag">${ex.tag}</span>
                <span class="ex-state-pill ${isDone ? 'done' : 'todo'}">
                  ${isDone ? '✓ Hoàn thành' : '○ Chưa hoàn thành'}
                </span>
              </div>
              <h3 class="ex-title">${ex.name}</h3>
              <div class="ex-metrics">
                <span>Hiệp: <strong>${ex.sets}</strong></span>
                <span>Mục tiêu: <strong>${ex.reps}</strong></span>
                ${hasRest ? `<span>Nghỉ: <strong>${ex.rest}</strong></span>` : ''}
              </div>
            </div>

            <div class="ex-actions">
              <button type="button" class="expand-btn" data-action="expand" title="Xem hướng dẫn kỹ thuật">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </div>

          <div class="ex-details">
            <ol class="ex-steps">${stepsHtml}</ol>
            <div class="ex-tip"><strong>Mẹo form chuẩn:</strong> ${ex.tip}</div>
            <div class="ex-detail-actions">
              ${hasRest ? `<button type="button" class="btn-ghost-sm" data-action="rest" data-sec="${ex.restSec}">⏱ Nghỉ ${ex.rest}</button>` : ''}
              ${isKegel ? `<button type="button" class="btn-ghost-sm" data-action="focus-kegel">◎ Mở bộ đếm nhịp Kegel</button>` : ''}
              <button type="button" class="btn-ghost-sm" data-action="toggle">${isDone ? 'Chuyển về chưa hoàn thành' : '✓ Đánh dấu hoàn thành'}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.ex-card').forEach(card => {
      const id = card.dataset.id;
      const colorKey = card.dataset.color;

      card.addEventListener('mouseenter', () => {
        if (['blue', 'red', 'yellow', 'green'].includes(colorKey)) {
          highlightBoardSlots([colorKey]);
        }
      });
      card.addEventListener('mouseleave', () => {
        updateBoardForDay(dayPlan);
      });

      card.querySelectorAll('[data-action]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const action = el.dataset.action;
          if (action === 'toggle') {
            toggleExercise(id, dayPlan);
          } else if (action === 'expand') {
            if (expandedIds.has(id)) expandedIds.delete(id);
            else expandedIds.add(id);
            card.classList.toggle('expanded');
          } else if (action === 'rest') {
            const sec = Number(el.dataset.sec) || 60;
            startRestWithSeconds(sec);
          } else if (action === 'focus-kegel') {
            document.getElementById('kegelPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    });
  }

  function highlightBoardSlots(colors) {
    document.querySelectorAll('.board-slot').forEach(slot => {
      slot.classList.toggle('active', colors.includes(slot.dataset.color));
    });
  }

  function updateBoardForDay(dayPlan) {
    const label = document.getElementById('boardFocusLabel');
    const tip = document.getElementById('legendTip');

    if (selectedLegendColor) {
      highlightBoardSlots([selectedLegendColor]);
      const c = BOARD_COLORS[selectedLegendColor];
      tip.textContent = `${c.name} (${c.muscle}): ${c.tip}`;
      document.querySelectorAll('.legend-chip').forEach(ch => {
        ch.classList.toggle('selected', ch.dataset.color === selectedLegendColor);
      });
      return;
    }

    document.querySelectorAll('.legend-chip').forEach(ch => ch.classList.remove('selected'));

    if (dayPlan.boardFocus.length > 0) {
      highlightBoardSlots(dayPlan.boardFocus);
      const names = dayPlan.boardFocus.map(k => BOARD_COLORS[k].name).join(' & ');
      label.textContent = `Ưu tiên hôm nay: ${names}`;
      tip.textContent = dayPlan.boardFocus.map(k => `${BOARD_COLORS[k].name} (${BOARD_COLORS[k].muscle})`).join(' • ') + ' — Chạm vào màu để xem mẹo.';
    } else {
      highlightBoardSlots([]);
      label.textContent = 'Hôm nay ưu tiên trọng lượng cơ thể / phục hồi';
      tip.textContent = 'Không bắt buộc cắm tay cầm. Có thể tận dụng cạnh bảng để kê gót Squat hoặc nghỉ ngơi.';
    }
  }

  function renderNote(dayPlan) {
    document.getElementById('noteDayLabel').textContent = `${dayPlan.shortLabel} (${dayPlan.weekday})`;
    document.getElementById('dailyNote').value = state.notes[dayPlan.day] || '';
  }

  function toggleExercise(id, dayPlan) {
    const next = !state.completed[id];
    if (next) {
      state.completed[id] = true;
      playTone(720, 0.1, 0.06);
      const ds = getDayStats(dayPlan);
      if (ds.isComplete) {
        setTimeout(() => playTone(920, 0.22, 0.08), 110);
        showToast(`Chúc mừng! Bạn đã hoàn thành trọn vẹn ${dayPlan.shortLabel} 🎉`);
      } else {
        showToast('Đã đánh dấu hoàn thành bài tập ✓');
      }
    } else {
      delete state.completed[id];
      showToast('Đã chuyển bài tập về trạng thái Chưa hoàn thành');
    }
    saveState();
    renderAll();
  }

  // ==================== KEGEL TIMER ====================
  let kegelTimerId = null;
  let kegelRunning = false;
  let kegelState = {
    phase: 'idle', // idle | hold | release | done
    round: 1,
    rep: 0,
    remaining: 0
  };

  function syncKegelUI(dayPlan) {
    const cfg = dayPlan.kegelConfig;
    document.getElementById('kegelSubtitle').textContent = `${dayPlan.shortLabel}: ${cfg.title}`;
    document.getElementById('kegelProtocolText').textContent = cfg.protocolText;
    document.getElementById('kegelRoundTotal').textContent = cfg.rounds;
    document.getElementById('kegelRepTotal').textContent = cfg.repsPerRound;
    document.getElementById('kegelRoundNow').textContent = kegelState.round;
    document.getElementById('kegelRepNow').textContent = kegelState.rep;

    const orb = document.getElementById('kegelOrb');
    const phaseEl = document.getElementById('kegelPhase');
    const countEl = document.getElementById('kegelCount');
    const btn = document.getElementById('btnKegelStart');

    orb.classList.remove('hold', 'release', 'done');
    if (kegelState.phase === 'hold') {
      orb.classList.add('hold');
      phaseEl.textContent = 'SIẾT GIỮ';
      countEl.textContent = `${kegelState.remaining}s`;
    } else if (kegelState.phase === 'release') {
      orb.classList.add('release');
      phaseEl.textContent = 'THẢ LỎNG';
      countEl.textContent = `${kegelState.remaining}s`;
    } else if (kegelState.phase === 'done') {
      orb.classList.add('done');
      phaseEl.textContent = 'XONG RỒI';
      countEl.textContent = '✓';
    } else {
      phaseEl.textContent = 'Sẵn sàng';
      countEl.textContent = `${cfg.holdSec}s`;
    }

    if (kegelRunning) {
      btn.textContent = 'Tạm dừng';
      btn.classList.add('running');
    } else {
      btn.textContent = kegelState.phase === 'hold' || kegelState.phase === 'release' ? 'Tiếp tục' : 'Bắt đầu';
      btn.classList.remove('running');
    }

    document.getElementById('btnKegelSound').classList.toggle('muted', !state.sound);
  }

  function stopKegelTimer(resetData = false) {
    clearInterval(kegelTimerId);
    kegelTimerId = null;
    kegelRunning = false;
    if (resetData) {
      kegelState = { phase: 'idle', round: 1, rep: 0, remaining: 0 };
    }
    syncKegelUI(getDayPlan(state.activeDay));
  }

  function toggleKegelTimer() {
    const dayPlan = getDayPlan(state.activeDay);
    const cfg = dayPlan.kegelConfig;

    if (kegelRunning) {
      stopKegelTimer(false);
      return;
    }

    if (kegelState.phase === 'idle' || kegelState.phase === 'done') {
      kegelState = {
        phase: 'hold',
        round: 1,
        rep: 1,
        remaining: cfg.holdSec
      };
      playTone(620, 0.14, 0.08);
    }

    kegelRunning = true;
    syncKegelUI(dayPlan);

    kegelTimerId = setInterval(() => {
      kegelState.remaining -= 1;
      if (kegelState.remaining <= 0) {
        if (kegelState.phase === 'hold') {
          kegelState.phase = 'release';
          kegelState.remaining = cfg.releaseSec;
          playTone(390, 0.14, 0.06);
        } else if (kegelState.phase === 'release') {
          if (kegelState.rep < cfg.repsPerRound) {
            kegelState.rep += 1;
            kegelState.phase = 'hold';
            kegelState.remaining = cfg.holdSec;
            playTone(620, 0.12, 0.07);
          } else if (kegelState.round < cfg.rounds) {
            kegelState.round += 1;
            kegelState.rep = 1;
            kegelState.phase = 'hold';
            kegelState.remaining = cfg.holdSec;
            playTone(760, 0.2, 0.08);
            showToast(`Sang hiệp Kegel ${kegelState.round}/${cfg.rounds}!`);
          } else {
            kegelState.phase = 'done';
            stopKegelTimer(false);
            playTone(880, 0.28, 0.09);
            const kegelEx = dayPlan.exercises.find(e => e.category === 'kegel');
            if (kegelEx && !state.completed[kegelEx.id]) {
              state.completed[kegelEx.id] = true;
              saveState();
              renderAll();
              showToast('Hoàn thành Kegel hôm nay! Đã tự động tick xong ✓');
            } else {
              showToast('Hoàn thành toàn bộ bài tập Kegel hôm nay!');
            }
            return;
          }
        }
      }
      syncKegelUI(dayPlan);
    }, 1000);
  }

  // ==================== REST TIMER ====================
  let restDefaultSec = 60;
  let restRemaining = 60;
  let restInterval = null;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderRest() {
    document.getElementById('restDisplay').textContent = formatTime(restRemaining);
    document.getElementById('btnRestToggle').textContent = restInterval ? 'Tạm dừng' : 'Bắt đầu nghỉ';
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.sec) === restDefaultSec);
    });
  }

  function stopRest(reset = false) {
    clearInterval(restInterval);
    restInterval = null;
    if (reset) restRemaining = restDefaultSec;
    renderRest();
  }

  function toggleRest() {
    if (restInterval) {
      stopRest(false);
      return;
    }
    if (restRemaining <= 0) restRemaining = restDefaultSec;
    restInterval = setInterval(() => {
      restRemaining -= 1;
      if (restRemaining <= 0) {
        restRemaining = 0;
        stopRest(false);
        playTone(840, 0.25, 0.1);
        setTimeout(() => playTone(840, 0.25, 0.1), 220);
        showToast('Hết giờ nghỉ! Vào hiệp tiếp theo nhé 💪');
        return;
      }
      renderRest();
    }, 1000);
    renderRest();
  }

  function startRestWithSeconds(sec) {
    restDefaultSec = sec;
    restRemaining = sec;
    clearInterval(restInterval);
    restInterval = null;
    toggleRest();
    document.querySelector('.rest-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ==================== MODALS ====================
  function renderOverviewModal() {
    const grid = document.getElementById('overviewGrid');
    grid.innerHTML = WORKOUT_PLAN.map(d => {
      const ds = getDayStats(d);
      const pendingList = d.exercises.filter(e => !state.completed[e.id]);
      return `
        <button type="button" class="ov-card ${ds.isComplete ? 'done' : ''}" data-jump="${d.day}">
          <div class="ov-top">
            <span class="ov-day">${d.shortLabel} • ${d.weekday}</span>
            <span class="status-pill ${ds.isComplete ? 'done' : 'pending'}">
              ${ds.isComplete ? 'Hoàn thành' : `${ds.done}/${ds.total}`}
            </span>
          </div>
          <div class="ov-title">${d.title}</div>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${ds.pct}%;background:${ds.isComplete ? 'var(--green)' : 'var(--blue)'}"></div></div>
          <p class="ov-pending">
            ${ds.isComplete
              ? 'Đã hoàn thành đầy đủ mọi bài tập.'
              : `Chưa hoàn thành ${pendingList.length} bài: ${pendingList.slice(0, 2).map(x => x.tag).join(', ')}${pendingList.length > 2 ? '...' : ''}`
            }
          </p>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeDay = Number(btn.dataset.jump);
        saveState();
        document.getElementById('overviewModal').hidden = true;
        stopKegelTimer(true);
        renderAll();
      });
    });
  }

  function renderAll() {
    applyTheme();
    const dayPlan = getDayPlan(state.activeDay);
    renderStats();
    renderDayStrip();
    renderDayHero(dayPlan);
    renderExercises(dayPlan);
    updateBoardForDay(dayPlan);
    renderNote(dayPlan);
    syncKegelUI(dayPlan);
    renderRest();
  }

  // ==================== WIRE EVENTS ====================
  function bindEvents() {
    document.getElementById('btnThemeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.filter = tab.dataset.filter;
        saveState();
        renderExercises(getDayPlan(state.activeDay));
      });
    });

    document.getElementById('btnCompleteDay').addEventListener('click', () => {
      const dayPlan = getDayPlan(state.activeDay);
      dayPlan.exercises.forEach(ex => { state.completed[ex.id] = true; });
      saveState();
      playTone(880, 0.2, 0.08);
      showToast(`Đã tick hoàn thành cả ${dayPlan.shortLabel}!`);
      renderAll();
    });

    document.getElementById('btnClearDay').addEventListener('click', () => {
      const dayPlan = getDayPlan(state.activeDay);
      dayPlan.exercises.forEach(ex => { delete state.completed[ex.id]; });
      saveState();
      showToast(`Đã bỏ chọn ${dayPlan.shortLabel} (quay về Chưa hoàn thành)`);
      renderAll();
    });

    document.getElementById('dailyNote').addEventListener('input', (e) => {
      state.notes[state.activeDay] = e.target.value;
      saveState();
      const ind = document.getElementById('noteSavedIndicator');
      ind.textContent = 'Đang lưu...';
      clearTimeout(ind._t);
      ind._t = setTimeout(() => { ind.textContent = 'Đã tự động lưu'; }, 450);
    });

    document.querySelectorAll('.legend-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const c = chip.dataset.color;
        selectedLegendColor = selectedLegendColor === c ? null : c;
        updateBoardForDay(getDayPlan(state.activeDay));
      });
    });

    // Kegel controls
    document.getElementById('btnKegelStart').addEventListener('click', toggleKegelTimer);
    document.getElementById('btnKegelReset').addEventListener('click', () => stopKegelTimer(true));
    document.getElementById('btnKegelSound').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      syncKegelUI(getDayPlan(state.activeDay));
      showToast(state.sound ? 'Đã bật âm báo' : 'Đã tắt âm báo');
    });

    // Rest timer controls
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        restDefaultSec = Number(btn.dataset.sec);
        stopRest(true);
      });
    });
    document.getElementById('btnRestToggle').addEventListener('click', toggleRest);
    document.getElementById('btnRestReset').addEventListener('click', () => stopRest(true));

    // Overview modal
    const overviewModal = document.getElementById('overviewModal');
    document.getElementById('btnOverview').addEventListener('click', () => {
      renderOverviewModal();
      overviewModal.hidden = false;
    });
    document.getElementById('btnCloseOverview').addEventListener('click', () => {
      overviewModal.hidden = true;
    });
    overviewModal.addEventListener('click', (e) => {
      if (e.target === overviewModal) overviewModal.hidden = true;
    });

    // Reset modal
    const resetModal = document.getElementById('resetModal');
    document.getElementById('btnResetAll').addEventListener('click', () => {
      resetModal.hidden = false;
    });
    document.getElementById('btnCancelReset').addEventListener('click', () => {
      resetModal.hidden = true;
    });
    document.getElementById('btnConfirmReset').addEventListener('click', () => {
      state.completed = {};
      saveState();
      resetModal.hidden = true;
      showToast('Đã đặt lại cả 7 ngày — Bắt đầu tuần tập mới!');
      renderAll();
    });
    resetModal.addEventListener('click', (e) => {
      if (e.target === resetModal) resetModal.hidden = true;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        overviewModal.hidden = true;
        resetModal.hidden = true;
      }
    });
  }

  bindEvents();
  renderAll();
})();
