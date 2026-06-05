/**
 * Employee portal navigation.
 */
const EmployeeRender = {
  dashboard,
  sales: renderSales,
  leaves: renderLeaves,
  profile: renderProfile,
  leaderboard: renderLeaderboard,
};

function nav(id, el) {
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (el) el.classList.add('active');
  if (EmployeeRender[id]) EmployeeRender[id]();
}
