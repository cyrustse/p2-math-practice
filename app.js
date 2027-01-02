// 小二數學樂園主程式：5 大探險島 × 每日 30 題無限出題與打卡 × 150 題題庫與 A4 列印 × 小二數學遊樂場
import { STAGES, CHALLENGES } from './stages-data.js';
import { QUESTIONS, STRAND_NOTES } from './questions.js';
import { generateDaily30P2Math } from './math-generator.js';
import { drawClock, drawMultiplicationArray } from './svg-helpers.js';
import { playSfx, speakCantonese, setSfxEnabled, isSfxEnabled } from './audio-engine.js';

const STORAGE = {
  stars: 'p2_math_stars',
  streak: 'p2_math_streak',
  badges: 'p2_math_badges',
  wrongStages: 'p2_math_wrong_stages',
  wrongBank: 'p2_math_wrong_bank',
  dailyCheckIns: 'p2_math_daily_checkins',
  dailyTotal: 'p2_math_daily_total'
};

function getTodayDateStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const state = {
  view: 'map',
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  wrongStageIds: JSON.parse(localStorage.getItem(STORAGE.wrongStages) || '[]'),
  wrongBankIds: JSON.parse(localStorage.getItem(STORAGE.wrongBank) || '[]'),
  dailyCheckIns: JSON.parse(localStorage.getItem(STORAGE.dailyCheckIns) || '[]'),
  dailyTotalDone: Number(localStorage.getItem(STORAGE.dailyTotal) || 0),

  // 探險島作答狀態
  activeStage: null,
  stageList: [],
  stageIdx: 0,
  stageScore: 0,
  stageAnswered: false,
  selectedChoice: null,
  sortAssignments: {},
  selectedSortItem: null,
  arraySelected: new Set(),
  moneySelected: new Set(),
  pickerSelected: new Set(),
  eqSequence: [],
  eqUsedIndices: new Set(),

  // 每日 30 題狀態
  dailyList: [],
  dailyIdx: 0,
  dailyResults: [],
  dailyCheckedInThisRun: false,

  // 150 題題庫狀態
  bankMode: 'comprehensive',
  activeStrand: 'all',
  bankList: [],
  bankIdx: 0,
  bankResults: [],

  // 遊樂場狀態
  pgMultTable: 3,
  pgMultFactor: 4,
  pgClockHour: 3,
  pgClockMinute: 20,
  playgroundInited: false
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  views: {
    map: document.getElementById('view-map'),
    daily: document.getElementById('view-daily'),
    play: document.getElementById('view-play'),
    bank: document.getElementById('view-bank'),
    playground: document.getElementById('view-playground'),
    badges: document.getElementById('view-badges'),
    wrong: document.getElementById('view-wrong')
  },
  dailyMapBanner: document.getElementById('dailyMapBanner'),
  stagesGrid: document.getElementById('stagesGrid'),
  dailyTopBar: document.getElementById('dailyTopBar'),
  dailyQuestionArea: document.getElementById('dailyQuestionArea'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid'),
  wrongHubCard: document.getElementById('wrongHubCard'),
  topicPanel: document.getElementById('topicPanel'),
  strandTabs: document.getElementById('strandTabs'),
  strandNotesCard: document.getElementById('strandNotesCard'),
  questionArea: document.getElementById('questionArea'),
  printModal: document.getElementById('printModal'),
  printArea: document.getElementById('print-area')
};

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.wrongStages, JSON.stringify(state.wrongStageIds));
  localStorage.setItem(STORAGE.wrongBank, JSON.stringify(state.wrongBankIds));
  localStorage.setItem(STORAGE.dailyCheckIns, JSON.stringify(state.dailyCheckIns));
  localStorage.setItem(STORAGE.dailyTotal, String(state.dailyTotalDone));
  renderHUD();
}

function isTodayCheckedIn() {
  return state.dailyCheckIns.includes(getTodayDateStr());
}

function recordTodayCheckIn() {
  const today = getTodayDateStr();
  if (!state.dailyCheckIns.includes(today)) {
    state.dailyCheckIns.push(today);
  }
  state.dailyTotalDone += 1;
  saveState();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongStageIds.length + state.wrongBankIds.length;
}

