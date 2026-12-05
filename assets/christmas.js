window.renderChristmasPlanner = function (defaults) {
  'use strict';
  const math = window.ERC_BUDGET;
  const root = document.querySelector('#christmas-planner');
  const key = 'erc:christmas:2026:v1';
  const state = JSON.parse(JSON.stringify(defaults));
  let storageAvailable = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && saved.version === 1) {
      if (math.cents(saved.budget) !== null || saved.budget === '') state.budget = saved.budget;
      if (['dessert', 'cake'].includes(saved.treat)) state.treat = saved.treat;
      for (const day of state.days) {
        const previous = saved.days?.find(d => d.id === day.id);
        if (!previous) continue;
        if (math.quantity(previous.people) !== null || previous.people === '') day.people = previous.people;
        for (const row of day.rows) {
          const old = previous.rows?.find(r => r.id === row.id);
          if (!old) continue;
          for (const field of ['quantity', 'price', 'total']) {
            if (old[field] == null || old[field] === '' || (field === 'quantity' ? math.quantity(old[field]) : math.cents(old[field])) !== null) row[field] = old[field];
          }
          row.manualQuantity = old.manualQuantity === true;
        }
      }
    }
  } catch { storageAvailable = false; }
  const money = n => n === null ? '—' : new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(n / 100);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const input = (id, label, value, kind, attributes = '') => `<div class="budget-field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="number" min="0" max="${kind === 'quantity' ? '99999' : '99999999.99'}" step="${kind === 'quantity' ? '1' : '0.01'}" inputmode="${kind === 'quantity' ? 'numeric' : 'decimal'}" value="${esc(value)}" ${attributes}><span class="field-error" id="${id}-error"></span></div>`;
  const rowMarkup = row => `<div class="purchase-row" data-row="${row.id}" ${math.active(row, state.treat) ? '' : 'hidden'}><h4>${esc(row.name)}</h4><div class="purchase-fields">${input(`${row.id}-quantity`, '购买份数', row.quantity, 'quantity', 'data-field="quantity"')}${input(`${row.id}-price`, '单价（元）', row.price, 'money', 'data-field="price" placeholder="待报价"')}${input(`${row.id}-total`, '总花费（元）', row.total, 'money', 'data-field="total" aria-describedby="total-help"')}<p class="line-basis" data-basis="${row.id}"></p></div></div>`;
  root.innerHTML = `<article class="christmas-planner panel"><header class="christmas-header"><div><p class="christmas-month">2026 年 12 月</p><h3 id="christmas-title">把圣诞的心意，分成两天。</h3><p>平安夜的饮品与平安果，圣诞节的甜蜜相聚。</p></div><span class="christmas-tag">圣诞计划</span></header><form id="christmas-form" aria-labelledby="christmas-title" action="#monthly"><div class="budget-overview">${input('christmas-budget', '可支配预算（元）', state.budget, 'money')}<div class="budget-metric"><span>已填支出</span><strong id="christmas-spent"></strong></div><div class="budget-metric balance-metric"><span id="balance-label">当前余额</span><strong id="christmas-balance"></strong><span id="budget-progress"></span></div></div><div class="christmas-days">${state.days.map(day => `<fieldset class="christmas-day" data-day="${day.id}"><legend>${esc(day.title)} <span>${day.date.slice(5).replace('-', ' / ')}</span></legend><div class="day-settings">${input(`${day.id}-people`, '上班人数', day.people, 'quantity', 'data-people="true"')}<button type="button" class="budget-helper" data-sync="${day.id}">按人数配齐</button></div>${day.id === 'christmas' ? '<fieldset class="treat-options"><legend>圣诞甜点</legend><div><input id="treat-dessert" type="radio" name="treat" value="dessert"><label for="treat-dessert">每人一份甜品</label><input id="treat-cake" type="radio" name="treat" value="cake"><label for="treat-cake">全店一个大蛋糕</label></div></fieldset>' : '<p class="day-menu">每人一杯饮品 + 一个平安果</p>'}${day.rows.map(rowMarkup).join('')}<div class="day-totals"><span>当日小计 <strong data-day-total="${day.id}"></strong></span><span>人均 <strong data-day-average="${day.id}"></strong></span></div><p class="coverage-note" data-coverage="${day.id}"></p></fieldset>`).join('')}</div><footer class="budget-footer"><p id="total-help">总花费留空时按份数 × 单价计算；填入报价后以报价为准。</p><span id="budget-save-state"></span></footer><p class="sr-only" role="status" id="budget-announcement"></p></form></article>`;
  root.querySelector(`#treat-${state.treat}`).checked = true;
  const form = root.querySelector('form');
  const findRow = id => state.days.flatMap(d => d.rows).find(r => r.id === id);
  function update() {
    const result = math.calculate(state);
    root.querySelector('#christmas-spent').textContent = money(result.total);
    root.querySelector('#christmas-balance').textContent = money(result.balance);
    root.querySelector('#balance-label').textContent = result.balance < 0 ? '超出预算' : '当前余额';
    root.querySelector('.balance-metric').classList.toggle('over-budget', result.balance < 0);
    root.querySelector('#budget-progress').textContent = result.pending ? `${result.pending} 项待报价` : '报价已齐';
    for (const day of state.days) {
      const summary = result.days.find(d => d.id === day.id);
      root.querySelector(`[data-day-total="${day.id}"]`).textContent = money(summary.cost);
      root.querySelector(`[data-day-average="${day.id}"]`).textContent = money(summary.perPerson);
      const people = math.quantity(day.people);
      const shortages = [];
      for (const row of day.rows) {
        const element = root.querySelector(`[data-row="${row.id}"]`);
        element.hidden = !math.active(row, state.treat);
        const calculation = math.line(row);
        const totalInput = element.querySelector('[data-field="total"]');
        totalInput.placeholder = calculation.complete && !calculation.override ? (calculation.cost / 100).toFixed(2) : '待报价';
        root.querySelector(`[data-basis="${row.id}"]`).textContent = calculation.override ? `填入报价 · ${money(calculation.cost)}` : calculation.complete ? `按份数计算 · ${money(calculation.cost)}` : '待报价';
        const count = math.quantity(row.quantity);
        if (math.active(row, state.treat) && row.id !== 'cake' && people !== null && count !== null && count < people) shortages.push(`${row.name}少 ${people - count} 份`);
      }
      root.querySelector(`[data-coverage="${day.id}"]`).textContent = shortages.join(' · ');
    }
    root.querySelector('#budget-save-state').textContent = storageAvailable ? '自动保存在本机' : '本次填写暂未保存';
    return result;
  }
  let timer;
  function persist() {
    try { localStorage.setItem(key, JSON.stringify({ ...state, version: 1 })); storageAvailable = true; }
    catch { storageAvailable = false; }
    const result = update();
    clearTimeout(timer);
    timer = setTimeout(() => { root.querySelector('#budget-announcement').textContent = `已填支出 ${money(result.total)}，当前余额 ${money(result.balance)}${result.pending ? `，${result.pending} 项待报价` : ''}`; }, 700);
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', event => {
    const target = event.target;
    if (!target.matches('input')) return;
    target.removeAttribute('aria-invalid');
    const error = root.querySelector(`#${target.id}-error`);
    if (error) error.textContent = '';
    if (target.name === 'treat') state.treat = target.value;
    else if (target.id === 'christmas-budget') state.budget = target.value;
    else if (target.dataset.people) {
      const day = state.days.find(d => d.id === target.closest('[data-day]').dataset.day);
      day.people = target.value;
      for (const row of day.rows.filter(r => r.id !== 'cake' && !r.manualQuantity)) {
        row.quantity = target.value;
        root.querySelector(`#${row.id}-quantity`).value = target.value;
      }
    } else {
      const row = findRow(target.closest('[data-row]').dataset.row);
      row[target.dataset.field] = target.value;
      if (target.dataset.field === 'quantity') row.manualQuantity = true;
    }
    persist();
  });
  form.addEventListener('focusout', event => {
    const target = event.target;
    if (!target.matches('input[type="number"]')) return;
    const parser = target.step === '1' ? math.quantity : math.cents;
    const invalid = target.validity.badInput || (target.value !== '' && (parser(target.value) === null || !target.validity.valid));
    if (invalid) {
      target.setAttribute('aria-invalid', 'true');
      target.setAttribute('aria-describedby', `${target.id}-error`);
      root.querySelector(`#${target.id}-error`).textContent = target.step === '1' ? '请输入 0–99,999 的整数' : '请输入非负金额，最多两位小数';
    }
  });
  form.addEventListener('click', event => {
    const button = event.target.closest('[data-sync]');
    if (!button) return;
    const day = state.days.find(d => d.id === button.dataset.sync);
    for (const row of day.rows) {
      row.quantity = row.id === 'cake' ? 1 : day.people;
      row.manualQuantity = false;
      root.querySelector(`#${row.id}-quantity`).value = row.quantity;
    }
    persist();
  });
  update();
};
