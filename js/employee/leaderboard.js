/**
 * Employee leaderboard view.
 */
function renderLeaderboard() {
  const emps = [...ST.getEmployees()].sort((a, b) => b.points - a.points);
  const medals = ['1st', '2nd', '3rd'];
  document.getElementById('lb-total').textContent = emps.length + ' employees';
  document.getElementById('lb-list').innerHTML = emps
    .map(
      (e, i) => `
    <div class="lb-row ${e.id === empId ? 'is-me' : ''} ${i === 0 ? 'top-1' : i === 1 ? 'top-2' : i === 2 ? 'top-3' : ''}">
      <div class="lb-rank ${i < 3 ? 'r' + (i + 1) : ''}">${i < 3 ? medals[i] : i + 1}</div>
      <div class="lb-avatar" style="background:rgba(${lvlRgb(e.level)},0.15);color:var(--${e.level});">${e.name[0]}</div>
      <div class="lb-info">
        <div class="lb-name">${e.name} ${e.id === empId ? '<span class="badge badge-info" style="font-size:0.62rem;">You</span>' : ''}</div>
        <div class="lb-sub">${e.role} · ${e.department}</div>
      </div>
      <span class="badge badge-${e.level}">${e.level}</span>
      <div class="text-right">
        <div class="lb-pts">${e.points} pts</div>
        <div class="lb-sales">${e.totalSales} sales</div>
      </div>
    </div>
  `
    )
    .join('');
}