function switchView(view) {
  state.view = view;
  Object.entries(el.views).forEach(([k, node]) => {
    node.classList.toggle('hidden', k !== view);
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });

  if (view === 'map') {
    renderDailyMapBanner();
    renderMap();
  } else if (view === 'daily') {
    if (state.dailyList.length === 0) {
      startDailyChallenge();
    } else {
      renderDailyTopBar();
      renderDailyQuestion();
    }
  } else if (view === 'badges') {
    renderBadges();
  } else if (view === 'wrong') {
    renderWrongHub();
  } else if (view === 'bank') {
    if (state.bankList.length === 0) {
      buildBankList();
    }
    renderBankQuestion();
    setTimeout(() => resizeCanvasClean(document.getElementById('scratchCanvas')), 50);
  } else if (view === 'playground') {
    initPlayground();
    setTimeout(() => resizeCanvasClean(document.getElementById('playgroundCanvas')), 50);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// 1. 地圖頁：每日 30 題打卡橫幅 & 5 大數學探險島
// =========================================================================
function renderDailyMapBanner() {
  const checked = isTodayCheckedIn();
  const days = state.dailyCheckIns.length;
  el.dailyMapBanner.innerHTML = `
    <div class="daily-banner-left">
      <div class="daily-banner-title">
        📅 每日 30 題小二數學挑戰
        <span class="checkin-pill ${checked ? 'done' : ''}">
          ${checked ? '✅ 今日已打卡' : '⏳ 今日未打卡'}
        </span>
      </div>
      <div class="daily-banner-sub">
        無限隨機出題（涵蓋三位數加減、2–9 乘除、有餘數除法、米厘米、紙幣硬幣、鐘面每 5 分鐘、四邊形方向與象形圖），已累積打卡 <strong>${days} 天</strong>！
      </div>
    </div>
    <button class="btn-primary" id="bannerStartDailyBtn" style="white-space:nowrap;">
      ${checked ? '🔄 再做一組新 30 題' : '🚀 立即開始今日 30 題'}
    </button>
  `;
  document.getElementById('bannerStartDailyBtn').addEventListener('click', () => {
    playSfx('click');
    startDailyChallenge();
    switchView('daily');
  });
}

function renderMap() {
  el.stagesGrid.innerHTML = STAGES.map((s) => {
    const unlocked = state.badges.includes(s.id);
    const stageChallenges = CHALLENGES.filter((c) => c.stageId === s.id);
    const interactiveCount = stageChallenges.filter((c) => c.type !== 'choice').length;
    return `
      <article class="stage-card" style="background:${s.bg};border-color:${s.color}44;" data-stage="${s.id}">
        <span class="stage-status ${unlocked ? 'unlocked' : ''}">
          ${unlocked ? '🏅 已奪徽章' : '待挑戰'}
        </span>
        <div class="stage-icon">${s.icon}</div>
        <div class="stage-title">第 ${s.num} 島：${s.title}</div>
        <div class="stage-sub">${s.subtitle}</div>
        <div class="stage-meta">
          <span>🎯 ${stageChallenges.length} 關（含 ${interactiveCount} 個動手小遊戲）</span>
          <span style="color:${s.color}">開始冒險 →</span>
        </div>
      </article>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => {
      playSfx('click');
      startStage(card.dataset.stage);
    });
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((s) => {
    const unlocked = state.badges.includes(s.id);
    return `
      <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
        <div class="badge-emoji">${s.icon}</div>
        <div class="badge-name">${s.badgeName}</div>
        <div class="badge-desc">
          ${unlocked ? '🎉 已成功解鎖！你真係小二數學小達人！' : `完成「${s.title}」並答對 5 題以上即可解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

function renderWrongHub() {
  const stageWrong = CHALLENGES.filter((c) => state.wrongStageIds.includes(c.id));
  const bankWrong = QUESTIONS.filter((q) => state.wrongBankIds.includes(q.id));
  const total = stageWrong.length + bankWrong.length;

  if (total === 0) {
    el.wrongHubCard.innerHTML = `
      <div class="summary-box">
        <div class="summary-trophy">🎉</div>
        <h2>太棒了！暫時沒有錯題紀錄</h2>
        <p style="color:#64748b;margin:10px 0 20px;">繼續去探險島、每日 30 題或者 150 題題庫挑戰自己啦！</p>
        <div class="action-row">
          <button class="btn-primary" id="goMapFromWrong">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="goDailyFromWrong">📅 去玩每日 30 題</button>
        </div>
      </div>
    `;
    document.getElementById('goMapFromWrong').addEventListener('click', () => switchView('map'));
    document.getElementById('goDailyFromWrong').addEventListener('click', () => switchView('daily'));
    return;
  }

  el.wrongHubCard.innerHTML = `
    <h2 style="margin-bottom:8px;">📕 我的數學錯題重溫本（共 ${total} 題）</h2>
    <p style="color:#64748b;margin-bottom:18px;">答錯唔緊要，重做一次答啱就會自動由錯題本清除！</p>

    <div class="wrong-hub-grid">
      <div class="wrong-section-card">
        <h3>🗺️ 探險島錯題（${stageWrong.length} 題）</h3>
        <p style="font-size:0.9rem;color:#64748b;margin-bottom:14px;">包含乘法點陣、紙幣付款機、分類及圖示挑戰。</p>
        <button class="btn-primary" id="reviewStageWrongBtn" ${stageWrong.length === 0 ? 'disabled' : ''}>
          重做探險島錯題 (${stageWrong.length})
        </button>
      </div>
      <div class="wrong-section-card">
        <h3>📝 150 題題庫錯題（${bankWrong.length} 題）</h3>
        <p style="font-size:0.9rem;color:#64748b;margin-bottom:14px;">重溫之前答錯嘅數、度量、圖形與數據處理題目。</p>
        <button class="btn-primary" id="reviewBankWrongBtn" ${bankWrong.length === 0 ? 'disabled' : ''}>
          重做題庫錯題 (${bankWrong.length})
        </button>
      </div>
    </div>
  `;

  const sBtn = document.getElementById('reviewStageWrongBtn');
  if (sBtn && stageWrong.length > 0) {
    sBtn.addEventListener('click', () => startStageWrongReview());
  }
  const bBtn = document.getElementById('reviewBankWrongBtn');
  if (bBtn && bankWrong.length > 0) {
    bBtn.addEventListener('click', () => {
      state.bankMode = 'wrong_review';
      state.bankList = [...bankWrong];
      state.bankIdx = 0;
      state.bankResults = [];
      switchView('bank');
      el.topicPanel.classList.add('hidden');
      document.querySelectorAll('.sub-nav-btn[data-bank-mode]').forEach((b) => b.classList.remove('active'));
    });
  }
}

// =========================================================================
// 2. 探險島闖關引擎（6 種小二互動題型）
// =========================================================================
function startStage(stageId) {
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.stageList = CHALLENGES.filter((c) => c.stageId === stageId);
  state.stageIdx = 0;
  state.stageScore = 0;
  showPlayArena();
  renderChallenge();
}

function startStageWrongReview() {
  state.activeStage = null;
  state.stageList = CHALLENGES.filter((c) => state.wrongStageIds.includes(c.id));
  state.stageIdx = 0;
  state.stageScore = 0;
  showPlayArena();
  renderChallenge();
}

function showPlayArena() {
  Object.entries(el.views).forEach(([k, node]) => {
    node.classList.toggle('hidden', k !== 'play');
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === 'map');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetPerChallengeState() {
  state.stageAnswered = false;
  state.selectedChoice = null;
  state.sortAssignments = {};
  state.selectedSortItem = null;
  state.arraySelected = new Set();
  state.moneySelected = new Set();
  state.pickerSelected = new Set();
  state.eqSequence = [];
  state.eqUsedIndices = new Set();
}

function renderChallenge() {
  if (state.stageIdx >= state.stageList.length) {
    renderStageComplete();
    return;
  }

  const c = state.stageList[state.stageIdx];
  resetPerChallengeState();
  const total = state.stageList.length;
  const pct = Math.round((state.stageIdx / total) * 100);
  const stageLabel = state.activeStage
    ? `${state.activeStage.icon} ${state.activeStage.title}`
    : '📕 探險島錯題重溫';

  let interactiveHtml = '';

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p class="sort-hint">玩法：先撳上面一張卡片，再撳下面要放入嘅分類箱！</p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  } else if (c.type === 'array_builder') {
    const totalSlots = (c.rows || 4) * (c.cols || 5);
    const slots = Array.from({ length: totalSlots }, (_, i) => i);
    interactiveHtml = `
      <div class="ten-frame-wrap">
        <div class="array-grid" id="arrayGrid" style="grid-template-columns: repeat(${c.cols || 5}, auto);">
          ${slots.map((i) => `<button class="array-cell" data-slot="${i}" aria-label="方格 ${i + 1}"></button>`).join('')}
        </div>
        <div class="shade-counter" id="arrayCounter">已點亮：0 粒（目標：${c.targetCount} 粒）</div>
        <button class="btn-secondary" id="clearArrayBtn">🔄 清空重擺</button>
      </div>
    `;
  } else if (c.type === 'money_builder') {
    interactiveHtml = `
      <p class="sort-hint">點擊下面嘅香港紙幣與硬幣放入錢包（再撳一次可拎返出嚟）</p>
      <div class="coin-tray" id="moneyTray">
        ${c.availableMoney
          .map((m) => {
            const cls =
              m.type === 'note'
                ? `coin-pick-btn banknote-pick-btn note-${m.value}`
                : 'coin-pick-btn';
            const icon = m.type === 'note' ? '💵' : '🪙';
            return `
              <button class="${cls}" data-mid="${m.id}" data-val="${m.value}">
                ${icon} ${m.label}
              </button>
            `;
          })
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <span class="shade-counter" id="moneyCounter">已放入：0 元（目標：${c.targetAmount} 元）</span>
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="clearMoneyBtn">🔄 清空錢包</button>
      </div>
    `;
  } else if (c.type === 'number_picker') {
    interactiveHtml = `
      <p class="sort-hint">${c.hintText || '點擊所有符合條件的數字（再撳一次可取消）'}</p>
      <div class="factor-grid" id="pickerGrid">
        ${c.numbers.map((n) => `<button class="factor-cell" data-num="${n}">${n}</button>`).join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <span class="shade-counter" id="pickerCounter">已揀選：0 個數字</span>
      </div>
    `;
  } else if (c.type === 'equation_builder') {
    interactiveHtml = `
      <div class="seq-slots" id="eqSlots">
        ${c.targetSequence.map((_, i) => `<div class="seq-slot" id="eq-slot-${i}">?</div>`).join('')}
      </div>
      <div class="eq-tiles" id="eqTiles">
        ${c.tiles
          .map(
            (t, i) => `
          <button class="eq-tile-btn" data-tidx="${i}" data-val="${t}">${t}</button>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;display:flex;gap:8px;justify-content:center;">
        <button class="btn-secondary" id="undoEqBtn">⌫ 退後一步</button>
        <button class="btn-secondary" id="clearEqBtn">🔄 清空重排</button>
      </div>
    `;
  }

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span style="font-weight:900;color:#0284c7">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#64748b">第 ${state.stageIdx + 1} / ${total} 關</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitChallengeBtn">檢查答案 ✨</button>
      <button class="btn-primary hidden" id="nextChallengeBtn">
        ${state.stageIdx + 1 < total ? '下一關 →' : '查看過關獎勵 🏆'}
      </button>
    </div>

    <div id="challengeFeedback" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakCantonese(c.prompt));
  document.getElementById('submitChallengeBtn').addEventListener('click', () => handleChallengeSubmit(c));
  document.getElementById('nextChallengeBtn').addEventListener('click', () => {
    state.stageIdx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        playSfx('click');
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('#arenaCard .opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'sort_bins') {
    const refreshSortUI = () => {
      document.querySelectorAll('#sortItems .sort-chip').forEach((chip) => {
        const id = chip.dataset.item;
        chip.classList.toggle('selected', state.selectedSortItem === id);
        chip.classList.toggle('placed', Boolean(state.sortAssignments[id]));
      });
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        if (!box) return;
        const assigned = c.items.filter((it) => state.sortAssignments[it.id] === b.id);
        box.innerHTML = assigned
          .map((it) => `<span class="bin-tag">${it.emoji} ${it.label}</span>`)
          .join('');
      });
    };

    document.querySelectorAll('#sortItems .sort-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (state.stageAnswered) return;
        const id = chip.dataset.item;
        if (state.sortAssignments[id]) return;
        playSfx('click');
        state.selectedSortItem = state.selectedSortItem === id ? null : id;
        refreshSortUI();
      });
    });

    document.querySelectorAll('#binsGrid .bin-box').forEach((binEl) => {
      binEl.addEventListener('click', () => {
        if (state.stageAnswered || !state.selectedSortItem) return;
        playSfx('pop');
        state.sortAssignments[state.selectedSortItem] = binEl.dataset.bin;
        state.selectedSortItem = null;
        refreshSortUI();
      });
    });

    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      playSfx('click');
      state.sortAssignments = {};
      state.selectedSortItem = null;
      refreshSortUI();
    });
  } else if (c.type === 'array_builder') {
    const counter = document.getElementById('arrayCounter');
    const emoji = c.tokenEmoji || '⭐';
    const updateCounter = () => {
      counter.textContent = `已點亮：${state.arraySelected.size} 粒（目標：${c.targetCount} 粒）`;
    };
    document.querySelectorAll('#arrayGrid .array-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        if (state.stageAnswered) return;
        const idx = Number(cell.dataset.slot);
        playSfx('pop');
        if (state.arraySelected.has(idx)) {
          state.arraySelected.delete(idx);
          cell.classList.remove('filled');
          cell.textContent = '';
        } else {
          state.arraySelected.add(idx);
          cell.classList.add('filled');
          cell.textContent = emoji;
        }
        updateCounter();
      });
    });
    document.getElementById('clearArrayBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      playSfx('click');
      state.arraySelected.clear();
      document.querySelectorAll('#arrayGrid .array-cell').forEach((cell) => {
        cell.classList.remove('filled');
        cell.textContent = '';
      });
      updateCounter();
    });
  } else if (c.type === 'money_builder') {
    const counter = document.getElementById('moneyCounter');
    const calcSum = () =>
      c.availableMoney
        .filter((m) => state.moneySelected.has(m.id))
        .reduce((acc, m) => acc + m.value, 0);
    const updateCounter = () => {
      counter.textContent = `已放入：${calcSum()} 元（目標：${c.targetAmount} 元）`;
    };
    document.querySelectorAll('#moneyTray .coin-pick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        const mid = btn.dataset.mid;
        playSfx('coin');
        if (state.moneySelected.has(mid)) {
          state.moneySelected.delete(mid);
          btn.classList.remove('selected');
        } else {
          state.moneySelected.add(mid);
          btn.classList.add('selected');
        }
        updateCounter();
      });
    });
    document.getElementById('clearMoneyBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      playSfx('click');
      state.moneySelected.clear();
      document.querySelectorAll('#moneyTray .coin-pick-btn').forEach((b) => b.classList.remove('selected'));
      updateCounter();
    });
  } else if (c.type === 'number_picker') {
    const counter = document.getElementById('pickerCounter');
    document.querySelectorAll('#pickerGrid .factor-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        const n = Number(btn.dataset.num);
        playSfx('pop');
        if (state.pickerSelected.has(n)) {
          state.pickerSelected.delete(n);
          btn.classList.remove('selected');
        } else {
          state.pickerSelected.add(n);
          btn.classList.add('selected');
        }
        counter.textContent = `已揀選：${state.pickerSelected.size} 個數字`;
      });
    });
  } else if (c.type === 'equation_builder') {
    const refreshEqUI = () => {
      c.targetSequence.forEach((_, i) => {
        const slot = document.getElementById(`eq-slot-${i}`);
        if (!slot) return;
        const item = state.eqSequence[i];
        slot.textContent = item ? item.val : '?';
        slot.classList.toggle('filled', Boolean(item));
      });
      document.querySelectorAll('#eqTiles .eq-tile-btn').forEach((btn) => {
        btn.disabled = state.eqUsedIndices.has(Number(btn.dataset.tidx));
      });
    };

    document.querySelectorAll('#eqTiles .eq-tile-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        if (state.eqSequence.length >= c.targetSequence.length) return;
        const tidx = Number(btn.dataset.tidx);
        if (state.eqUsedIndices.has(tidx)) return;
        playSfx('pop');
        state.eqUsedIndices.add(tidx);
        state.eqSequence.push({ tidx, val: btn.dataset.val });
        refreshEqUI();
      });
    });

    document.getElementById('undoEqBtn').addEventListener('click', () => {
      if (state.stageAnswered || state.eqSequence.length === 0) return;
      playSfx('click');
      const popped = state.eqSequence.pop();
      state.eqUsedIndices.delete(popped.tidx);
      refreshEqUI();
    });

    document.getElementById('clearEqBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      playSfx('click');
      state.eqSequence = [];
      state.eqUsedIndices.clear();
      refreshEqUI();
    });
  }
}

