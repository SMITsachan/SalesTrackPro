/**
 * Level-up celebration UI.
 */
function doLevelUp() {
  const emps = ST.getEmployees();
  const idx = emps.findIndex((e) => e.id === empId);
  if (idx < 0) return;
  const next = ST.nextLevel(emps[idx].level);
  if (!next) return;

  emps[idx].level = next;
  ST.saveEmployees(emps);

  updateSidebar();
  const perks = ST.getPerks()[next] || {};
  document.getElementById('celebrate-text').innerHTML = `
    You've leveled up to <strong style="color:var(--${next});">${next.toUpperCase()}</strong>!<br>
    New perks: ${perks.leaves} leaves/month · ${perks.hikePercent}% hike · ${perks.bonus} bonus · ${perks.insurance} insurance${perks.wfh ? ' · WFH allowed' : ''}
  `;
  document.getElementById('celebrate').classList.add('show');
  launchConfetti();

  setTimeout(dashboard, 300);
}

function closeCelebrate() {
  document.getElementById('celebrate').classList.remove('show');
  document.getElementById('confetti-container').innerHTML = '';
}

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const colors = ['#ff4d1c', '#ffb800', '#00e89a', '#00d4ff', '#ff7a50'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-p';
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${1.5 + Math.random() * 2}s;
      animation-delay: ${Math.random()}s;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    container.appendChild(el);
  }
  setTimeout(() => {
    container.innerHTML = '';
  }, 4000);
}
