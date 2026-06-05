/**
 * Admin navigation and shared actions.
 */
const AdminRender = {
  dashboard,
  leaderboard: renderLeaderboard,
  employees: renderEmpTable,
  leaves: renderLeaves,
  salary: renderSalary,
  settings: renderSettings,
};

function nav(id, el) {
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (el) el.classList.add('active');
  if (AdminRender[id]) AdminRender[id]();
}

function logout() {
  ST.clearAuth();
  window.location.href = 'index.html';
}