function handleChallengeSubmit(c) {
  if (state.stageAnswered) return;
  let isCorrect = false;

  if (c.type === 'choice') {
    if (!state.selectedChoice) {
      alert('請先揀一個答案呀！');
      return;
    }
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortAssignments).length < c.items.length) {
      alert('請先把全部卡片都放入分類箱呀！');
      return;
    }
    isCorrect = c.items.every((it) => state.sortAssignments[it.id] === it.bin);
  } else if (c.type === 'array_builder') {
    if (state.arraySelected.size === 0) {
      alert('請先點擊方格點亮圖案呀！');
      return;
    }
    isCorrect = state.arraySelected.size === c.targetCount;
  } else if (c.type === 'money_builder') {
    if (state.moneySelected.size === 0) {
      alert('請先點選香港紙幣或硬幣呀！');
      return;
    }
    const sum = c.availableMoney
      .filter((m) => state.moneySelected.has(m.id))
      .reduce((acc, m) => acc + m.value, 0);
    isCorrect = sum === c.targetAmount;
  } else if (c.type === 'number_picker') {
    if (state.pickerSelected.size === 0) {
      alert('請先揀選符合條件的數字呀！');
      return;
    }
    const expected = new Set(c.correctNumbers);
    isCorrect =
      state.pickerSelected.size === expected.size &&
      Array.from(expected).every((n) => state.pickerSelected.has(n));
    document.querySelectorAll('#pickerGrid .factor-cell').forEach((btn) => {
      const n = Number(btn.dataset.num);
      btn.disabled = true;
      if (expected.has(n)) btn.classList.add('correct');
      else if (state.pickerSelected.has(n)) btn.classList.add('wrong');
    });
  } else if (c.type === 'equation_builder') {
    if (state.eqSequence.length < c.targetSequence.length) {
      alert('請先排滿所有格子呀！');
      return;
    }
    isCorrect = c.targetSequence.every((val, i) => state.eqSequence[i]?.val === val);
  }

  state.stageAnswered = true;
  document.getElementById('submitChallengeBtn').classList.add('hidden');
  document.getElementById('nextChallengeBtn').classList.remove('hidden');

  if (isCorrect) {
    playSfx('correct');
    state.stageScore += 1;
    state.stars += 10;
    state.streak += 1;
    state.wrongStageIds = state.wrongStageIds.filter((id) => id !== c.id);
  } else {
    playSfx('wrong');
    state.streak = 0;
    if (!state.wrongStageIds.includes(c.id)) {
      state.wrongStageIds.push(c.id);
    }
  }
  saveState();

  const fb = document.getElementById('challengeFeedback');
  fb.className = `feedback-box ${isCorrect ? 'ok' : 'err'}`;
  fb.innerHTML = `
    <strong>${isCorrect ? '🎉 答啱咗！+10 ⭐ 好叻呀！' : '💡 差少少咋，一齊睇下點樣計：'}</strong>
    <div>${c.explanation}</div>
  `;
}

