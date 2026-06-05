/**
 * Admin settings (perks and level-up conditions).
 */
function renderSettings() {
  const perks = ST.getPerks();
  const cond = ST.getConditions();

  document.getElementById('perks-form').innerHTML = ['intern', 'junior', 'senior']
    .map((lvl) => {
      const p = perks[lvl] || {};
      return `
      <div class="perk-block ${lvl}">
        <div class="perk-block-title" style="color:var(--${lvl});text-transform:capitalize;">${lvl}</div>
        <div class="perk-fields">
          <div class="perk-field"><label>Leaves/mo</label><input type="number" id="pk-${lvl}-l" value="${p.leaves || 0}" min="0"></div>
          <div class="perk-field"><label>Hike %</label><input type="number" id="pk-${lvl}-h" value="${p.hikePercent || 0}" min="0" max="100"></div>
          <div class="perk-field"><label>Bonus</label><input type="text" id="pk-${lvl}-b" value="${p.bonus || 'None'}"></div>
          <div class="perk-field"><label>Insurance</label><input type="text" id="pk-${lvl}-i" value="${p.insurance || 'Basic'}"></div>
          <div class="perk-field"><label>WFH</label>
            <select id="pk-${lvl}-w"><option value="1" ${p.wfh ? 'selected' : ''}>Yes</option><option value="0" ${!p.wfh ? 'selected' : ''}>No</option></select>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  document.getElementById('conds-form').innerHTML = [
    ['intern_to_junior', 'Intern → Junior', 'var(--intern)', cond.intern_to_junior],
    ['junior_to_senior', 'Junior → Senior', 'var(--junior)', cond.junior_to_senior],
  ]
    .map(
      ([key, label, color, c]) => `
    <div class="cond-block">
      <div class="cond-block-title"><span style="color:${color}">${label}</span></div>
      <div class="cond-fields">
        <div class="cond-field"><label>Min Months</label><input type="number" id="c-${key}-m" value="${c.months}" min="0"></div>
        <div class="cond-field"><label>Min Points</label><input type="number" id="c-${key}-p" value="${c.points}" min="0"></div>
        <div class="cond-field"><label>Min Sales</label><input type="number" id="c-${key}-s" value="${c.sales}" min="0"></div>
      </div>
    </div>
  `
    )
    .join('');
}

function savePerks() {
  const perks = {};
  ['intern', 'junior', 'senior'].forEach((lvl) => {
    perks[lvl] = {
      leaves: parseInt(document.getElementById(`pk-${lvl}-l`).value, 10) || 0,
      hikePercent: parseInt(document.getElementById(`pk-${lvl}-h`).value, 10) || 0,
      bonus: document.getElementById(`pk-${lvl}-b`).value,
      insurance: document.getElementById(`pk-${lvl}-i`).value,
      wfh: document.getElementById(`pk-${lvl}-w`).value === '1',
    };
  });
  ST.set('perks', perks);
  showMsg('perks-msg', 'Perks saved successfully!', 'success');
}

function saveConds() {
  const keys = ['intern_to_junior', 'junior_to_senior'];
  const cond = {};
  keys.forEach((k) => {
    cond[k] = {
      months: parseInt(document.getElementById(`c-${k}-m`).value, 10) || 0,
      points: parseInt(document.getElementById(`c-${k}-p`).value, 10) || 0,
      sales: parseInt(document.getElementById(`c-${k}-s`).value, 10) || 0,
    };
  });
  ST.set('conditions', cond);
  showMsg('conds-msg', 'Level-up conditions saved!', 'success');
}
