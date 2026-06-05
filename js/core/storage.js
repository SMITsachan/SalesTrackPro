/**
 * Local storage read/write for SalesTrack Pro.
 */
window.ST = window.ST || {};

Object.assign(ST, {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem('st_' + key));
    } catch {
      return null;
    }
  },

  set(key, val) {
    localStorage.setItem('st_' + key, JSON.stringify(val));
  },
});
