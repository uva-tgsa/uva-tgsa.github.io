'use strict';
(() => {
  const data = window.TGSA;
  if (!data) return;
  const icons = {
    plane: '<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',
    home: '<path d="m3 10 9-7 9 7v11H3V10Zm6 11v-8h6v8"/>',
    bus: '<rect x="4" y="3" width="16" height="17" rx="3"/><path d="M4 11h16M8 20v2m8-2v2M8 6h8"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/>',
    wallet: '<path d="M20 7V4H5a3 3 0 0 0 0 6h16v10H5a3 3 0 0 1-3-3V7m19 7h-5v3h5"/>',
    bag: '<path d="M4 8h16l1 13H3L4 8Zm4 0V6a4 4 0 0 1 8 0v2"/>',
    book: '<path d="M12 5v16M3 3c4-1 6 0 9 2 3-2 5-3 9-2v16c-4-1-6 0-9 2-3-2-5-3-9-2V3Z"/>',
    heart: '<path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-4 4 0 9 8 15 8-6 12-11 8-15Z"/>',
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.book}</svg>`;
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menu.focus();
      }
    });
    function closeMenu() {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', '開啟導覽選單');
    }
  }
  // Keep old shared section links useful after moving to separate pages.
  const oldPages = {
    checklist: 'newcomer.html',
    guides: 'guides.html',
    faq: 'faq.html',
    about: 'about.html',
    community: 'community.html',
  };
  if (document.body.classList.contains('cover-page') && oldPages[location.hash.slice(1)]) {
    location.replace(oldPages[location.hash.slice(1)]);
    return;
  }
  const article = document.querySelector('#guide-article');
  if (article) {
    const id = new URLSearchParams(location.search).get('id');
    const guide = data.guides.find((g) => g.id === id);
    document.querySelector('#guide-nav').innerHTML = data.guides
      .map(
        (g) =>
          `<a href="guide.html?id=${g.id}" ${g.id === id ? 'aria-current="page"' : ''}>${g.title}</a>`,
      )
      .join('');
    if (!guide) {
      document.title = '生活指南目錄｜UVA Taiwanese Graduate Students Association';
      article.innerHTML = `<div class="eyebrow">UVA Taiwanese Graduate Students Association 生活指南</div><h1>${id ? '找不到這篇指南' : '從這裡開始探索'}</h1><p>請選擇你想了解的主題。</p><div class="resource-list">${data.guides.map((g) => `<a href="guide.html?id=${g.id}"><span><strong>${g.title}</strong><small>${g.summary}</small></span></a>`).join('')}</div>`;
      return;
    }
    document.title = `${guide.title}｜UVA Taiwanese Graduate Students Association 生活指南`;
    document.querySelector('meta[name="description"]').content = guide.summary;
    article.innerHTML = `<div class="eyebrow">${guide.category}</div><h1>${guide.title}</h1><p class="article-intro">${guide.intro}</p><div class="article-meta">資訊整理更新：<time datetime="${data.updated}">${data.updated}</time> · 官方參考連結見文末</div>${guide.sections.map((s) => `<section class="article-section"><h2>${s.title}</h2><ul>${s.items.map((t) => `<li>${t}</li>`).join('')}</ul></section>`).join('')}<section class="article-sources"><h2>接著，查看官方資訊</h2>${guide.links.map(([title, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}（另開分頁）</a>`).join('')}<p>官方連結整理於 ${data.updated}；各頁可能包含不同學期資訊，請確認適用年度。</p></section><div class="article-end"><a href="guides.html">回到全部指南</a><a href="https://github.com/uva-tgsa/uva-tgsa.github.io/issues/new" target="_blank" rel="noopener noreferrer">回報或補充這篇資訊</a></div>`;
    return;
  }
  const grid = document.querySelector('#guide-grid');
  if (grid) {
    let activeFilter = 'all';
    const search = document.querySelector('#guide-search');
    const normalize = (s) => s.normalize('NFKC').toLocaleLowerCase().trim();
    function renderGuides() {
      const query = normalize(search.value);
      const matches = data.guides.filter(
        (g) =>
          (activeFilter === 'all' || g.category === activeFilter) &&
          normalize(
            [g.title, g.summary, g.intro, ...g.sections.flatMap((s) => [s.title, ...s.items])].join(
              ' ',
            ),
          ).includes(query),
      );
      grid.innerHTML = matches
        .map(
          (g) =>
            `<a class="guide-card" href="guide.html?id=${g.id}"><span class="card-icon">${icon(g.icon)}</span><h3>${g.title}</h3><p>${g.summary}</p><span class="card-link">閱讀指南</span></a>`,
        )
        .join('');
      document.querySelector('#empty-search').hidden = matches.length > 0;
      document.querySelector('#search-status').textContent = `找到 ${matches.length} 篇指南`;
    }
    search.addEventListener('input', renderGuides);
    document.querySelectorAll('.filter').forEach((b) =>
      b.addEventListener('click', () => {
        activeFilter = b.dataset.filter;
        document.querySelectorAll('.filter').forEach((c) => {
          c.classList.toggle('active', c === b);
          c.setAttribute('aria-pressed', String(c === b));
        });
        renderGuides();
      }),
    );
    document.querySelector('#clear-search').addEventListener('click', () => {
      search.value = '';
      document.querySelector('[data-filter="all"]').click();
      search.focus();
    });
    renderGuides();
  }
  if (document.querySelector('#stage-panel')) {
    const storageKey = 'uva-tgsa-checklist-v1';
    const validIds = new Set(data.stages.flatMap((s) => s.tasks.map((t) => t[0])));
    let checked = {};
    let storageAvailable = true;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved))
        for (const id of validIds) if (saved[id] === true) checked[id] = true;
    } catch {
      storageAvailable = false;
    }
    let activeStage = 0;
    const tabs = document.querySelector('.stage-tabs');
    const panel = document.querySelector('#stage-panel');
    tabs.innerHTML = data.stages
      .map(
        (s, i) =>
          `<button id="tab-${s.id}" role="tab" aria-controls="stage-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-stage="${i}"><strong>${s.title}</strong><small>${s.subtitle}</small></button>`,
      )
      .join('');
    function showStage(i, focus = false) {
      activeStage = i;
      const stage = data.stages[i];
      tabs.querySelectorAll('button').forEach((b, j) => {
        b.setAttribute('aria-selected', String(j === i));
        b.tabIndex = j === i ? 0 : -1;
        if (focus && j === i) b.focus();
      });
      panel.setAttribute('aria-labelledby', `tab-${stage.id}`);
      panel.innerHTML = stage.tasks
        .map(
          ([id, label, guide]) =>
            `<div class="task-row"><label><input type="checkbox" data-task="${id}" ${checked[id] ? 'checked' : ''}><span>${label}</span></label><a href="guide.html?id=${guide}" aria-label="${label}：查看指南">看指南</a></div>`,
        )
        .join('');
    }
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) showStage(Number(b.dataset.stage));
    });
    tabs.addEventListener('keydown', (e) => {
      let n = activeStage;
      if (e.key === 'ArrowRight') n = (n + 1) % data.stages.length;
      else if (e.key === 'ArrowLeft') n = (n + data.stages.length - 1) % data.stages.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = data.stages.length - 1;
      else return;
      e.preventDefault();
      showStage(n, true);
    });
    function progress() {
      const count = Object.keys(checked).filter((id) => checked[id]).length;
      document.querySelector('#progress-text').textContent = `已完成 ${count} / ${validIds.size}`;
      document.querySelector('#progress-fill').style.width = `${(count / validIds.size) * 100}%`;
      document.querySelector('.progress-track').setAttribute('aria-valuenow', String(count));
    }
    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(checked));
        storageAvailable = true;
      } catch {
        storageAvailable = false;
      }
      document.querySelector('#storage-status').textContent = storageAvailable
        ? ''
        : '此瀏覽器無法儲存紀錄，勾選暫時僅在本次頁面有效。';
    }
    panel.addEventListener('change', (e) => {
      const id = e.target.dataset.task;
      if (!validIds.has(id)) return;
      if (e.target.checked) checked[id] = true;
      else delete checked[id];
      save();
      progress();
    });
    document.querySelector('#reset-checklist').addEventListener('click', () => {
      if (!Object.keys(checked).length) return;
      if (!confirm('要清除這個瀏覽器中的新生清單勾選紀錄嗎？')) return;
      checked = {};
      save();
      showStage(activeStage);
      progress();
    });
    showStage(0);
    progress();
    if (!storageAvailable)
      document.querySelector('#storage-status').textContent =
        '此瀏覽器無法讀取勾選紀錄，仍可使用準備清單。';
  }
  const faqList = document.querySelector('#faq-list');
  if (faqList)
    faqList.innerHTML = data.faqs
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
      .join('');
})();
