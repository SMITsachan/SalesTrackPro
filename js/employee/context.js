/**
 * Employee session context.
 */
const empId = ST.requireEmployee();

function getMe() {
  return ST.getEmployees().find((e) => e.id === empId);
}

function updateSidebar() {
  const e = getMe();
  if (!e) return;
  document.getElementById('side-name').textContent = e.name.split(' ')[0];
  document.getElementById('side-level').textContent = e.level.toUpperCase();
  document.getElementById('side-avatar').textContent = e.name[0];
  document.getElementById('side-avatar').style.background = `rgba(${lvlRgb(e.level)},0.15)`;
  document.getElementById('side-avatar').style.color = `var(--${e.level})`;
}

function logout() {
  ST.clearAuth();
  window.location.href = 'index.html';
}
