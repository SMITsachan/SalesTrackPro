/**
 * Admin employee registration.
 */
function registerEmp() {
  const vals = {
    name: document.getElementById('rn').value.trim(),
    email: document.getElementById('re').value.trim().toLowerCase(),
    phone: document.getElementById('rph').value.trim(),
    department: document.getElementById('rd').value.trim(),
    role: document.getElementById('rr').value,
    level: document.getElementById('rl').value,
    joining: document.getElementById('rj').value,
    salary: parseInt(document.getElementById('rs').value, 10) || 0,
    password: document.getElementById('rp').value,
    weeklyTarget: parseInt(document.getElementById('rt').value, 10) || 10,
  };

  const msg = document.getElementById('reg-msg');
  msg.className = 'form-msg mb-2';

  if (!vals.name || !vals.email || !vals.phone || !vals.department || !vals.joining || !vals.salary || !vals.password) {
    msg.textContent = 'Please fill all required fields.';
    msg.className += ' error';
    return;
  }
  if (vals.password.length < 6) {
    msg.textContent = 'Password must be at least 6 characters.';
    msg.className += ' error';
    return;
  }

  const emps = ST.getEmployees();
  if (emps.find((e) => e.email === vals.email)) {
    msg.textContent = 'An employee with this email already exists.';
    msg.className += ' error';
    return;
  }

  const id = ST.autoId();
  emps.push({
    id,
    ...vals,
    points: 0,
    totalSales: 0,
    leavesUsed: 0,
    weeklyLogs: [],
    leaveHistory: [],
    salaryHistory: [],
  });
  ST.saveEmployees(emps);

  msg.textContent = `Employee registered successfully! ID assigned: ${id}`;
  msg.className += ' success';
  ['rn', 're', 'rph', 'rd', 'rs', 'rp', 'rt'].forEach((i) => {
    document.getElementById(i).value = '';
  });
  setTimeout(() => {
    msg.className = 'form-msg mb-2';
  }, 5000);
}