function renderStageComplete() {
  playSfx('win');
  const total = state.stageList.length;
  const pass = state.stageScore >= Math.min(5, total);
  let badgeMsg = '';

  if (state.activeStage && pass) {
    if (!state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      state.stars += 30;
      saveState();
      badgeMsg = `<div class="feedback-box ok" style="margin:14px auto;max-width:460px;">🏅 新解鎖徽章：<strong>${state.activeStage.badgeName}</strong>（額外獎勵 +30 ⭐）！</div>`;
    } else {
      badgeMsg = `<div class="feedback-box ok" style="margin:14px auto;max-width:460px;">🏅 你已經擁有「${state.activeStage.badgeName}」，好厲害！</div>`;
    }
  }

  el.arenaCard.innerHTML = `
    <div class="summary-box">
      <div class="summary-trophy">${pass ? '🏆' : '🌟'}</div>
      <h2>${state.activeStage ? `${state.activeStage.icon} ${state.activeStage.title} 完成！` : '📕 探險島錯題重溫完成！'}</h2>
      <div class="summary-score">${state.stageScore} / ${total} 題答對</div>
      ${badgeMsg}
      <p style="color:#64748b;margin-bottom:20px;">
        ${pass ? '你嘅小二數學基礎愈來愈穩固，繼續探索下一個島嶼啦！' : '答對 5 題以上就可以拎徽章，再試一次一定成功！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="backMapAfterStage">🗺️ 返回探險地圖</button>
        ${state.activeStage ? `<button class="btn-secondary" id="retryStageBtn">🔄 再玩一次本島</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('backMapAfterStage').addEventListener('click', () => switchView('map'));
  const retryBtn = document.getElementById('retryStageBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => startStage(state.activeStage.id));
  }
}

