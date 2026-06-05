/**
 * Login page logic.
 */
let role = 'admin';

function setRole(r, el) {
  role = r;
  document.querySelectorAll('.role-tab').forEach((t) => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('err-msg').style.display = 'none';
}

function login() {
  const email = document.getElementById('email').value.trim().toLowerCase();
  const pass = document.getElementById('pass').value;
  const err = document.getElementById('err-msg');
  err.style.display = 'none';

  if (role === 'admin') {
    if (email === 'admin@sales.com' && pass === 'admin123') {
      ST.setAuth({ role: 'admin' });
      window.location.href = 'admin.html';
    } else {
      err.style.display = 'block';
    }
  } else {
    const emps = ST.getEmployees();
    const emp = emps.find((e) => e.email.toLowerCase() === email && e.password === pass);
    if (emp) {
      ST.setAuth({ role: 'employee', id: emp.id });
      window.location.href = 'employee.html';
    } else {
      err.style.display = 'block';
    }
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') login();
});

const auth = ST.getAuth();
if (auth) {
  window.location.href = auth.role === 'admin' ? 'admin.html' : 'employee.html';
}
