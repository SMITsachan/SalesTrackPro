/**
 * Admin dashboard page.
 */
function dashboard() {
  const emps = ST.getEmployees();
  const leaves = ST.getLeaves();

  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const totalSalesWeek = emps.reduce((s, e) => {
    const last = (e.weeklyLogs || []).slice(-1)[0];
    return s + (last ? last.sales : 0);
  }, 0);
  const totalLeadsWeek = emps.reduce((s, e) => {
    const last = (e.weeklyLogs || []).slice(-1)[0];
    return s + (last ? last.leads : 0);
  }, 0);
  const pendingLeaves = leaves.filter((l) => l.status === 'pending').length;
  const eligibleCount = emps.filter((e) => ST.canLevelUp(e)).length;

  document.getElementById('dash-stats').innerHTML = `
    <div class="stat-card glow-orange">
      <div class="stat-label">Total Employees</div>
      <div class="stat-value">${emps.length}</div>
      <div class="stat-detail">${emps.filter((e) => e.level === 'intern').length} intern · ${emps.filter((e) => e.level === 'junior').length} junior · ${emps.filter((e) => e.level === 'senior').length} senior</div>
    </div>
    <div class="stat-card glow-cyan">
      <div class="stat-label">Sales This Week</div>
      <div class="stat-value">${totalSalesWeek}</div>
      <div class="stat-detail">${totalLeadsWeek} leads generated</div>
    </div>
    <div class="stat-card glow-gold">
      <div class="stat-label">Pending Leaves</div>
      <div class="stat-value">${pendingLeaves}</div>
      <div class="stat-detail">Awaiting your approval</div>
    </div>
    <div class="stat-card glow-green">
      <div class="stat-label">Ready to Level Up</div>
      <div class="stat-value">${eligibleCount}</div>
      <div class="stat-detail">Conditions fully met</div>
    </div>
  `;

  const sorted = [...emps].sort((a, b) => b.points - a.points).slice(0, 5);
  const medals = ['1st', '2nd', '3rd'];
  document.getElementById('dash-lb').innerHTML = sorted.length
    ? sorted
        .map(
          (e, i) => `
    <div class="lb-row ${i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : ''}">
      <div class="lb-rank ${i < 3 ? 'r' + (i + 1) : ''}">${i < 3 ? medals[i] : i + 1}</div>
      <div class="lb-avatar" style="background:rgba(${lvlRgb(e.level)},0.15);color:var(--${e.level});">${e.name[0]}</div>
      <div class="lb-info">
        <div class="lb-name">${e.name}</div>
        <div class="lb-sub">${e.role}</div>
      </div>
      <span class="badge badge-${e.level}">${e.level}</span>
      <div class="text-right">
        <div class="lb-pts">${e.points}</div>
        <div class="lb-sales">${e.totalSales} sales</div>
      </div>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No data yet</div>';

  const total = emps.length || 1;
  const lvls = ['intern', 'junior', 'senior'];
  const lvlColors = { intern: 'var(--intern)', junior: 'var(--junior)', senior: 'var(--senior)' };
  document.getElementById('dash-levels').innerHTML = lvls
    .map((lvl) => {
      const cnt = emps.filter((e) => e.level === lvl).length;
      const pct = Math.round((cnt / total) * 100);
      return `
      <div class="level-bar-row">
        <div class="level-bar-label">
          <span style="color:${lvlColors[lvl]};text-transform:capitalize;">${lvl}</span>
          <span>${cnt} &nbsp;<span class="text-muted2">(${pct}%)</span></span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${lvlColors[lvl]};"></div></div>
      </div>
    `;
    })
    .join('');

  const pending = leaves.filter((l) => l.status === 'pending').slice(0, 4);
  document.getElementById('dash-leaves').innerHTML = pending.length
    ? pending
        .map(
          (l) => `
    <div class="pending-row">
      <div>
        <div class="fw-6 fs-sm">${l.empName}</div>
        <div class="fs-xs text-muted2">${l.from} → ${l.to} &nbsp;·&nbsp; ${l.reason}</div>
      </div>
      <span class="badge badge-pending">Pending</span>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No pending requests</div>';

  const eligible = emps.filter((e) => ST.canLevelUp(e));
  document.getElementById('dash-eligible').innerHTML = eligible.length
    ? eligible
        .map(
          (e) => `
    <div class="eligible-card">
      <div>
        <div class="fw-6 fs-sm">${e.name}</div>
        <div class="fs-xs text-muted2 mt-1"><span class="badge badge-${e.level}">${e.level}</span> → <span class="badge badge-${ST.nextLevel(e.level)}">${ST.nextLevel(e.level)}</span></div>
      </div>
      <button class="btn btn-sm btn-primary" onclick="doLevelUp('${e.id}')">Level Up</button>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No employees eligible yet</div>';
}

function doLevelUp(id) {
  const emps = ST.getEmployees();
  const idx = emps.findIndex((e) => e.id === id);
  if (idx < 0) return;
  const next = ST.nextLevel(emps[idx].level);
  if (!next) return;
  emps[idx].level = next;
  ST.saveEmployees(emps);
  alert(`${emps[idx].name} leveled up to ${next.toUpperCase()}!`);
  dashboard();
}

function doLevelUpModal(id) {
  doLevelUp(id);
  closeModal('emp-modal');
}
