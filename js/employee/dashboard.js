/**
 * Employee dashboard.
 */
function dashboard() {
  const e = getMe();
  const perks = ST.getPerks()[e.level] || {};
  const cond = ST.getConditions();
  const myLeaves = ST.getLeaves().filter((l) => l.empId === empId && l.status === 'approved');
  const leavesLeft = Math.max(0, (perks.leaves || 0) - myLeaves.length);

  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  document.getElementById('dash-greeting').textContent = `Welcome, ${e.name.split(' ')[0]}!`;

  if (ST.canLevelUp(e)) {
    document.getElementById('levelup-banner').innerHTML = `
      <div class="alert alert-gold mb-2">
        <div>
          <div class="alert-title">You're ready to level up!</div>
          <div class="alert-sub">All conditions met. Claim your next level and unlock new perks.</div>
        </div>
        <button class="btn btn-primary" onclick="doLevelUp()">Level Up Now</button>
      </div>
    `;
  } else {
    document.getElementById('levelup-banner').innerHTML = '';
  }

  const lastLog = (e.weeklyLogs || []).slice(-1)[0] || {};
  document.getElementById('my-stats').innerHTML = `
    <div class="stat-card glow-orange">
      <div class="stat-label">Total Points</div>
      <div class="stat-value">${e.points}</div>
      <div class="stat-detail">All-time earned</div>
    </div>
    <div class="stat-card glow-cyan">
      <div class="stat-label">Total Sales</div>
      <div class="stat-value">${e.totalSales}</div>
      <div class="stat-detail">Deals closed</div>
    </div>
    <div class="stat-card glow-green">
      <div class="stat-label">This Week</div>
      <div class="stat-value">${lastLog.sales || 0}</div>
      <div class="stat-detail">Sales last entry</div>
    </div>
    <div class="stat-card glow-gold">
      <div class="stat-label">Leaves Left</div>
      <div class="stat-value">${leavesLeft}</div>
      <div class="stat-detail">of ${perks.leaves || 0} this month</div>
    </div>
  `;

  const progressEl = document.getElementById('level-progress');
  if (e.level === 'senior') {
    progressEl.innerHTML = `
      <div style="text-align:center;padding:2rem 0;">
        <div class="font-head fw-7 mt-1" style="font-size:1.25rem;">Peak Performer</div>
        <div class="text-muted2 mt-1 fs-sm">You've reached the highest level!</div>
      </div>
    `;
  } else {
    const cKey = e.level === 'intern' ? 'intern_to_junior' : 'junior_to_senior';
    const c = cond[cKey];
    const nextLvl = ST.nextLevel(e.level);
    const months = ST.monthsSince(e.joining);
    const bars = [
      ['Experience', months, c.months, 'months', 'var(--accent)'],
      ['Points', e.points, c.points, 'pts', 'var(--intern)'],
      ['Sales', e.totalSales, c.sales, 'sales', 'var(--junior)'],
    ];

    progressEl.innerHTML = `
      <div class="flex-between mb-2 fs-sm">
        <span class="text-muted2">To reach</span>
        <span class="badge badge-${nextLvl}">${nextLvl}</span>
      </div>
      ${bars
        .map(
          ([lbl, cur, max, unit, color]) => `
        <div class="mb-2">
          <div class="flex-between mb-1 fs-xs">
            <span class="text-muted2">${lbl}</span>
            <span>${cur} / ${max} ${unit} ${cur >= max ? '(met)' : ''}</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.min((cur / max) * 100, 100).toFixed(1)}%;background:${color};"></div></div>
        </div>
      `
        )
        .join('')}
    `;
  }

  document.getElementById('my-perks').innerHTML = [
    ['Casual Leaves', `${perks.leaves || 0} per month`],
    ['Annual Salary Hike', `${perks.hikePercent || 0}% per year`],
    ['Bonus Eligibility', perks.bonus || 'None'],
    ['Health Insurance', perks.insurance || 'Basic'],
    ['Work From Home', perks.wfh ? 'Allowed' : 'Not eligible'],
  ]
    .map(
      ([lb, vl]) => `
    <div class="perk-row">
      <div><div class="perk-label">${lb}</div><div class="perk-val">${vl}</div></div>
    </div>
  `
    )
    .join('');

  const logs = [...(e.weeklyLogs || [])].reverse().slice(0, 6);
  document.getElementById('recent-logs').innerHTML = logs.length
    ? logs
        .map(
          (l) => `
    <div class="log-row">
      <div>
        <div class="log-date">${l.date}</div>
        <div class="log-detail">Sales: ${l.sales} · Leads: ${l.leads} · Converted: ${l.converted}</div>
      </div>
      <div class="log-pts">+${l.points} pts</div>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No entries yet. Log your first week!</div>';
}
