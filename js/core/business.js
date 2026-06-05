/**
 * Points, levels, dates, and formatting helpers.
 */
Object.assign(ST, {
  monthsSince(dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    return (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  },

  calcPoints(sales, leads, converted, target) {
    let pts = sales * 10 + leads * 3 + converted * 5;
    if (target > 0 && sales >= target) {
      pts += sales > target ? 35 : 20;
    }
    return pts;
  },

  canLevelUp(emp) {
    if (emp.level === 'senior') return false;
    const cond = ST.getConditions();
    const key = emp.level === 'intern' ? 'intern_to_junior' : 'junior_to_senior';
    const c = cond[key];
    return (
      ST.monthsSince(emp.joining) >= c.months &&
      emp.points >= c.points &&
      emp.totalSales >= c.sales
    );
  },

  nextLevel(lvl) {
    if (lvl === 'intern') return 'junior';
    if (lvl === 'junior') return 'senior';
    return null;
  },

  levelColor(lvl) {
    if (lvl === 'intern') return '#06b6d4';
    if (lvl === 'junior') return '#10b981';
    return '#f59e0b';
  },

  badge(lvl) {
    return `<span class="badge badge-${lvl}">${lvl}</span>`;
  },

  fmt(n) {
    return Number(n).toLocaleString('en-IN');
  },

  today() {
    return new Date().toISOString().split('T')[0];
  },

  autoId() {
    const n = ST.get('counter') || 4;
    ST.set('counter', n + 1);
    return 'E' + String(n).padStart(3, '0');
  },
});
