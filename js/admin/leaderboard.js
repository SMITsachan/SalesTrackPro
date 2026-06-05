/**
 * Admin leaderboard page.
 */
function renderLeaderboard() {
  const emps = [...ST.getEmployees()].sort((a, b) => b.points - a.points);
  document.getElementById('lb-total').textContent = emps.length + ' employees';
  const medals = ['1st', '2nd', '3rd'];

  document.getElementById('lb-list').innerHTML = emps.length
    ? emps
        .map(
          (e, i) => `
    <div class="lb-row ${i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : ''}">
      <div class="lb-rank ${i < 3 ? 'r' + (i + 1) : ''}">${i < 3 ? medals[i] : i + 1}</div>
      <div class="lb-avatar" style="background:rgba(${lvlRgb(e.level)},0.15);color:var(--${e.level});">${e.name[0]}</div>
      <div class="lb-info">
        <div class="lb-name">${e.name}</div>
        <div class="lb-sub">${e.role} · ${e.department}</div>
      </div>
      <span class="badge badge-${e.level}">${e.level}</span>
      <div class="text-right">
        <div class="lb-pts">${e.points} pts</div>
        <div class="lb-sales">${e.totalSales} sales closed</div>
      </div>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No employees yet</div>';
}
