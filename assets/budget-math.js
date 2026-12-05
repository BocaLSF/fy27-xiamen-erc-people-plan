/* Monetary arithmetic uses integer cents; blank differs from zero. */
(function (root) {
  'use strict';
  const cents = (value) => {
    const text = String(value ?? '').trim();
    if (!/^\d{1,8}(?:\.\d{1,2})?$/.test(text)) return null;
    const [whole, fraction = ''] = text.split('.');
    return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  };
  const quantity = (value) => /^\d{1,5}$/.test(String(value ?? '')) ? Number(value) : null;
  const line = (row) => {
    const q = quantity(row.quantity), p = cents(row.price), total = cents(row.total);
    if (String(row.total ?? '').trim() !== '' && total === null) return { cost: 0, complete: false, override: false };
    if (total !== null) return { cost: total, complete: true, override: true };
    if (q === 0) return { cost: 0, complete: true, override: false };
    return { cost: q !== null && p !== null ? q * p : 0, complete: q !== null && p !== null, override: false };
  };
  const active = (row, treat) => !['dessert', 'cake'].includes(row.id) || row.id === treat;
  const calculate = (state) => {
    let total = 0, pending = 0;
    const days = state.days.map(day => {
      let cost = 0, missing = 0;
      for (const row of day.rows.filter(r => active(r, state.treat))) {
        const result = line(row); cost += result.cost; if (!result.complete) missing++;
      }
      total += cost; pending += missing;
      const people = quantity(day.people);
      return { id: day.id, cost, pending: missing, perPerson: people > 0 ? Math.round(cost / people) : null };
    });
    const budget = cents(state.budget);
    return { total, pending, budget, balance: budget === null ? null : budget - total, days };
  };
  root.ERC_BUDGET = { cents, quantity, line, active, calculate };
})(typeof window === 'undefined' ? globalThis : window);
