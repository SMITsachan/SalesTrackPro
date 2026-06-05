/**
 * Admin salary and hike management.
 */
function renderSalary() {
  const emps = ST.getEmployees();
  const perks = ST.getPerks();
  const now = new Date();

  document.getElementById('salary-tbody').innerHTML = emps
    .map((e) => {
      const hikePct = perks[e.level]?.hikePercent || 0;
      const newSal = Math.round(e.salary * (1 + hikePct / 100));
      const joinDate = new Date(e.joining);
      const thisAnniv = new Date(now.getFullYear(), joinDate.getMonth(), joinDate.getDate());
      const daysToAnniv = Math.round((thisAnniv - now) / 86400000);
      const hikeDue = Math.abs(daysToAnniv) <= 30;
      const months = ST.monthsSince(e.joining);

      return `
      <tr>
        <td><div class="fw-6">${e.name}</div><div class="td-muted">${e.id}</div></td>
        <td><span class="badge badge-${e.level}">${e.level}</span></td>
        <td class="font-head">₹${ST.fmt(e.salary)}</td>
        <td class="text-green fw-6">+${hikePct}%</td>
        <td class="font-head text-accent">₹${ST.fmt(newSal)}</td>
        <td class="td-muted">${months} months</td>
        <td>${hikeDue ? `<span class="hike-due">Due${daysToAnniv >= 0 ? ' in ' + daysToAnniv + 'd' : ' (overdue)'}</span>` : `<span class="td-muted fs-xs">Next: ${thisAnniv.getFullYear() + 1}-${String(joinDate.getMonth() + 1).padStart(2, '0')}-${String(joinDate.getDate()).padStart(2, '0')}</span>`}</td>
        <td>${hikeDue ? `<button class="btn btn-sm btn-primary" onclick="applyHike('${e.id}',${newSal},${hikePct})">Apply Hike</button>` : '—'}</td>
      </tr>
    `;
    })
    .join('');

  const hist = [];
  emps.forEach((e) => (e.salaryHistory || []).forEach((h) => hist.push({ ...h, name: e.name, id: e.id })));
  hist.sort((a, b) => new Date(b.date) - new Date(a.date));

  document.getElementById('sal-hist-tbody').innerHTML = hist.length
    ? hist
        .map(
          (h) => `
    <tr>
      <td><div class="fw-6">${h.name}</div><div class="td-muted">${h.id}</div></td>
      <td class="td-muted">${h.date}</td>
      <td>₹${ST.fmt(h.from)}</td>
      <td class="text-green font-head">₹${ST.fmt(h.to)}</td>
      <td class="text-green">+${h.pct}%</td>
    </tr>
  `
        )
        .join('')
    : '<tr><td colspan="5"><div class="empty-state">No hikes applied yet</div></td></tr>';
}

function applyHike(id, newSal, pct) {
  const emps = ST.getEmployees();
  const idx = emps.findIndex((e) => e.id === id);
  if (idx < 0) return;
  if (!confirm(`Apply ${pct}% hike to ${emps[idx].name}?\n₹${ST.fmt(emps[idx].salary)} → ₹${ST.fmt(newSal)}`)) return;

  emps[idx].salaryHistory = emps[idx].salaryHistory || [];
  emps[idx].salaryHistory.push({ date: ST.today(), from: emps[idx].salary, to: newSal, pct });
  emps[idx].salary = newSal;
  ST.saveEmployees(emps);
  alert(`Hike applied for ${emps[idx].name}!`);
  renderSalary();
}
