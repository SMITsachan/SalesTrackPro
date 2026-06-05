/**
 * Employee, leave, perks, and conditions data access.
 */
Object.assign(ST, {
  getEmployees() {
    return ST.get('employees') || [];
  },

  saveEmployees(e) {
    ST.set('employees', e);
  },

  getLeaves() {
    return ST.get('leaves') || [];
  },

  saveLeaves(l) {
    ST.set('leaves', l);
  },

  getPerks() {
    return ST.get('perks') || ST.defaultPerks();
  },

  getConditions() {
    return ST.get('conditions') || ST.defaultConditions();
  },
});
