/**
 * Admin leave request management.
 */
function renderLeaves() {
  const filter = document.getElementById('leave-filter')?.value || 'all';
  const leaves = ST.getLeaves().filter((l) => filter === 'all' || l.status === filter);

  document.getElementById('leaves-tbody').innerHTML = leaves.length
    ? leaves
        .map((l) => {
          const days = Math.max(1, Math.ceil((new Date(l.to) - new Date(l.from)) / 86400000) + 1);
          const orig = ST.getLeaves().findIndex((x) => x.empId === l.empId && x.from === l.from);
          return `
      <tr>
        <td><div class="fw-6">${l.empName}</div><div class="td-muted">${l.empId}</div></td>
        <td><span class="badge badge-${l.level || 'intern'}">${l.level || 'intern'}</span></td>
        <td class="nowrap">${l.from}</td>
        <td class="nowrap">${l.to}</td>
        <td>${days}</td>
        <td class="td-muted" style="max-width:160px;">${l.reason}</td>
        <td class="td-muted nowrap">${l.applied || '—'}</td>
        <td><span class="badge badge-${l.status}">${l.status}</span></td>
        <td class="nowrap">
          ${
            l.status === 'pending'
              ? `
            <button class="btn btn-sm btn-green" onclick="updateLeave(${orig},'approved')" style="margin-right:0.25rem;">Approve</button>
            <button class="btn btn-sm btn-red" onclick="updateLeave(${orig},'rejected')">Reject</button>
          `
              : '—'
          }
        </td>
      </tr>
    `;
        })
        .join('')
    : '<tr><td colspan="9"><div class="empty-state">No leave requests found</div></td></tr>';
}

function updateLeave(idx, status) {
  const leaves = ST.getLeaves();
  if (!leaves[idx]) return;
  leaves[idx].status = status;
  ST.saveLeaves(leaves);
  renderLeaves();
}
