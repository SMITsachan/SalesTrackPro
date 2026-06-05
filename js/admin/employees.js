/**
 * Admin employee list and profile modal.
 */
function renderEmpTable() {
  const q = (document.getElementById('emp-q')?.value || '').toLowerCase();
  const emps = ST.getEmployees().filter(
    (e) =>
      e.name.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      e.role.toLowerCase().includes(q)
  );

  document.getElementById('emp-tbody').innerHTML = emps.length
    ? emps
        .map(
          (e) => `
    <tr>
      <td class="td-id">${e.id}</td>
      <td>
        <div class="fw-6">${e.name}</div>
        <div class="td-muted">${e.email}</div>
      </td>
      <td class="td-muted">${e.department}<br>${e.role}</td>
      <td><span class="badge badge-${e.level}">${e.level}</span></td>
      <td class="td-pts text-accent">${e.points}</td>
      <td>${e.totalSales}</td>
      <td>₹${ST.fmt(e.salary)}</td>
      <td class="td-muted nowrap">${e.joining}</td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="viewEmp('${e.id}')">View Profile</button>
      </td>
    </tr>
  `
        )
        .join('')
    : '<tr><td colspan="9"><div class="empty-state">No results found</div></td></tr>';
}

function viewEmp(id) {
  const emps = ST.getEmployees();
  const e = emps.find((x) => x.id === id);
  if (!e) return;

  const perks = ST.getPerks()[e.level] || {};
  const cond = ST.getConditions();
  const months = ST.monthsSince(e.joining);
  const eligible = ST.canLevelUp(e);

  const cKey = e.level === 'intern' ? 'intern_to_junior' : e.level === 'junior' ? 'junior_to_senior' : null;
  const c = cKey ? cond[cKey] : null;
  const nextLvl = ST.nextLevel(e.level);

  const progressHTML = c
    ? `
    <div class="mt-2">
      <div class="card-title mb-2">Progress to ${nextLvl} ${eligible ? '<span class="badge badge-approved">Ready!</span>' : ''}</div>
      ${[
        ['Experience', months, c.months, 'months', 'var(--accent)'],
        ['Points', e.points, c.points, 'pts', 'var(--intern)'],
        ['Sales', e.totalSales, c.sales, 'sales', 'var(--junior)'],
      ]
        .map(
          ([label, cur, max, unit, color]) => `
        <div class="mb-2">
          <div class="flex-between mb-1 fs-xs">
            <span class="text-muted2">${label}</span>
            <span>${cur}/${max} ${unit} ${cur >= max ? '(met)' : ''}</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.min((cur / max) * 100, 100)}%;background:${color};"></div></div>
        </div>
      `
        )
        .join('')}
    </div>
  `
    : `<div class="mt-2 fs-sm text-muted2 text-center" style="padding:1rem;">Senior level — highest tier achieved</div>`;

  const perkItems = [
    ['Casual Leaves', `${perks.leaves}/month`],
    ['Annual Hike', `${perks.hikePercent}% per year`],
    ['Bonus', perks.bonus || 'None'],
    ['Health Insurance', perks.insurance || 'Basic'],
    ['Work From Home', perks.wfh ? 'Allowed' : 'Not eligible'],
  ];

  document.getElementById('emp-modal-body').innerHTML = `
    <div class="flex-center gap-2 mb-3">
      <div class="avatar avatar-lg" style="background:rgba(${lvlRgb(e.level)},0.15);color:var(--${e.level});border:2px solid rgba(${lvlRgb(e.level)},0.3);">${e.name[0]}</div>
      <div>
        <div class="modal-title" style="margin-bottom:0.25rem;">${e.name}</div>
        <div class="flex gap-1">
          <span class="badge badge-${e.level}">${e.level}</span>
          <span class="badge badge-info">${e.id}</span>
          ${eligible ? '<span class="badge badge-approved">Eligible to Level Up</span>' : ''}
        </div>
      </div>
    </div>

    <div class="form-grid mb-2" style="gap:0.5rem;">
      ${[
        ['Email', e.email],
        ['Phone', e.phone],
        ['Department', e.department],
        ['Role', e.role],
        ['Joining', e.joining],
        ['Salary', '₹' + ST.fmt(e.salary)],
        ['Points', e.points + ' pts'],
        ['Total Sales', e.totalSales + ' closed'],
      ]
        .map(
          ([k, v]) => `
        <div class="profile-row" style="grid-column:span 1;"><span class="pk">${k}</span><span class="fw-6">${v}</span></div>
      `
        )
        .join('')}
    </div>

    <div class="card-title mb-2">Perks (${e.level})</div>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.25rem;">
      ${perkItems.map(([lb, vl]) => `<div class="perk-row" style="flex:1;min-width:140px;"><div><div class="perk-label">${lb}</div><div class="perk-val">${vl}</div></div></div>`).join('')}
    </div>

    ${progressHTML}

    ${eligible ? `<button class="btn btn-primary btn-full mt-2" onclick="doLevelUpModal('${e.id}')">Apply Level Up Now</button>` : ''}
  `;

  document.getElementById('emp-modal').classList.add('open');
}