// =========================================================================
// 3. 150 題題庫與每日 30 題共用題目渲染器
// =========================================================================
function buildBankList() {
  if (state.bankMode === 'comprehensive') {
    state.bankList = QUESTIONS.filter((q) => q.inComprehensive);
  } else if (state.bankMode === 'topic') {
    state.bankList =
      state.activeStrand === 'all'
        ? [...QUESTIONS]
        : QUESTIONS.filter((q) => q.strand === state.activeStrand);
  }
  state.bankIdx = 0;
  state.bankResults = [];
}

function switchBankMode(mode) {
  state.bankMode = mode;
  document.querySelectorAll('.sub-nav-btn[data-bank-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.bankMode === mode);
  });

  if (mode === 'topic') {
    el.topicPanel.classList.remove('hidden');
    renderTopicPanel();
  } else {
    el.topicPanel.classList.add('hidden');
  }
  buildBankList();
  renderBankQuestion();
}

function renderTopicPanel() {
  const tabs = [
    { key: 'all', label: `🌟 全部 (${QUESTIONS.length}題)` },
    { key: 'number', label: `🔢 數範疇 (${QUESTIONS.filter((q) => q.strand === 'number').length}題)` },
    { key: 'measures', label: `🪙 度量範疇 (${QUESTIONS.filter((q) => q.strand === 'measures').length}題)` },
    { key: 'shape', label: `🧭 圖形與空間 (${QUESTIONS.filter((q) => q.strand === 'shape').length}題)` },
    { key: 'data', label: `📊 數據處理 (${QUESTIONS.filter((q) => q.strand === 'data').length}題)` }
  ];

  el.strandTabs.innerHTML = tabs
    .map(
      (t) => `
    <button class="strand-tab ${state.activeStrand === t.key ? 'active' : ''}" data-strand="${t.key}">
      ${t.label}
    </button>
  `
    )
    .join('');

  el.strandTabs.querySelectorAll('.strand-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      state.activeStrand = btn.dataset.strand;
      renderTopicPanel();
      buildBankList();
      renderBankQuestion();
    });
  });

  const note = STRAND_NOTES[state.activeStrand];
  if (note) {
    el.strandNotesCard.classList.remove('hidden');
    el.strandNotesCard.innerHTML = `
      <h4>💡 ${note.title} — 重點小提示</h4>
      <ul>${note.points.map((p) => `<li>${p}</li>`).join('')}</ul>
    `;
  } else {
    el.strandNotesCard.classList.add('hidden');
  }
}

function formatBankAnswerText(q) {
  if (q.type === 'number') return `${q.answer}${q.unit ? ' ' + q.unit : ''}`;
  return String(q.answer);
}

function buildStrandBreakdownHtml(results) {
  const strands = [
    { key: 'number', label: '🔢 數範疇' },
    { key: 'measures', label: '🪙 度量範疇' },
    { key: 'shape', label: '🧭 圖形與空間' },
    { key: 'data', label: '📊 數據處理' }
  ];
  return strands
    .map((s) => {
      const sub = results.filter((r) => r.strand === s.key);
      if (sub.length === 0) return '';
      const ok = sub.filter((r) => r.correct).length;
      const pct = Math.round((ok / sub.length) * 100);
      return `<span class="strand-stat-pill">${s.label}：${ok}/${sub.length} (${pct}%)</span>`;
    })
    .join('');
}

