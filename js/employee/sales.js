/**
 * Employee weekly sales logging.
 */
function renderSales() {
  const e = getMe();
  document.getElementById('s-date').value = ST.today();
  const logs = [...(e.weeklyLogs || [])].reverse();
  document.getElementById('prev-logs').innerHTML = logs.length
    ? logs
        .map(
          (l) => `
    <div class="log-row">
      <div>
        <div class="log-date">${l.date}</div>
        <div class="log-detail">Sales:${l.sales} · Leads:${l.leads} · Converted:${l.converted} · Target:${l.target || '—'}</div>
      </div>
      <div class="log-pts">+${l.points} pts</div>
    </div>
  `
        )
        .join('')
    : '<div class="empty-state">No logs yet</div>';
}

function previewPts() {
  const sales = parseInt(document.getElementById('s-sales').value, 10) || 0;
  const leads = parseInt(document.getElementById('s-leads').value, 10) || 0;
  const converted = parseInt(document.getElementById('s-converted').value, 10) || 0;
  const target = parseInt(document.getElementById('s-target').value, 10) || 0;
  if (!sales && !leads && !converted) {
    document.getElementById('s-preview').innerHTML = '';
    return;
  }
  const pts = ST.calcPoints(sales, leads, converted, target);
  document.getElementById('s-preview').innerHTML = `<div class="pts-preview">You'll earn <span style="color:var(--green)">+${pts}</span> points</div>`;
}

function logSales() {
  const date = document.getElementById('s-date').value;
  const sales = parseInt(document.getElementById('s-sales').value, 10) || 0;
  const leads = parseInt(document.getElementById('s-leads').value, 10) || 0;
  const converted = parseInt(document.getElementById('s-converted').value, 10) || 0;
  const target = parseInt(document.getElementById('s-target').value, 10) || 0;
  const msg = document.getElementById('s-msg');

  msg.className = 'form-msg mb-2';
  if (!date) {
    msg.textContent = 'Please select a date.';
    msg.className += ' error';
    return;
  }
  if (converted > leads) {
    msg.textContent = 'Converted leads cannot exceed generated leads.';
    msg.className += ' error';
    return;
  }

  const pts = ST.calcPoints(sales, leads, converted, target);
  const emps = ST.getEmployees();
  const idx = emps.findIndex((e) => e.id === empId);
  emps[idx].weeklyLogs = emps[idx].weeklyLogs || [];
  emps[idx].weeklyLogs.push({ date, sales, leads, converted, target, points: pts });
  emps[idx].points += pts;
  emps[idx].totalSales += sales;
  ST.saveEmployees(emps);

  msg.textContent = `Logged! You earned ${pts} points this week.`;
  msg.className += ' success';
  document.getElementById('s-preview').innerHTML = '';
  ['s-sales', 's-leads', 's-converted', 's-target'].forEach((id) => {
    document.getElementById(id).value = '';
  });
  renderSales();
  updateSidebar();
  setTimeout(() => {
    msg.className = 'form-msg mb-2';
  }, 5000);
}
