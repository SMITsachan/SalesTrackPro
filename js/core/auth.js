/**
 * Authentication and route guards.
 */
Object.assign(ST, {
  getAuth() {
    return ST.get('auth');
  },

  setAuth(a) {
    ST.set('auth', a);
  },

  clearAuth() {
    localStorage.removeItem('st_auth');
  },

  requireAdmin() {
    const a = ST.getAuth();
    if (!a || a.role !== 'admin') {
      window.location.href = 'index.html';
    }
  },

  requireEmployee() {
    const a = ST.getAuth();
    if (!a || a.role !== 'employee') {
      window.location.href = 'index.html';
    }
    return a.id;
  },
});