function renderInteractiveQuestion({
  container,
  q,
  index,
  total,
  modeTitle,
  onSubmitted,
  onNext,
  onSkip
}) {
  const pct = Math.round((index / total) * 100);
  const letters = ['A', 'B', 'C', 'D'];
  let inputHtml = '';

  if (q.type === 'choice') {
    inputHtml = `
      <div class="options-grid">
        ${q.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (q.type === 'number') {
    inputHtml = `
      <div class="input-row">
        <input type="number" step="1" class="num-input" id="qNumInput" placeholder="輸入數字" />
        ${q.unit ? `<span class="unit-label">${q.unit}</span>` : ''}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="arena-top" style="margin-bottom:8px;">
      <span class="topic-pill">${q.strandLabel}・${q.topic}</span>
      <span style="font-weight:800;color:#64748b;font-size:0.9rem;">${modeTitle} ・ 第 ${index + 1} / ${total} 題</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${q.prompt}</div>
      <button class="tts-btn" id="qTtsBtn">🔊 讀題</button>
    </div>

    ${q.svg ? `<div class="svg-wrap">${q.svg()}</div>` : ''}
    ${inputHtml}

    <div class="action-row" style="justify-content:flex-start;">
      <button class="btn-primary" id="qSubmitBtn">檢查答案 ✨</button>
      <button class="btn-primary hidden" id="qNextBtn">${index + 1 < total ? '下一題 →' : '查看成績單 🏆'}</button>
      ${onSkip ? `<button class="btn-secondary" id="qSkipBtn">跳過</button>` : ''}
    </div>

    <div id="qFeedback" class="feedback-box hidden"></div>
  `;

  let selectedOpt = null;
  let answered = false;

  container.querySelector('#qTtsBtn').addEventListener('click', () => speakCantonese(q.prompt));

  if (q.type === 'choice') {
    container.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        playSfx('click');
        selectedOpt = btn.dataset.val;
        container.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  }

  const submitBtn = container.querySelector('#qSubmitBtn');
  const nextBtn = container.querySelector('#qNextBtn');
  const skipBtn = container.querySelector('#qSkipBtn');
  const fb = container.querySelector('#qFeedback');

  const checkAnswer = () => {
    if (answered) return;
    let isCorrect = false;

    if (q.type === 'choice') {
      if (!selectedOpt) {
        alert('請先揀一個選項呀！');
        return;
      }
      isCorrect = selectedOpt === q.answer;
      container.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.val === q.answer) btn.classList.add('correct');
        else if (btn.dataset.val === selectedOpt && !isCorrect) btn.classList.add('wrong');
      });
    } else if (q.type === 'number') {
      const inp = container.querySelector('#qNumInput');
      const raw = inp.value.trim();
      if (raw === '') {
        alert('請輸入數字答案呀！');
        return;
      }
      isCorrect = Number(raw) === Number(q.answer);
      inp.disabled = true;
    }

    answered = true;
    submitBtn.classList.add('hidden');
    if (skipBtn) skipBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');

    if (isCorrect) {
      playSfx('correct');
      state.stars += 5;
      state.streak += 1;
    } else {
      playSfx('wrong');
      state.streak = 0;
    }

    onSubmitted(isCorrect);
    saveState();

    const stepsHtml = (q.steps || []).map((s) => `<li>${s}</li>`).join('');
    fb.className = `feedback-box ${isCorrect ? 'ok' : 'err'}`;
    fb.innerHTML = `
      <strong>${isCorrect ? '🎉 答對了！+5 ⭐ 好叻呀！' : `💡 正確答案係：${formatBankAnswerText(q)}`}</strong>
      ${stepsHtml ? `<ol class="steps-list">${stepsHtml}</ol>` : ''}
    `;
  };

  submitBtn.addEventListener('click', checkAnswer);
  container.querySelectorAll('input').forEach((inp) => {
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkAnswer();
    });
  });

  nextBtn.addEventListener('click', () => {
    playSfx('click');
    onNext();
  });

  if (skipBtn && onSkip) {
    skipBtn.addEventListener('click', () => {
      playSfx('click');
      onSkip();
    });
  }
}

// ---------- 150 題題庫邏輯 ----------
function renderBankQuestion() {
  if (state.bankIdx >= state.bankList.length) {
    renderBankSummary();
    return;
  }

  const q = state.bankList[state.bankIdx];
  const modeTitle =
    state.bankMode === 'comprehensive'
      ? '綜合 25 題'
      : state.bankMode === 'wrong_review'
        ? '題庫錯題重溫'
        : '按課題溫習';

  renderInteractiveQuestion({
    container: el.questionArea,
    q,
    index: state.bankIdx,
    total: state.bankList.length,
    modeTitle,
    onSubmitted: (isCorrect) => {
      state.bankResults.push({ id: q.id, strand: q.strand, correct: isCorrect });
      if (isCorrect) {
        state.wrongBankIds = state.wrongBankIds.filter((id) => id !== q.id);
      } else if (!state.wrongBankIds.includes(q.id)) {
        state.wrongBankIds.push(q.id);
      }
    },
    onNext: () => {
      state.bankIdx += 1;
      renderBankQuestion();
    },
    onSkip: () => {
      state.bankResults.push({ id: q.id, strand: q.strand, correct: false });
      state.bankIdx += 1;
      renderBankQuestion();
    }
  });
}

function renderBankSummary() {
  playSfx('win');
  const total = state.bankList.length;
  const correct = state.bankResults.filter((r) => r.correct).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;

  el.questionArea.innerHTML = `
    <div class="summary-box">
      <div class="summary-trophy">${pct >= 80 ? '🏆' : '🌟'}</div>
      <h2>題庫練習完成！</h2>
      <div class="summary-score">${correct} / ${total} 題（${pct}%）</div>
      <div class="strand-breakdown">${buildStrandBreakdownHtml(state.bankResults)}</div>
      <p style="color:#64748b;margin:14px 0 20px;">
        ${pct >= 80 ? '太厲害了！你對香港小二數學各範疇掌握得非常紮實！' : '做得好好！可以去「錯題重溫」再睇下邊啲題目仲可以更熟練。'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="restartBankBtn">🔄 重新做這組題目</button>
        <button class="btn-secondary" id="goWrongFromBank">📕 查看錯題重溫</button>
      </div>
    </div>
  `;
  document.getElementById('restartBankBtn').addEventListener('click', () => {
    buildBankList();
    renderBankQuestion();
  });
  document.getElementById('goWrongFromBank').addEventListener('click', () => switchView('wrong'));
}

// =========================================================================
// 4. 每日 30 題無限出題與打卡
// =========================================================================
function renderDailyTopBar() {
  const checked = isTodayCheckedIn();
  const days = state.dailyCheckIns.length;
  const answered = state.dailyResults.length;
  const ok = state.dailyResults.filter((r) => r.correct).length;

  el.dailyTopBar.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
      <span style="font-weight:900;color:#0284c7;font-size:1.05rem;">📅 每日 30 題小二數學挑戰</span>
      <span class="checkin-pill ${checked ? 'done' : ''}">${checked ? '✅ 今日已打卡' : '⏳ 完成 30 題即打卡'}</span>
      <span class="topic-pill">累積打卡：${days} 天 ・ 已完成 ${state.dailyTotalDone} 組</span>
      <span class="topic-pill">目前答對：${ok} / ${answered}</span>
    </div>
    <button class="btn-secondary" id="regenDailyBtn">🎲 換一組全新 30 題</button>
  `;
  document.getElementById('regenDailyBtn').addEventListener('click', () => {
    playSfx('click');
    startDailyChallenge();
  });
}

function startDailyChallenge() {
  state.dailyList = generateDaily30P2Math();
  state.dailyIdx = 0;
  state.dailyResults = [];
  state.dailyCheckedInThisRun = false;
  renderDailyTopBar();
  renderDailyQuestion();
}

function renderDailyQuestion() {
  if (state.dailyIdx >= state.dailyList.length) {
    renderDailySummary();
    return;
  }

  const q = state.dailyList[state.dailyIdx];
  renderInteractiveQuestion({
    container: el.dailyQuestionArea,
    q,
    index: state.dailyIdx,
    total: state.dailyList.length,
    modeTitle: '每日 30 題',
    onSubmitted: (isCorrect) => {
      state.dailyResults.push({ id: q.id, strand: q.strand, correct: isCorrect });
      renderDailyTopBar();
    },
    onNext: () => {
      state.dailyIdx += 1;
      renderDailyQuestion();
    },
    onSkip: () => {
      state.dailyResults.push({ id: q.id, strand: q.strand, correct: false });
      renderDailyTopBar();
      state.dailyIdx += 1;
      renderDailyQuestion();
    }
  });
}

function renderDailySummary() {
  playSfx('win');
  if (!state.dailyCheckedInThisRun) {
    state.dailyCheckedInThisRun = true;
    state.stars += 50;
    recordTodayCheckIn();
    renderDailyTopBar();
  }

  const total = state.dailyList.length;
  const ok = state.dailyResults.filter((r) => r.correct).length;
  const pct = Math.round((ok / total) * 100);

  el.dailyQuestionArea.innerHTML = `
    <div class="summary-box">
      <div class="summary-trophy">🎉</div>
      <h2>今日 30 題挑戰完成・打卡成功！</h2>
      <div class="summary-score">${ok} / ${total} 題（${pct}%）</div>
      <div class="feedback-box ok" style="max-width:480px;margin:14px auto;">
        ✅ 已記錄今日（${getTodayDateStr()}）打卡！獎勵 <strong>+50 ⭐</strong>，累積打卡 <strong>${state.dailyCheckIns.length} 天</strong>！
      </div>
      <div class="strand-breakdown">${buildStrandBreakdownHtml(state.dailyResults)}</div>
      <div class="action-row" style="margin-top:20px;">
        <button class="btn-primary" id="newDaily30Btn">🎲 再挑戰一組全新 30 題</button>
        <button class="btn-secondary" id="backMapFromDaily">🗺️ 返回探險地圖</button>
      </div>
    </div>
  `;
  document.getElementById('newDaily30Btn').addEventListener('click', () => {
    playSfx('click');
    startDailyChallenge();
  });
  document.getElementById('backMapFromDaily').addEventListener('click', () => switchView('map'));
}

// =========================================================================
// 5. A4 列印試卷（學生版／家長版）
// =========================================================================
function generatePrintSheet(withAnswers) {
  const qs = QUESTIONS.filter((q) => q.inComprehensive);
  const title = withAnswers
    ? '小二數學綜合練習卷（25 題・家長答案及解析版）'
    : '小二數學綜合練習卷（25 題・學生試題版）';

  const itemsHtml = qs
    .map((q, idx) => {
      const svgBlock = q.svg ? `<div class="print-svg">${q.svg()}</div>` : '';
      let bodyHtml = '';
      if (q.type === 'choice') {
        const letters = ['A', 'B', 'C', 'D'];
        bodyHtml = `<div class="print-opts">${q.options.map((o, i) => `<span>${letters[i]}. ${o}</span>`).join('')}</div>`;
      } else {
        bodyHtml = `<div class="print-blank">答：____________________ ${q.unit || ''}</div>`;
      }

      const ansBlock = withAnswers
        ? `
          <div class="print-ans-box">
            <strong>✅ 答案：${formatBankAnswerText(q)}</strong>
            <div>${(q.steps || []).join(' ')}</div>
          </div>
        `
        : '';

      return `
        <div class="print-q">
          <div class="print-q-head">
            <span><strong>第 ${idx + 1} 題</strong>（${q.strandLabel}・${q.topic}）</span>
          </div>
          <div class="print-q-prompt">${q.prompt}</div>
          ${svgBlock}
          ${bodyHtml}
          ${ansBlock}
        </div>
      `;
    })
    .join('');

  el.printArea.innerHTML = `
    <div class="print-header">
      <h1>🌟 ${title}</h1>
      <div class="print-meta">
        <span>姓名：________________</span>
        <span>班別：P2 ______</span>
        <span>日期：____ 年 ____ 月 ____ 日</span>
        <span>分數：______ / 25</span>
      </div>
    </div>
    <div class="print-list">${itemsHtml}</div>
  `;

  el.printModal.classList.add('hidden');
  setTimeout(() => window.print(), 120);
}

// =========================================================================
// 6. 小二自由數學遊樂場（2–9 乘法口訣探索板 + 5分鐘互動時鐘 + 直式畫板）
// =========================================================================
function initPlayground() {
  if (state.playgroundInited) return;
  state.playgroundInited = true;

  // --- (A) 2-9 乘法口訣探索板 ---
  const multResult = document.getElementById('pgMultResult');
  const tablePills = document.querySelectorAll('#pgMultTablePills .pill-btn');

  const renderMultExplorer = () => {
    const t = state.pgMultTable;
    const f = state.pgMultFactor;
    const prod = t * f;

    tablePills.forEach((p) => {
      p.classList.toggle('active', Number(p.dataset.table) === t);
    });

    const rowsHtml = Array.from({ length: 9 }, (_, i) => {
      const k = i + 1;
      return `
        <button class="mult-row-btn ${k === f ? 'active' : ''}" data-factor="${k}">
          ${t} × ${k} = ${t * k}
        </button>
      `;
    }).join('');

    multResult.innerHTML = `
      <div class="factor-headline" style="justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span style="font-size:1.5rem;font-weight:900;color:#0284c7;">${t} × ${f} = ${prod}</span>
        <button class="tts-btn" id="pgMultSpeakBtn" style="padding:6px 12px;font-size:0.86rem;">🔊 讀出口訣</button>
      </div>
      <div class="mult-table-grid">${rowsHtml}</div>
      <div style="margin:10px 0;text-align:center;">
        ${drawMultiplicationArray(t, f, '⭐', `${t} 行 × ${f} 列 = ${prod} 粒星星`)}
      </div>
      <div style="font-size:0.86rem;color:#64748b;">
        💡 相對應除法：${prod} ÷ ${t} = ${f}，${prod} ÷ ${f} = ${t}
      </div>
    `;

    multResult.querySelectorAll('.mult-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSfx('pop');
        state.pgMultFactor = Number(btn.dataset.factor);
        renderMultExplorer();
      });
    });

    document.getElementById('pgMultSpeakBtn').addEventListener('click', () => {
      speakCantonese(`${t} 乘 ${f} 等於 ${prod}`);
    });
  };

  tablePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      playSfx('click');
      state.pgMultTable = Number(pill.dataset.table);
      renderMultExplorer();
    });
  });

  renderMultExplorer();

  // --- (B) 互動時鐘（每 5 分鐘） ---
  const clockStage = document.getElementById('pgClockStage');
  const hourPills = document.querySelectorAll('#pgClockHourPills .pill-btn');
  const minPills = document.querySelectorAll('#pgClockMinPills .pill-btn');

  const renderClockPlayground = () => {
    const h = state.pgClockHour;
    const m = state.pgClockMinute;
    const hh = String(h).padStart(2, '0');
    const mm = String(m).padStart(2, '0');
    const zh = m === 0 ? `${h} 時正` : m === 30 ? `${h} 時半（${h} 時 30 分）` : `${h} 時 ${mm} 分`;
    const minNum = m === 0 ? 12 : m / 5;

    hourPills.forEach((p) => p.classList.toggle('active', Number(p.dataset.hour) === h));
    minPills.forEach((p) => p.classList.toggle('active', Number(p.dataset.min) === m));

    clockStage.innerHTML = `
      <div>${drawClock(h, m)}</div>
      <div class="clock-readout-pill">🕐 ${zh}（${hh}:${mm}）</div>
      <p style="font-size:0.86rem;color:#64748b;margin-top:8px;">
        藍色長針（分針）指住 <strong>${minNum}</strong>（${m === 0 ? '0 分' : `${minNum} × 5 = ${m} 分`}），紅色短針（時針）在 <strong>${h}</strong> ${m > 0 ? `同 ${(h % 12) + 1} 之間` : '上'}。
      </p>
    `;
  };

  document.getElementById('pgClockMinus5').addEventListener('click', () => {
    playSfx('pop');
    if (state.pgClockMinute === 0) {
      state.pgClockMinute = 55;
      state.pgClockHour = state.pgClockHour === 1 ? 12 : state.pgClockHour - 1;
    } else {
      state.pgClockMinute -= 5;
    }
    renderClockPlayground();
  });

  document.getElementById('pgClockPlus5').addEventListener('click', () => {
    playSfx('pop');
    if (state.pgClockMinute === 55) {
      state.pgClockMinute = 0;
      state.pgClockHour = (state.pgClockHour % 12) + 1;
    } else {
      state.pgClockMinute += 5;
    }
    renderClockPlayground();
  });

  hourPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      playSfx('click');
      state.pgClockHour = Number(pill.dataset.hour);
      renderClockPlayground();
    });
  });

  minPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      playSfx('click');
      state.pgClockMinute = Number(pill.dataset.min);
      renderClockPlayground();
    });
  });

  document.getElementById('pgClockSpeakBtn').addEventListener('click', () => {
    const h = state.pgClockHour;
    const m = state.pgClockMinute;
    const text = m === 0 ? `現在是 ${h} 時正` : `現在是 ${h} 時 ${m} 分`;
    speakCantonese(text);
  });

  renderClockPlayground();

  // --- (C) 自由直式與畫圖畫板 ---
  const pgCanvas = document.getElementById('playgroundCanvas');
  const pgTools = attachDrawingCanvas(pgCanvas, {
    defaultColor: '#0284c7',
    lineWidth: 4,
    gridBg: true
  });

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      playSfx('click');
      pgTools.setEraser(false);
      pgTools.setColor(sw.dataset.pgColor);
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  document.getElementById('pgEraserBtn').addEventListener('click', () => {
    playSfx('click');
    pgTools.setEraser(true);
    document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
  });

  document.getElementById('pgClearCanvasBtn').addEventListener('click', () => {
    playSfx('click');
    pgTools.clear();
  });

  document.getElementById('pgSaveCanvasBtn').addEventListener('click', () => {
    playSfx('win');
    const a = document.createElement('a');
    a.download = 'p2-math-drawing.png';
    a.href = pgCanvas.toDataURL('image/png');
    a.click();
  });
}

