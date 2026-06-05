/**
 * Shared UI helpers used across admin and employee portals.
 */
function lvlRgb(lvl) {
  if (lvl === 'intern') return '0,212,255';
  if (lvl === 'junior') return '0,232,154';
  return '255,184,0';
}

function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `form-msg mb-2 ${type}`;
  setTimeout(() => {
    el.className = 'form-msg mb-2';
  }, 4000);
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
