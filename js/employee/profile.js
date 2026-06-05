/**
 * Employee profile page.
 */
function renderProfile() {
  const e = getMe();
  const perks = ST.getPerks()[e.level] || {};
  const months = ST.monthsSince(e.joining);
  const logs = e.weeklyLogs || [];

  const info = [
    ['Employee ID', e.id],
    ['Email', e.email],
    ['Phone', e.phone],
    ['Department', e.department],
    ['Job Role', e.role],
    ['Level', e.level.toUpperCase()],
    ['Date of Joining', e.joining],
    ['Experience', `${months} months`],
    ['Base Salary', '₹' + ST.fmt(e.salary)],
  ];

  document.getElementById('profile-content').innerHTML = `
    <div class="grid-3-rev" style="align-items:start;">
      <div>
        <div class="card mb-2">
          <div class="flex-center gap-2 mb-3">
            <div class="avatar avatar-lg" style="background:rgba(${lvlRgb(e.level)},0.2);color:var(--${e.level});border:2px solid rgba(${lvlRgb(e.level)},0.4);">${e.name[0]}</div>
            <div>
              <div class="font-head fw-7" style="font-size:1.2rem;">${e.name}</div>
              <span class="badge badge-${e.level}">${e.level}</span>
            </div>
          </div>
          ${info.map(([k, v]) => `<div class="profile-info-row"><span class="pk">${k}</span><span class="fw-6">${v}</span></div>`).join('')}
        </div>

        <div class="card">
          <div class="card-title">Salary History</div>
          ${
            (e.salaryHistory || []).length
              ? [...e.salaryHistory]
                  .reverse()
                  .map(
                    (h) => `
            <div class="log-row">
              <div><div class="log-date">${h.date}</div><div class="log-detail">Hike applied</div></div>
              <div>
                <div class="log-pts text-green">₹${ST.fmt(h.to)}</div>
                <div class="fs-xs text-muted2 text-right">from ₹${ST.fmt(h.from)} (+${h.pct}%)</div>
              </div>
            </div>
          `
                  )
                  .join('')
              : '<div class="empty-state">No hikes yet</div>'
          }
        </div>
      </div>

      <div>
        <div class="stats-row" style="grid-template-columns:1fr 1fr;margin-bottom:1.25rem;">
          <div class="stat-card glow-orange"><div class="stat-label">Total Points</div><div class="stat-value">${e.points}</div></div>
          <div class="stat-card glow-cyan"><div class="stat-label">Total Sales</div><div class="stat-value">${e.totalSales}</div></div>
          <div class="stat-card glow-green"><div class="stat-label">Weeks Logged</div><div class="stat-value">${logs.length}</div></div>
          <div class="stat-card glow-gold"><div class="stat-label">Leaves/Month</div><div class="stat-value">${perks.leaves || 0}</div></div>
        </div>

        <div class="card mb-2">
          <div class="card-title">Full Weekly Log History</div>
          ${
            logs.length
              ? [...logs]
                  .reverse()
                  .map(
                    (l) => `
            <div class="log-row">
              <div>
                <div class="log-date">${l.date}</div>
                <div class="log-detail">Sales:${l.sales} · Leads:${l.leads} · Converted:${l.converted} · Target:${l.target || '—'}</div>
              </div>
              <div class="log-pts">+${l.points} pts</div>
            </div>
          `
                  )
                  .join('')
              : '<div class="empty-state">No logs yet</div>'
          }
        </div>

        <div class="card">
          <div class="card-title">My Perks at ${e.level.toUpperCase()}</div>
          ${[
            ['Casual Leaves', `${perks.leaves || 0} per month`],
            ['Annual Hike', `${perks.hikePercent || 0}%`],
            ['Bonus', perks.bonus || 'None'],
            ['Insurance', perks.insurance || 'Basic'],
            ['Work From Home', perks.wfh ? 'Allowed' : 'Not eligible'],
          ]
            .map(
              ([lb, vl]) =>
                `<div class="perk-row"><div><div class="perk-label">${lb}</div><div class="perk-val">${vl}</div></div></div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}
