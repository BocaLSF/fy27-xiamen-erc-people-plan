(() => {
  'use strict';
  const data = window.ERC_DATA;
  if (!data) {
    document.querySelector('#status-message').textContent = '内容加载失败，请刷新页面。';
    return;
  }
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const empty = (message, hint = '') => `<p class="empty-state" lang="zh-CN"><span class="empty-dash" aria-hidden="true">—</span><span>${escape(message)}${hint ? `<span class="empty-hint">${escape(hint)}</span>` : ''}</span></p>`;
  const sourceLink = (page) => `<a href="${escape(data.feedback.sourceFile)}#page=${page}" target="_blank" rel="noopener">原文 · 第 ${page} 页<span class="sr-only"> · 查看调查原文</span></a>`;
  const star = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1.8 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/></svg>';

  function renderFeedback() {
    const feedback = data.feedback;
    $('#page-title').textContent = data.title;
    $('.subtitle').textContent = data.subtitle;
    $('#feedback-source').innerHTML = `${escape(feedback.source)}<span class="source-divider" aria-hidden="true">/</span><time>${escape(feedback.period)}</time>`;
    const chart = `<figure class="panel chart-panel"><figcaption class="chart-title-row"><h3 class="card-title">评分分布</h3><span>1–${feedback.scale} 分</span></figcaption><div class="distribution-chart" aria-hidden="true"><div class="chart-grid">${[60,40,20,0].map((n) => `<div><span>${n}%</span></div>`).join('')}</div><div class="chart-columns">${feedback.distribution.map((item) => `<div class="chart-column"><div class="bar-space"><div class="bar ${item.rating === feedback.scale ? 'highlight' : ''}" style="--bar-height: ${item.percent / 60 * 100}%"><span>${item.percent}%</span></div></div><div class="bar-label">${item.rating}</div></div>`).join('')}</div></div><div class="sr-only"><table><caption>评分分布</caption><thead><tr><th scope="col">评分</th><th scope="col">占比</th></tr></thead><tbody>${feedback.distribution.map((item) => `<tr><th scope="row">${item.rating}</th><td>${item.percent}%</td></tr>`).join('')}</tbody></table></div></figure>`;
    $('#feedback-overview').innerHTML = `<article class="panel score-panel"><h3 class="score-label">综合评分</h3><p class="score-value"><strong>${feedback.score.toFixed(1)}</strong><span>/ ${feedback.scale}</span></p><div class="score-stars" aria-hidden="true">${star.repeat(4)}<svg viewBox="0 0 20 20"><path d="m10 1.8 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" fill="none" stroke="currentColor" stroke-width="1"/></svg></div><p class="score-description" lang="zh-CN">吃饭 / 认可 / 抽奖活动</p></article>${chart}<article class="panel participation-panel"><h3 class="card-title">参与情况</h3><dl class="participation-list">${feedback.participation.map((item) => `<div class="participation-row"><dt>${escape(item.chinese)}</dt><dd>${item.count}<span>/ ${item.total}</span></dd></div>`).join('')}</dl></article>`;
    const keywordRoot = $('#positive-keywords');
    keywordRoot.innerHTML = feedback.positives.map((item, index) => `<button class="keyword" type="button" aria-pressed="${index === 0}" aria-controls="positive-insight" data-positive="${index}">${escape(item.theme)}</button>`).join('');
    keywordRoot.addEventListener('click', (event) => {
      const button = event.target.closest('[data-positive]');
      if (!button) return;
      keywordRoot.querySelectorAll('button').forEach((el) => el.setAttribute('aria-pressed', String(el === button)));
      renderInsight(Number(button.dataset.positive));
    });
    renderInsight(0);
    $('#improvement-list').innerHTML = feedback.improvements.map((item) => `<div class="improvement"><h4>${escape(item.theme)}</h4><p lang="zh-CN">${escape(item.summary)}</p></div>`).join('');
    $('#voices-content').innerHTML = [
      { title: '值得肯定', items: feedback.positives },
      { title: '改进方向', items: feedback.improvements }
    ].map((group) => `<h3 class="voice-group-title">${group.title}</h3>${group.items.map((item) => `<figure class="voice-item"><h4>${escape(item.theme)}</h4><blockquote lang="zh-CN">“${escape(item.quote)}”</blockquote><figcaption>${sourceLink(item.page)}</figcaption></figure>`).join('')}`).join('');
  }
  function renderInsight(index) {
    const item = data.feedback.positives[index];
    $('#positive-insight').innerHTML = `<h4 class="insight-title" lang="zh-CN">${escape(item.chinese)}</h4><p class="insight-summary" lang="zh-CN">${escape(item.summary)}</p><figure class="employee-quote"><blockquote lang="zh-CN">“${escape(item.quote)}”</blockquote><figcaption>${sourceLink(item.page)}</figcaption></figure>`;
  }
  function renderEntries(entries) {
    return entries.map((entry) => `<div class="plan-entry"><p>${escape(typeof entry === 'string' ? entry : entry.title)}</p>${entry.details ? `<p class="entry-details">${escape(entry.details)}</p>` : ''}${typeof entry === 'object' ? `<div class="entry-meta"><span>${escape(entry.date || '日期待定')}</span><span>负责人 · ${escape(entry.pic || '待确认')}</span></div>` : ''}</div>`).join('');
  }
  function renderCategory(label, entries, className = '', placeholder = '待规划', hint = '') {
    return `<section class="plan-category ${className}"><h4>${label}</h4>${entries.length ? renderEntries(entries) : empty(placeholder, hint)}</section>`;
  }
  function renderMonthlyPlans() {
    $('#monthly-plans').innerHTML = data.monthlyPlans.map((plan) => {
      
      return `<article class="panel month-plan" id="${escape(plan.id)}"><header class="month-header"><h3>${escape(plan.title)}</h3><span class="plan-status"><span class="empty-dot" aria-hidden="true"></span><span lang="zh-CN">${plan.keyEvents.length || plan.foodAndBeverage.length || plan.recognition.length || plan.teamEngagement.length || plan.executionTimeline.length || plan.owners.length ? '规划中' : '待填写'}</span></span></header><div class="plan-body"><div class="plan-categories">${renderCategory('重点活动', plan.keyEvents, 'key-events', '待规划')}${renderCategory('餐饮安排', plan.foodAndBeverage, '', '待规划')}${renderCategory('团队认可', plan.recognition, '', '待规划')}${renderCategory('团队互动', plan.teamEngagement, '', '待规划')}</div><section class="execution-block"><div class="execution-heading"><h4>执行时间线</h4></div><table class="timeline-table"><caption class="sr-only">${escape(plan.title)}执行时间线</caption><thead><tr><th scope="col">执行日期</th><th scope="col">具体事项</th><th scope="col">负责人</th></tr></thead><tbody>${plan.executionTimeline.length ? plan.executionTimeline.map((item) => `<tr><td>${escape(item.date || '待定')}</td><td>${escape(item.item)}${item.details ? `<p class="entry-details">${escape(item.details)}</p>` : ''}</td><td>${escape(item.pic || '待确认')}</td></tr>`).join('') : '<tr><td class="empty-table" colspan="3" lang="zh-CN">待安排</td></tr>'}</tbody></table></section></div><section class="owner-block"><h4>负责人</h4><p lang="zh-CN">${plan.owners.length ? plan.owners.map((owner) => escape(owner)).join(' · ') : '— 待确认'}</p></section></article>`;
    }).join('');
  }
  function setupNavigation() {
    const links = [...document.querySelectorAll('.nav-inner a')];
    const sections = links.map((link) => document.querySelector(link.getAttribute('href')));
    let scheduled = false;
    const updateCurrent = () => {
      const threshold = $('.section-nav').getBoundingClientRect().bottom + 100;
      let current = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= threshold) current = section;
      links.forEach((link) => {
        if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      scheduled = false;
    };
    window.addEventListener('scroll', () => {
      if (!scheduled) { scheduled = true; requestAnimationFrame(updateCurrent); }
    }, { passive: true });
    window.addEventListener('resize', updateCurrent);
    links.forEach((link) => link.addEventListener('click', () => {
      $(link.hash).querySelector('h2').focus({ preventScroll: true });
    }));
    updateCurrent();
  }
  function setupDialogs() {
    for (const [trigger, id] of [['#all-voices', '#voices-dialog']]) {
      $(trigger).addEventListener('click', () => $(id).showModal());
      $(id).querySelector('[data-close]').addEventListener('click', () => $(id).close());
    }
  }
  function setupPresentation() {
    const button = $('#presentation');
    let nativeFullscreen = false;
    let statusTimeout;
    function announce(message) {
      clearTimeout(statusTimeout);
      $('#status-message').textContent = message;
      statusTimeout = setTimeout(() => { $('#status-message').textContent = ''; }, 6000);
    }
    function setPresenting(active) {
      document.body.classList.toggle('presenting', active);
      button.setAttribute('aria-pressed', String(active));
      button.querySelector('span').textContent = active ? '退出展示' : '展示模式';
      if (!active) $('#status-message').textContent = '';
    }
    button.addEventListener('click', async () => {
      if (document.body.classList.contains('presenting')) {
        if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen();
        nativeFullscreen = false;
        setPresenting(false);
        return;
      }
      setPresenting(true);
      if (document.documentElement.requestFullscreen && document.fullscreenEnabled) {
        try {
          await document.documentElement.requestFullscreen();
          nativeFullscreen = true;
        } catch {
          announce('已进入展示模式');
        }
      } else {
        announce('已进入展示模式');
      }
    });
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && nativeFullscreen) { nativeFullscreen = false; setPresenting(false); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !document.fullscreenElement && !document.querySelector('dialog[open]')) setPresenting(false);
    });
  }
  renderFeedback();
  renderMonthlyPlans();
  window.renderChristmasPlanner(data.christmas);
  window.renderFuturePlan();
  setupNavigation();
  setupDialogs();
  setupPresentation();
})();
