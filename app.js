(function () {
  const STORAGE_THEME = 'amc_theme';
  const STORAGE_CHECKS = 'amc_checks_v1';
  const STORAGE_PROB_STATUS = 'amc_prob_status_v1';
  const STORAGE_SUB_CHECKS = 'amc_sub_checks_v1';

  let activeTab = 'overview';
  let activeFilter = 'all';
  let searchQuery = '';
  let allExpanded = false;
  const tabScrollPos = {};

  const panels = {
    overview: document.getElementById('tab-overview'),
    chapter2: document.getElementById('tab-chapter2'),
    chapter3: document.getElementById('tab-chapter3'),
    pastexam: document.getElementById('tab-pastexam'),
    assignments: document.getElementById('tab-assignments'),
    extra: document.getElementById('tab-extra'),
  };

  function loadJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch {
      return {};
    }
  }

  function saveJson(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch {}
  }

  function loadChecks() {
    return loadJson(STORAGE_CHECKS);
  }

  function saveChecks(obj) {
    saveJson(STORAGE_CHECKS, obj);
  }

  function renderMath(container) {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function buildToc() {
    const tocList = document.getElementById('tocList');
    const panel = panels[activeTab];
    tocList.innerHTML = '';
    const sections = panel.querySelectorAll('.section-block:not(.hidden)');
    sections.forEach((sec) => {
      const h2 = sec.querySelector('h2');
      if (!h2 || !sec.id) return;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${sec.id}`;
      a.textContent = h2.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }

  function updateProgress() {
    const boxes = document.querySelectorAll('.goal-checkbox');
    const total = boxes.length;
    let checked = 0;
    boxes.forEach((b) => {
      if (b.checked) checked++;
    });
    const pct = total ? Math.round((checked / total) * 100) : 0;
    document.getElementById('progressCount').textContent = `${checked} / ${total}`;
    document.getElementById('progressBarFill').style.width = `${pct}%`;
  }

  function bindChecklist() {
    const saved = loadChecks();
    document.querySelectorAll('.goal-checkbox').forEach((cb) => {
      const id = cb.dataset.goalId;
      if (saved[id]) {
        cb.checked = true;
        cb.closest('.check-item').classList.add('checked');
      }
      cb.addEventListener('change', () => {
        const current = loadChecks();
        current[id] = cb.checked;
        saveChecks(current);
        cb.closest('.check-item').classList.toggle('checked', cb.checked);
        updateProgress();
      });
    });
    updateProgress();
  }

  function updateProbProgress() {
    const cards = document.querySelectorAll('.problem-card');
    const total = cards.length;
    let done = 0;
    let retry = 0;
    cards.forEach((c) => {
      if (c.dataset.status === 'done') done++;
      else if (c.dataset.status === 'retry') retry++;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('probProgressCount').textContent = `${done} / ${total}`;
    document.getElementById('probProgressBarFill').style.width = `${pct}%`;
    document.getElementById('probRetryCount').textContent = `🔁 要復習 ${retry}`;
  }

  function initProblemChecks() {
    const savedStatus = loadJson(STORAGE_PROB_STATUS);
    const savedSubs = loadJson(STORAGE_SUB_CHECKS);

    Object.entries(panels).forEach(([tabKey, panel]) => {
      panel.querySelectorAll('.problem-card').forEach((card, cardIdx) => {
        const secId = card.closest('.section-block')?.id || tabKey;
        const probId = `${secId}__p${cardIdx}`;
        card.dataset.probId = probId;

        const titleRow = card.querySelector('.card-title-row');
        if (titleRow) {
          const actions = document.createElement('div');
          actions.className = 'prob-actions';

          const doneBtn = document.createElement('button');
          doneBtn.type = 'button';
          doneBtn.className = 'status-btn btn-done';
          doneBtn.textContent = '✓ 解けた';

          const retryBtn = document.createElement('button');
          retryBtn.type = 'button';
          retryBtn.className = 'status-btn btn-retry';
          retryBtn.textContent = '🔁 要復習';

          function setStatus(next) {
            const current = loadJson(STORAGE_PROB_STATUS);
            if (!next) {
              delete current[probId];
              delete card.dataset.status;
            } else {
              current[probId] = next;
              card.dataset.status = next;
            }
            saveJson(STORAGE_PROB_STATUS, current);
            card.classList.toggle('status-done', next === 'done');
            card.classList.toggle('status-retry', next === 'retry');
            doneBtn.classList.toggle('active', next === 'done');
            retryBtn.classList.toggle('active', next === 'retry');
            updateProbProgress();
            if (activeFilter === 'retry' || activeFilter === 'todo') {
              applyFilters();
            }
          }

          doneBtn.addEventListener('click', () => {
            setStatus(card.dataset.status === 'done' ? '' : 'done');
          });
          retryBtn.addEventListener('click', () => {
            setStatus(card.dataset.status === 'retry' ? '' : 'retry');
          });

          actions.appendChild(doneBtn);
          actions.appendChild(retryBtn);
          titleRow.appendChild(actions);

          if (savedStatus[probId]) {
            const st = savedStatus[probId];
            card.dataset.status = st;
            card.classList.toggle('status-done', st === 'done');
            card.classList.toggle('status-retry', st === 'retry');
            doneBtn.classList.toggle('active', st === 'done');
            retryBtn.classList.toggle('active', st === 'retry');
          }
        }

        // Sub-problem checkboxes inside .problem-sublist li
        card.querySelectorAll('.problem-sublist li').forEach((li, subIdx) => {
          const subId = `${probId}__s${subIdx}`;
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.className = 'sub-check';
          cb.title = '小問チェック';
          cb.checked = !!savedSubs[subId];

          const wrapper = document.createElement('span');
          wrapper.className = 'sub-check-body';
          while (li.firstChild) wrapper.appendChild(li.firstChild);

          li.classList.add('has-subcheck');
          li.classList.toggle('sub-checked', cb.checked);
          li.appendChild(cb);
          li.appendChild(wrapper);

          cb.addEventListener('change', () => {
            const cur = loadJson(STORAGE_SUB_CHECKS);
            if (cb.checked) cur[subId] = true;
            else delete cur[subId];
            saveJson(STORAGE_SUB_CHECKS, cur);
            li.classList.toggle('sub-checked', cb.checked);
          });
        });
      });
    });

    const resetBtn = document.getElementById('resetProbChecks');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!confirm('すべての問題チェック（解けた・要復習・小問チェック）をリセットしますか？')) return;
        saveJson(STORAGE_PROB_STATUS, {});
        saveJson(STORAGE_SUB_CHECKS, {});
        document.querySelectorAll('.problem-card').forEach((card) => {
          delete card.dataset.status;
          card.classList.remove('status-done', 'status-retry');
          card.querySelectorAll('.status-btn').forEach((b) => b.classList.remove('active'));
        });
        document.querySelectorAll('.sub-check').forEach((cb) => {
          cb.checked = false;
          cb.closest('li')?.classList.remove('sub-checked');
        });
        updateProbProgress();
        applyFilters();
      });
    }

    updateProbProgress();
  }

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    const banner = document.getElementById('searchBanner');
    let matchCount = 0;

    const crossTab = q.length > 0 || activeFilter === 'retry';

    Object.entries(panels).forEach(([key, panel]) => {
      if (crossTab) {
        panel.classList.add('active');
      } else {
        panel.classList.toggle('active', key === activeTab);
      }

      const items = panel.querySelectorAll('[data-kind]');
      items.forEach((el) => {
        const kind = el.dataset.kind || '';
        const isExam = el.dataset.exam === 'true';
        const status = el.dataset.status || '';
        const text = el.textContent.toLowerCase();

        let passFilter = true;
        if (activeFilter === 'formula') passFilter = kind === 'formula' || kind === 'theorem';
        else if (activeFilter === 'problem') passFilter = kind === 'problem';
        else if (activeFilter === 'exam') passFilter = isExam;
        else if (activeFilter === 'retry') passFilter = kind === 'problem' && status === 'retry';
        else if (activeFilter === 'todo') passFilter = kind === 'problem' && status !== 'done';

        const passSearch = !q || text.includes(q);
        const visible = passFilter && passSearch;
        el.classList.toggle('hidden', !visible);
        if (visible && (crossTab || key === activeTab)) matchCount++;
      });

      // Hide empty sections
      panel.querySelectorAll('.section-block').forEach((sec) => {
        const visibleChildren = sec.querySelectorAll('[data-kind]:not(.hidden)').length;
        sec.classList.toggle('hidden', visibleChildren === 0);
      });
    });

    if (q) {
      banner.textContent = `「${searchQuery.trim()}」の検索結果：${matchCount} 件（全章から検索中）`;
      banner.classList.remove('hidden');
    } else if (activeFilter !== 'all') {
      const labels = {
        formula: '公式・定理',
        problem: '問・演習問題',
        exam: '★試験頻出',
        retry: '🔁 要復習（全タブ横断）',
        todo: '未完了の問題のみ',
      };
      banner.textContent = `フィルタ中：${labels[activeFilter]}（${matchCount} 件表示）`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    buildToc();
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';

    document.getElementById('themeToggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_THEME, next);
      document.getElementById('themeToggle').textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  function initControls() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tab;
        if (nextTab === activeTab && !searchQuery) return;
        tabScrollPos[activeTab] = window.scrollY;
        activeTab = nextTab;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        // Clear search if user clicks a tab
        if (searchQuery) {
          searchQuery = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('clearSearch').classList.add('hidden');
        }
        applyFilters();
        const savedY = tabScrollPos[activeTab];
        if (typeof savedY === 'number') {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        }
      });
    });

    document.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeFilter = pill.dataset.filter;
        document.querySelectorAll('.pill').forEach((p) => p.classList.toggle('active', p === pill));
        applyFilters();
      });
    });

    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearch');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearBtn.classList.toggle('hidden', !searchQuery);
      applyFilters();
    });
    clearBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      clearBtn.classList.add('hidden');
      applyFilters();
      searchInput.focus();
    });

    const toggleAllBtn = document.getElementById('toggleAllSolutions');
    toggleAllBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      document.querySelectorAll('.solution-details').forEach((d) => {
        d.open = allExpanded;
      });
      toggleAllBtn.querySelector('.btn-label').textContent = allExpanded ? '解法を全閉' : '解法を全開';
    });

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('hidden', window.scrollY < 400);
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function boot() {
    panels.overview.innerHTML = window.CONTENT_OVERVIEW || '';
    panels.chapter2.innerHTML = window.CONTENT_CHAPTER2 || '';
    panels.chapter3.innerHTML = window.CONTENT_CHAPTER3 || '';
    panels.pastexam.innerHTML = window.CONTENT_PASTEXAM || '';
    panels.assignments.innerHTML = window.CONTENT_ASSIGNMENTS || '';
    panels.extra.innerHTML = window.CONTENT_EXTRA || '';

    initTheme();
    initControls();
    bindChecklist();
    initProblemChecks();
    applyFilters();

    // Render KaTeX once scripts are ready
    if (typeof renderMathInElement === 'function') {
      renderMath(document.body);
    } else {
      window.addEventListener('load', () => renderMath(document.body));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
