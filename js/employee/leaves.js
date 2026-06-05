/**
 * Employee leave requests.
 */
function renderLeaves() {
  const e = getMe();
  const perks = ST.getPerks()[e.level] || {};
  const allLeaves = ST.getLeaves().filter((l) => l.empId === empId);
  const approved = allLeaves.filter((l) => l.status === 'approved').length;
  const quota = perks.leaves || 0;
  const remaining = Math.max(0, quota - approved);
  const pct = quota ? (remaining / quota) * 100 : 0;

  const r = 32;
  const circ = 2 * Math.PI * r;
  document.getElementById('leave-balance').innerHTML = `
    <div class="quota-display">
      <div class="quota-ring">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="${r}" fill="none" stroke="var(--surface3)" stroke-width="8"/>
          <circle cx="40" cy="40" r="${r}" fill="none" stroke="var(--junior)" stroke-width="8"
            stroke-dasharray="${circ}" stroke-dashoffset="${circ - (circ * pct) / 100}"
            stroke-linecap="round" style="transition:stroke-dashoffset 1s ease;"/>
        </svg>
        <div class="quota-ring-text">
          <div class="quota-ring-num" style="color:var(--junior);">${remaining}</div>
          <div class="quota-ring-lbl">left</div>
        </div>
      </div>
      <div>
        <div class="fw-6">${remaining} of ${quota} leaves remaining</div>
        <div class="fs-xs text-muted2 mt-1">Resets every month. Used: ${approved}</div>
        <div class="fs-xs text-muted2">Current level: <span style="text-transform:capitalize;color:var(--${e.level});">${e.level}</span></div>
      </div>
    </div>
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--junior);"></div></div>
  `;

  document.getElementById('my-leave-requests').innerHTML = allLeaves.length
    ? [...allLeaves]
        .reverse()
        .map(
          (l) => `
    <div style="padding:0.75rem 0;border-bottom:1px solid rgba(39,39,74,0.5);">
      <div class="flex-between">
        <div class="fw-6 fs-sm">${l.from} → ${l.to}</div>
        <span class="badge badge-${l.status}">${l.status}</span>
      </div>
      <div class="fs-xs text-muted2 mt-1">${l.reason}</div>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No requests yet</div>';
}

function calcDays() {
  const from = document.getElementById('l-from').value;
  const to = document.getElementById('l-to').value;
  const el = document.getElementById('l-days-preview');
  if (from && to) {
    const days = Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 86400000) + 1);
    el.textContent = `This request is for ${days} day${days > 1 ? 's' : ''}.`;
    el.style.display = 'block';
  } else {
    el.style.display = 'none';
  }
}

function applyLeave() {
  const from = document.getElementById('l-from').value;
  const to = document.getElementById('l-to').value;
  const reason = document.getElementById('l-reason').value.trim();
  const msg = document.getElementById('l-msg');

  msg.className = 'form-msg mb-2';
  if (!from || !to || !reason) {
    msg.textContent = 'Please fill all fields.';
    msg.className += ' error';
    return;
  }
  if (new Date(to) < new Date(from)) {
    msg.textContent = '"To" date cannot be before "From" date.';
    msg.className += ' error';
    return;
  }

  const e = getMe();
  const leaves = ST.getLeaves();
  leaves.push({
    id: 'L' + Date.now(),
    empId: e.id,
    empName: e.name,
    level: e.level,
    from,
    to,
    reason,
    status: 'pending',
    applied: ST.today(),
  });
  ST.saveLeaves(leaves);

  msg.textContent = 'Request submitted! Awaiting admin approval.';
  msg.className += ' success';
  ['l-from', 'l-to', 'l-reason'].forEach((id) => {
    document.getElementById(id).value = '';
  });
  document.getElementById('l-days-preview').style.display = 'none';
  renderLeaves();
  setTimeout(() => {
    msg.className = 'form-msg mb-2';
  }, 5000);
}
