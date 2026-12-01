(function () {
  const STORAGE_THEME = 'amc_theme';
  const STORAGE_CHECKS = 'amc_checks_v1';

  let activeTab = 'overview';
  let activeFilter = 'all';
  let searchQuery = '';
  let allExpanded = false;

  const panels = {
    overview: document.getElementById('tab-overview'),
    chapter2: document.getElementById('tab-chapter2'),
    chapter3: document.getElementById('tab-chapter3'),
    pastexam: document.getElementById('tab-pastexam'),
    assignments: document.getElementById('tab-assignments'),
  };

  function loadChecks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CHECKS) || '{}');
    } catch {
      return {};
    }
  }

  function saveChecks(obj) {
    try {
      localStorage.setItem(STORAGE_CHECKS, JSON.stringify(obj));
    } catch {}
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

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    const banner = document.getElementById('searchBanner');
    let matchCount = 0;

    // When searching, search across all panels; otherwise only active panel
    Object.entries(panels).forEach(([key, panel]) => {
      const isSearching = q.length > 0;
      if (isSearching) {
        panel.classList.add('active');
      } else {
        panel.classList.toggle('active', key === activeTab);
      }

      const items = panel.querySelectorAll('[data-kind]');
      items.forEach((el) => {
        const kind = el.dataset.kind || '';
        const isExam = el.dataset.exam === 'true';
        const text = el.textContent.toLowerCase();

        let passFilter = true;
        if (activeFilter === 'formula') passFilter = kind === 'formula' || kind === 'theorem';
        else if (activeFilter === 'problem') passFilter = kind === 'problem';
        else if (activeFilter === 'exam') passFilter = isExam;

        const passSearch = !q || text.includes(q);
        const visible = passFilter && passSearch;
        el.classList.toggle('hidden', !visible);
        if (visible && (isSearching || key === activeTab)) matchCount++;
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
      const labels = { formula: '公式・定理', problem: '問・演習問題', exam: '★試験頻出' };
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
        activeTab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        // Clear search if user clicks a tab
        if (searchQuery) {
          searchQuery = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('clearSearch').classList.add('hidden');
        }
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

    initTheme();
    initControls();
    bindChecklist();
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