// =========================================================================
// 7. 通用格仔草稿紙畫板元件
// =========================================================================
function resizeCanvasClean(canvas) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, rect.width, rect.height);
  drawLightGrid(ctx, rect.width, rect.height);
}

function drawLightGrid(ctx, w, h) {
  ctx.save();
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 1;
  const step = 28;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function attachDrawingCanvas(canvas, config = {}) {
  let color = config.defaultColor || '#0284c7';
  let lineWidth = config.lineWidth || 3.5;
  let erasing = false;
  let drawing = false;
  let lastPt = null;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const start = (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPos(e);
  };

  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = getPos(e);
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.strokeStyle = erasing ? '#ffffff' : color;
    ctx.lineWidth = erasing ? 18 : lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
    lastPt = pt;
  };

  const stop = () => {
    drawing = false;
    lastPt = null;
  };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', stop);

  resizeCanvasClean(canvas);

  return {
    setColor: (c) => {
      color = c;
    },
    setEraser: (flag) => {
      erasing = Boolean(flag);
    },
    clear: () => resizeCanvasClean(canvas)
  };
}

// =========================================================================
// 8. 啟動初始化
// =========================================================================
function bootstrap() {
  renderHUD();
  renderDailyMapBanner();
  renderMap();

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      switchView(btn.dataset.view);
    });
  });

  el.sfxToggleBtn.addEventListener('click', () => {
    setSfxEnabled(!isSfxEnabled());
    el.sfxToggleBtn.textContent = isSfxEnabled() ? '🔊 音效：開' : '🔇 音效：關';
    if (isSfxEnabled()) playSfx('pop');
  });

  document.querySelectorAll('.sub-nav-btn[data-bank-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      switchBankMode(btn.dataset.bankMode);
    });
  });

  document.getElementById('openPrintModalBtn').addEventListener('click', () => {
    playSfx('click');
    el.printModal.classList.remove('hidden');
  });
  document.getElementById('closePrintModalBtn').addEventListener('click', () => {
    el.printModal.classList.add('hidden');
  });
  document.getElementById('printStudentBtn').addEventListener('click', () => generatePrintSheet(false));
  document.getElementById('printTeacherBtn').addEventListener('click', () => generatePrintSheet(true));

  const scratchTools = attachDrawingCanvas(document.getElementById('scratchCanvas'), {
    defaultColor: '#0284c7',
    lineWidth: 3.5
  });
  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      playSfx('click');
      scratchTools.setEraser(false);
      scratchTools.setColor(dot.dataset.color);
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
  document.getElementById('eraserBtn').addEventListener('click', () => {
    playSfx('click');
    scratchTools.setEraser(true);
    document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
  });
  document.getElementById('clearCanvasBtn').addEventListener('click', () => {
    playSfx('click');
    scratchTools.clear();
  });
}

bootstrap();
